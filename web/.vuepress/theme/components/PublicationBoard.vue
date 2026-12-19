<template>
  <div class="publication-board">
    <template v-if="error">
      <div class="pub-error" role="alert">
        <p>文献数据加载失败，请稍后重试。</p>
        <button type="button" class="pub-btn" @click="load">重新加载</button>
      </div>
    </template>

    <div
      v-else-if="!ready"
      class="pub-skeleton"
      aria-busy="true"
      aria-label="正在加载文献数据"
    ></div>

    <template v-else>
      <div v-if="filtered.length" class="stat-grid">
        <div class="stat">
          <span class="stat-label">文献总数</span>
          <span class="stat-value">{{ filtered.length }}</span>
        </div>
        <div class="stat">
          <span class="stat-label">出版载体</span>
          <span class="stat-value">{{ venueCount }}</span>
        </div>
        <div class="stat">
          <span class="stat-label">覆盖年份</span>
          <span class="stat-value">{{ yearCount }}</span>
        </div>
        <div class="stat">
          <span class="stat-label">字段完整率</span>
          <span class="stat-value">{{ completenessPercent }}%</span>
        </div>
      </div>

      <div class="board-card pub-board-card">
        <div class="board-toolbar pub-toolbar">
          <div
            role="tablist"
            class="seg pub-view-tabs"
            aria-label="视图切换"
            @keydown="onTablistKeydown"
          >
            <button
              v-for="tab in VIEW_TABS"
              :id="`pub-view-${tab.value}`"
              :key="tab.value"
              ref="tabButtons"
              type="button"
              role="tab"
              :class="{ active: state.view === tab.value }"
              :aria-selected="state.view === tab.value"
              :aria-controls="`pub-panel-${tab.value}`"
              :tabindex="state.view === tab.value ? 0 : -1"
              @click="setView(tab.value)"
            >
              {{ tab.label }}
            </button>
          </div>
          <div
            v-if="state.view === 'board'"
            class="seg pub-group-tabs"
            role="group"
            aria-label="分组方式"
          >
            <button
              v-for="option in GROUP_TABS"
              :key="option.value"
              type="button"
              :class="{ active: state.group === option.value }"
              :aria-pressed="state.group === option.value"
              @click="setGroup(option.value)"
            >
              {{ option.label }}
            </button>
          </div>
          <span class="spacer"></span>
          <p class="pub-summary">
            共 <span class="pub-count">{{ filtered.length }}</span> 条文献
          </p>
        </div>

        <div class="pub-filters">
          <label class="pub-filter pub-filter-query">
            <span class="pub-filter-label">关键词</span>
            <input
              type="search"
              :value="state.query"
              placeholder="标题、作者、载体、DOI"
              @input="setFilter({ query: ($event.target as HTMLInputElement).value })"
            />
          </label>
          <label class="pub-filter">
            <span class="pub-filter-label">出版载体</span>
            <select :value="state.venue" @change="setFilter({ venue: readSelect($event) })">
              <option value="">全部载体</option>
              <option v-for="opt in venueOptList" :key="opt.key" :value="opt.key">
                {{ opt.label }}
              </option>
            </select>
          </label>
          <label class="pub-filter">
            <span class="pub-filter-label">年份</span>
            <select :value="state.year" @change="setFilter({ year: readSelect($event) })">
              <option value="">全部年份</option>
              <option v-for="opt in yearOptList" :key="opt.key" :value="opt.key">
                {{ opt.label }}
              </option>
            </select>
          </label>
          <label class="pub-filter">
            <span class="pub-filter-label">月份</span>
            <select :value="state.month" @change="setFilter({ month: readSelect($event) })">
              <option value="">全部月份</option>
              <option v-for="opt in monthOptList" :key="opt.key" :value="opt.key">
                {{ opt.label }}
              </option>
            </select>
          </label>
          <button type="button" class="pub-btn" @click="clearFilters">清除筛选</button>
        </div>

        <div v-if="!filtered.length" class="empty-state pub-empty">
          <p>没有符合当前筛选条件的文献。</p>
          <button type="button" class="pub-btn" @click="clearFilters">清除筛选</button>
        </div>

        <div
          v-show="state.view === 'board' && filtered.length > 0"
          id="pub-panel-board"
          role="tabpanel"
          aria-labelledby="pub-view-board"
          class="pub-board"
        >
          <section v-for="group in boardGroups" :key="group.key" class="pub-column">
            <header class="pub-column-head">
              <h3 class="pub-column-title">{{ group.label }}</h3>
              <span class="pub-column-count">{{ group.entries.length }}</span>
              <button
                type="button"
                class="pub-column-filter"
                :aria-label="`只看${group.label}`"
                @click="applyGroupFilter(group.key)"
              >
                筛选
              </button>
            </header>
            <article v-for="entry in visibleEntries(group)" :key="entry.id" class="pub-card">
              <p class="pub-card-title">{{ entry.title }}</p>
              <p v-if="entry.authors.length" class="pub-card-authors">
                {{ displayAuthors(entry) }}
              </p>
              <p class="pub-card-meta">
                <span>{{ formatWhen(entry) }}</span>
                <span v-if="entry.venue">{{ entry.venue }}</span>
              </p>
              <details class="pub-card-record">
                <summary>著录信息（GB/T 7714）</summary>
                <p>{{ entry.formatted }}</p>
              </details>
              <p v-if="entry.doi || entry.url" class="pub-card-links">
                <a
                  v-if="entry.doi"
                  :href="publicationDoiUrl(entry.doi)"
                  target="_blank"
                  rel="noopener noreferrer"
                  >DOI</a
                >
                <a v-if="entry.url" :href="entry.url" target="_blank" rel="noopener noreferrer"
                  >原文链接</a
                >
              </p>
            </article>
            <button
              v-if="group.entries.length > visibleCount(group.key)"
              type="button"
              class="pub-column-more"
              @click="showMore(group.key)"
            >
              再显示 12 条（剩余 {{ group.entries.length - visibleCount(group.key) }} 条）
            </button>
          </section>
        </div>

        <div
          v-show="state.view === 'table' && filtered.length > 0"
          id="pub-panel-table"
          role="tabpanel"
          aria-labelledby="pub-view-table"
          class="pub-table-area"
        >
          <div v-if="!isNarrow" class="table-wrap">
            <table class="board-table pub-table">
              <thead>
                <tr>
                  <th scope="col">题名</th>
                  <th scope="col">作者</th>
                  <th scope="col">出版载体</th>
                  <th scope="col">发表时间</th>
                  <th scope="col">操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="entry in pageEntries" :key="entry.id">
                  <td>
                    <p class="pub-table-title">{{ entry.title }}</p>
                    <p class="pub-table-type">{{ typeLabel(entry.type) }}</p>
                  </td>
                  <td>{{ displayAuthors(entry) }}</td>
                  <td>{{ entry.venue ?? '未注明载体' }}</td>
                  <td>{{ formatWhen(entry) }}</td>
                  <td>
                    <p class="pub-card-links">
                      <a
                        v-if="entry.doi"
                        :href="publicationDoiUrl(entry.doi)"
                        target="_blank"
                        rel="noopener noreferrer"
                        >DOI</a
                      >
                      <a
                        v-if="entry.url"
                        :href="entry.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        >原文链接</a
                      >
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul v-else class="pub-table-cards">
            <li v-for="entry in pageEntries" :key="entry.id" class="pub-card">
              <p class="pub-card-title">{{ entry.title }}</p>
              <p class="pub-table-type">{{ typeLabel(entry.type) }}</p>
              <p v-if="entry.authors.length" class="pub-card-authors">
                {{ displayAuthors(entry) }}
              </p>
              <p class="pub-card-meta">
                <span>{{ formatWhen(entry) }}</span>
                <span v-if="entry.venue">{{ entry.venue }}</span>
              </p>
              <p v-if="entry.doi || entry.url" class="pub-card-links">
                <a
                  v-if="entry.doi"
                  :href="publicationDoiUrl(entry.doi)"
                  target="_blank"
                  rel="noopener noreferrer"
                  >DOI</a
                >
                <a v-if="entry.url" :href="entry.url" target="_blank" rel="noopener noreferrer"
                  >原文链接</a
                >
              </p>
            </li>
          </ul>
          <nav class="pub-pagination" aria-label="表格分页">
            <button
              type="button"
              class="pub-btn"
              :disabled="state.page <= 1"
              @click="goPage(state.page - 1)"
            >
              上一页
            </button>
            <span class="pub-pagination-status"> 第 {{ state.page }} / {{ totalPages }} 页 </span>
            <button
              type="button"
              class="pub-btn"
              :disabled="state.page >= totalPages"
              @click="goPage(state.page + 1)"
            >
              下一页
            </button>
          </nav>
        </div>

        <div
          v-show="state.view === 'charts' && filtered.length > 0"
          id="pub-panel-charts"
          role="tabpanel"
          aria-labelledby="pub-view-charts"
          class="pub-charts"
        >
          <section class="pub-chart" aria-label="按年份发表数量">
            <h3 class="pub-chart-title">按年份发表数量</h3>
            <ul class="pub-chart-list">
              <li v-for="row in yearCounts" :key="row.key" class="pub-chart-row">
                <span class="pub-chart-label">{{ row.label }}</span>
                <span class="pub-chart-count">{{ row.count }}</span>
                <span class="pub-chart-percent">{{ percentOf(row.count) }}</span>
                <span class="pub-chart-track" aria-hidden="true">
                  <span
                    class="pub-chart-bar"
                    :style="{ width: barWidth(row.count, maxYearCount) }"
                  ></span>
                </span>
                <button type="button" class="pub-btn" @click="viewBy('year', row.key)">
                  查看文献
                </button>
              </li>
            </ul>
          </section>
          <section class="pub-chart" aria-label="按月份发表数量">
            <h3 class="pub-chart-title">按月份发表数量</h3>
            <ul class="pub-chart-list">
              <li v-for="row in monthCounts" :key="row.key" class="pub-chart-row">
                <span class="pub-chart-label">{{ row.label }}</span>
                <span class="pub-chart-count">{{ row.count }}</span>
                <span class="pub-chart-percent">{{ percentOf(row.count) }}</span>
                <span class="pub-chart-track" aria-hidden="true">
                  <span
                    class="pub-chart-bar"
                    :style="{ width: barWidth(row.count, maxMonthCount) }"
                  ></span>
                </span>
                <button
                  v-if="row.count > 0"
                  type="button"
                  class="pub-btn"
                  @click="viewBy('month', row.key)"
                >
                  查看文献
                </button>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { LocationQuery } from 'vue-router';
