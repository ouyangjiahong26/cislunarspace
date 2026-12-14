# ADR 0013：主站首页移出内部系统入口

状态：已接受
日期：2026-12-14
关联：[ADR 0001](0001-unified-taxonomy-module.md)、web/README.md、web/.vuepress/taxonomy/data.ts

## 背景

主站首页原本是「地月空间内部工作台」。分类法的 `portal` 子树提供「常用工作台」与「知识库」两组入口，前者列出 MinerU 文库、报销看板、e2m2e 文档、统一登录账户、WorkBuddy Manager、内部下载与 OpenAIR，导航栏另有「账户」链接指向统一登录。首页由 PortalIndex 组件渲染 `buildPortalIndex()` 的分组结果，卡片上直接显示目标地址。

这些入口对内提供服务，不属于知识库的业务范围。站点作为开源项目对外之后，公开页面上出现内部系统的名称、用途与地址，等于把内部系统的清单交给了任何访问者。整站此前还挂在 Casdoor 的 `auth_request` 后面，未登录请求一律 302 到 `accounts.cislunarspace.cn`，与「公开知识库」的定位也相悖。

## 决策

1. 首页改为知识库落地页：学习主线、查阅入口与开源协作说明，不含任何内部系统入口。
2. 删除 `portal` 子树（`PORTAL_ROOT_ID`、`portalRoot`、`portalChildren` 与 `flatTaxonomyNodes` 中的登记），同时删除 `buildPortalIndex` 适配器、其测试、PortalIndex 组件与主题里的组件注册。
3. 导航栏删除「账户」外部链接，GitHub 链接改指 `ouyangjiahong26/cislunarspace`。
4. 术语表删除「内部工作台（Portal）」条目，web 上下文的分类法说明同步去掉 portal 描述。
5. 主站公网入口去掉 Casdoor `auth_request`，静态知识库匿名可访问。Casdoor 应用保留，e2m2e 文档、MinerU 等其他站点仍用它登录。静态源站补 `$uri.html` 回退，让 `/ai-chat` 这类无扩展名的链接可直达。

## 后果

- 内部系统入口不再由本站承担，成员入口由维护者在其他渠道分发。
- 分类法的 order 区间只剩 navbar、wayfinding、glossary 三段，portal 的 30 000 至 39 999 段作废。
- 主站不再有登录态，访问记录只留在 nginx 与雷池 WAF 日志里。`cislunarspace-main` 应用不再被任何站点引用，可以在 Casdoor 后台停用或删除，停用只是清理，不影响本站。
