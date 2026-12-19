<template>
  <header v-if="visible" class="page-titlebar">
    <h1 class="first-heading">{{ title }}</h1>
    <nav class="page-tabs" :aria-label="t('页面工具', 'Page tools')">
      <div class="page-tabs-left">
        <a class="page-tab is-current" :href="path" aria-current="page">{{ t('页面', 'Page') }}</a>
        <a class="page-tab" :href="issueUrl" target="_blank" rel="noopener noreferrer">{{
          t('报告问题', 'Report an issue')
        }}</a>
      </div>
      <div class="page-tabs-right">
        <span class="page-tab is-current" aria-current="page">{{ t('阅读', 'Read') }}</span>
        <a
          v-if="editLink"
          class="page-tab"
          :href="editLink.link"
          target="_blank"
          rel="noopener noreferrer"
          >{{ editLink.text }}</a
        >
        <CopyPageButton />
      </div>
    </nav>
    <p class="site-sub">
      {{
        t(
          '地月空间入门指南，开放的中文知识库',
          'Cislunar Space Guide, an open cislunar space knowledge base',
        )
      }}
    </p>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePage, useRoute } from 'vuepress/client';
import { useEditLink } from '@theme/useEditLink';
import CopyPageButton from './CopyPageButton.vue';
import { SITE_REPO_URL } from '../data/site';
import { classifyPageTemplate } from '../navigation/page-navigation';
import { useSiteI18n } from '../i18n';

const route = useRoute();
const page = usePage();
const editLink = useEditLink();
const { t } = useSiteI18n();

const path = computed(() => route.path);
const visible = computed(
  () =>
    classifyPageTemplate(
      route.path,
      (page.value as { frontmatter?: Record<string, unknown> }).frontmatter,
    ) !== 'special',
);
const title = computed(() => ((page.value as { title?: string }).title || '').trim());
const issueUrl = computed(
  () =>
    `${SITE_REPO_URL}/issues/new?title=${encodeURIComponent(
      `${t('反馈：', 'Feedback: ')}${title.value}`,
    )}`,
);
</script>
