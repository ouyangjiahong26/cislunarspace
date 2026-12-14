import { defineClientConfig } from '@vuepress/client';
import { useRouter } from 'vue-router';
import { usePage } from 'vuepress/client';
import { defineAsyncComponent, watch } from 'vue';
import './styles/index.scss';
import Layout from './layouts/Layout.vue';
import AiChatLayout from './layouts/AiChatLayout.vue';
import type { PageData } from './utils/types';
import { normalizePageMetadata } from '../utils/page-metadata';
import { updateOgMeta } from './composables/useOgMeta';
import { useScrollReveal } from './composables/useScrollReveal';

import { resolvers } from '@vuepress/client';

const asyncComponents = {
  AiChat: defineAsyncComponent(() => import('./components/AiChat.vue')),
  ReferencesList: defineAsyncComponent(() => import('./components/ReferencesList.vue')),
  GlossaryDict: defineAsyncComponent(() => import('./components/GlossaryDict.vue')),
  PublicationBoard: defineAsyncComponent(() => import('./components/PublicationBoard.vue')),
  SubscribeCard: defineAsyncComponent(() => import('./components/SubscribeCard.vue')),
  Cr3bpWasmDemo: defineAsyncComponent(() => import('./components/Cr3bpWasmDemo.vue')),
  PortalHome: defineAsyncComponent(() => import('./components/PortalHome.vue')),
};

// 覆写 @vuepress/client unstable resolvers（rc.30）：标签页标题统一
// 「页面名 - 地月空间入门指南」。页面名与站点名相同时（首页）只显示站点名。
const SITE_TITLE = '地月空间入门指南';
resolvers.resolvePageHeadTitle = (page, siteLocale) => {
  const pageTitle = typeof page.title === 'string' ? page.title.trim() : '';
  const siteTitle = (typeof siteLocale.title === 'string' && siteLocale.title.trim()) || SITE_TITLE;
  if (!pageTitle || pageTitle === siteTitle) return siteTitle;
  return `${pageTitle} - ${siteTitle}`;
};

export default defineClientConfig({
  layouts: {
    Layout,
    AiChatLayout,
  },
  enhance({ app }) {
    for (const [name, component] of Object.entries(asyncComponents)) {
      app.component(name, component);
    }
  },
  setup() {
    const router = useRouter();
    const page = usePage();

    // 看板等页面用 router.replace 同步筛选与页码到 URL：同路径且无锚点的
    // 导航保持滚动位置，否则 VuePress 默认 scrollBehavior 会拉回顶部
    const originalScrollBehavior = router.options.scrollBehavior;
    router.options.scrollBehavior = (to, from, savedPosition) => {
      if (!savedPosition && to.path === from.path && !to.hash) return false;
      return originalScrollBehavior ? originalScrollBehavior(to, from, savedPosition) : false;
    };

    useScrollReveal();

    function setupShare() {
      if (typeof window === 'undefined') return;
      const fm = (page.value as PageData).frontmatter || {};
      const link = window.location.href.split('#')[0];
      const metadata = normalizePageMetadata({
        path: router.currentRoute.value.path,
        frontmatter: fm,
        siteBaseUrl: window.location.origin,
        pageUrl: link,
        fallbackTitle: document.title,
        fallbackDescription:
          (document.querySelector('meta[name="description"]') as HTMLMetaElement)?.content || '',
      });
      updateOgMeta(metadata);
    }

    setupShare();

    watch(
      () => router.currentRoute.value.path,
      () => {
        setTimeout(() => setupShare(), 0);
      },
    );
  },
});
