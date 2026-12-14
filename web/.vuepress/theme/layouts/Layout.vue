<template>
  <Layout>
    <template #navbar-after>
      <SiteSearch />
    </template>
    <template #page-top>
      <PageChrome />
      <ReadingNav />
    </template>
    <template #page-bottom>
      <PageFooterNav />
      <CopyPageButton />
      <Footer />
    </template>
  </Layout>
  <PageToc />
  <GlobalAiAssistantLoader />
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { usePage } from 'vuepress/client';
import Layout from '@vuepress/theme-default/dist/client/layouts/Layout.vue';
import Footer from '../components/Footer.vue';
import PageToc from '../components/PageToc.vue';
import CopyPageButton from '../components/CopyPageButton.vue';
import GlobalAiAssistantLoader from '../components/GlobalAiAssistantLoader.vue';
import PageChrome from '../components/PageChrome.vue';
import SiteSearch from '../components/SiteSearch.vue';
import ReadingNav from '../components/ReadingNav.vue';
import PageFooterNav from '../components/PageFooterNav.vue';
import { setupMathCopy, teardownMathCopy } from '../composables/useMathCopy';
import {
  enhanceContentTables,
  setupTableToolbar,
  startTableEnhanceObserver,
  teardownTableToolbar,
} from '../composables/useTableEnhance';

const route = useRoute();
const page = usePage();

function runTableEnhance() {
  const run = () => {
    enhanceContentTables();
  };
  nextTick(() => {
    requestAnimationFrame(run);
  });
  // 与 MutationObserver 互补：<Content> 偶发晚于本帧
  setTimeout(run, 0);
  setTimeout(run, 160);
}

onMounted(() => {
  setupMathCopy();
  setupTableToolbar();
  startTableEnhanceObserver();
  runTableEnhance();
});

watch(
  () => route.path,
  () => {
    runTableEnhance();
  },
);

watch(
  () => (page.value as { path?: string } | null)?.path,
  () => {
    runTableEnhance();
  },
  { flush: 'post' },
);

onBeforeUnmount(() => {
  teardownMathCopy();
  teardownTableToolbar();
});
</script>

<style lang="scss">
/* ---- 页面切换淡入 ---- */
.page {
  animation: pageFadeIn 0.35s var(--ease-smooth);
}

@keyframes pageFadeIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

<style lang="scss">
.math-block-wrapper {
  position: relative;
}

.math-copy-btn {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--c-text-lighter);
  cursor: pointer;
  opacity: 0;
  transition:
    opacity 0.25s var(--ease-smooth),
    color 0.25s var(--ease-smooth),
    background 0.25s var(--ease-smooth),
    transform 0.2s var(--ease-smooth);
}

.math-block-wrapper:hover .math-copy-btn {
  opacity: 1;
}

.math-copy-btn:hover {
  background: var(--c-bg-light);
  color: var(--c-text);
}

.math-copy-btn.copied {
  color: var(--c-brand);
  transform: translateY(-50%) scale(1.1);
}

@media (max-width: 768px) {
  .math-copy-btn {
    opacity: 0.4;
  }
}

.katex-block {
  overflow-x: auto;
  overflow-y: hidden;
  padding: 0.5rem 0;
  margin: 1rem 0;
  text-align: center;
}

.katex-block > .katex-display {
  margin: 0;
}

.katex-display > .katex {
  white-space: nowrap;
  overflow-x: visible;
}

.katex-display {
  overflow-x: auto;
  overflow-y: hidden;
}

.katex-display .base {
  flex-wrap: nowrap;
}
</style>
