<template>
  <div v-if="!loaded" class="assistant-loader">
    <button
      class="assistant-fab"
      type="button"
      title="打开 AI 助手"
      aria-label="打开 AI 助手"
      @click="load"
    >
      <svg
        width="22"
        height="22"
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
    </button>
  </div>
  <GlobalAiAssistant v-else :start-open="true" />
</template>

<script setup lang="ts">
import { defineAsyncComponent, ref } from 'vue';

const GlobalAiAssistant = defineAsyncComponent(() => import('./GlobalAiAssistant.vue'));
const loaded = ref(false);

function load(): void {
  loaded.value = true;
}
</script>

<style scoped>
.assistant-loader {
  position: fixed;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: 90;
}

.assistant-fab {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border: none;
  border-radius: 50%;
  background: var(--vp-c-accent);
  color: var(--vp-c-accent-text);
  cursor: pointer;
  box-shadow: var(--shadow-md);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.assistant-fab:hover {
  transform: translateY(-2px);
  background: var(--vp-c-accent-hover);
  box-shadow: var(--shadow-lg);
}

.assistant-fab:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 2px;
}
</style>
