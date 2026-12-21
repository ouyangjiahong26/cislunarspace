import { defineUserConfig } from 'vuepress';
import { viteBundler } from '@vuepress/bundler-vite';
import { googleAnalyticsPlugin } from '@vuepress/plugin-google-analytics';
import { sitemapPlugin } from '@vuepress/plugin-sitemap';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import theme from './theme/index.js';
import navbar from './navbar.ts';
import { buildNavbar } from './taxonomy/adapters/navbar.ts';
import ogMetaPlugin from './og-meta-plugin.ts';
import seoPlugin from './seo-plugin.ts';
import { citePlugin, loadBibliography } from './cite-plugin.ts';
import { katexPlugin } from './katex-plugin.ts';
import { rawContentPlugin } from './raw-content-plugin.ts';
import { buildHeadScripts } from './head-scripts.ts';
import readingTemplatePlugin from './reading-template-plugin.ts';

const __configDir = path.dirname(fileURLToPath(import.meta.url));

// web/.env、web/.env.local（后者覆盖，便于本机覆写而无需改 .env）
dotenv.config({ path: path.resolve(__configDir, '../.env'), quiet: true });
dotenv.config({ path: path.resolve(__configDir, '../.env.local'), override: true, quiet: true });

const domain = 'https://cislunarspace.cn';

// sitemap 的 lastmod 取页面 frontmatter 中的 lastUpdated 或 date。
// 构建时间对全站页面相同，会让搜索引擎把每次部署都当成全站更新。
function sitemapLastmod(page: { frontmatter?: Record<string, unknown> }): string {
  const fm = page.frontmatter ?? {};
  const raw = fm.lastUpdated ?? fm.date;
  if (raw instanceof Date) {
    return Number.isNaN(raw.getTime()) ? '' : raw.toISOString();
  }
  if (typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}/.test(raw)) {
    const date = new Date(`${raw.slice(0, 10)}T00:00:00.000Z`);
    return Number.isNaN(date.getTime()) ? '' : date.toISOString();
  }
  return '';
}

if (!process.env.DEEPSEEK_API_KEY && process.env.NODE_ENV !== 'production') {
  console.warn(
    '[config] DEEPSEEK_API_KEY not set，本地 /api/ai 代理将无法请求 DeepSeek。请复制 web/.env.example 为 web/.env 并填入密钥。',
  );
}

export default defineUserConfig({
  lang: 'zh-CN',
  title: '地月空间入门指南',
  description:
    '面向中文读者的地月空间知识库，梳理地月空间定义、轨道力学、平动点轨道、探月工程与航天任务，提供术语词典、研究前沿与工具资源。',

  locales: {
    '/': {
      lang: 'zh-CN',
      title: '地月空间入门指南',
      description:
        '面向中文读者的地月空间知识库，梳理地月空间定义、轨道力学、平动点轨道、探月工程与航天任务，提供术语词典、研究前沿与工具资源。',
    },
    '/en/': {
      lang: 'en-US',
      title: 'Cislunar Space Guide',
      description:
        'A systematic guide to cislunar space science, orbital mechanics, libration point orbits, and lunar exploration, with a glossary, research frontiers, and tool resources.',
    },
  },

  // Exclude internal .vuepress/, helper files, and node_modules from site pages
  pagePatterns: ['**/*.md', '!**/_*.md', '!.vuepress/**/*.md', '!node_modules/**'],

  head: [
    // 站点图标：public/favicon.ico（浏览器与爬虫的默认探测路径）
    ['link', { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon' }],
    // 自托管 Noto Sans SC 可变子集：preload 让字体与关键 JS 并行拉取。
    // 实测（Lighthouse 模拟慢速网络）：有 preload LCP 2.1 s，无 preload
    // 因 font-display swap 的重绘把 LCP 推迟到 12.3 s。
    [
      'link',
      {
        rel: 'preload',
        href: '/fonts/NotoSansSC-Var.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: '',
      },
    ],
    [
      'link',
      { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.css' },
    ],
    ...buildHeadScripts(),
  ],

  // 站点页面 800+，默认 prefetch 会往每页 HTML 注入全站 chunk 的
  // <link rel="prefetch">（首页 799 个、合计约 8 到 10 MB）。出口带宽
  // 约 350 kbps 时浏览器空闲预取会占满链路、挤占真实导航请求，整站关闭。
  shouldPrefetch: false,

  bundler: viteBundler({
    viteOptions: {
      server: {
        watch: {
          // Avoid ENOSPC: exclude VuePress-generated dirs from Vite's file watcher
          ignored: [
            '**/.vuepress/dist/**',
            '**/.vuepress/.shard/**',
            '**/.vuepress/.cache/**',
            '**/.vuepress/.temp/**',
          ],
        },
        proxy: {
          '/api/ai': {
            target: 'https://api.deepseek.com',
            changeOrigin: true,
            rewrite: (p) => p.replace(/^\/api\/ai/, ''),
            configure: (proxy) => {
              proxy.on('proxyReq', (proxyReq) => {
                proxyReq.setHeader('Authorization', `Bearer ${process.env.DEEPSEEK_API_KEY || ''}`);
              });
            },
          },
        },
      },
    },
  }),

  markdown: {
    lineNumbers: true,
  },

  theme: theme({
    logo: '/logo.png',
    logoDark: '/logo-dark.png',
    navbar,
    sidebar: false,
    sidebarDepth: 0,
    lastUpdatedText: '最近更新',
    editLinkText: '完善页面',

    locales: {
      '/': {
        navbar,
        selectLanguageName: '简体中文',
        selectLanguageText: '语言',
        selectLanguageAriaLabel: '选择语言',
        lastUpdatedText: '最近更新',
        editLinkText: '完善页面',
      },
      '/en/': {
        navbar: buildNavbar(undefined, 'en'),
        selectLanguageName: 'English',
        selectLanguageText: 'Language',
        selectLanguageAriaLabel: 'Select language',
        lastUpdatedText: 'Last updated',
        editLinkText: 'Edit this page',
      },
    },

    repo: null,
    docsRepo: 'https://github.com/ouyangjiahong26/cislunarspace',
    docsBranch: 'master',
    docsDir: 'web',
    editLink: true,

    // theme-default 默认开启的 plugin-git 会为每个页面 spawn 一次 git log
    // （~2100 次/shard，在 FUSE 挂载的仓库上要 ~4 分钟），页脚“最近更新”
    // 和 Contributors 功能随之关闭，换取构建速度。
    plugins: {
      git: false,
    },
  }),

  plugins: [
    rawContentPlugin,
    {
      name: 'vuepress-plugin-cite',
      extendsMarkdown: (md) => {
        const bibPath = path.join(__configDir, 'public', 'bibliography.json');
        const bibData = loadBibliography(bibPath);
        citePlugin(md, { bibliographyData: bibData });
      },
    },
    katexPlugin,
    ogMetaPlugin,
    seoPlugin,
    googleAnalyticsPlugin({ id: 'G-0PLJ56MK80' }),
    sitemapPlugin({
      hostname: domain,
      changefreq: 'weekly',
      excludePaths: ['/GLOSSARY/', '/en/GLOSSARY/', '/404.html'],
      modifyTimeGetter: sitemapLastmod,
    }),
    readingTemplatePlugin,
  ],
});
