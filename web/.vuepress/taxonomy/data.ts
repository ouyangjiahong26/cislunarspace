/**
 * 分类法源数据：用声明式文件维护当前扁平节点类型：navbar、glossary。
 *
 * 每个顶层节点都显式声明 `id`，不通过推导生成。因此数据是普通扁平数组，
 * 与 `sidebar/data.ts` 的嵌套 section / page 树一起交给 `defineTaxonomy()`。
 *
 * 编排规则：
 *   - 文件内每个 `id` 唯一。同级 `order` 是唯一排序键，由
 *     `module.ts` 中的 `compareNodes` 处理。
 *   - `parentId` 为 `null`（顶层）或已有根节点的 id。本文件使用四个根：
 *     `navbar`、`glossary`。
 *     `glossary-category` 节点还可以嵌套一层，子分类的 `parentId`
 *     指向所属分类节点（如 `glossary/orbits`），`meta.slug` 保存完整
 *     路径形式（`orbits/halo`）。
 *   - 校验器按根节点检查同级 `order` 唯一性，因此各组使用独立区间：
 *     navbar 0–9 999，glossary 20 000–29 999。section / page 节点位于
 *     `sidebar/data.ts`，由 `defineTaxonomy` 展平后进入同一模块。
 */
import type { TaxonomyNode } from './types';

export const NAVBAR_ROOT_ID = 'navbar';
export const GLOSSARY_ROOT_ID = 'glossary';

// ── Navbar subtree ───────────────────────────────────────────────────────────

export const navbarRoot: TaxonomyNode = {
  id: NAVBAR_ROOT_ID,
  kind: 'navbar-root',
  label: '主导航',
  labelEn: 'Main navigation',
  path: null,
  order: 0,
  parentId: null,
};

const navbarChildren: TaxonomyNode[] = [
  {
    id: 'navbar/glossary',
    kind: 'page',
    label: '地月空间术语词典',
    labelEn: 'Cislunar Space Glossary',
    path: '/glossary/',
    order: 40,
    parentId: NAVBAR_ROOT_ID,
  },
  {
    id: 'navbar/resources-tools',
    kind: 'page',
    label: '资源与工具',
    labelEn: 'Resources & Tools',
    path: '/resources-tools/',
    order: 50,
    parentId: NAVBAR_ROOT_ID,
  },
  {
    id: 'navbar/ai-chat',
    kind: 'page',
    label: 'AI问答',
    labelEn: 'AI Q&A',
    path: '/ai-chat/',
    order: 70,
    parentId: NAVBAR_ROOT_ID,
  },
  {
    id: 'navbar/home',
    kind: 'page',
    label: '首页',
    labelEn: 'Home',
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
    meta: { href: 'https://github.com/ouyangjiahong26/cislunarspace' },
  },
];

// ── Glossary subtree ─────────────────────────────────────────────────────────

export const glossaryRoot: TaxonomyNode = {
  id: GLOSSARY_ROOT_ID,
  kind: 'group',
  label: '术语词典根',
  labelEn: 'Glossary root',
  path: '/glossary/',
  order: 20000,
  parentId: null,
  meta: {
    description: '地月空间术语词典，按主题分类解释核心概念与工程术语。',
    descriptionEn:
      'Cislunar space glossary explaining core concepts and engineering terms by topic.',
  },
};

