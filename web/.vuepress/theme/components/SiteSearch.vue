<template>
  <button
    type="button"
    class="site-search-trigger"
    :aria-label="t('搜索全站', 'Search site')"
    :aria-expanded="siteSearchOpen"
    aria-controls="site-search-dialog"
    @click="openSiteSearch"
  >
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
    <span class="site-search-label">{{
      t('搜索地月空间入门指南', 'Search Cislunar Space Guide')
    }}</span>
    <kbd>/</kbd>
  </button>

  <Teleport v-if="mounted" to="body">
    <div
      v-if="siteSearchOpen"
      class="site-search-overlay"
      @mousedown.self="closeSiteSearch"
      @keydown.esc="closeSiteSearch"
    >
      <section
        id="site-search-dialog"
        class="site-search-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-search-title"
      >
        <header class="site-search-header">
          <div>
            <p class="site-search-kicker">{{ t('全站搜索', 'Site search') }}</p>
            <h2 id="site-search-title">
              {{ t('搜索章节、术语与工具', 'Search sections, glossary, and tools') }}
            </h2>
          </div>
          <button
            type="button"
            class="site-search-close"
            :aria-label="t('关闭搜索', 'Close search')"
            @click="closeSiteSearch"
          >
            {{ t('关闭', 'Close') }}
          </button>
        </header>

        <div class="site-search-field">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref="inputEl"
            v-model="query"
            type="search"
            :placeholder="t('输入关键词，多个词用空格分隔', 'Enter keywords separated by spaces')"
            autocomplete="off"
            spellcheck="false"
            :aria-label="t('搜索全站', 'Search site')"
            @keydown.down.prevent="move(1)"
            @keydown.up.prevent="move(-1)"
            @keydown.enter.prevent="goActive"
          />
        </div>

        <p v-if="loading" class="site-search-state">
          {{ t('正在加载全站索引…', 'Loading site index…') }}
        </p>
        <p v-else-if="error" class="site-search-state">
          {{
            t(
              '搜索索引加载失败，请稍后重试。',
              'Failed to load the search index. Please try again later.',
            )
          }}
        </p>
        <p v-else-if="!query.trim()" class="site-search-state">
          {{
            t(
              '可搜索章节正文、术语定义、别名与关键词。按 Esc 关闭。',
              'Search section text, glossary definitions, aliases, and keywords. Press Esc to close.',
            )
          }}
        </p>
        <p v-else-if="results.length === 0" class="site-search-state">
          {{ t('没有匹配结果。', 'No matches found.') }}
        </p>

        <ul
          v-else
          class="site-search-results"
          role="listbox"
          :aria-label="t('搜索结果', 'Search results')"
        >
          <li v-for="(result, index) in results" :key="result.path">
            <a
              :href="result.path"
              class="site-search-result"
              :class="{ active: index === activeIndex }"
              role="option"
              :aria-selected="index === activeIndex"
              @mouseenter="activeIndex = index"
              @click.prevent="go(result.path)"
            >
              <span class="site-search-result-head">
                <strong>{{ result.title }}</strong>
                <span>{{ result.section }}</span>
              </span>
              <span v-if="result.snippet" class="site-search-result-snippet">
                {{ result.snippet }}
              </span>
            </a>
          </li>
        </ul>

        <footer class="site-search-footer">
          <span>{{ t('上下键选择', 'Arrow keys to select') }}</span>
          <span>{{ t('回车打开', 'Enter to open') }}</span>
          <span>{{ t('Esc 关闭', 'Esc to close') }}</span>
        </footer>
      </section>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vuepress/client';
import { searchSite, type SiteSearchEntry, type SiteSearchResult } from '../search/search-engine';
import { closeSiteSearch, openSiteSearch, siteSearchOpen } from '../search/site-search-state';
import { localeFromPath } from '../../utils/locale';
import { useSiteI18n } from '../i18n';

const route = useRoute();
const router = useRouter();
const { locale, t } = useSiteI18n();
const inputEl = ref<HTMLInputElement | null>(null);
const mounted = ref(false);
const query = ref('');
const entries = ref<SiteSearchEntry[]>([]);
const loading = ref(false);
const error = ref(false);
const activeIndex = ref(0);
let indexPromise: Promise<void> | null = null;
let previousOverflow = '';

const results = computed<SiteSearchResult[]>(() =>
  searchSite(
    entries.value.filter((entry) => localeFromPath(entry.path) === locale.value),
    query.value,
    8,
  ),
);

