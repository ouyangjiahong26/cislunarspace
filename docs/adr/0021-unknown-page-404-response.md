# ADR 0021：不存在页面路径返回 404 状态与站点 404 页

状态：已接受
日期：2026-12-21
取代：ADR 0018 的全部决策
关联：GitHub issue #269、#270、#271、[ADR 0018](0018-unknown-page-redirect-home.md)

## 背景

ADR 0018 让边缘 vhost 拦截源站返回的页面 404 并跳转到首页，状态码为 302。上线后搜索控制台把大量未知路径归入网页会自动重定向，302 回首页也容易被判定为软 404，浪费抓取配额。同时静态源站的 `try_files $uri $uri.html $uri/ =404` 在命中目录时生成包含回源端口 8081 的绝对重定向地址，边缘原样回传，外网访问 `/glossary`、`/references` 等目录路径会落到内部地址并超时。边缘 vhost 还把 www 与主域写在同一个 443 server 中，www 子域名返回 200 与主域重复的内容。

## 决策

1. 静态源站 `cislunarspace-origin` 的 server 块设置 `absolute_redirect off`，目录缺少尾斜杠时返回相对路径的 301，不暴露回源地址与端口。
2. 静态源站 `cislunarspace-origin` 设置 `error_page 404 /404.html`，未知页面返回 404 状态码和 VuePress 构建的 `404.html`。该页面由 SEO 插件输出 `noindex,follow`，带有站点导航。
3. 边缘 vhost `cislunarspace-main` 的 `location /` 去掉 `proxy_intercept_errors` 与 `error_page 404` 跳转，404 响应和状态码原样透传。带扩展名的缺失资源与独立 location 的 404 继续保持原响应。
4. 边缘 vhost 的 80 server 同时处理主域与 `www.cislunarspace.cn` 的 http 跳转，443 server 为 `www.cislunarspace.cn` 单独设置 301 到 `https://cislunarspace.cn$request_uri`，保留路径与查询参数。主域 443 server 只声明 `cislunarspace.cn`。
5. `ai-chat` 与 `GLOSSARY` 页面统一为带尾斜杠的 permalink，旧的 `.html` 地址在边缘 vhost 精确匹配 301 到新地址，不带扩展名的旧地址由源站目录规则 301 到带斜杠地址。
6. 配置行为同步记录在 `docs/internal/develop.md` 的部署一节与 `deploy/nginx-seo-example.conf`。线上 vhost 改动前备份到 `/home/ubuntu/nginx-backups/`，通过 `nginx -t` 校验后 reload。
7. 有明确替代页面的旧地址用 301 指向规范地址：术语目录迁入子分类前的 `/glossary/dynamics/<slug>/`、重复词条合并前的路径，以及 `ai-chat` 与 `GLOSSARY` 的旧 `.html` 地址。映射由 `scripts/gen-legacy-redirects.mjs` 从 `deploy/legacy-redirects.json` 与词条目录生成到 `deploy/cislunarspace-legacy-redirects.conf`，边缘 vhost 用 `map $uri` 匹配。已删除且没有替代内容的栏目旧 URL（如 `/space-news/`）不做映射，按第 2 条返回 404。

本决策取代 ADR 0018 的全部决策。ADR 0005、ADR 0006 与 ADR 0017 中关于已删模块旧 URL 的处理仍以本决策为准，不再跳转首页。

## 已否决的替代做法

- 继续 302 回首页。搜索控制台会把这类 URL 记为网页会自动重定向，也容易形成软 404。
- 只在 404 页面里放前端脚本跳转。关闭 JavaScript 的读者与爬虫得到的结果不同。
- 在 CDN 或 WAF 层改写 Location。源站关闭绝对重定向即可解决问题，额外改写会增加配置分叉。
- 为已经迁移的词条保留旧路径的重复页面。旧路径用 301 指向新规范地址，避免产生新的重复内容。

## 后果

- 不存在的页面路径返回 404 状态码和站点 404 页面，搜索引擎会按 404 处理并在重新抓取后从索引中移除。
- 不带尾斜杠的目录地址直接 301 到公开的带斜杠地址，站内链接与外部旧链接可以正常访问。
- www 子域名统一 301 到主域，减少重复 URL。
- 旧栏目与已删除内容的 404 不再被改写为首页跳转，依赖 302 识别已删 URL 的监测会看到 404。
- 改动位于服务器 nginx 配置，仓库保留示例配置、ADR 与部署文档说明。
