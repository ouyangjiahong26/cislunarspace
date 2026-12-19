<template>
  <div class="references-root">
    <div v-if="loading" class="references-loading">正在加载参考文献…</div>
    <div v-else-if="error" class="references-error">
      {{ error }}
    </div>
    <ol v-else class="references-list board-card">
      <li
        v-for="(entry, key) in sortedEntries"
        :id="String(key)"
        :key="key"
        :class="['references-item', { 'cite-highlight': highlightedKey === key }]"
      >
        <span class="references-number">[{{ entry.number }}]</span>
        <span class="references-text">{{ entry.formatted }}</span>
      </li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from 'vue';

interface BibliographyEntry {
  number: number;
  formatted: string;
}

interface BibliographyData {
  entries: Record<string, BibliographyEntry>;
  citedBy: Record<string, string[]>;
}

const loading = ref(true);
const error = ref<string | null>(null);
const data = ref<BibliographyData | null>(null);
const highlightedKey = ref<string | null>(null);

const sortedEntries = computed(() => {
  if (!data.value) return {};
  const entries = data.value.entries;
  return Object.keys(entries)
    .sort((a, b) => entries[a].number - entries[b].number)
    .reduce(
      (acc, key) => {
        acc[key] = entries[key];
        return acc;
      },
      {} as Record<string, BibliographyEntry>,
    );
});

onMounted(async () => {
  try {
    const response = await fetch('/bibliography.json');
    if (!response.ok) throw new Error('Failed to load bibliography');
    data.value = await response.json();
  } catch {
    error.value = '参考文献数据加载失败。';
  } finally {
    loading.value = false;
  }

  await nextTick();

  // 处理锚点定位后的高亮。
  const hash = window.location.hash.slice(1);
  if (hash && data.value?.entries[hash]) {
    highlightedKey.value = hash;
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => {
      highlightedKey.value = null;
    }, 2000);
  }
});
</script>

<style scoped>
.references-root {
  max-width: 52rem;
  margin: 0 auto;
  padding: 8px 0;
}

.references-loading,
.references-error {
  padding: 24px 16px;
  color: var(--vp-c-text-subtle);
  font-size: 13px;
  text-align: center;
}

.references-error {
  color: var(--c-danger);
}

.references-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.references-item {
  display: flex;
  gap: 10px;
  margin: 0;
  padding: 8px 12px;
  border-bottom: 1px solid var(--vp-c-border);
  line-height: 1.7;
  transition:
    background-color 0.15s,
    border-color 0.15s;
}

.references-item:last-child {
  border-bottom: 0;
}

.references-item:hover {
  background: var(--surface-hover);
}

.references-number {
  flex-shrink: 0;
  min-width: 2.5rem;
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  line-height: 1.7;
}

.references-text {
  color: var(--vp-c-text);
  font-size: 14px;
  word-break: break-word;
}

/* 引用定位高亮：用信息色浅底标识当前定位到的文献。 */
.references-item.cite-highlight {
  background: var(--c-info-bg);
}
</style>