const glossaryCategoryNodes: TaxonomyNode[] = [
  {
    id: 'glossary/fundamentals',
    kind: 'glossary-category',
    label: '基础概念',
    labelEn: 'Fundamentals',
    path: null,
    order: 20010,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'fundamentals' },
  },
  {
    id: 'glossary/dynamics',
    kind: 'glossary-category',
    label: '动力学与数学基础',
    labelEn: 'Dynamics and Mathematics',
    path: null,
    order: 20020,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'dynamics' },
  },
  {
    id: 'glossary/orbits',
    kind: 'glossary-category',
    label: '任务轨道',
    labelEn: 'Mission Orbits',
    path: null,
    order: 20030,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'orbits' },
  },
  {
    id: 'glossary/navigation',
    kind: 'glossary-category',
    label: '导航技术与系统',
    labelEn: 'Navigation Technology and Systems',
    path: null,
    order: 20040,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'navigation' },
  },
  {
    id: 'glossary/observation',
    kind: 'glossary-category',
    label: '天文观测技术',
    labelEn: 'Astronomical Observation',
    path: null,
    order: 20050,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'observation' },
  },
  {
    id: 'glossary/communication',
    kind: 'glossary-category',
    label: '通信',
    labelEn: 'Communications',
    path: null,
    order: 20060,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'communication' },
  },
  {
    id: 'glossary/programs',
    kind: 'glossary-category',
    label: '计划与项目',
    labelEn: 'Programs and Missions',
    path: null,
    order: 20070,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'programs' },
  },
  {
    id: 'glossary/doctrine',
    kind: 'glossary-category',
    label: '军事太空条令',
    labelEn: 'Military Space Doctrine',
    path: null,
    order: 20080,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'doctrine' },
  },
  {
    id: 'glossary/organizations',
    kind: 'glossary-category',
    label: '机构和组织',
    labelEn: 'Organizations and Institutions',
    path: null,
    order: 20090,
    parentId: GLOSSARY_ROOT_ID,
    meta: { slug: 'organizations' },
  },
  {
    id: 'glossary/other-tech',
    kind: 'glossary-category',
    label: '其他技术',
    labelEn: 'Other Technologies',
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
const glossarySubcategoryNodes: TaxonomyNode[] = [
  {
    id: 'glossary/dynamics/foundations',
    kind: 'glossary-category',
    label: '动力学基础',
    labelEn: 'Dynamics Foundations',
    path: null,
    order: 20021,
    parentId: 'glossary/dynamics',
    meta: { slug: 'dynamics/foundations' },
  },
  {
    id: 'glossary/dynamics/libration-point-orbits',
    kind: 'glossary-category',
    label: '平动点与三体动力学',
    labelEn: 'Libration Point and Three-Body Dynamics',
    path: null,
    order: 20022,
    parentId: 'glossary/dynamics',
    meta: { slug: 'dynamics/libration-point-orbits' },
  },
  {
    id: 'glossary/dynamics/optimal-control',
    kind: 'glossary-category',
    label: '最优控制与轨迹优化',
    labelEn: 'Optimal Control and Trajectory Optimization',
    path: null,
    order: 20023,
    parentId: 'glossary/dynamics',
    meta: { slug: 'dynamics/optimal-control' },
  },
  {
    id: 'glossary/dynamics/numerical-methods',
    kind: 'glossary-category',
    label: '数值方法与轨道确定',
    labelEn: 'Numerical Methods and Orbit Determination',
    path: null,
    order: 20024,
    parentId: 'glossary/dynamics',
    meta: { slug: 'dynamics/numerical-methods' },
  },
  {
    id: 'glossary/dynamics/perturbation-models',
    kind: 'glossary-category',
    label: '摄动与力模型',
    labelEn: 'Perturbation and Force Models',
    path: null,
    order: 20025,
    parentId: 'glossary/dynamics',
    meta: { slug: 'dynamics/perturbation-models' },
  },
  {
    id: 'glossary/dynamics/relative-guidance-control',
    kind: 'glossary-category',
    label: '相对运动与制导控制',
    labelEn: 'Relative Motion, Guidance and Control',
    path: null,
    order: 20026,
    parentId: 'glossary/dynamics',
    meta: { slug: 'dynamics/relative-guidance-control' },
  },
];

// ── Combined flat array ──────────────────────────────────────────────────────

export const flatTaxonomyNodes: TaxonomyNode[] = [
  navbarRoot,
  ...navbarChildren,
  glossaryRoot,
  ...glossaryCategoryNodes,
  ...glossarySubcategoryNodes,
];
