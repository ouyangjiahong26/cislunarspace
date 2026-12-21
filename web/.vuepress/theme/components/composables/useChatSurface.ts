import { computed, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue';
import { ChatSession } from '../../chat/chat-session';
import { createChatStateMachine } from '../../utils/chat-state-machine';
import { createChatThemeController } from '../../utils/chat-theme-controller';
import { createChatUIManager } from '../../utils/chat-ui-manager';
import { createChatActions } from './useChatActions';
import { useChatHistory } from './useChatHistory';
import { useChatI18n } from './useChatI18n';
import { ensureKatex } from '../../utils/markdown-renderer';
import { filterCategoriesByLocale } from '../../chat/chat-data-utils';
import type { HierarchicalSiteIndex, NormalizedConfig } from '../../chat/chat-types';

const MAX_INPUT_LENGTH = 2000;

/**
 * useChatSurface: composable that owns AI Chat surface state.
 *
 * Bundles i18n, chat history, theme, UI state, the chat state machine,
 * and session construction so AiChat.vue focuses on rendering and event
 * wiring.
 */
export function useChatSurface(messagesContainer: Ref<HTMLDivElement | null>) {
  const { t, locale } = useChatI18n();

  const state = createChatStateMachine();
  const theme = createChatThemeController(ref(false));
  const ui = createChatUIManager();
  const inputTooLong = ref(false);

  const {
    chatHistory,
    activeChatIndex,
    saveCurrentChat: saveCurrentChatRaw,
    switchChat: switchChatRaw,
    deleteChat: deleteChatRaw,
    startNewChat: startNewChatRaw,
  } = useChatHistory(() => t('newChat'));

  const historyApi = {
    saveCurrentChat: saveCurrentChatRaw,
    switchChat: switchChatRaw,
    deleteChat: deleteChatRaw,
    startNewChat: startNewChatRaw,
    activeChatIndex,
  };
  const actions = createChatActions(state, ui, historyApi);

  const sendDeps = computed(() => ({
    t,
    createSession: (cfg: NormalizedConfig, siteIndex: HierarchicalSiteIndex) =>
      new ChatSession(cfg, filterCategoriesByLocale(siteIndex, locale.value), {
        locale: locale.value,
      }),
    onChunk: () => ui.scrollToBottom(messagesContainer.value, 'auto'),
    onComplete: () => {
      actions.saveCurrentChat();
      ui.scrollToBottom(messagesContainer.value);
    },
    saveCurrentChat: () => actions.saveCurrentChat(),
  }));

  async function sendMessage() {
    const text = ui.userInput.value.trim();
    if (!text) return;
    if (text.length > MAX_INPUT_LENGTH) {
      ui.userInput.value = text.slice(0, MAX_INPUT_LENGTH);
      inputTooLong.value = true;
      setTimeout(() => {
        inputTooLong.value = false;
      }, 3000);
      return;
    }
    ui.userInput.value = '';
    await state.sendMessage(text, sendDeps.value);
  }

  function sendSuggested(question: string) {
    if (state.isLoading.value) return;
    ui.userInput.value = question;
    sendMessage();
  }

  let onEscapeHandler: ((e: KeyboardEvent) => void) | null = null;

  onMounted(async () => {
    theme.loadTheme();
    ui.updateSuggestedQuestions(locale.value);
    // 后台加载 katex（消息公式渲染依赖）：不阻塞界面，就绪后消息自动重渲染。
    void ensureKatex();
    await state.loadConfig(t);
    onEscapeHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && ui.sidebarOpen.value) ui.sidebarOpen.value = false;
    };
    window.addEventListener('keydown', onEscapeHandler);
  });

  watch(theme.isDark, theme.applyTheme);
  watch(locale, () => ui.updateSuggestedQuestions(locale.value));

  onBeforeUnmount(() => {
    state.abortRequest();
    if (onEscapeHandler) {
      window.removeEventListener('keydown', onEscapeHandler);
      onEscapeHandler = null;
    }
  });

  return {
    t,
    locale,
    state,
    theme,
    ui,
    chatHistory,
    activeChatIndex,
    actions,
    sendMessage,
    sendSuggested,
    inputTooLong,
  };
}
