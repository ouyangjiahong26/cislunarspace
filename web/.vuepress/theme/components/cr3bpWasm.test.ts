import { readFileSync } from 'node:fs';
import path from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';

const POINTS_PER_PERIOD = 4000;
const MAX_CLOSURE_KM = 5;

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
  mu: number;
  characteristic_length_km: number;
  libration_points: { l1: number; l2: number };
  families: {
    dro: FamilyMember[];
    lyapunov: FamilyMember[];
  };
}

let wasm: Cr3bpExports;
let data: FamilyData;

beforeAll(async () => {
  const publicDir = path.resolve(process.cwd(), '.vuepress/public/wasm');
  const wasmBytes = readFileSync(path.join(publicDir, 'cr3bp.wasm'));
  const { instance } = await WebAssembly.instantiate(wasmBytes, {});
  wasm = instance.exports as unknown as Cr3bpExports;
  data = JSON.parse(
    readFileSync(path.join(publicDir, 'cr3bp-families.json'), 'utf8'),
  ) as FamilyData;
});

describe('提交的 CR3BP wasm 与族数据', () => {
  it('每个成员积分一个周期后闭合且与数据的雅可比常数一致', () => {
    for (const family of Object.values(data.families)) {
      for (const member of family) {
        const steps = POINTS_PER_PERIOD;
        const n = wasm.propagate(
          member.x0,
          member.y0,
          member.vx0,
          member.vy0,
          data.mu,
          member.period / steps,
          steps,
        );
        expect(n, `${member.amplitude_km} km 的积分点数`).toBe(steps + 1);
        const dx = wasm.point_x(n - 1) - wasm.point_x(0);
        const dy = wasm.point_y(n - 1) - wasm.point_y(0);
        const closure = Math.hypot(dx, dy) * data.characteristic_length_km;
        expect(closure, `${member.amplitude_km} km 的单周期闭合误差`).toBeLessThan(MAX_CLOSURE_KM);
        expect(
          wasm.jacobi(member.x0, member.y0, member.vx0, member.vy0, data.mu),
          `${member.amplitude_km} km 的初始雅可比常数`,
        ).toBeCloseTo(member.jacobi, 9);
      }
    }
  }, 30000);

  it('L1 与 L2 坐标满足 CR3BP 平衡方程', () => {
    const residual = (x: number) =>
      x -
      ((1 - data.mu) * (x + data.mu)) / Math.abs(x + data.mu) ** 3 -
      (data.mu * (x - 1 + data.mu)) / Math.abs(x - 1 + data.mu) ** 3;
    expect(data.libration_points.l1).toBeGreaterThan(-data.mu);
    expect(data.libration_points.l1).toBeLessThan(1 - data.mu);
    expect(data.libration_points.l2).toBeGreaterThan(1 - data.mu);
    expect(Math.abs(residual(data.libration_points.l1))).toBeLessThan(1e-9);
    expect(Math.abs(residual(data.libration_points.l2))).toBeLessThan(1e-9);
  });
});
