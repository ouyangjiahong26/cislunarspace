<script setup lang="ts">
/**
 * 平面 CR3BP 轨迹演示。积分在 MoonBit 编译的 Wasm 模块内完成，
 * 组件只负责加载模块、控制播放与绘制。
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { withBase } from '@vuepress/client';

const MU_FALLBACK = 0.012150585350562453;
const POINTS_PER_PERIOD = 4000;

interface Cr3bpExports {
  propagate(
    x0: number,
    y0: number,
    vx0: number,
    vy0: number,
    mu: number,
    dt: number,
    steps: number,
  ): number;
  point_x(i: number): number;
  point_y(i: number): number;
  jacobi(x: number, y: number, vx: number, vy: number, mu: number): number;
}

interface FamilyMember {
  amplitude_km: number;
  x0: number;
  y0: number;
  vx0: number;
  vy0: number;
  period: number;
  jacobi: number;
}

interface FamilyData {
  source: string;
  mu: number;
  characteristic_length_km: number;
  libration_points: { l1: number; l2: number };
  families: {
    dro: FamilyMember[];
    lyapunov: FamilyMember[];
  };
}

const hostEl = ref<HTMLElement | null>(null);
const canvasEl = ref<HTMLCanvasElement | null>(null);
const families = ref<FamilyData | null>(null);
const familyKey = ref<'dro' | 'lyapunov'>('dro');
const memberIndex = ref(0);
const status = ref<'loading' | 'ready' | 'error'>('loading');
const errorMsg = ref('');
const pointCount = ref(0);
const cursor = ref(0);
const playing = ref(false);
const wasmBytes = ref(0);
const computeMs = ref(0);
const jacobi = ref(0);
const stoppedEarly = ref(false);

let wasm: Cr3bpExports | null = null;
let raf = 0;
let lastTs = 0;
let resumeAfterVisible = false;

let bounds = { minX: -0.3, maxX: 0.9, minY: -0.4, maxY: 0.4 };

const mu = computed(() => families.value?.mu ?? MU_FALLBACK);
const members = computed(() => families.value?.families[familyKey.value] ?? []);
const activeMember = computed(() => members.value[memberIndex.value]);
const maxIndex = computed(() => Math.max(members.value.length - 1, 0));
const minAmplitude = computed(() => members.value[0]?.amplitude_km ?? 0);
const maxAmplitude = computed(() => members.value[members.value.length - 1]?.amplitude_km ?? 0);
const familyLabel = computed(() => (familyKey.value === 'dro' ? 'DRO' : 'L1 Lyapunov'));

const playLabel = computed(() => {
  if (playing.value) return '暂停';
  return cursor.value >= pointCount.value - 1 ? '重播' : '播放';
});

const statusText = computed(() => {
  if (status.value === 'loading') return '正在加载 Wasm 模块与轨道数据。';
  if (status.value === 'error') return `数据加载失败：${errorMsg.value}`;
  const member = activeMember.value;
  const amplitude = member ? `振幅 ${member.amplitude_km.toFixed(0)} km，` : '';
  const stopped = stoppedEarly.value ? '轨迹提前停止。' : '';
  return `${amplitude}轨迹点 ${pointCount.value}，积分 ${computeMs.value.toFixed(2)} ms，模块 ${(wasmBytes.value / 1024).toFixed(1)} KB，C_J ${jacobi.value.toFixed(3)}。${stopped}`;
});

const ariaSummary = computed(() => {
  const member = activeMember.value;
  const prefix = member
    ? `${familyLabel.value} 振幅 ${member.amplitude_km.toFixed(0)} km`
    : 'CR3BP 轨道';
  return `${prefix}的平面投影，共 ${pointCount.value} 个点，雅可比常数 ${jacobi.value.toFixed(3)}。`;
});

function stop() {
  playing.value = false;
  if (raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
}

function tick(ts: number) {
  if (!playing.value) return;
  const elapsed = Math.min(ts - lastTs, 50);
  lastTs = ts;
  const speed = pointCount.value / 4000;
  const advance = Math.max(1, Math.round(elapsed * speed));
  cursor.value = Math.min(cursor.value + advance, pointCount.value - 1);
  draw();
  if (cursor.value >= pointCount.value - 1) {
    stop();
    return;
  }
  raf = requestAnimationFrame(tick);
}

function start() {
  if (playing.value || pointCount.value < 2) return;
  playing.value = true;
  lastTs = performance.now();
  raf = requestAnimationFrame(tick);
}

function toggle() {
  if (playing.value) {
    stop();
    return;
  }
  if (cursor.value >= pointCount.value - 1) cursor.value = 0;
  start();
}

function computeBounds() {
  if (!wasm || pointCount.value === 0) return;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < pointCount.value; i = i + 1) {
    const x = wasm.point_x(i);
    const y = wasm.point_y(i);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const padX = Math.max((maxX - minX) * 0.08, 0.01);
  const padY = Math.max((maxY - minY) * 0.08, 0.01);
  bounds = {
    minX: minX - padX,
    maxX: maxX + padX,
    minY: minY - padY,
    maxY: maxY + padY,
  };
}

function viewFor(width: number, height: number) {
  const pad = 12;
  const availW = Math.max(width - pad * 2, 1);
  const availH = Math.max(height - pad * 2, 1);
  let bw = Math.max(bounds.maxX - bounds.minX, 1e-6);
  let bh = Math.max(bounds.maxY - bounds.minY, 1e-6);
  const cx = (bounds.minX + bounds.maxX) / 2;
  const cy = (bounds.minY + bounds.maxY) / 2;
  const aspect = availW / availH;
  if (bw / bh < aspect) {
    bw = bh * aspect;
  } else {
    bh = bw / aspect;
  }
  return {
    minX: cx - bw / 2,
    maxX: cx + bw / 2,
    minY: cy - bh / 2,
    maxY: cy + bh / 2,
    pad,
    availW,
    availH,
  };
}

function draw() {
  const canvas = canvasEl.value;
  if (!canvas || !wasm || status.value !== 'ready' || pointCount.value === 0) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(rect.width);
  const height = Math.round(rect.height);
  if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
    canvas.width = width * dpr;
    canvas.height = height * dpr;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const view = viewFor(width, height);
  const sx = (x: number) => view.pad + ((x - view.minX) / (view.maxX - view.minX)) * view.availW;
  const sy = (y: number) =>
    height - view.pad - ((y - view.minY) / (view.maxY - view.minY)) * view.availH;
  const inView = (x: number, y: number) =>
    x >= view.minX && x <= view.maxX && y >= view.minY && y <= view.maxY;

  const rootStyle = getComputedStyle(document.documentElement);
  const color = getComputedStyle(canvas).color;
  const token = (name: string) => rootStyle.getPropertyValue(name).trim() || color;
  const orbitColor = token('--c-warning');
  const earthColor = token('--c-link');
  const moonColor = token('--vp-c-text-subtle');
  const librationColor = token('--c-success');
  const pointFill = token('--vp-c-bg');
  const fontFamily = token('--font-family');
  const last = Math.min(cursor.value, pointCount.value - 1);

  const strokePath = (limit: number, color: string, width: number) => {
    if (limit <= 0) return;
    ctx.beginPath();
    for (let i = 0; i <= limit; i = i + 1) {
      const px = sx(wasm.point_x(i));
      const py = sy(wasm.point_y(i));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  ctx.globalAlpha = 0.18;
  strokePath(pointCount.value - 1, orbitColor, 1.2);
  ctx.globalAlpha = 1;
  strokePath(last, orbitColor, 1.6);

  const drawBody = (x: number, y: number, r: number, fill: string, label: string) => {
    if (!inView(x, y)) return;
    const px = sx(x);
    const py = sy(y);
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.fillStyle = color;
    ctx.font = `12px ${fontFamily}`;
    ctx.fillText(label, px + r + 4, py - r - 2);
  };

  drawBody(-mu.value, 0, 4, earthColor, '地球');
  drawBody(1 - mu.value, 0, 3, moonColor, '月球');
  const librationPoints = families.value?.libration_points;
  if (librationPoints) {
    drawBody(librationPoints.l1, 0, 2.5, librationColor, 'L1');
    drawBody(librationPoints.l2, 0, 2.5, librationColor, 'L2');
  }

  const cx = sx(wasm.point_x(last));
  const cy = sy(wasm.point_y(last));
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fillStyle = pointFill;
  ctx.fill();
  ctx.strokeStyle = orbitColor;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function run() {
  if (!wasm || status.value !== 'ready') return;
  const member = activeMember.value;
  if (!member) return;
  stop();
  const dt = member.period / POINTS_PER_PERIOD;
  const steps = POINTS_PER_PERIOD;
  const t0 = performance.now();
  const n = wasm.propagate(member.x0, member.y0, member.vx0, member.vy0, mu.value, dt, steps);
  computeMs.value = performance.now() - t0;
  pointCount.value = n;
  stoppedEarly.value = n < steps + 1;
  jacobi.value = wasm.jacobi(member.x0, member.y0, member.vx0, member.vy0, mu.value);
  cursor.value = n - 1;
  computeBounds();
  draw();
}

function defaultIndex(list: FamilyMember[]): number {
  let best = 0;
  let distance = Infinity;
  for (let i = 0; i < list.length; i = i + 1) {
    const current = Math.abs(list[i].amplitude_km - 40000);
    if (current < distance) {
      distance = current;
      best = i;
    }
  }
  return best;
}

function onFamilyChange(event: Event) {
  const key = (event.target as HTMLSelectElement).value as 'dro' | 'lyapunov';
  familyKey.value = key;
  memberIndex.value = defaultIndex(families.value?.families[key] ?? []);
  run();
}

function onAmplitudeInput(event: Event) {
  memberIndex.value = Number((event.target as HTMLInputElement).value);
  run();
}

function reset() {
  run();
}

async function load() {
  try {
    const [wasmResponse, familyResponse] = await Promise.all([
      fetch(withBase('/wasm/cr3bp.wasm')),
      fetch(withBase('/wasm/cr3bp-families.json')),
    ]);
    if (!wasmResponse.ok) throw new Error(`Wasm HTTP ${wasmResponse.status}`);
    if (!familyResponse.ok) throw new Error(`轨道数据 HTTP ${familyResponse.status}`);
    const data = (await familyResponse.json()) as FamilyData;
    const bytes = await wasmResponse.arrayBuffer();
    wasmBytes.value = bytes.byteLength;
    const { instance } = await WebAssembly.instantiate(bytes, {});
    wasm = instance.exports as unknown as Cr3bpExports;
    families.value = data;
    memberIndex.value = defaultIndex(data.families[familyKey.value]);
    status.value = 'ready';
    run();
  } catch (error) {
    status.value = 'error';
    errorMsg.value = error instanceof Error ? error.message : String(error);
  }
}

function onContentVisibility(event: Event) {
  const skipped = (event as Event & { skipped?: boolean }).skipped === true;
  if (skipped) {
    if (playing.value) {
      resumeAfterVisible = true;
      stop();
    }
  } else {
    draw();
    if (resumeAfterVisible) {
      resumeAfterVisible = false;
      start();
    }
  }
}

let resizeObserver: ResizeObserver | null = null;
let intersectionObserver: IntersectionObserver | null = null;

onMounted(() => {
  void load();

  const host = hostEl.value;
  if (host) {
    host.addEventListener('contentvisibilityautostatechange', onContentVisibility);
  }

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => draw());
    if (canvasEl.value) resizeObserver.observe(canvasEl.value);
  }

  if (!('contentVisibility' in document.documentElement.style) && host) {
    intersectionObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && playing.value) {
          resumeAfterVisible = true;
          stop();
        } else if (entry.isIntersecting && resumeAfterVisible) {
          resumeAfterVisible = false;
          start();
        }
      }
    });
    intersectionObserver.observe(host);
  }
});

onBeforeUnmount(() => {
  stop();
  resizeObserver?.disconnect();
  intersectionObserver?.disconnect();
  const host = hostEl.value;
  if (host) {
    host.removeEventListener('contentvisibilityautostatechange', onContentVisibility);
  }
});
</script>

<template>
  <section ref="hostEl" class="cr3bp-demo" aria-labelledby="cr3bp-title">
    <header class="cr3bp-header">
      <h3 id="cr3bp-title">CR3BP 轨迹演示</h3>
      <p>
        轨迹由 MoonBit 编译的 Wasm 模块在浏览器内积分，RK4 定步长，地月质量比
        0.012150585350562453。初始条件取自 e2m2e 修正后的 DRO 与 Lyapunov
        周期轨道，每个振幅成员只显示一个周期。
      </p>
    </header>

    <div class="cr3bp-canvas-wrap">
      <canvas ref="canvasEl" role="img" :aria-label="ariaSummary"></canvas>
      <p v-if="status === 'loading'" class="cr3bp-overlay">正在加载 Wasm 模块。</p>
      <p v-else-if="status === 'error'" class="cr3bp-overlay">{{ errorMsg }}</p>
    </div>

    <div class="cr3bp-controls">
      <label class="cr3bp-select">
        <span>族</span>
        <select :value="familyKey" @change="onFamilyChange">
          <option value="dro">DRO</option>
          <option value="lyapunov">L1 Lyapunov</option>
        </select>
      </label>

      <label class="cr3bp-slider">
        <span>振幅</span>
        <input
          type="range"
          min="0"
          :max="maxIndex"
          step="1"
          :value="memberIndex"
          @input="onAmplitudeInput"
        />
        <output v-if="activeMember">{{ activeMember.amplitude_km.toFixed(0) }} km</output>
      </label>

      <div class="cr3bp-actions">
        <button type="button" class="btn secondary small" @click="toggle">{{ playLabel }}</button>
        <button type="button" class="btn secondary small" @click="reset">重置</button>
      </div>
    </div>

    <p class="cr3bp-note">
      振幅范围 {{ minAmplitude.toFixed(0) }} 到
      {{ maxAmplitude.toFixed(0) }} km。视野按轨迹自动缩放。地球与月球仅在进入视野时绘制。
    </p>
    <p class="cr3bp-status" aria-live="polite">{{ statusText }}</p>
  </section>
</template>

<style scoped>
.cr3bp-demo {
  margin: 20px 0;
  padding: 14px 16px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-lg);
  background: var(--vp-c-bg-alt);
  content-visibility: auto;
  contain-intrinsic-size: auto 600px;
}

.cr3bp-header h3 {
  margin: 0 0 4px;
  color: var(--vp-c-text);
  font-size: 14px;
  font-weight: 600;
}

.cr3bp-header p {
  margin: 0 0 10px;
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  line-height: 1.6;
}

.cr3bp-canvas-wrap {
  position: relative;
  aspect-ratio: 2 / 1;
  min-height: 260px;
  overflow: hidden;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg);
}

.cr3bp-canvas-wrap canvas {
  display: block;
  width: 100%;
  height: 100%;
  color: var(--vp-c-text);
}

.cr3bp-overlay {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  margin: 0;
  padding: 16px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  line-height: 1.6;
  text-align: center;
}

.cr3bp-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--vp-c-border);
}

.cr3bp-actions {
  display: flex;
  gap: 6px;
}

.cr3bp-select,
.cr3bp-slider {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  color: var(--vp-c-text-subtle);
  font-size: 12px;
}

.cr3bp-select select {
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  font-family: inherit;
  font-size: 13px;
}

.cr3bp-select select:focus {
  border-color: var(--c-ring);
}

.cr3bp-slider input[type='range'] {
  width: 180px;
  accent-color: var(--vp-c-accent);
}

.cr3bp-slider output {
  min-width: 5.5rem;
  color: var(--vp-c-text);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.cr3bp-note,
.cr3bp-status {
  margin: 8px 0 0;
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  line-height: 1.6;
}

@media (max-width: 520px) {
  .cr3bp-slider input[type='range'] {
    width: 120px;
  }
}
</style>
