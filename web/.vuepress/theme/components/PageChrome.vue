<template>
  <div v-if="visible" class="page-chrome">
    <nav class="page-crumbs" aria-label="面包屑">
      <template v-for="(crumb, index) in crumbs" :key="crumb.path ?? crumb.label">
        <span v-if="index > 0" class="crumb-sep" aria-hidden="true">/</span>
        <a v-if="crumb.path && index < crumbs.length - 1" :href="crumb.path">{{ crumb.label }}</a>
        <span v-else class="crumb-current" aria-current="page">{{ crumb.label }}</span>
      </template>
    </nav>
    <p v-if="updated" class="page-meta">最近更新 {{ updated }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePage, useRoute } from 'vuepress/client';
import { buildBreadcrumbs } from '../navigation/page-navigation';

const route = useRoute();
const page = usePage();

const path = computed(() => route.path);
const visible = computed(
  () => path.value !== '/' && !path.value.startsWith('/ai-chat') && path.value !== '/404.html',
);
const pageTitle = computed(() => ((page.value as { title?: string }).title || '').trim());
const crumbs = computed(() => buildBreadcrumbs(path.value, pageTitle.value));
const updated = computed(() => {
  const fm = (page.value as { frontmatter?: Record<string, unknown> }).frontmatter ?? {};
  const value = fm.lastUpdated ?? fm.date;
  if (typeof value !== 'string' || !value) return '';
  const match = value.match(/^\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : value;
});
</script>