import {
  buildPublicationCounts,
  filterPublications,
  groupPublications,
  monthOptions,
  publicationDoiUrl,
  readPublicationState,
  venueOptions,
  writePublicationState,
  yearOptions,
} from '../utils/publications.ts';
import type {
  PublicationEntry,
  PublicationFilters,
  PublicationGroup,
  PublicationGroupResult,
  PublicationView,
} from '../utils/publications.ts';

const PAGE_SIZE = 12;
const TABLE_PAGE_SIZE = 50;

const VIEW_TABS: { value: PublicationView; label: string }[] = [
  { value: 'board', label: '看板' },
  { value: 'table', label: '表格' },
  { value: 'charts', label: '统计图' },
];
const GROUP_TABS: { value: PublicationGroup; label: string }[] = [
  { value: 'venue', label: '按载体' },
  { value: 'year', label: '按年份' },
  { value: 'month', label: '按月份' },
];

const TYPE_LABELS: Record<string, string> = {
  'article-journal': '期刊论文',
  'article-magazine': '杂志文章',
  'paper-conference': '会议论文',
  book: '图书',
  chapter: '图书章节',
  thesis: '学位论文',
  report: '报告',
  webpage: '网页',
  patent: '专利',
  document: '文献',
};

const route = useRoute();
const router = useRouter();

