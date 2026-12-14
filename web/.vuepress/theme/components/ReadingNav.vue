<template>
  <div v-if="visible" class="reading-nav-wrap">
    <template v-if="sectionNav && showSectionNav">
      <nav class="reading-nav reading-nav-desktop" aria-label="栏目内导航">
        <div class="reading-nav-head">
          <span>本栏目</span>
          <a :href="sectionNav.path">{{ sectionNav.label }}</a>
        </div>
        <SectionNavTree :items="sectionNav.items" />
      </nav>

      <details class="reading-nav reading-nav-mobile">
        <summary>栏目内导航：{{ sectionNav.label }}</summary>
        <SectionNavTree :items="sectionNav.items" />
      </details>
    </template>

    <details v-if="headings.length" class="reading-toc-mobile">
      <summary>本页目录（{{ headings.length }}）</summary>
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

interface InlineHeading {
  id: string;
  text: string;
  level: number;
}

const route = useRoute();
const page = usePage();
const headings = ref<InlineHeading[]>([]);

const visible = computed(
  () => route.path !== '/' && !route.path.startsWith('/ai-chat') && route.path !== '/404.html',
);
const templateKind = computed(() =>
  classifyPageTemplate(route.path, (page.value as PageData).frontmatter ?? {}),
);
const showSectionNav = computed(() =>
  ['long-article', 'section-index', 'glossary-entry'].includes(templateKind.value),
);
const sectionNav = computed(() => buildSectionNavigation(route.path));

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
  margin: 0 auto;
  padding: 0.8rem clamp(1rem, 2.8vw, 2.5rem) 0;
}

.reading-nav {
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  font-size: 0.82rem;
}

.reading-nav-desktop {
  display: grid;
  grid-template-columns: 10.5rem minmax(0, 1fr);
  gap: 0.9rem 1.2rem;
  max-height: 18rem;
  overflow: auto;
  padding: 0.75rem 0.9rem;
  border-radius: var(--radius-lg);
}

.reading-nav-head {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding-inline-end: 0.8rem;
  border-inline-end: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-subtle);
}

.reading-nav-head span {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
}

.reading-nav-head a {
  color: var(--vp-c-text);
  font-family: var(--font-serif);
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
}

.reading-nav-head a:hover {
  color: var(--vp-c-accent);
}

.reading-nav :deep(.reading-nav-list) {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10.5rem, 1fr));
  gap: 0.2rem 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.reading-nav :deep(.reading-nav-list.is-child) {
  display: block;
  margin-top: 0.18rem;
  padding-inline-start: 0.75rem;
  border-inline-start: 1px solid var(--vp-c-divider);
}

.reading-nav :deep(.reading-nav-item) {
  min-width: 0;
  margin: 0;
  line-height: 1.55;
}

.reading-nav :deep(.reading-nav-item a),
.reading-nav :deep(.reading-nav-group) {
  display: block;
  padding: 0.15rem 0.25rem;
  color: var(--vp-c-text-mute);
  text-decoration: none;
  overflow-wrap: anywhere;
}

.reading-nav :deep(.reading-nav-item a:hover) {
  color: var(--vp-c-text);
  background: var(--vp-c-bg-alt);
}

.reading-nav :deep(.reading-nav-item a[aria-current='page']) {
  color: var(--vp-c-text);
  font-weight: 700;
  background: var(--vp-c-bg-alt);
}

.reading-nav :deep(.reading-nav-group) {
  color: var(--vp-c-text-subtle);
  font-weight: 600;
}

.reading-nav-mobile,
.reading-toc-mobile {
  display: none;
  border-radius: var(--radius-lg);
}

.reading-nav-mobile summary,
.reading-toc-mobile summary {
  padding: 0.55rem 0.75rem;
  color: var(--vp-c-text);
  font-weight: 600;
  cursor: pointer;
}

.reading-nav-mobile[open] :deep(.reading-nav-list),
.reading-toc-mobile[open] .reading-toc-list {
  padding: 0.2rem 0.75rem 0.75rem;
}

.reading-nav-mobile {
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  font-size: 0.85rem;
}

.reading-toc-mobile {
  margin-top: 0.5rem;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
}

.reading-toc-list {
  margin: 0;
  list-style: none;
}

.reading-toc-list li {
  margin: 0.25rem 0;
}

.reading-toc-list li.is-sub {
  padding-inline-start: 0.9rem;
}

.reading-toc-list a {
  color: var(--vp-c-text-mute);
  text-decoration: none;
}

.reading-toc-list a:hover {
  color: var(--vp-c-text);
}

@media (max-width: 1023px) {
  .reading-nav-desktop {
    display: none;
  }

  .reading-nav-mobile {
    display: block;
  }
}

@media (max-width: 1435px) {
  .reading-toc-mobile {
    display: block;
  }
}
</style>
