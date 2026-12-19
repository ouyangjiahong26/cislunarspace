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
          <ul v-if="section.items.length" class="rail-children">
            <li v-for="item in section.items" :key="item.id">
              <a
                v-if="item.path"
                :href="item.path"
                :aria-current="item.current ? 'page' : undefined"
                >{{ item.label }}</a
              >
              <span v-else class="rail-group">{{ item.label }}</span>
              <ul v-if="section.active && item.children.length" class="rail-grandchildren">
                <li v-for="child in item.children" :key="child.id">
                  <a
                    v-if="child.path"
                    :href="child.path"
                    :aria-current="child.current ? 'page' : undefined"
                    >{{ child.label }}</a
                  >
                  <span v-else class="rail-group">{{ child.label }}</span>
                </li>
              </ul>
            </li>
          </ul>
        </li>
        <li>
          <a
            class="rail-section"
            href="/glossary/"
            :aria-current="glossary.current ? 'page' : undefined"
            >术语词典</a
          >
          <ul v-if="glossary.active && glossary.items.length" class="rail-children">
            <li v-for="item in glossary.items" :key="item.id">
              <a
                v-if="item.path"
                :href="item.path"
                :aria-current="item.current ? 'page' : undefined"
                >{{ item.label }}</a
              >
              <span v-else class="rail-group">{{ item.label }}</span>
            </li>
          </ul>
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
import { siteSidebarOpen, toggleSiteSidebar } from './site-sidebar-state';

const route = useRoute();

const repoUrl = 'https://github.com/ouyangjiahong26/cislunarspace';
const issueUrl = `${repoUrl}/issues/new`;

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
