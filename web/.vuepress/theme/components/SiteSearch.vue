<template>
  <button
    type="button"
    class="site-search-trigger"
    aria-label="搜索全站"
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
    <span class="site-search-label">搜索</span>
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
            <p class="site-search-kicker">全站搜索</p>
            <h2 id="site-search-title">搜索章节、术语与工具</h2>
          </div>
          <button
            type="button"
            class="site-search-close"
            aria-label="关闭搜索"
            @click="closeSiteSearch"
          >
            关闭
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
            placeholder="输入关键词，多个词用空格分隔"
            autocomplete="off"
            spellcheck="false"
            aria-label="搜索全站"
            @keydown.down.prevent="move(1)"
            @keydown.up.prevent="move(-1)"
            @keydown.enter.prevent="goActive"
          />
        </div>

        <p v-if="loading" class="site-search-state">正在加载全站索引…</p>
        <p v-else-if="error" class="site-search-state">搜索索引加载失败，请稍后重试。</p>
        <p v-else-if="!query.trim()" class="site-search-state">
          可搜索章节正文、术语定义、别名与关键词。按 Esc 关闭。
        </p>
        <p v-else-if="results.length === 0" class="site-search-state">没有匹配结果。</p>

        <ul v-else class="site-search-results" role="listbox" aria-label="搜索结果">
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
          <span>↑ ↓ 选择</span>
          <span>Enter 打开</span>
          <span>Esc 关闭</span>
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

const route = useRoute();
const router = useRouter();
const inputEl = ref<HTMLInputElement | null>(null);
const mounted = ref(false);
const query = ref('');
const entries = ref<SiteSearchEntry[]>([]);
const loading = ref(false);
const error = ref(false);
const activeIndex = ref(0);
let indexPromise: Promise<void> | null = null;
let previousOverflow = '';

const results = computed<SiteSearchResult[]>(() => searchSite(entries.value, query.value, 8));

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
.site-search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 2rem;
  margin-inline-start: 0.6rem;
  padding: 0 0.55rem;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-mute);
  font: inherit;
  font-size: 0.82rem;
  line-height: 1;
  cursor: pointer;
  transition:
    color 0.2s var(--ease-smooth),
    border-color 0.2s var(--ease-smooth),
    background-color 0.2s var(--ease-smooth);
}

.site-search-trigger:hover {
  color: var(--vp-c-text);
  border-color: var(--vp-c-border-hard);
  background: var(--vp-c-bg-elv);
}

.site-search-trigger:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 2px;
}

.site-search-trigger kbd {
  padding: 0.1rem 0.3rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  color: var(--vp-c-text-subtle);
  font-family: inherit;
  font-size: 0.72rem;
}

.site-search-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 8vh 1rem 1rem;
  background: rgb(0 0 0 / 42%);
  backdrop-filter: blur(4px);
}

.site-search-dialog {
  width: min(44rem, 100%);
  max-height: min(78vh, 48rem);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-xl);
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  box-shadow: var(--shadow-xl);
}

.site-search-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.1rem 0.7rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.site-search-kicker {
  margin: 0;
  color: var(--vp-c-text-subtle);
  font-size: 0.76rem;
}

.site-search-header h2 {
  margin: 0.2rem 0 0;
  font-size: 1.05rem;
}

.site-search-close {
  border: none;
  background: transparent;
  color: var(--vp-c-text-mute);
  font: inherit;
  font-size: 0.82rem;
  cursor: pointer;
}

.site-search-close:hover {
  color: var(--vp-c-text);
}

.site-search-field {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin: 0.9rem 1rem 0.5rem;
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--vp-c-border-hard);
  border-radius: var(--radius-lg);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-mute);
}

.site-search-field:focus-within {
  border-color: var(--vp-c-accent);
  box-shadow: 0 0 0 2px var(--vp-c-accent-soft);
}

.site-search-field input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--vp-c-text);
  font: inherit;
  font-size: 1rem;
}

.site-search-state {
  margin: 0;
  padding: 1rem 1.1rem 1.4rem;
  color: var(--vp-c-text-mute);
  font-size: 0.9rem;
}

.site-search-results {
  list-style: none;
  margin: 0;
  padding: 0.4rem;
  overflow-y: auto;
}

.site-search-result {
  display: block;
  padding: 0.65rem 0.75rem;
  border-radius: var(--radius-md);
  color: var(--vp-c-text);
  text-decoration: none;
}

.site-search-result:hover,
.site-search-result.active {
  background: var(--vp-c-bg-elv);
}

.site-search-result-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.8rem;
}

.site-search-result-head strong {
  font-size: 0.94rem;
}

.site-search-result-head span {
  color: var(--vp-c-text-subtle);
  font-size: 0.76rem;
  white-space: nowrap;
}

.site-search-result-snippet {
  display: block;
  margin-top: 0.2rem;
  color: var(--vp-c-text-mute);
  font-size: 0.82rem;
  line-height: 1.55;
}

.site-search-footer {
  display: flex;
  gap: 1rem;
  padding: 0.6rem 1rem;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-subtle);
  font-size: 0.76rem;
}

@media (max-width: 719px) {
  .site-search-label,
  .site-search-trigger kbd {
    display: none;
  }

  .site-search-trigger {
    width: 2rem;
    justify-content: center;
    margin-inline-start: 0.3rem;
    padding: 0;
  }

  .site-search-overlay {
    padding: 4vh 0.75rem 0.75rem;
  }
}
</style>
