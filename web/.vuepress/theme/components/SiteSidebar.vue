<template>
  <div class="rail-mask" :class="{ open: siteSidebarOpen }" @click="toggleSiteSidebar(false)" />
  <aside id="site-rail" class="site-rail" :class="{ open: siteSidebarOpen }">
    <nav class="rail-menu" aria-label="主菜单">
      <h3>导航</h3>
      <ul class="rail-list">
        <li>
          <a href="/" :aria-current="isHome ? 'page' : undefined">首页</a>
        </li>
        <li><a href="/ai-chat">AI 问答</a></li>
      </ul>

      <h3>目录</h3>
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
            href="/glossary/"
            :aria-current="glossary.current ? 'page' : undefined"
            >术语词典</a
          >
          <RailTree v-if="glossary.active" :items="glossary.items" />
        </li>
      </ul>

      <h3>参与</h3>
      <ul class="rail-list">
        <li>
          <a :href="repoUrl" target="_blank" rel="noopener noreferrer">在 GitHub 查看</a>
        </li>
        <li>
          <a :href="issueUrl" target="_blank" rel="noopener noreferrer">报告问题</a>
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

const route = useRoute();

const repoUrl = SITE_REPO_URL;
const issueUrl = `${SITE_REPO_URL}/issues/new/`;

const sections = computed(() => buildSiteNavigation(route.path));
const isHome = computed(() => route.path === '/');
const glossary = computed(() => {
  const active = route.path.startsWith('/glossary/');
  const nav = active ? buildSectionNavigation(route.path) : null;
  return {
    current: route.path === '/glossary/',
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
