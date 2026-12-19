<template>
  <div v-if="show" class="copy-page-bottom">
    <button
      class="copy-page-btn btn secondary small"
      :class="{ copied: isCopied }"
      type="button"
      @click="copyPage"
    >
      <svg
        v-if="!isCopied"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"
        />
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
        <path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
      </svg>
      <span>{{ isCopied ? copiedText : copyText }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import { usePage } from 'vuepress/client';
import { stripFrontmatter } from '../utils/strip-frontmatter';
import { shouldShowCopyButton } from '../utils/copy-page';
import type { PageData } from '../utils/types';
import { useSiteI18n } from '../i18n';

const route = useRoute();
const page = usePage();
const isCopied = ref(false);
let timer: ReturnType<typeof setTimeout> | null = null;

const { t } = useSiteI18n();
const copyText = computed(() => t('复制页面', 'Copy page'));
const copiedText = computed(() => t('已复制', 'Copied'));

const show = computed(() => {
  const fm = (page.value as PageData).frontmatter || {};
  return shouldShowCopyButton(route.path, fm as Record<string, unknown>);
});

async function copyPage() {
  const fm = (page.value as PageData).frontmatter || {};
  const raw = fm.__rawContent || '';
  if (!raw) return;
  const md = stripFrontmatter(raw);
  if (!md) return;
  try {
    await navigator.clipboard.writeText(md);
    isCopied.value = true;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      isCopied.value = false;
    }, 2000);
  } catch {
    // 复制失败时静默返回，用户可以手动选中文本复制。
  }
}

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});
</script>

<style lang="scss">
.copy-page-bottom {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  box-sizing: border-box;
  max-width: var(--content-width);
  margin: 10px auto 16px;
  padding: 0 clamp(16px, 2.8vw, 32px);
}

.copy-page-btn svg {
  flex: none;
  width: 14px;
  height: 14px;
}

.copy-page-btn.copied {
  border-color: var(--c-success-border);
  background: var(--c-success-bg);
  color: var(--c-success);
}

.copy-page-btn.copied:hover {
  border-color: var(--c-success-border);
  background: var(--c-success-bg);
  color: var(--c-success);
}

.copy-page-btn:focus-visible {
  outline: 2px solid var(--c-ring);
  outline-offset: 2px;
}
</style>