const entries = ref<PublicationEntry[]>([]);
const ready = ref(false);
const error = ref(false);
const isNarrow = ref(false);

const state = reactive(readPublicationState(queryToSearch(route.query)));
const expanded = ref<Record<string, number>>({});
const tabButtons = ref<HTMLButtonElement[]>([]);

let narrowQuery: MediaQueryList | null = null;

function queryToSearch(query: LocationQuery): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (typeof value === 'string') {
      params.set(key, value);
    } else if (Array.isArray(value) && typeof value[0] === 'string') {
      params.set(key, value[0]);
    }
  }
  return params.toString();
}

async function load() {
  error.value = false;
  ready.value = false;
  try {
    const res = await fetch('/publications.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { entries: PublicationEntry[] };
    entries.value = data.entries;
    ready.value = true;
  } catch {
    error.value = true;
  }
}

onMounted(() => {
  narrowQuery = window.matchMedia('(max-width: 719px)');
  isNarrow.value = narrowQuery.matches;
  narrowQuery.addEventListener('change', onNarrowChange);
  load();
});

function onNarrowChange() {
  isNarrow.value = narrowQuery?.matches ?? false;
}

onBeforeUnmount(() => {
  narrowQuery?.removeEventListener('change', onNarrowChange);
});

const filtered = computed(() => filterPublications(entries.value, state));
const venueOptList = computed(() => venueOptions(entries.value));
const yearOptList = computed(() => yearOptions(entries.value));
const monthOptList = computed(() => monthOptions(entries.value));

const venueCount = computed(
  () => new Set(filtered.value.map((entry) => entry.venueKey).filter(Boolean)).size,
);
const yearCount = computed(
  () => new Set(filtered.value.map((entry) => entry.year).filter(Boolean)).size,
);
const completenessPercent = computed(() => {
  const total = filtered.value.length;
  if (!total) return 0;
  const complete = filtered.value.filter(
    (entry) => entry.year !== null && entry.month !== null && entry.venueKey !== null,
  ).length;
  return Math.round((complete / total) * 100);
});

const boardGroups = computed<PublicationGroupResult[]>(() =>
  groupPublications(filtered.value, state.group),
);

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / TABLE_PAGE_SIZE)));
const pageEntries = computed(() => {
  const start = (state.page - 1) * TABLE_PAGE_SIZE;
  return filtered.value.slice(start, start + TABLE_PAGE_SIZE);
});

