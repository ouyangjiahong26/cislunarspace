<template>
  <div class="glossary-dict board-card">
    <div class="dict-toolbar board-toolbar">
      <label class="toolbar-item dict-search-item">
        <span>搜索</span>
        <input v-model="keyword" class="dict-search" type="search" placeholder="中英文术语" />
      </label>
      <span class="toolbar-item dict-cat-label">分类</span>
      <div class="seg dict-cats" role="group" aria-label="分类筛选">
        <button type="button" :class="{ active: activeCat === null }" @click="activeCat = null">
          全部（{{ totalCount }}）
        </button>
        <button
          v-for="c in categories"
          :key="c.slug"
          type="button"
          :class="{ active: activeCat === c.slug }"
          @click="activeCat = c.slug"
        >
          {{ c.label }}（{{ c.entries.length }}）
        </button>
      </div>
    </div>

    <p v-if="error" class="dict-msg">{{ error }}</p>
    <p v-else-if="!ready" class="dict-msg">加载中…</p>
    <template v-else>
      <p v-if="autoHide && !hasQuery" class="dict-msg">输入关键词或选择分类开始检索。</p>
      <section v-for="c in visibleCategories" :key="c.slug" class="dict-section">
        <h3 :id="c.slug" class="dict-section-title">
          {{ c.label }}
          <span class="dict-count">共 {{ c.entries.length }} 条</span>
        </h3>
        <div v-if="filtered(c.entries).length" class="table-wrap">
          <table class="board-table dict-table">
            <thead>
              <tr>
                <th scope="col">术语</th>
                <th scope="col">英文名</th>
                <th scope="col">释义</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="e in filtered(c.entries)" :key="e.url || e.slug">
                <td class="dict-cell-title">
                  <a v-if="e.url" class="dict-title" :href="e.url">{{ e.title }}</a>
                  <span v-else class="dict-title">{{ e.title }}</span>
                </td>
                <td class="dict-cell-other">{{ e.otherTitle || '' }}</td>
                <td class="dict-cell-def">{{ e.definition }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else class="dict-msg dict-msg-inline">本分类无匹配词条。</p>
      </section>
      <p v-if="matchCount === 0 && (!autoHide || hasQuery)" class="dict-msg">没有匹配的词条。</p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

interface DictEntry {
  slug: string;
  title: string;
  otherTitle: string | null;
  definition: string;
  url?: string;
  keywords?: string[];
  aliases?: string[];
}
interface DictCategory {
  slug: string;
  label: string;
  entries: DictEntry[];
}

const keyword = ref('');
const activeCat = ref<string | null>(null);
const categories = ref<DictCategory[]>([]);
const ready = ref(false);
const error = ref('');

const props = withDefaults(defineProps<{ autoHide?: boolean }>(), { autoHide: false });

const totalCount = computed(() => categories.value.reduce((n, c) => n + c.entries.length, 0));

const hasQuery = computed(() => keyword.value.trim() !== '' || activeCat.value !== null);

const visibleCategories = computed(() => {
  if (props.autoHide && !hasQuery.value) return [];
  return activeCat.value === null
    ? categories.value
    : categories.value.filter((c) => c.slug === activeCat.value);
});

function filtered(entries: DictEntry[]): DictEntry[] {
  const kw = keyword.value.trim().toLowerCase();
  if (!kw) return entries;
  return entries.filter(
    (e) =>
      e.title.toLowerCase().includes(kw) ||
      (e.otherTitle ?? '').toLowerCase().includes(kw) ||
      (e.keywords ?? []).some((k) => k.toLowerCase().includes(kw)) ||
      (e.aliases ?? []).some((a) => a.toLowerCase().includes(kw)) ||
      e.definition.toLowerCase().includes(kw),
  );
}

const matchCount = computed(() =>
  visibleCategories.value.reduce((n, c) => n + filtered(c.entries).length, 0),
);

onMounted(async () => {
  try {
    const res = await fetch('/glossary-dictionary.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { categories: DictCategory[] };
    categories.value = data.categories;
    ready.value = true;
  } catch (err) {
    error.value = `词典数据加载失败：${err instanceof Error ? err.message : err}`;
  }
});
</script>

<style scoped>
.glossary-dict {
  margin-top: 16px;
}

.dict-search-item {
  flex: 1 1 220px;
  max-width: 360px;
}

.dict-search {
  flex: 1;
  width: 100%;
}

.dict-search::placeholder {
  color: var(--vp-c-text-subtle);
}

.dict-cat-label {
  white-space: nowrap;
}

.dict-cats {
  flex: 1 1 auto;
}

.dict-section + .dict-section {
  border-top: 1px solid var(--vp-c-border);
}

.dict-section-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 0;
  padding: 10px 12px;
  color: var(--vp-c-text);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
}

.dict-count {
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  font-weight: 400;
}

.dict-table {
  min-width: 34rem;
}

.dict-table th:nth-child(1) {
  width: 26%;
}

.dict-table th:nth-child(2) {
  width: 18%;
}

.dict-title {
  color: var(--vp-c-text);
  font-weight: 500;
}

[vp-content] a.dict-title {
  color: var(--vp-c-text);
  text-decoration: none;
  transition: color 0.15s;
}

[vp-content] a.dict-title:hover {
  color: var(--c-link);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.dict-cell-title {
  vertical-align: top;
}

.dict-cell-other {
  color: var(--vp-c-text-subtle);
  vertical-align: top;
}

.dict-cell-def {
  color: var(--vp-c-text-mute);
  line-height: 1.6;
  vertical-align: top;
}

.dict-msg {
  margin: 0;
  padding: 16px 12px;
  color: var(--vp-c-text-subtle);
  font-size: 13px;
  line-height: 1.6;
}

.dict-msg-inline {
  padding: 12px;
}
</style>
