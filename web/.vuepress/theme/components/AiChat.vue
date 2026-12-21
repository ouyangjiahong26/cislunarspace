<template>
  <div class="ai-chat-root">
    <aside :class="['chat-sidebar', { 'sidebar-open': surface.ui.sidebarOpen.value }]">
      <div class="sidebar-header">
        <button
          class="sidebar-new-btn"
          :disabled="surface.state.isLoading.value"
          @click="surface.actions.startNewChat"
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
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>{{ surface.t('newChat') }}</span>
        </button>
      </div>
      <div class="sidebar-history">
        <div v-if="surface.chatHistory.value.length === 0" class="sidebar-empty">
          {{ surface.t('historySidebarEmpty') }}
        </div>
        <div
          v-for="(chat, idx) in surface.chatHistory.value"
          :key="idx"
          :class="['sidebar-item', { active: surface.activeChatIndex.value === idx }]"
          tabindex="0"
          role="button"
          :aria-label="chat.title"
          @click="surface.actions.switchChat(idx)"
          @keydown.enter="surface.actions.switchChat(idx)"
          @keydown.space.prevent="surface.actions.switchChat(idx)"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span class="sidebar-item-title">{{ chat.title || surface.t('chatFallbackTitle') }}</span>
          <button
            class="sidebar-item-delete"
            @click.stop="surface.actions.deleteChat(idx)"
            :title="surface.t('delete')"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
      <div class="sidebar-footer">
        <button
          class="sidebar-icon-btn"
          :title="surface.theme.isDark.value ? surface.t('lightMode') : surface.t('darkMode')"
          @click="surface.theme.toggleTheme"
        >
          <svg
            v-if="surface.theme.isDark.value"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          <svg
            v-else
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
      </div>
    </aside>

    <div
      v-if="surface.ui.sidebarOpen.value"
      class="sidebar-overlay"
      @click="surface.ui.sidebarOpen.value = false"
    ></div>

    <main class="chat-main">
      <header class="chat-header">
        <button
          class="header-menu-btn"
          :title="surface.t('menu')"
          @click="surface.ui.sidebarOpen.value = !surface.ui.sidebarOpen.value"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div class="chat-heading">
          <h1 class="header-title">
            <span
              v-if="surface.state.isLoading.value && surface.state.loadingPhase.value === 'router'"
              class="header-title-pulse"
            >
              <span class="header-title-spinner" aria-hidden="true"></span>
              <span>{{ surface.t('routerPhase') }}</span>
            </span>
            <span v-else>{{ surface.t('toolbarTitle') }}</span>
          </h1>
          <p class="header-desc">{{ surface.t('welcomeDesc') }}</p>
        </div>
        <div class="header-actions">
          <button class="header-icon-btn" :title="surface.t('goHome')" @click="goHome">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </button>
          <button
            class="header-icon-btn"
            :title="surface.theme.isDark.value ? surface.t('lightMode') : surface.t('darkMode')"
            @click="surface.theme.toggleTheme"
          >
            <svg
              v-if="surface.theme.isDark.value"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
            <svg
              v-else
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
          <button
            class="header-icon-btn"
            :disabled="surface.state.isLoading.value"
            :title="surface.t('newChat')"
            @click="surface.actions.startNewChat"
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
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </button>
        </div>
      </header>

      <div class="chat-card">
        <div ref="messagesContainer" class="chat-messages">
          <div v-if="surface.state.messages.value.length === 0" class="chat-welcome">
            <p class="welcome-eyebrow">{{ surface.t('welcomeEyebrow') }}</p>
            <h2 class="welcome-title">{{ surface.t('welcomeTitle') }}</h2>
            <div class="suggested-grid">
              <button
                v-for="(question, index) in surface.ui.suggestedQuestions.value"
                :key="index"
                class="suggested-card"
                :disabled="surface.state.isLoading.value"
                @click="surface.sendSuggested(question)"
              >
                <span class="suggested-card-text">{{ question }}</span>
              </button>
            </div>
          </div>

          <div
            v-for="(message, index) in surface.state.messages.value"
            :key="index"
            :class="[
              'chat-message',
              message.role === 'user' ? 'user-message' : 'assistant-message',
            ]"
          >
            <div
              class="message-row"
              :class="{ 'is-assistant-stack': message.role === 'assistant' }"
            >
              <div v-if="message.role === 'assistant'" class="message-avatar assistant-avatar">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10h16V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z"
                  />
                  <circle cx="9" cy="14" r="1" fill="currentColor" />
                  <circle cx="15" cy="14" r="1" fill="currentColor" />
                </svg>
              </div>
              <div v-if="message.role === 'assistant'" class="assistant-column">
                <div
                  v-if="message.processSteps && message.processSteps.length"
                  :class="[
                    'assistant-process',
                    {
                      'assistant-process--running':
                        hasRunningStep(message.processSteps) || isMessagePending(index),
                    },
                  ]"
                  aria-label="process"
                >
                  <div class="assistant-process-header">
                    <p class="assistant-process-title">{{ surface.t('processTitle') }}</p>
                    <span class="assistant-process-state" role="status">
                      {{
                        hasRunningStep(message.processSteps) || isMessagePending(index)
                          ? surface.t('processRunning')
                          : surface.t('processDone')
                      }}
                    </span>
                  </div>
                  <ol class="assistant-process-list">
                    <li
                      v-for="(ps, pi) in message.processSteps"
                      :key="pi"
                      :class="['process-step', 'process-step--' + (ps.status || 'done')]"
                    >
                      <span class="process-step-icon" aria-hidden="true">
                        <svg
                          v-if="ps.status !== 'running'"
                          width="12"
                          height="12"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2.4"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <polyline points="4.5 10.5 8.5 14.5 15.5 6.5" />
                        </svg>
                        <span v-else class="process-step-spinner"></span>
                      </span>
                      <div class="process-step-main">
                        <span class="process-step-text">{{ ps.label }}</span>
                        <span v-if="ps.detail" class="process-step-detail">{{ ps.detail }}</span>
                      </div>
                    </li>
                  </ol>
                </div>
                <ChatReasoning
                  :reasoning="message.reasoning || ''"
                  :auto-open="
                    surface.state.isLoading.value &&
                    index === surface.state.messages.value.length - 1 &&
                    !surface.ui.getMessageText(
                      message,
                      index,
                      surface.state.messages.value,
                      surface.state.isLoading.value,
                    )
                  "
                  :title="surface.t('reasoningTitle')"
                />
                <div
                  v-if="
                    !(
                      surface.state.isLoading.value &&
                      index === surface.state.messages.value.length - 1 &&
                      !message.content &&
                      !message.reasoning
                    )
                  "
                  class="message-content assistant-content"
                >
                  <div
                    v-html="
                      surface.ui.renderMessageHtml(
                        message,
                        index,
                        surface.state.messages.value,
                        surface.state.isLoading.value,
                      )
                    "
                  ></div>
                  <div
                    v-if="
                      surface.state.isLoading.value &&
                      message.role === 'assistant' &&
                      message.reasoning &&
                      !message.content &&
                      index === surface.state.messages.value.length - 1
                    "
                    class="typing-dots typing-dots--after-reasoning"
                    role="status"
                    :aria-label="surface.t('answerStarting')"
                  >
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>
              <div v-else class="message-content user-content">
                {{
                  surface.ui.getMessageText(
                    message,
                    index,
                    surface.state.messages.value,
                    surface.state.isLoading.value,
                  )
                }}
              </div>
              <div v-if="message.role === 'user'" class="message-avatar user-avatar">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div class="chat-input-wrapper">
          <div class="chat-input-box">
            <textarea
              v-model="surface.ui.userInput.value"
              :placeholder="surface.t('inputPlaceholder')"
              :aria-label="surface.t('inputPlaceholder')"
              :disabled="surface.state.isLoading.value || !surface.state.config.value"
              rows="1"
              class="chat-textarea"
              @keydown.enter.exact.prevent="surface.sendMessage"
            ></textarea>
            <button
              class="send-btn"
              :disabled="
                surface.state.isLoading.value ||
                !surface.ui.userInput.value.trim() ||
                !surface.state.config.value
              "
              :title="surface.t('send')"
              @click="surface.sendMessage"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
          <p class="input-hint">{{ surface.t('disclaimer') }}</p>
          <p v-if="surface.inputTooLong.value" class="input-too-long">
            {{ surface.t('truncatedHint') }}
          </p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { withBase } from '@vuepress/client';
import { useChatSurface } from './composables/useChatSurface';
import { useDocumentThemeSync } from '../composables/useDocumentThemeSync';
import { useSiteI18n } from '../i18n';
import ChatReasoning from './ChatReasoning.vue';

const messagesContainer = ref<HTMLDivElement | null>(null);
const surface = useChatSurface(messagesContainer);

const router = useRouter();
const { path } = useSiteI18n();

function hasRunningStep(steps: Array<{ status?: string }> = []) {
  return steps.some((step) => step.status === 'running');
}

function isMessagePending(index: number) {
  return surface.state.isLoading.value && index === surface.state.messages.value.length - 1;
}

function goHome() {
  router.push(withBase(path('/')));
}

// 聊天页使用独立明暗开关，同步到文档根让站点令牌跟随切换，离开时恢复站点主题
useDocumentThemeSync(surface.theme.isDark);
</script>

<style scoped lang="scss">
@use '../styles/ai-chat';
</style>
