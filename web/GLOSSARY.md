---
title: GLOSSARY：Web（VuePress）
permalink: /GLOSSARY/
description: 站点工程词汇表，记录 VuePress 配置、主题、插件、生成器与构建部署相关术语。
keywords: 站点工程, VuePress, 主题, 插件, 生成器, 构建部署
lastUpdated: 2026-12-21
---

# GLOSSARY：Web（VuePress）

本文件记录 web 上下文域词汇：VuePress 配置、主题、插件与构建工具链。

## 词汇表

### VuePress

构建本知识库的静态站点生成器。VuePress 2 + Vue 3 + Vite。主配置见 `web/.vuepress/config.ts`。

### Theme

自定义主题，扩展自 `@vuepress/theme-default`，位于 `web/.vuepress/theme/`。通过 alias 覆盖 Layout.vue，并提供 AI Chat 布局。

### Taxonomy Module

统一分类法模块位于 `web/.vuepress/taxonomy/`，持有全部分类法数据并向每个站点表面提供类型化视图。见 [ADR-0001](https://github.com/ouyangjiahong26/cislunarspace/blob/master/docs/adr/0001-unified-taxonomy-module.md)。单语模型（`path: string | null`、`label: string`）见 [ADR-0006](https://github.com/ouyangjiahong26/cislunarspace/blob/master/docs/adr/0006-remove-english-site.md)。首页只渲染知识库的固定落地内容，不承载内部系统入口。

### Generators

`web/.vuepress/generators/` 的构建期生成器，产出 JSON 工件：

- `ai-chat.ts`：AI Chat 路由索引与上下文语料（单语）
- `glossary.ts`：词典工件（词条扫描结果与词典 JSON）
- `search-index.ts`：全站搜索索引 `site-search-index.json`，供导航栏搜索懒加载
- `bibliography.ts`：从 `ref.bib` 生成全站参考文献表
- `publications.ts`：从 `ref.bib` 被正文引用的条目生成文献发表看板数据 `publications.json`（见根 GLOSSARY.md 文献发表看板词条）

### 门户首页（PortalHome）

站点的门户式首页组件，渲染栏目导航条、全站搜索入口、头条区、醒目的建议学习顺序、精选条目、按 section 与 group 分组的栏目带，以及右侧的术语词典分类与工具箱。分组与条目从分类法派生，精选条目与建议学习顺序是人工维护的编辑数据。

### 全站搜索（SiteSearch）

挂在导航栏的全局搜索按钮与搜索弹层。`search-index.ts` 在构建期从全站 Markdown 生成 `site-search-index.json`，首次打开搜索时再拉取。查询按空白分词并要求每个词都命中，标题、关键词、标题层级与正文分别加权，结果给出正文摘要。门户首页的搜索入口调用同一弹层。

### 阅读导航（ReadingNav）

内容页顶部的栏目内导航与页内目录入口。栏目内导航从统一分类法派生，桌面端展开，窄屏默认收起为可展开控件。1436 px 以上使用固定右栏 `PageToc`，较窄屏幕使用 ReadingNav 内的折叠目录。

### 页面底部导航（PageFooterNav）

长文页的上一篇与下一篇，工具页的相关工具与页面，术语词条的相关分类入口。阅读顺序与分类关系从统一分类法派生，术语词条的分类来自术语词典分类。

### 页面模板（Page templates）

按长文、栏目索引、术语词条、工具页给页面外壳追加 `page-template-*` 类名，由 `reading-template-plugin.ts` 在构建期写入。分类规则在 `theme/navigation/page-navigation.ts`，模板决定正文宽度，并控制哪些页面显示栏目内导航、页内目录与底部导航。

### 页面面包屑（PageChrome）

文章页顶部的完整栏目路径与最近更新时间。路径从统一分类法的祖先链和术语词典分类派生，参考文献等非章节路径走兜底映射。

### Intakes

`web/.vuepress/intakes/` 的构建期数据采集：

- `glossary-intake.ts`：扫描词条 markdown
- `chat-index-intake.ts`：从分类法构建 AI chat 索引

### Content Families

两类内容：

1. 知识库章节：`web/what-is-cislunarspace/`、`web/cislunar-orbits/` 等
2. 词典：`web/glossary/`

`web/ai-chat.md` 是特殊表面，不属于内容族，由独立布局处理。

### Build Pipeline

`npm run build` 两步：

1. `generate.ts`（`npm run gen-artifacts`）：生成全部 JSON 工件
2. `vuepress build`：构建静态站点（入口 `build/build-cached.ts`，SSR 渲染带缓存与 worker 池）

### Checks

`npm run check` 四个检查器：

- `check-links.ts`：站内链接、图片与 `\cite` 引用键校验
- `check-glossary-frontmatter.ts`：词条 frontmatter 的 aliases / related 字段校验
- `check-glossary-index.ts`：术语词典分类索引页与首页分类条目数校验
- `check-glossary-depth.ts`：术语词条正文篇幅审计，列出过短词条并写报告到 `docs/audits/glossary-depth-report.md`；`npm run check` 以 `--fail-under 150` 运行它，中文词条正文低于 150 字时检查失败

### Deployment

Nginx 从 `/srv/www/cislunarspace/current` 伺服静态文件。`/api/ai/` 由边缘 vhost 转发到 WorkBuddy 网关，配置示例见 `deploy/nginx-ai-proxy.conf`。静态源站关闭绝对重定向并设置 `error_page 404 /404.html`，不存在的页面路径返回 404 状态码与站点 404 页面，边缘 vhost 不再拦截 404 做首页跳转。www 子域名 301 到主域，旧 `.html` 地址 301 到带尾斜杠的规范地址，配置示例见 `deploy/nginx-seo-example.conf`，背景见 [ADR 0021](https://github.com/ouyangjiahong26/cislunarspace/blob/master/docs/adr/0021-unknown-page-404-response.md)。
