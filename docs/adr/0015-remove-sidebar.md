# ADR 0015：移除站点侧边栏

状态：已接受
日期：2026-12-14
关联：web/.vuepress/theme/、web/.vuepress/sidebar/、[ADR 0001](0001-unified-taxonomy-module.md)、[ADR 0002](0002-organize-vuepress-support-code-by-responsibility.md)

后续改版的栏目内导航要求见 [ADR 0017](0017-redesign-site-navigation-and-reading.md)。

## 背景

站点一直用左侧侧边栏承载章节树、词典分类与全站导览：主题覆写 `@theme/VPSidebar.vue`，`Layout.vue` 里挂侧栏开关，`index.scss` 有一整套侧栏样式与级联动画，`config.ts` 通过 `buildSidebarConfigs()` 把路由映射到树形配置。维护者不需要这套导航，侧栏还占掉正文宽度，移动端要额外处理抽屉与遮罩。

## 决策

1. 主题关闭侧边栏，`sidebar: false`，删除 `VPSidebar.vue` 覆写、`SidebarToggle.vue`、`buildSidebarConfigs()` 及其测试，正文宽度不再为侧栏预留。
2. 删除 `index.scss` 与 `Layout.vue` 里的侧栏样式、隐藏态与级联动画，以及 `vars.scss` 里只服务侧栏的变量。
3. 保留 `sidebar/data.ts`。它同时是分类法里 section 与 page 节点的唯一手工来源，被 wayfinding、AI 索引与测试使用，删掉会牵动分类法。
4. 构建脚本 `gen-sidebar` 更名为 `gen-artifacts`。它本来就只生成词典、AI 索引、参考文献与文献看板，与侧边栏无关，旧名字是历史遗留。
5. 删除 `wayfinding` 子树与 `buildWayfindingIntake()`。站内导览只用于侧边栏首块，侧边栏去掉后没有消费者。
6. 页面间导航改由导航栏、首页落地页、正文互链与右侧页面目录承担。移动端保留主题自带的导航抽屉，里面只有导航栏链接，不再有章节目录。

## 后果

- 同一章节内的相邻页面不再有侧栏列表可点，只能靠正文链接、首页入口与站内搜索到达。
- 移动端抽屉只剩导航栏链接，站点导航能力依赖导航栏与页面内链接。
- 主题与样式少了一套覆写，正文可用宽度变大。分类法数据、order 规则与站点路由不变。
- 生成脚本名与产物名对齐，仓库里关于 `sidebar.auto.json` 的忽略规则一并清掉。
