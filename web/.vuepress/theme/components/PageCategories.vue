<template>
  <div v-if="crumbs.length" class="catlinks">
    <span class="catlinks-label">{{ t('分类', 'Categories') }}</span>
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
import { buildBreadcrumbs, classifyPageTemplate } from '../navigation/page-navigation';
import { useSiteI18n } from '../i18n';

const route = useRoute();
const page = usePage();
const { t, routeExists } = useSiteI18n();

const crumbs = computed(() => {
  const frontmatter = (page.value as { frontmatter?: Record<string, unknown> }).frontmatter ?? {};
  if (classifyPageTemplate(route.path, frontmatter) === 'special') return [];
  const pageTitle = ((page.value as { title?: string }).title || '').trim();
  return buildBreadcrumbs(route.path, pageTitle, undefined, undefined, routeExists).slice(1);
});
</script>
