/**
 * 站点章节（section）与页面（page）定义：分类法里 section / page 节点的唯一手工来源。
 * 站点不渲染侧边栏，这里的树只用于导航数据、AI 索引与测试。
 * 词典分类仍由 `intakes/glossary-intake.ts` 从文件系统扫描。
 */

export interface SidebarEntry {
  /** Path segment. Empty string = index page of parent. Undefined = display-only group header. */
  slug?: string;
  label: string;
  children?: SidebarEntry[];
  collapsible?: boolean;
  /**
   * Explicit, stable id for this entry. Required when `slug === undefined`
   * (display-only group); optional otherwise: the default id is
   * `${parent.id}/${slug}` and the section default is `slug`.
   *
   * Per ADR-0001, ids are stable across renames: changing a slug is a new
   * id + a redirect entry, never an in-place rename. Display-only groups
   * have no slug to derive from, so the author must pick one.
   */
  id?: string;
}

export interface SidebarSection {
  slug: string;
  label: string;
  children: SidebarEntry[];
}

export const sidebarSections: SidebarSection[] = [
  // ── 入门 ──
  {
    slug: 'what-is-cislunarspace',
    label: '什么是地月空间',
    children: [{ slug: 'environment', label: '地月空间环境' }],
  },

  // ── 轨道 ──
  {
    slug: 'cislunar-orbits',
    label: '地月空间轨道',
    children: [
      {
        slug: 'nrho',
        label: 'NRHO 近直线晕轨道',
        collapsible: true,
        children: [
          { slug: '', label: 'NRHO 概述' },
          { slug: 'l1-nrho', label: 'L1 点 NRHO' },
          { slug: 'l2-nrho', label: 'L2 点 NRHO' },
          { slug: 'ephemeris-computation', label: '多圈星历计算' },
          { slug: 'stability-maintenance', label: '轨道稳定性与保持' },
          { slug: 'gateway-cases', label: 'Gateway 空间站案例' },
          { slug: 'design-parameters', label: '轨道设计参数' },
        ],
      },
      {
        slug: 'dro',
        label: 'DRO 远距离逆行轨道',
        collapsible: true,
        children: [
          { slug: '', label: 'DRO 概述' },
          { slug: 'mechanics', label: '动力学机理' },
          { slug: 'family-classification', label: '轨道族分类' },
          { slug: 'applications', label: '工程应用场景' },
          { slug: 'design-method', label: '轨道设计方法' },
        ],
      },
      {
        slug: 'transfer',
        label: '地月转移轨道',
        collapsible: true,
        children: [
          { slug: '', label: '转移轨道概述' },
          { slug: 'tli-overview', label: '地月转移注入 TLI' },
          { slug: 'ballistic-capture', label: '低能量弹道捕获' },
          { slug: 'corridor-design', label: '转移走廊设计' },
          { slug: 'launch-windows', label: '发射窗口计算' },
        ],
      },
    ],
  },

  // ── 研究前沿 ──
  {
    slug: 'research-frontiers',
    label: '研究前沿',
    children: [
      {
        slug: 'directions',
        label: '研究方向',
        collapsible: true,
        children: [
          {
            slug: 'orbit-design',
            label: '轨道设计与优化',
            collapsible: true,
            children: [
              { slug: 'low-energy-transfer', label: '低能转移轨道设计' },
              { slug: 'orbit-characterization', label: '轨道特性与动力学分析' },
            ],
          },
          {
            slug: 'ssa',
            label: '空间态势感知 SSA',
            collapsible: true,
            children: [],
          },
          {
            slug: 'formation-flying',
            label: '编队飞行与分布式系统',
            collapsible: true,
            children: [],
          },
          {
            slug: 'security-governance',
            label: '太空安全与空间治理',
            collapsible: true,
            children: [
              { slug: 'strategy', label: '战略与前沿态势' },
              {
                slug: 'orbital-game',
                label: '地月空间轨道博弈',
                collapsible: true,
                children: [
                  { slug: 'orbital-game-inspection', label: '非合作博弈与伴随检查' },
                  { slug: 'artemis', label: '阿尔忒弥斯计划' },
                ],
              },
            ],
          },
          {
            slug: 'radiation-environment',
            label: '地月空间辐射环境',
            collapsible: true,
            children: [],
          },
        ],
      },
      {
        slug: 'institutions',
        label: '核心研究机构',
        collapsible: true,
        children: [
          { slug: 'overview', label: '国内外研究组织总览' },
          { slug: 'npu', label: '西北工业大学' },
          { slug: 'hit', label: '哈尔滨工业大学' },
          { slug: 'thu', label: '清华大学' },
          { slug: 'seu', label: '航天工程大学' },
          { slug: 'dfhscl', label: '航天东方红卫星有限公司' },
          { slug: 'nudt', label: '国防科技大学' },
          { slug: 'bit', label: '北京理工大学' },
          { slug: 'buaa', label: '北京航空航天大学' },
          { slug: 'cas', label: '中国科学院' },
          { slug: 'casc', label: '中国航天科技集团' },
          { slug: 'dsel', label: '深空探测实验室' },
          { slug: 'nasa', label: 'NASA' },
          { slug: 'esa', label: 'ESA' },
          { slug: 'jaxa', label: 'JAXA' },
          { slug: 'kari', label: 'KARI' },
          { slug: 'darpa', label: 'DARPA' },
          { slug: 'dlr', label: 'DLR' },
          { slug: 'cnes', label: 'CNES' },
          { slug: 'purdue', label: 'Purdue University' },
          { slug: 'cuboulder', label: 'University of Colorado Boulder' },
          { slug: 'spacex', label: 'SpaceX' },
          { slug: 'blueorigin', label: 'Blue Origin' },
          { slug: 'astrobotic', label: 'Astrobotic' },
          { slug: 'ispace', label: 'ispace' },
        ],
      },
      {
        slug: 'journals-conferences',
        label: '主流学术期刊与会议',
      },
      { slug: 'publications', label: '文献发表看板' },
      { slug: 'major-projects', label: '国内外重大工程项目' },
    ],
  },

  // ── 背景知识 ──
  {
    slug: 'background',
    label: '背景知识',
    children: [
      {
        slug: 'math',
        label: '数学基础',
        collapsible: true,
        children: [
          { slug: '', label: '数学基础概述' },
          { slug: 'shooting-method', label: '打靶法与两点边值' },
          { slug: 'continuation', label: '数值延拓与弧长法' },
          { slug: 'symplectic-integrator', label: '辛几何积分' },
        ],
      },
      {
        slug: 'mechanics',
        label: '天体力学',
        collapsible: true,
        children: [
          { slug: '', label: '天体力学概述' },
          { slug: 'perturbation', label: '摄动理论' },
        ],
      },
      {
        slug: 'control',
        label: '控制与优化',
        collapsible: true,
        children: [
          { slug: '', label: '控制与优化概述' },
          { slug: 'optimal-control', label: '最优控制理论' },
        ],
      },
    ],
  },

  // ── 资源与工具 ──
  {
    slug: 'resources-tools',
    label: '数据与工具',
    children: [
      { slug: 'datasets', label: '空间数据集' },
      { slug: 'e2m2e', label: 'E2M2E 地月空间工具集' },
      { slug: 'glossary-api', label: '词典数据接口' },
    ],
  },
];
