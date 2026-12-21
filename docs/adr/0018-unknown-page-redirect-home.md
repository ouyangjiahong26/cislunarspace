# ADR 0018：不存在页面路径服务端跳转首页

状态：已被取代
日期：2026-12-15
被取代：ADR 0021（2026-12-21，不存在页面路径返回 404 状态与站点 404 页）
关联：GitHub issue #169、[ADR 0005](0005-remove-space-news-module.md)、[ADR 0006](0006-remove-english-site.md)、[ADR 0013](0013-remove-internal-portal.md)、[ADR 0017](0017-redesign-site-navigation-and-reading.md)

## 背景

主站对不存在的路径直接返回 nginx 默认 404 页，正文 146 字节，只有一行 404 Not Found。静态源站 `/etc/nginx/sites-enabled/cislunarspace-origin` 的 `location /` 使用 `try_files $uri $uri.html $uri/ =404`，边缘 vhost `cislunarspace-main` 把请求经雷池 WAF 转给源站，没有 error_page 或跳转配置。VuePress 构建产物里有 `404.html`，直接访问返回 200，但未知路径到不了这个文件。

站点删除新闻栏目与英文站并完成导航改版后，旧收藏、搜索引擎收录与外部引用会落到只有一行字的 nginx 404 页，页面没有可点击的入口。ADR 0005 与 ADR 0006 曾决定已删模块的旧 URL 直接 404，ADR 0017 写明旧网址兼容不作为验收条件。issue #169 提出把不存在的页面路径自动跳转到主站首页。

## 决策

1. 边缘 vhost `cislunarspace-main` 的 `location /` 对上游返回的 404 做服务端跳转，目标为 `https://cislunarspace.cn/`，状态码 302，丢弃原请求的查询参数。静态源站的 `try_files` 与 `=404` 不变。
2. 跳转只适用于 GET 与 HEAD 且路径最后一段不带扩展名的页面请求。带扩展名的静态资源缺失保持 404。独立 location 的响应不拦截，`/api/ai/` 与已配置的 `/webhook/*` 入口的上游 404 和 `/glossary-dictionary.json` 缺失时的 404 保持原样。隐藏路径的 deny 规则保持原响应。
3. `/space-news/`、`/en/` 等已删除栏目的旧路径随未知页面路径统一跳首页，不做逐条定向映射。本决策取代 ADR 0005、ADR 0006 与 ADR 0017 中旧 URL 直接 404 的约定，模块删除范围不变。
4. 该行为的配置位置与规则记录在 `docs/internal/develop.md` 的部署一节。线上 vhost 改动前按既有约定备份到 `/home/ubuntu/nginx-backups/`，通过 `nginx -t` 校验后 reload。

## 已否决的替代做法

- 301 永久重定向。不存在的路径以后可能成为真实页面，浏览器与搜索引擎会长期缓存 301，页面恢复后跳转仍生效。
- 修改 VuePress 的 404 页面。未知路径在 nginx 层就以 404 返回，到不了 `404.html`，改页面不改变实际响应。
- 前端脚本跳转。关闭 JavaScript 的读者与不执行脚本的爬虫会看到不同结果，与服务端行为不一致。
- 为旧栏目逐条映射。新闻内容已删除，英文站没有等价的保留页面，逐条维护目标路径成本高且缺少内容依据。

## 后果

- 不存在的页面路径返回 302 到首页，浏览器地址栏最终显示 `https://cislunarspace.cn/`。爬虫与关闭 JavaScript 的读者得到相同的跳转。
- 已删除的新闻与英文栏目旧链接不再返回 404，而是落到首页。依赖 404 识别已删 URL 的外部监测会看到 302 后跟 200。
- 缺失的静态资源与代理接口仍按原状态码返回，页面内资源加载失败不会被误判为整页跳转。
- 跳转逻辑位于服务器上的边缘 vhost，不在仓库版本控制内，仓库只保留行为文档与 ADR。
