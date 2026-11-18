/**
 * 分类法源数据：用声明式文件维护当前扁平节点类型：navbar、wayfinding、
 * glossary、portal。
 *
 * 每个顶层节点都显式声明 `id`，不通过推导生成。因此数据是普通扁平数组，
 * 与 `sidebar/data.ts` 的嵌套 section / page 树一起交给 `defineTaxonomy()`。
 *
 * 编排规则：
 *   - 文件内每个 `id` 唯一。同级 `order` 是唯一排序键，由
 *     `module.ts` 中的 `compareNodes` 处理。
 *   - `parentId` 为 `null`（顶层）或已有根节点的 id。本文件使用四个根：
 *     `navbar`、`wayfinding`、`glossary`、`portal`。
 *     `glossary-category` 节点还可以嵌套一层，子分类的 `parentId`
 *     指向所属分类节点（如 `glossary/orbits`），`meta.slug` 保存完整
 *     路径形式（`orbits/halo`）。
 *   - 校验器按根节点检查同级 `order` 唯一性，因此各组使用独立区间：
 *     navbar 0–9 999，wayfinding 10 000–19 999，glossary
 *     20 000–29 999，portal 30 000–39 999。section / page 节点位于
 *     `sidebar/data.ts`，由 `defineTaxonomy` 展平后进入同一模块。
 */
import type { TaxonomyNode } from './types';

export const NAVBAR_ROOT_ID = 'navbar';
export const WAYFINDING_ROOT_ID = 'wayfinding';
export const GLOSSARY_ROOT_ID = 'glossary';
export const PORTAL_ROOT_ID = 'portal';

// ── Navbar subtree ───────────────────────────────────────────────────────────

export const navbarRoot: TaxonomyNode = {
  id: NAVBAR_ROOT_ID,
  kind: 'navbar-root',
  label: '主导航',
  path: null,
  order: 0,
  parentId: null,
};

const navbarChildren: TaxonomyNode[] = [
  {
    id: 'navbar/glossary',
    kind: 'page',
    label: '地月空间术语词典',
    path: '/glossary/',
    order: 40,
    parentId: NAVBAR_ROOT_ID,
  },
  {
    id: 'navbar/resources-tools',
    kind: 'page',
    label: '资源与工具',
    path: '/resources-tools/',
    order: 50,
    parentId: NAVBAR_ROOT_ID,
  },
  {
    id: 'navbar/ai-chat',
    kind: 'page',
    label: 'AI问答',
    path: '/ai-chat',
    order: 70,
    parentId: NAVBAR_ROOT_ID,
  },
  {
    id: 'navbar/home',
    kind: 'page',
    label: '首页',
    path: '/',
    order: 90,
    parentId: NAVBAR_ROOT_ID,
  },
  {
    id: 'navbar/github',
    kind: 'external-link',
    label: 'GitHub',
    path: null,
    order: 110,
    parentId: NAVBAR_ROOT_ID,
    meta: { href: 'https://github.com/cislunarspace/cislunarspace' },
  },
  {
    id: 'navbar/account',
    kind: 'external-link',
    label: '账户',
    path: null,
    order: 120,
    parentId: NAVBAR_ROOT_ID,
    meta: { href: 'https://accounts.cislunarspace.cn/account' },
  },
];

// ── Wayfinding subtree ───────────────────────────────────────────────────────

export const wayfindingRoot: TaxonomyNode = {
  id: WAYFINDING_ROOT_ID,
  kind: 'group',
  label: '全站导览',
  path: null,
  order: 10000,
  parentId: null,
};

