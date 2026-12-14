<template>
  <div v-if="visible" class="page-chrome">
    <nav class="page-crumbs" aria-label="面包屑">
      <a href="/">首页</a>
      <template v-if="sectionLabel">
        <span class="crumb-sep">/</span>
        <a :href="sectionPath">{{ sectionLabel }}</a>
      </template>
      <template v-if="pageTitle && pageTitle !== sectionLabel">
        <span class="crumb-sep">/</span>
        <span class="crumb-current">{{ pageTitle }}</span>
      </template>
    </nav>
    <p v-if="updated" class="page-meta">最近更新 {{ updated }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePage, useRoute } from 'vuepress/client';
import { taxonomy } from '../../taxonomy/index';

const route = useRoute();
const page = usePage();

const FALLBACK: Record<string, { label: string; path: string }> = {
  '/glossary/': { label: '术语词典', path: '/glossary/' },
  '/references/': { label: '参考文献', path: '/references/' },
  '/downloads/': { label: '下载', path: '/downloads/' },
};

const path = computed(() => route.path);
const visible = computed(() => path.value !== '/' && !path.value.startsWith('/ai-chat'));

const section = computed(() => {
  const fallback = Object.keys(FALLBACK).find((prefix) => path.value.startsWith(prefix));
  if (fallback) return { label: FALLBACK[fallback].label, path: FALLBACK[fallback].path };
  const hit = taxonomy
    .byKind('section', null)
    .find((node) => node.path && path.value.startsWith(node.path));
  return hit && hit.path ? { label: hit.label, path: hit.path } : null;
});

const sectionLabel = computed(() => section.value?.label ?? '');
const sectionPath = computed(() => section.value?.path ?? '/');
const pageTitle = computed(() => ((page.value as { title?: string }).title || '').trim());
const updated = computed(() => {
  const fm = (page.value as { frontmatter?: Record<string, unknown> }).frontmatter ?? {};
  const value = fm.lastUpdated ?? fm.date;
  if (typeof value !== 'string' || !value) return '';
  const match = value.match(/^\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : value;
});
</script>