const yearCounts = computed(() => buildPublicationCounts(filtered.value, 'year'));
const monthCounts = computed(() => buildPublicationCounts(filtered.value, 'month'));
const maxYearCount = computed(() => Math.max(...yearCounts.value.map((row) => row.count), 1));
const maxMonthCount = computed(() => Math.max(...monthCounts.value.map((row) => row.count), 1));

function visibleCount(key: string): number {
  return expanded.value[key] ?? PAGE_SIZE;
}

function visibleEntries(group: PublicationGroupResult): PublicationEntry[] {
  return group.entries.slice(0, visibleCount(group.key));
}

function showMore(key: string) {
  expanded.value = { ...expanded.value, [key]: visibleCount(key) + PAGE_SIZE };
}

function readSelect(event: Event): string {
  return (event.target as HTMLSelectElement).value;
}

function setFilter(patch: Partial<PublicationFilters>) {
  Object.assign(state, patch);
  state.page = 1;
}

function setView(view: PublicationView) {
  state.view = view;
}

function setGroup(group: PublicationGroup) {
  state.group = group;
}

function goPage(page: number) {
  state.page = Math.min(Math.max(1, page), totalPages.value);
}

function clearFilters() {
  setFilter({ query: '', venue: '', year: '', month: '' });
}

function applyGroupFilter(key: string) {
  if (state.group === 'venue') setFilter({ venue: key });
  else if (state.group === 'year') setFilter({ year: key });
  else setFilter({ month: key });
}

function viewBy(dimension: 'year' | 'month', key: string) {
  setFilter(dimension === 'year' ? { year: key } : { month: key });
  state.view = 'table';
}