const wayfindingChildren: TaxonomyNode[] = [
  {
    id: 'wayfinding/home',
    kind: 'group',
    label: '首页总览',
    path: '/',
    order: 10010,
    parentId: WAYFINDING_ROOT_ID,
  },
  {
    id: 'wayfinding/what-is-cislunarspace',
    kind: 'group',
    label: '什么是地月空间',
    path: '/what-is-cislunarspace/',
    order: 10020,
    parentId: WAYFINDING_ROOT_ID,
  },
  {
    id: 'wayfinding/cislunar-orbits',
    kind: 'group',
    label: '地月空间轨道',
    path: '/cislunar-orbits/',
    order: 10030,
    parentId: WAYFINDING_ROOT_ID,
  },
  {
    id: 'wayfinding/research-frontiers',
    kind: 'group',
    label: '研究前沿',
    path: '/research-frontiers/',
    order: 10040,
    parentId: WAYFINDING_ROOT_ID,
  },
  {
    id: 'wayfinding/glossary',
    kind: 'group',
    label: '术语词典',
    path: '/glossary/',
    order: 10050,
    parentId: WAYFINDING_ROOT_ID,
  },
  {
    id: 'wayfinding/resources-tools',
    kind: 'group',
    label: '数据与工具',
    path: '/resources-tools/',
    order: 10060,
    parentId: WAYFINDING_ROOT_ID,
  },
];

// ── Glossary subtree ─────────────────────────────────────────────────────────

export const glossaryRoot: TaxonomyNode = {
  id: GLOSSARY_ROOT_ID,
  kind: 'group',
  label: '术语词典根',
  path: '/glossary/',
  order: 20000,
  parentId: null,
};

const glossaryCategoryNodes: TaxonomyNode[] = [
  {
    id: 'glossary/fundamentals',
    kind: 'glossary-category',
    label: '基础概念',
    path: null,
    order: 20010,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'fundamentals' },
  },
  {
    id: 'glossary/dynamics',
    kind: 'glossary-category',
    label: '动力学与数学基础',
    path: null,
    order: 20020,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'dynamics' },
  },
  {
    id: 'glossary/orbits',
    kind: 'glossary-category',
    label: '任务轨道',
    path: null,
    order: 20030,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'orbits' },
  },
  {
    id: 'glossary/navigation',
    kind: 'glossary-category',
    label: '导航技术与系统',
    path: null,
    order: 20040,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'navigation' },
  },
  {
    id: 'glossary/observation',
    kind: 'glossary-category',
    label: '天文观测技术',
    path: null,
    order: 20050,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'observation' },
  },
  {
    id: 'glossary/communication',
    kind: 'glossary-category',
    label: '通信',
    path: null,
    order: 20060,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'communication' },
  },
  {
    id: 'glossary/programs',
    kind: 'glossary-category',
    label: '计划与项目',
    path: null,
    order: 20070,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'programs' },
  },
  {
    id: 'glossary/doctrine',
    kind: 'glossary-category',
    label: '军事太空条令',
    path: null,
    order: 20080,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'doctrine' },
  },
  {
    id: 'glossary/organizations',
    kind: 'glossary-category',
    label: '机构和组织',
    path: null,
    order: 20090,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'organizations' },
  },
  {
    id: 'glossary/other-tech',
    kind: 'glossary-category',
    label: '其他技术',
    path: null,
    order: 20100,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'other' },
  },
];

// ── Glossary subcategories ──────────────────────────────────────────────────
//
// 子分类 = 分类目录下的一级子目录（web/glossary/<cat>/<sub>/<slug>.md），
// 只支持一层。kind 仍为 glossary-category，parentId 指向所属分类节点，
// meta.slug 为完整路径形（'orbits/halo'）。词条也可直接放在分类根目录，
// 表示未细分。admin 添加 glossary 子分类时会向本数组追加节点。
const glossarySubcategoryNodes: TaxonomyNode[] = [];

// ── 内部工作台子树 ───────────────────────────────────────────────────────────

// portal 子树只允许根节点与分组两层，分组下直接挂入口。

export const portalRoot: TaxonomyNode = {
  id: PORTAL_ROOT_ID,
  kind: 'group',
  label: '内部工作台',
  path: null,
  order: 30000,
  parentId: null,
};