function loadIndex(): Promise<void> {
  if (entries.value.length > 0) return Promise.resolve();
  if (!indexPromise) {
    loading.value = true;
    error.value = false;
    indexPromise = fetch('/site-search-index.json')
      .then(async (response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = (await response.json()) as { entries?: SiteSearchEntry[] };
        entries.value = Array.isArray(data.entries) ? data.entries : [];
      })
      .catch(() => {
        error.value = true;
        indexPromise = null;
      })
      .finally(() => {
        loading.value = false;
      });
  }
  return indexPromise;
}

function move(delta: number): void {
  if (!results.value.length) return;
  activeIndex.value = (activeIndex.value + delta + results.value.length) % results.value.length;
}

function go(path: string): void {
  closeSiteSearch();
  router.push(path);
}

function goActive(): void {
  const result = results.value[activeIndex.value];
  if (result) go(result.path);
}

function onGlobalKeydown(event: KeyboardEvent): void {
  const target = event.target as HTMLElement | null;
  const editing =
    target?.tagName === 'INPUT' ||
    target?.tagName === 'TEXTAREA' ||
    target?.tagName === 'SELECT' ||
    target?.isContentEditable;

  if (
    ((event.key === '/' && !editing) ||
      ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) &&
    !event.altKey
  ) {
    event.preventDefault();
    openSiteSearch();
  }
}

watch(
  siteSearchOpen,
  async (open) => {
    if (open) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      void loadIndex();
      await nextTick();
      inputEl.value?.focus();
      inputEl.value?.select();
    } else {
      document.body.style.overflow = previousOverflow;
    }
  },
  { flush: 'post' },
);

watch(query, () => {
  activeIndex.value = 0;
});

watch(
  () => route.path,
  () => closeSiteSearch(),
);

onMounted(() => {
  mounted.value = true;
  window.addEventListener('keydown', onGlobalKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeydown);
  document.body.style.overflow = previousOverflow;
});
</script>

<style scoped>
.site-search-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 10vh 16px 16px;
  background: var(--backdrop);
}

.site-search-dialog {
  width: min(44rem, 100%);
  max-height: min(78vh, 48rem);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-xl);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text);
  box-shadow: var(--shadow-lg);
}

.site-search-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px 10px;
  border-bottom: 1px solid var(--vp-c-border);
}

.site-search-kicker {
  margin: 0;
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  line-height: 1.4;
}

.site-search-header h2 {
  margin: 2px 0 0;
  color: var(--vp-c-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.site-search-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-mute);
  font-family: inherit;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  transition:
    background-color 0.15s,
    color 0.15s,
    border-color 0.15s;
}

.site-search-close:hover {
  border-color: var(--vp-c-border-hard);
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text);
}

.site-search-close:focus-visible {
  outline: 2px solid var(--c-ring);
  outline-offset: 2px;
}

.site-search-field {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  margin: 10px 12px 6px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-subtle);
}

.site-search-field:focus-within {
  border-color: var(--c-ring);
}

.site-search-field svg {
  flex: none;
  width: 16px;
  height: 16px;
}

.site-search-field input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--vp-c-text);
  font: inherit;
  font-size: 13px;
  line-height: 1;
}

.site-search-field input::placeholder {
  color: var(--vp-c-text-subtle);
}

.site-search-state {
  margin: 0;
  padding: 14px 16px 18px;
  color: var(--vp-c-text-subtle);
  font-size: 13px;
  line-height: 1.6;
}

.site-search-results {
  list-style: none;
  margin: 0;
  padding: 4px;
  overflow-y: auto;
}

.site-search-result {
  display: block;
  padding: 8px 10px;
  border-radius: var(--radius-md);
  color: var(--vp-c-text);
  font-size: 13px;
  text-decoration: none;
  transition:
    background-color 0.15s,
    color 0.15s;
}

.site-search-result:hover,
.site-search-result.active {
  background: var(--vp-c-bg-elv);
  text-decoration: none;
}

.site-search-result:focus-visible {
  outline: 2px solid var(--c-ring);
  outline-offset: -2px;
}

.site-search-result-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.site-search-result-head strong {
  font-size: 13px;
  font-weight: 500;
}

.site-search-result-head span {
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  white-space: nowrap;
}

.site-search-result-snippet {
  display: block;
  margin-top: 2px;
  color: var(--vp-c-text-mute);
  font-size: 12px;
  line-height: 1.55;
}

.site-search-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 8px 12px;
  border-top: 1px solid var(--vp-c-border);
  color: var(--vp-c-text-subtle);
  font-size: 12px;
}

@media (max-width: 719px) {
  .site-search-overlay {
    padding: 4vh 12px 12px;
  }
}
</style>
