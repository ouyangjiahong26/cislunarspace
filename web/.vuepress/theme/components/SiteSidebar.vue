<template>
  <div class="rail-mask" :class="{ open: siteSidebarOpen }" @click="toggleSiteSidebar(false)" />
  <aside id="site-rail" class="site-rail" :class="{ open: siteSidebarOpen }">
    <nav class="rail-menu" :aria-label="t('主菜单', 'Main menu')">
      <h3>{{ t('导航', 'Navigation') }}</h3>
      <ul class="rail-list">
        <li>
          <a :href="path('/')" :aria-current="isHome ? 'page' : undefined">{{
            t('首页', 'Home')
          }}</a>
        </li>
        <li>
          <a :href="path('/ai-chat/')">{{ t('AI 问答', 'AI Q&A') }}</a>
        </li>
      </ul>

      <h3>{{ t('目录', 'Contents') }}</h3>
      <ul class="rail-tree">
        <li v-for="section in sections" :key="section.id">
          <a
            class="rail-section"
            :href="section.path"
            :aria-current="section.current ? 'page' : undefined"
            >{{ section.label }}</a
          >
          <RailTree v-if="section.active" :items="section.items" />
        </li>
        <li>
          <a
            class="rail-section"
            :href="path('/glossary/')"
            :aria-current="glossary.current ? 'page' : undefined"
            >{{ t('术语词典', 'Glossary') }}</a
          >
          <RailTree v-if="glossary.active" :items="glossary.items" />
        </li>
      </ul>

      <h3>{{ t('参与', 'Contribute') }}</h3>
      <ul class="rail-list">
        <li>
          <a :href="repoUrl" target="_blank" rel="noopener noreferrer">{{
            t('在 GitHub 查看', 'View on GitHub')
          }}</a>
        </li>
        <li>
          <a :href="issueUrl" target="_blank" rel="noopener noreferrer">{{
            t('报告问题', 'Report an issue')
          }}</a>
        </li>
      </ul>
    </nav>

    <PageToc />
  </aside>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { buildSectionNavigation, buildSiteNavigation } from '../navigation/page-navigation';
import PageToc from './PageToc.vue';
import RailTree from './RailTree.vue';
import { siteSidebarOpen, toggleSiteSidebar } from './site-sidebar-state';
import { SITE_REPO_URL } from '../data/site';
import { stripLocalePrefix } from '../../utils/locale';
import { useSiteI18n } from '../i18n';

const route = useRoute();
const { t, path, routeExists } = useSiteI18n();

const repoUrl = SITE_REPO_URL;
const issueUrl = `${SITE_REPO_URL}/issues/new/`;

const purePath = computed(() => stripLocalePrefix(route.path));
const sections = computed(() => buildSiteNavigation(route.path, undefined, routeExists));
const isHome = computed(() => purePath.value === '/');
const glossary = computed(() => {
  const active = purePath.value.startsWith('/glossary/');
  const nav = active ? buildSectionNavigation(route.path, undefined, undefined, routeExists) : null;
  return {
    current: purePath.value === '/glossary/',
    active,
    items: nav?.items ?? [],
  };
});

watch(
  () => route.path,
  () => toggleSiteSidebar(false),
);

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') toggleSiteSidebar(false);
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
});
</script>
