<template>
  <Layout class="has-rail">
    <template #navbar>
      <AppNavbar />
    </template>
    <template #sidebar>
      <SiteSidebar />
    </template>
    <template #page-top>
      <PageChrome />
      <ReadingNav />
    </template>
    <template #page-bottom>
      <PageCategories />
      <PageFooterNav />
      <Footer />
    </template>
  </Layout>
  <GlobalAiAssistantLoader />
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { usePage } from 'vuepress/client';
import Layout from '@vuepress/theme-default/dist/client/layouts/Layout.vue';
import AppNavbar from '../components/AppNavbar.vue';
import SiteSidebar from '../components/SiteSidebar.vue';
import Footer from '../components/Footer.vue';
import PageCategories from '../components/PageCategories.vue';
import PageFooterNav from '../components/PageFooterNav.vue';
import GlobalAiAssistantLoader from '../components/GlobalAiAssistantLoader.vue';
import PageChrome from '../components/PageChrome.vue';
import ReadingNav from '../components/ReadingNav.vue';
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
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-sm);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-subtle);
  cursor: pointer;
  opacity: 0;
  transition:
    opacity 0.15s,
    color 0.15s,
    background-color 0.15s,
    border-color 0.15s;
}

.math-block-wrapper:hover .math-copy-btn,
.math-copy-btn:focus-visible {
  opacity: 1;
}

.math-copy-btn:hover {
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text);
}

.math-copy-btn.copied {
  border-color: var(--c-success-border);
  background: var(--c-success-bg);
  color: var(--c-success);
}

@media (max-width: 768px) {
  .math-copy-btn {
    opacity: 1;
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

.katex-display .katex-base {
  flex-wrap: nowrap;
}
</style>
