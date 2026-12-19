<template>
  <details v-if="reasoningText" class="chat-reasoning" :open="autoOpen">
    <summary class="chat-reasoning-summary">{{ title }}</summary>
    <div ref="bodyRef" class="chat-reasoning-body">{{ reasoningText }}</div>
  </details>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { isNearBottom } from './chat-reasoning';

/**
 * 思考过程展示，流式期间自动展开并贴底跟随滚动。
 * 正文开始后由父级把 autoOpen 置假让位折叠，用户仍可手动展开回看。
 * 颜色统一取自站点令牌，随主题属性切换。
 */
const props = defineProps<{
  reasoning: string;
  /** 流式期间是否自动展开。父级决定：正在加载且为本轮消息且正文未开始。 */
  autoOpen: boolean;
  title: string;
}>();

const bodyRef = ref<HTMLDivElement | null>(null);

const reasoningText = computed(() => String(props.reasoning ?? '').trim());

watch(
  () => props.reasoning,
  async () => {
    if (!props.autoOpen) return;
    const el = bodyRef.value;
    if (!el || !isNearBottom(el)) return;
    await nextTick();
    el.scrollTop = el.scrollHeight;
  },
);
</script>

<style scoped lang="scss">
.chat-reasoning {
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-mute);
  font-size: var(--font-meta);
  line-height: 1.6;
}

.chat-reasoning-summary {
  padding: 6px 10px;
  color: var(--vp-c-text);
  font-size: var(--font-micro);
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
  list-style: none;
}

.chat-reasoning-summary::-webkit-details-marker {
  display: none;
}

.chat-reasoning-body {
  max-height: min(14rem, 40vh);
  padding: 6px 10px 8px;
  overflow-y: auto;
  border-top: 1px solid var(--vp-c-border);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
</style>