function onTablistKeydown(event: KeyboardEvent) {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
  event.preventDefault();
  const delta = event.key === 'ArrowRight' ? 1 : -1;
  const index = VIEW_TABS.findIndex((tab) => tab.value === state.view);
  const next = (index + delta + VIEW_TABS.length) % VIEW_TABS.length;
  setView(VIEW_TABS[next].value);
  tabButtons.value[next]?.focus();
}

function displayAuthors(entry: PublicationEntry): string {
  const head = entry.authors.slice(0, 3).join('、');
  return entry.authors.length > 3 || entry.authorsTruncated ? `${head} 等` : head;
}

function formatWhen(entry: PublicationEntry): string {
  if (entry.year !== null && entry.month !== null) return `${entry.year} 年 ${entry.month} 月`;
  if (entry.year !== null) return `${entry.year} 年`;
  if (entry.month !== null) return `${entry.month} 月`;
  return '发表时间未注明';
}

function typeLabel(type: string): string {
  return TYPE_LABELS[type] ?? type;
}

function percentOf(count: number): string {
  return `${Math.round((count / filtered.value.length) * 100)}%`;
}

function barWidth(count: number, max: number): string {
  return `${Math.round((count / max) * 100)}%`;
}

// 浏览器后退、前进与分享链接恢复状态；自身同步产生的查询不回写。
watch(
  () => route.query,
  (query) => {
    const next = readPublicationState(queryToSearch(query));
    if (JSON.stringify(next) !== JSON.stringify({ ...state })) {
      Object.assign(state, next);
    }
  },
);

watch(
  () => ({ ...state }),
  (current) => {
    const query = writePublicationState(current);
    if (queryToSearch(route.query) !== new URLSearchParams(query).toString()) {
      // 显式带 path：只传 query 会被 VuePress dev 路由把当前路径改写成 %2F 编码的 .html
      router.replace({ path: route.path, query });
    }
  },
  { deep: true },
);

// 筛选或分组变化时重置各列展开数；结果变化导致当前页越界时收敛到最后有效页。
watch(
  () => [state.query, state.venue, state.year, state.month, state.group],
  () => {
    expanded.value = {};
  },
);

// 数据就绪或总页数变化时收敛页码：结果不超过一页时 totalPages 恒为 1，
// 仅监听其变化会漏掉 URL 里 page>1 的恢复场景
watch([totalPages, ready], ([pages, isReady]) => {
  if (isReady && state.page > pages) state.page = pages;
});
</script>

<style scoped lang="scss">
.pub-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.15s,
    color 0.15s,
    border-color 0.15s;

  &:hover:not(:disabled) {
    border-color: var(--vp-c-border-hard);
    background: var(--vp-c-bg-elv);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

.pub-skeleton {
  height: 20rem;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-lg);
  background: var(--vp-c-bg-elv);
}

.pub-error {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding: 16px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-lg);
  background: var(--vp-c-bg-alt);

  p {
    margin: 0;
    color: var(--vp-c-text-subtle);
    font-size: 13px;
    line-height: 1.6;
  }
}

.pub-summary {
  margin: 0;
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  line-height: 1.4;
  white-space: nowrap;
}

.pub-count {
  color: var(--vp-c-text);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.pub-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--vp-c-border);
}

.pub-filter {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  margin: 0;
  color: var(--vp-c-text-subtle);
  font-size: 12px;
}

.pub-filter-label {
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  white-space: nowrap;
}

.pub-filter input,
.pub-filter select {
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  font-family: inherit;
  font-size: 12px;
  transition: border-color 0.15s;
}

.pub-filter input {
  width: 14rem;
  min-width: 9rem;
}

.pub-filter select {
  width: auto;
  min-width: 8rem;
  max-width: 220px;
}

.pub-filter input:focus,
.pub-filter select:focus {
  border-color: var(--c-ring);
}

.pub-filter-query {
  flex: 1 1 16rem;
  max-width: 24rem;

  input {
    width: 100%;
  }
}

.pub-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 32px 16px;

  p {
    margin: 0;
    color: var(--vp-c-text-subtle);
    font-size: 13px;
    line-height: 1.6;
  }
}

.pub-board {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding: 12px;
  -webkit-overflow-scrolling: touch;
}

