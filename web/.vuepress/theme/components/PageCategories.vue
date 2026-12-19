<template>
  <div v-if="crumbs.length" class="catlinks">
    <span class="catlinks-label">分类</span>
    <template v-for="(crumb, index) in crumbs" :key="crumb.path ?? crumb.label">
      <span v-if="index > 0" class="catlinks-sep" aria-hidden="true">/</span>
      <a v-if="crumb.path && index < crumbs.length - 1" :href="crumb.path">{{ crumb.label }}</a>
      <span v-else>{{ crumb.label }}</span>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePage, useRoute } from 'vuepress/client';
import { buildBreadcrumbs } from '../navigation/page-navigation';

const route = useRoute();
const page = usePage();

const crumbs = computed(() => {
  if (route.path === '/' || route.path.startsWith('/ai-chat') || route.path === '/404.html') {
    return [];
  }
  const pageTitle = ((page.value as { title?: string }).title || '').trim();
  return buildBreadcrumbs(route.path, pageTitle).slice(1);
});
</script>