const portalChildren: TaxonomyNode[] = [
  {
    id: 'portal/workbench',
    kind: 'group',
    label: '常用工作台',
    path: null,
    order: 30010,
    parentId: PORTAL_ROOT_ID,
  },
  {
    id: 'portal/workbench/mineru',
    kind: 'external-link',
    label: 'MinerU 文库',
    path: null,
    order: 30011,
    parentId: 'portal/workbench',
    meta: { href: 'https://mineru.cislunarspace.cn/', description: 'PDF 解析、论文转写、文库整理' },
  },
  {
    id: 'portal/workbench/invoice',
    kind: 'external-link',
    label: '报销看板',
    path: null,
    order: 30012,
    parentId: 'portal/workbench',
    meta: { href: 'https://invoice.cislunarspace.cn/', description: '报销流程、票据、进度查询' },
  },
  {
    id: 'portal/workbench/e2m2e',
    kind: 'external-link',
    label: 'e2m2e 文档',
    path: null,
    order: 30013,
    parentId: 'portal/workbench',
    meta: { href: 'https://e2m2e.cislunarspace.cn/', description: '地月空间算法库使用文档' },
  },
  {
    id: 'portal/workbench/account',
    kind: 'external-link',
    label: '统一登录账户',
    path: null,
    order: 30014,
    parentId: 'portal/workbench',
    meta: {
      href: 'https://accounts.cislunarspace.cn/account',
      description: '内部账户与身份信息管理',
    },
  },
  {
    id: 'portal/workbench/workbuddy',
    kind: 'external-link',
    label: 'WorkBuddy Manager',
    path: null,
    order: 30015,
    parentId: 'portal/workbench',
    meta: {
      href: 'https://workbuddy.cislunarspace.cn/',
      description: '工作协作与任务管理',
    },
  },
  {
    id: 'portal/workbench/download',
    kind: 'external-link',
    label: '内部下载',
    path: null,
    order: 30016,
    parentId: 'portal/workbench',
    meta: { href: 'https://download.cislunarspace.cn/', description: '内部资料与文件下载' },
  },
  {
    id: 'portal/workbench/openair',
    kind: 'external-link',
    label: 'OpenAIR',
    path: null,
    order: 30017,
    parentId: 'portal/workbench',
    meta: { href: 'https://openair.cislunarspace.cn/' },
  },
  {
    id: 'portal/knowledge',
    kind: 'group',
    label: '知识库',
    path: null,
    order: 30020,
    parentId: PORTAL_ROOT_ID,
  },
  {
    id: 'portal/knowledge/what-is-cislunarspace',
    kind: 'page',
    label: '什么是地月空间',
    path: '/what-is-cislunarspace/',
    order: 30021,
    parentId: 'portal/knowledge',
    meta: { description: '空间范围、环境特征、应用价值' },
  },
  {
    id: 'portal/knowledge/cislunar-orbits',
    kind: 'page',
    label: '地月空间轨道',
    path: '/cislunar-orbits/',
    order: 30022,
    parentId: 'portal/knowledge',
    meta: { description: 'NRHO、DRO、平动点轨道、转移通道' },
  },
  {
    id: 'portal/knowledge/research-frontiers',
    kind: 'page',
    label: '科学前沿与工程',
    path: '/research-frontiers/',
    order: 30023,
    parentId: 'portal/knowledge',
    meta: { description: '研究方向、学术机构、重大任务' },
  },
  {
    id: 'portal/knowledge/glossary',
    kind: 'page',
    label: '术语词典',
    path: '/glossary/',
    order: 30024,
    parentId: 'portal/knowledge',
    meta: { description: '中英对照、概念辨析、数学定义' },
  },
  {
    id: 'portal/knowledge/resources-tools',
    kind: 'page',
    label: '资源与工具',
    path: '/resources-tools/',
    order: 30025,
    parentId: 'portal/knowledge',
    meta: { description: '星历、算法库、工程工具' },
  },
  {
    id: 'portal/knowledge/ai-chat',
    kind: 'page',
    label: 'AI 问答',
    path: '/ai-chat',
    order: 30026,
    parentId: 'portal/knowledge',
    meta: { description: '基于全站知识库的交互式专业问答' },
  },
];

// ── Combined flat array ──────────────────────────────────────────────────────

export const flatTaxonomyNodes: TaxonomyNode[] = [
  navbarRoot,
  ...navbarChildren,
  wayfindingRoot,
  ...wayfindingChildren,
  glossaryRoot,
  ...glossaryCategoryNodes,
  ...glossarySubcategoryNodes,
  portalRoot,
  ...portalChildren,
];
