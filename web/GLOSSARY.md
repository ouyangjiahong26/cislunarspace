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
- `bibliography.ts`：从 `ref.bib` 生成全站参考文献表
- `publications.ts`：从 `ref.bib` 被正文引用的条目生成文献发表看板数据 `publications.json`（见根 GLOSSARY.md 文献发表看板词条）

### 门户首页（PortalHome）

站点的门户式首页组件，渲染栏目导航条、头条区、精选条目、按 section 与 group 分组的栏目带，以及右侧的学习路径、术语词典分类与工具箱。分组与条目从分类法派生，精选条目是人工维护的推荐列表。

### 页面面包屑（PageChrome）

文章页顶部的栏目路径与最近更新时间。栏目名按路径前缀在分类法的 section 节点中查找，术语词典、参考文献等非章节路径走兜底映射。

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

`npm run check` 三个检查器：

- `check-links.ts`：站内链接、图片与 `\cite` 引用键校验
- `check-glossary-frontmatter.ts`：词条 frontmatter 的 aliases / related 字段校验
- `check-glossary-index.ts`：术语词典分类索引页与首页分类条目数校验

### Deployment

Nginx 从 `/srv/www/cislunarspace/current` 伺服静态文件。`/api/ai/` 由边缘 vhost 转发到 WorkBuddy 网关，配置示例见 `deploy/nginx-ai-proxy.conf`。
