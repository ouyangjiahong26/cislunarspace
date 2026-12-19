<template>
  <div v-if="visible" class="reading-nav-wrap">
    <details v-if="sectionNav && showSectionNav" class="reading-nav">
      <summary>{{ t('栏目内导航：', 'Section navigation: ') }}{{ sectionNav.label }}</summary>
      <SectionNavTree :items="sectionNav.items" />
    </details>

    <details v-if="headings.length" class="reading-toc">
      <summary>{{ t('本页目录', 'On this page') }} ({{ headings.length }})</summary>
      <ul class="reading-toc-list">
        <li
          v-for="heading in headings"
          :key="heading.id"
          :class="{ 'is-sub': heading.level === 3 }"
        >
          <a :href="'#' + heading.id">{{ heading.text }}</a>
        </li>
      </ul>
    </details>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { onContentUpdated, usePage, useRoute } from 'vuepress/client';
import SectionNavTree from './SectionNavTree.vue';
import { buildSectionNavigation, classifyPageTemplate } from '../navigation/page-navigation';
import type { PageData } from '../utils/types';
import { useSiteI18n } from '../i18n';
import { stripLocalePrefix } from '../../utils/locale';

interface InlineHeading {
  id: string;
  text: string;
  level: number;
}

const route = useRoute();
const page = usePage();
const { t, routeExists } = useSiteI18n();
const headings = ref<InlineHeading[]>([]);

const visible = computed(() => {
  const pure = stripLocalePrefix(route.path);
  return pure !== '/' && !pure.startsWith('/ai-chat') && pure !== '/404.html';
});
const templateKind = computed(() =>
  classifyPageTemplate(route.path, (page.value as PageData).frontmatter ?? {}),
);
const showSectionNav = computed(() =>
  ['long-article', 'section-index', 'glossary-entry'].includes(templateKind.value),
);
const sectionNav = computed(() =>
  buildSectionNavigation(route.path, undefined, undefined, routeExists),
);

function extractHeadings(): InlineHeading[] {
  const content =
    document.querySelector('[vp-content]') || document.querySelector('.theme-default-content');
  if (!content) return [];
  const result: InlineHeading[] = [];
  content.querySelectorAll('h2, h3').forEach((element) => {
    const id = element.getAttribute('id');
    const text = (element.textContent || '').replace(/^#\s*/, '').trim();
    if (id && text) {
      result.push({
        id,
        text,
        level: Number.parseInt(element.tagName.slice(1), 10),
      });
    }
  });
  return result;
}

function refreshHeadings(): void {
  headings.value = extractHeadings();
}

onMounted(() => {
  nextTick(refreshHeadings);
});

onContentUpdated((reason) => {
  if (reason !== 'beforeUnmount') setTimeout(refreshHeadings, 100);
});

watch(
  () => route.path,
  () => setTimeout(refreshHeadings, 150),
);

onBeforeUnmount(() => {
  headings.value = [];
});
</script>

<style scoped>
.reading-nav-wrap {
  max-width: var(--content-width);
  padding-top: 12px;
}

.reading-nav,
.reading-toc {
  display: none;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg-elv);
  font-size: 14px;
}

.reading-toc {
  margin-top: 8px;
}

.reading-nav summary,
.reading-toc summary {
  padding: 8px 12px;
  color: var(--vp-c-text);
  font-weight: 500;
  cursor: pointer;
}

.reading-nav[open] :deep(.reading-nav-list),
.reading-toc[open] .reading-toc-list {
  padding: 0 12px 10px;
}

.reading-nav :deep(.reading-nav-list) {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: 2px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.reading-nav :deep(.reading-nav-list.is-child) {
  display: block;
  margin-top: 2px;
  padding-inline-start: 10px;
  border-inline-start: 1px solid var(--vp-c-border);
}

.reading-nav :deep(.reading-nav-item) {
  min-width: 0;
  margin: 0;
  line-height: 1.5;
}

.reading-nav :deep(.reading-nav-item a),
.reading-nav :deep(.reading-nav-group) {
  display: block;
  padding: 3px 6px;
  border-radius: var(--radius-sm);
  color: var(--c-link);
  text-decoration: none;
  overflow-wrap: anywhere;
}

.reading-nav :deep(.reading-nav-item a:hover) {
  text-decoration: underline;
}

.reading-nav :deep(.reading-nav-item a[aria-current='page']) {
  color: var(--vp-c-text);
  font-weight: 700;
}

.reading-nav :deep(.reading-nav-group) {
  color: var(--vp-c-text-mute);
}

.reading-toc-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.reading-toc-list li {
  margin: 2px 0;
}

.reading-toc-list li.is-sub {
  padding-inline-start: 16px;
}

.reading-toc-list a {
  display: block;
  padding: 3px 6px;
  color: var(--c-link);
  text-decoration: none;
}

.reading-toc-list a:hover {
  text-decoration: underline;
}

/* 左侧目录栏在窄屏收成抽屉，栏目导航改在正文顶部折叠显示 */
@media (max-width: 1023px) {
  .reading-nav {
    display: block;
  }
}

/* 左侧目录放不下时，本页目录改在正文顶部折叠显示 */
@media (max-width: 1199px) {
  .reading-toc {
    display: block;
  }
}
</style>
