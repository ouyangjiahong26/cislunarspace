<template>
  <nav
    v-if="visible"
    class="page-footer-nav"
    :class="{ 'is-adjacent': mode === 'adjacent' }"
    :aria-label="label"
  >
    <template v-if="mode === 'adjacent'">
      <a v-if="adjacent.previous" class="footer-nav-card" :href="adjacent.previous.path">
        <span>{{ t('上一篇', 'Previous') }}</span>
        <strong>{{ adjacent.previous.label }}</strong>
      </a>
      <span v-else></span>
      <a v-if="adjacent.next" class="footer-nav-card is-next" :href="adjacent.next.path">
        <span>{{ t('下一篇', 'Next') }}</span>
        <strong>{{ adjacent.next.label }}</strong>
      </a>
    </template>

    <div v-else class="footer-related">
      <p class="footer-related-title">{{ label }}</p>
      <div class="footer-related-grid">
        <a v-for="item in related" :key="item.path" :href="item.path">{{ item.label }}</a>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePage, useRoute } from 'vuepress/client';
import {
  buildAdjacentPages,
  buildRelatedPages,
  classifyPageTemplate,
} from '../navigation/page-navigation';
import type { PageData } from '../utils/types';
import { useSiteI18n } from '../i18n';
import { stripLocalePrefix } from '../../utils/locale';

const route = useRoute();
const page = usePage();
const { t, routeExists } = useSiteI18n();

const templateKind = computed(() =>
  classifyPageTemplate(route.path, (page.value as PageData).frontmatter ?? {}),
);
const adjacent = computed(() => buildAdjacentPages(route.path, undefined, routeExists));
const related = computed(() => buildRelatedPages(route.path, undefined, undefined, routeExists));
const mode = computed(() =>
  templateKind.value === 'long-article'
    ? 'adjacent'
    : templateKind.value === 'section-index'
      ? 'none'
      : 'related',
);
const label = computed(() =>
  templateKind.value === 'glossary-entry'
    ? t('术语相关内容', 'Related glossary entries')
    : templateKind.value === 'tool-page'
      ? t('相关工具与页面', 'Related tools and pages')
      : t('相邻页面', 'Adjacent pages'),
);
const visible = computed(() => {
  const pure = stripLocalePrefix(route.path);
  if (pure === '/' || pure.startsWith('/ai-chat')) return false;
  if (mode.value === 'adjacent') return Boolean(adjacent.value.previous || adjacent.value.next);
  if (mode.value === 'related') return related.value.length > 0;
  return false;
});
</script>

<style scoped>
.page-footer-nav {
  max-width: var(--content-width);
  margin: 24px auto 0;
  padding: 0 clamp(16px, 2.8vw, 32px);
}

.page-footer-nav.is-adjacent {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 10px;
}

.footer-nav-card,
[vp-content] a.footer-nav-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 10px 12px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-lg);
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  text-decoration: none;
  transition:
    border-color 0.15s,
    color 0.15s;
}

.footer-nav-card:hover,
[vp-content] a.footer-nav-card:hover {
  border-color: var(--vp-c-border-hard);
  text-decoration: none;
}

.footer-nav-card:focus-visible {
  outline: 2px solid var(--c-ring);
  outline-offset: 2px;
}

.footer-nav-card span {
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  line-height: 1.4;
}

.footer-nav-card strong {
  color: var(--vp-c-text);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}

.footer-related {
  padding: 12px 16px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-lg);
  background: var(--vp-c-bg);
}

.footer-related-title {
  margin: 0 0 8px;
  color: var(--vp-c-text-mute);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
}

.footer-related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: 6px 16px;
}

.footer-related-grid a,
[vp-content] .footer-related-grid a {
  color: var(--vp-c-text-mute);
  font-size: 13px;
  line-height: 1.5;
  text-decoration: none;
  transition: color 0.15s;
}

.footer-related-grid a:hover,
[vp-content] .footer-related-grid a:hover {
  color: var(--vp-c-text);
  text-decoration: none;
}

.footer-related-grid a:focus-visible {
  outline: 2px solid var(--c-ring);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

@media (max-width: 719px) {
  .page-footer-nav.is-adjacent {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