.pub-column {
  display: flex;
  flex: 0 0 19rem;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg-elv);
}

.pub-column-head {
  display: flex;
  align-items: center;
  gap: 6px;
}

.pub-column-title {
  flex: 1;
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  color: var(--vp-c-text);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
}

.pub-column-count {
  color: var(--vp-c-text-subtle);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.pub-column-filter {
  height: 24px;
  padding: 0 8px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-sm);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-mute);
  font-family: inherit;
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
  transition:
    background-color 0.15s,
    color 0.15s,
    border-color 0.15s;

  &:hover {
    border-color: var(--vp-c-border-hard);
    background: var(--vp-c-bg-elv);
    color: var(--vp-c-text);
  }
}

.pub-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  margin: 0;
  padding: 10px 12px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg-alt);
}

.pub-card-title {
  margin: 0;
  color: var(--vp-c-text);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.pub-card-authors {
  margin: 0;
  color: var(--vp-c-text-mute);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.pub-card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 10px;
  margin: 0;
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  line-height: 1.5;
}

.pub-card-record {
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  line-height: 1.5;

  summary {
    color: var(--c-link);
    cursor: pointer;
  }

  p {
    margin: 6px 0 0;
    color: var(--vp-c-text-mute);
    line-height: 1.6;
    overflow-wrap: anywhere;
  }
}

.pub-card-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
}

[vp-content] .pub-card-links a {
  color: var(--c-link);
  text-decoration: none;
}

[vp-content] .pub-card-links a:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.pub-column-more {
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-mute);
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
  transition:
    background-color 0.15s,
    color 0.15s,
    border-color 0.15s;

  &:hover {
    border-color: var(--vp-c-border-hard);
    background: var(--vp-c-bg-elv);
    color: var(--vp-c-text);
  }
}

.pub-table-area {
  display: flex;
  flex-direction: column;
}

.pub-table-title {
  margin: 0;
  color: var(--vp-c-text);
  font-weight: 500;
  line-height: 1.5;
}

.pub-table-type {
  margin: 2px 0 0;
  color: var(--vp-c-text-subtle);
  font-size: 11px;
  line-height: 1.4;
}

.pub-table-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 12px;
  list-style: none;
}

.pub-pagination {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-top: 1px solid var(--vp-c-border);
}

.pub-pagination-status {
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.pub-charts {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
}

.pub-chart {
  padding: 12px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-lg);
  background: var(--vp-c-bg);
}

.pub-chart-title {
  margin: 0 0 8px;
  color: var(--vp-c-text);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
}

.pub-chart-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pub-chart-row {
  display: grid;
  grid-template-columns: 4.5rem 3rem 3.5rem minmax(4rem, 1fr) auto;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 4px 0;
  font-size: 12px;
}

.pub-chart-label {
  color: var(--vp-c-text-mute);
}

.pub-chart-count,
.pub-chart-percent {
  font-variant-numeric: tabular-nums;
}

.pub-chart-count {
  color: var(--vp-c-text);
}

.pub-chart-percent {
  color: var(--vp-c-text-subtle);
}

.pub-chart-track {
  height: 6px;
  overflow: hidden;
  border-radius: var(--radius-pill);
  background: var(--vp-c-bg-elv);
}

.pub-chart-bar {
  display: block;
  height: 100%;
  border-radius: var(--radius-pill);
  background: var(--vp-c-accent);
}

@media (max-width: 719px) {
  .pub-summary {
    white-space: normal;
  }

  .pub-filters {
    flex-direction: column;
    align-items: stretch;
  }

  .pub-filter input,
  .pub-filter select,
  .pub-filter-query {
    width: 100%;
    max-width: none;
  }

  .pub-filter-query {
    flex-basis: auto;
  }

  .pub-board {
    padding: 10px;
  }

  .pub-column {
    flex-basis: min(19rem, 86vw);
  }

  .pub-chart-row {
    grid-template-columns: 4rem 2.5rem 3rem minmax(3rem, 1fr);
    gap: 6px;

    .pub-btn {
      grid-column: 1 / -1;
      justify-self: start;
    }
  }
}
</style>
