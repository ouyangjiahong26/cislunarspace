<template>
  <div v-if="!loaded" class="assistant-loader">
    <button
      class="assistant-fab"
      type="button"
      :title="t('打开 AI 助手', 'Open AI assistant')"
      :aria-label="t('打开 AI 助手', 'Open AI assistant')"
      @click="load"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path
          d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10h16V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z"
        />
        <circle cx="9" cy="14" r="1" fill="currentColor" />
        <circle cx="15" cy="14" r="1" fill="currentColor" />
      </svg>
      <span class="assistant-fab-label">{{ t('AI 助手', 'AI Assistant') }}</span>
    </button>
  </div>
  <GlobalAiAssistant v-else :start-open="true" />
</template>

<script setup lang="ts">
import { defineAsyncComponent, ref } from 'vue';
import { useSiteI18n } from '../i18n';

const GlobalAiAssistant = defineAsyncComponent(() => import('./GlobalAiAssistant.vue'));
const loaded = ref(false);
const { t } = useSiteI18n();

function load(): void {
  loaded.value = true;
}
</script>

<style scoped>
.assistant-loader {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 90;
}

.assistant-fab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: auto;
  padding: 10px 16px;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  background: var(--vp-c-accent);
  color: var(--vp-c-accent-text);
  font-family: inherit;
  font-size: var(--font-ui);
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: var(--shadow-lg);
  transition:
    background-color 0.15s,
    color 0.15s,
    border-color 0.15s;
}

.assistant-fab:hover {
  background: var(--vp-c-accent-hover);
}

.assistant-fab:focus-visible {
  outline: 2px solid var(--c-ring);
  outline-offset: 2px;
}

.assistant-fab svg {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
}

@media (max-width: 720px) {
  .assistant-loader {
    right: 14px;
    bottom: calc(14px + env(safe-area-inset-bottom));
  }
}
</style>
