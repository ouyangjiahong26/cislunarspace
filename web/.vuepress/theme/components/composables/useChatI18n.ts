import { useSiteLocale } from '../../i18n/locale';

interface ChatString {
  zh: string;
  en: string;
}

const strings: Record<string, ChatString> = {
  toolbarTitle: { zh: 'AI 问答', en: 'AI Q&A' },
  newChat: { zh: '新对话', en: 'New chat' },
  welcomeEyebrow: { zh: '地月空间入门指南', en: 'Cislunar Space Guide' },
  welcomeTitle: { zh: '地月空间 AI 助手', en: 'Cislunar Space AI Assistant' },
  welcomeDesc: {
    zh: '将先在全站页面中定位相关条目，再基于正文节选与站点索引组织回答',
    en: 'The assistant first finds relevant pages across the site, then answers from page excerpts and the site index',
  },
  inputPlaceholder: { zh: '输入你的问题...', en: 'Ask your question...' },
  send: { zh: '发送', en: 'Send' },
  routerPhase: { zh: '正在匹配全站相关页面…', en: 'Matching relevant pages across the site…' },
  processTitle: { zh: '处理过程', en: 'Process' },
  processRunning: { zh: '处理中', en: 'Running' },
  processDone: { zh: '已完成', en: 'Done' },
  reasoningTitle: { zh: '思考过程', en: 'Reasoning' },
  answerStarting: { zh: '开始输出回答', en: 'Starting answer' },
  stepNav: { zh: '全站导览，匹配相关页面', en: 'Site navigation: matching relevant pages' },
  stepExcerpt: {
    zh: '载入相关页面正文节选',
    en: 'Loading excerpts from relevant pages',
  },
  stepAnswer: { zh: '整理并输出回答', en: 'Composing the answer' },
  stepAnswerAlone: {
    zh: '正在请求模型并生成回答',
    en: 'Requesting the model and generating the answer',
  },
  noStrongMatch: {
    zh: '未在地图中精确定位，将结合全站索引回答',
    en: 'No exact match in the site map; answering with the full site index',
  },
  configError: {
    zh: 'AI 配置加载失败，请检查 /ai-chat-config.json。',
    en: 'Failed to load AI configuration. Check /ai-chat-config.json.',
  },
  emptyReply: { zh: '抱歉，未获取到有效回复。', en: 'Sorry, no valid reply was received.' },
  networkError: {
    zh: '请求失败，请检查网络或服务器代理配置。',
    en: 'Request failed. Check the network or server proxy settings.',
  },
  assistantTitle: { zh: 'AI 助手', en: 'AI Assistant' },
  assistantFab: { zh: 'AI 助手', en: 'AI Assistant' },
  assistantSubtitle: { zh: '结合本站内容回答', en: 'Answers from this site' },
  assistantWelcome: {
    zh: '有什么想问的？我会结合本站内容为你解答。',
    en: 'What would you like to know? I will answer using this site.',
  },
  openAssistant: { zh: '打开 AI 助手', en: 'Open AI assistant' },
  closeAssistant: { zh: '关闭 AI 助手', en: 'Close AI assistant' },
  readingLabel: { zh: '正在阅读', en: 'Reading' },
  historyToggle: { zh: '历史会话', en: 'Chat history' },
  historyEmpty: { zh: '暂无历史会话', en: 'No chat history' },
  historySidebarEmpty: { zh: '暂无对话记录', en: 'No conversations yet' },
  chatFallbackTitle: { zh: '对话', en: 'Conversation' },
  delete: { zh: '删除', en: 'Delete' },
  lightMode: { zh: '浅色模式', en: 'Light mode' },
  darkMode: { zh: '深色模式', en: 'Dark mode' },
  menu: { zh: '菜单', en: 'Menu' },
  goHome: { zh: '返回主页', en: 'Back to home' },
  disclaimer: {
    zh: 'AI 可能产生不准确的信息，按 Enter 发送',
    en: 'AI may produce inaccurate information. Press Enter to send',
  },
  truncatedHint: {
    zh: '消息已截断至 2000 字符。',
    en: 'Message truncated to 2000 characters.',
  },
};

export function useChatI18n() {
  const locale = useSiteLocale();
  function t(key: string): string {
    const entry = strings[key];
    if (!entry) return key;
    return locale.value === 'en' ? entry.en : entry.zh;
  }

  return { t, locale };
}
