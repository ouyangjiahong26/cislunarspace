/**
 * 站点章节（section）与页面（page）定义：分类法里 section / page 节点的唯一手工来源。
 * 站点不渲染侧边栏，这里的树只用于导航数据、AI 索引与测试。
 * 词典分类仍由 `intakes/glossary-intake.ts` 从文件系统扫描。
 */

export interface SidebarEntry {
  /** Path segment. Empty string = index page of parent. Undefined = display-only group header. */
  slug?: string;
  label: string;
  labelEn?: string;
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
  labelEn?: string;
  children: SidebarEntry[];
}

export const sidebarSections: SidebarSection[] = [
  // ── 入门 ──
  {
    slug: 'what-is-cislunarspace',
    label: '什么是地月空间',
    labelEn: 'What Is Cislunar Space',
    children: [
      { slug: 'scope-definition', label: '空间范围与定义', labelEn: 'Scope and Definition' },
      { slug: 'environment', label: '地月空间环境', labelEn: 'Cislunar Environment' },
      {
        slug: 'physical-features',
        label: '核心物理环境特征',
        labelEn: 'Core Physical Environment Features',
      },
      {
        slug: 'strategic-value',
        label: '战略与应用价值',
        labelEn: 'Strategic and Application Value',
      },
    ],
  },

  // ── 轨道 ──
  {
    slug: 'cislunar-orbits',
    label: '地月空间轨道',
    labelEn: 'Cislunar Orbits',
    children: [
      {
        slug: 'nrho',
        label: 'NRHO 近直线晕轨道',
        labelEn: 'NRHO: Near-Rectilinear Halo Orbit',
        collapsible: true,
        children: [
          { slug: '', label: 'NRHO 概述', labelEn: 'NRHO Overview' },
          { slug: 'l1-nrho', label: 'L1 点 NRHO', labelEn: 'L1 NRHO' },
          { slug: 'l2-nrho', label: 'L2 点 NRHO', labelEn: 'L2 NRHO' },
          {
            slug: 'ephemeris-computation',
            label: '多圈星历计算',
            labelEn: 'Multi-Revolution Ephemeris Computation',
          },
          {
            slug: 'stability-maintenance',
            label: '轨道稳定性与保持',
            labelEn: 'Orbit Stability and Station-Keeping',
          },
          {
            slug: 'gateway-cases',
            label: 'Gateway 空间站案例',
            labelEn: 'Gateway Space Station Case Studies',
          },
          { slug: 'design-parameters', label: '轨道设计参数', labelEn: 'Orbit Design Parameters' },
        ],
      },
      {
        slug: 'dro',
        label: 'DRO 远距离逆行轨道',
        labelEn: 'DRO: Distant Retrograde Orbit',
        collapsible: true,
        children: [
          { slug: '', label: 'DRO 概述', labelEn: 'DRO Overview' },
          { slug: 'mechanics', label: '动力学机理', labelEn: 'Dynamical Mechanisms' },
          {
            slug: 'family-classification',
            label: '轨道族分类',
            labelEn: 'Orbit Family Classification',
          },
          { slug: 'applications', label: '工程应用场景', labelEn: 'Engineering Applications' },
          { slug: 'design-method', label: '轨道设计方法', labelEn: 'Orbit Design Methods' },
        ],
      },
      {
        slug: 'transfer',
        label: '地月转移轨道',
        labelEn: 'Earth-Moon Transfer Orbits',
        collapsible: true,
        children: [
          { slug: '', label: '转移轨道概述', labelEn: 'Transfer Orbit Overview' },
          {
            slug: 'tli-overview',
            label: '地月转移注入 TLI',
            labelEn: 'Trans-Lunar Injection (TLI)',
          },
          {
            slug: 'ballistic-capture',
            label: '低能量弹道捕获',
            labelEn: 'Low-Energy Ballistic Capture',
          },
          { slug: 'corridor-design', label: '转移走廊设计', labelEn: 'Transfer Corridor Design' },
          { slug: 'launch-windows', label: '发射窗口计算', labelEn: 'Launch Window Computation' },
        ],
      },
    ],
  },

  // ── 研究前沿 ──
  {
    slug: 'research-frontiers',
    label: '研究前沿',
    labelEn: 'Research Frontiers',
    children: [
      {
        slug: 'directions',
        label: '研究方向',
        labelEn: 'Research Directions',
        collapsible: true,
        children: [
          {
            slug: 'orbit-design',
            label: '轨道设计与优化',
            labelEn: 'Orbit Design and Optimization',
            collapsible: true,
            children: [
              {
                slug: 'low-energy-transfer',
                label: '低能转移轨道设计',
                labelEn: 'Low-Energy Transfer Orbit Design',
              },
              {
                slug: 'orbit-characterization',
                label: '轨道特性与动力学分析',
                labelEn: 'Orbit Characteristics and Dynamical Analysis',
              },
            ],
          },
          {
            slug: 'ssa',
            label: '空间态势感知 SSA',
            labelEn: 'Space Situational Awareness (SSA)',
            collapsible: true,
            children: [],
          },
          {
            slug: 'formation-flying',
            label: '编队飞行与分布式系统',
            labelEn: 'Formation Flying and Distributed Systems',
            collapsible: true,
            children: [],
          },
          {
            slug: 'security-governance',
            label: '太空安全与空间治理',
            labelEn: 'Space Security and Governance',
            collapsible: true,
            children: [
              {
                slug: 'strategy',
                label: '战略与前沿态势',
                labelEn: 'Strategy and Emerging Trends',
              },
              {
                slug: 'orbital-game',
                label: '地月空间轨道博弈',
                labelEn: 'Cislunar Orbital Games',
                collapsible: true,
                children: [
                  {
                    slug: 'orbital-game-inspection',
                    label: '非合作博弈与伴随检查',
                    labelEn: 'Non-Cooperative Games and Rendezvous Inspection',
                  },
                  { slug: 'artemis', label: '阿尔忒弥斯计划', labelEn: 'Artemis Program' },
                ],
              },
            ],
          },
          {
            slug: 'radiation-environment',
            label: '地月空间辐射环境',
            labelEn: 'Cislunar Radiation Environment',
            collapsible: true,
            children: [],
          },
        ],
      },
      {
        slug: 'institutions',
        label: '核心研究机构',
        labelEn: 'Leading Research Institutions',
        collapsible: true,
        children: [
          {
            slug: 'overview',
            label: '国内外研究组织总览',
            labelEn: 'Research Organizations Overview',
          },
          { slug: 'npu', label: '西北工业大学', labelEn: 'Northwestern Polytechnical University' },
          { slug: 'hit', label: '哈尔滨工业大学', labelEn: 'Harbin Institute of Technology' },
          { slug: 'thu', label: '清华大学', labelEn: 'Tsinghua University' },
          { slug: 'seu', label: '航天工程大学', labelEn: 'Space Engineering University' },
          { slug: 'dfhscl', label: '航天东方红卫星有限公司', labelEn: 'DFH Satellite Co., Ltd.' },
          {
            slug: 'nudt',
            label: '国防科技大学',
            labelEn: 'National University of Defense Technology',
          },
          { slug: 'bit', label: '北京理工大学', labelEn: 'Beijing Institute of Technology' },
          { slug: 'buaa', label: '北京航空航天大学', labelEn: 'Beihang University' },
          { slug: 'cas', label: '中国科学院', labelEn: 'Chinese Academy of Sciences' },
          {
            slug: 'casc',
            label: '中国航天科技集团',
            labelEn: 'China Aerospace Science and Technology Corporation',
          },
          { slug: 'dsel', label: '深空探测实验室', labelEn: 'Deep Space Exploration Laboratory' },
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
        labelEn: 'Major Academic Journals and Conferences',
      },
      { slug: 'publications', label: '文献发表看板', labelEn: 'Publication Dashboard' },
      {
        slug: 'major-projects',
        label: '国内外重大工程项目',
        labelEn: 'Major Engineering Programs',
      },
    ],
  },

  // ── 背景知识 ──
  {
    slug: 'background',
    label: '背景知识',
    labelEn: 'Background Knowledge',
    children: [
      {
        slug: 'math',
        label: '数学基础',
        labelEn: 'Mathematical Foundations',
        collapsible: true,
        children: [
          { slug: '', label: '数学基础概述', labelEn: 'Mathematical Foundations Overview' },
          {
            slug: 'shooting-method',
            label: '打靶法与两点边值',
            labelEn: 'Shooting Methods and Two-Point Boundary Value Problems',
          },
          {
            slug: 'continuation',
            label: '数值延拓与弧长法',
            labelEn: 'Numerical Continuation and Arc-Length Methods',
          },
          {
            slug: 'symplectic-integrator',
            label: '辛几何积分',
            labelEn: 'Symplectic Geometric Integration',
          },
        ],
      },
      {
        slug: 'mechanics',
        label: '天体力学',
        labelEn: 'Celestial Mechanics',
        collapsible: true,
        children: [
          { slug: '', label: '天体力学概述', labelEn: 'Celestial Mechanics Overview' },
          { slug: 'perturbation', label: '摄动理论', labelEn: 'Perturbation Theory' },
        ],
      },
      {
        slug: 'control',
        label: '控制与优化',
        labelEn: 'Control and Optimization',
        collapsible: true,
        children: [
          { slug: '', label: '控制与优化概述', labelEn: 'Control and Optimization Overview' },
          { slug: 'optimal-control', label: '最优控制理论', labelEn: 'Optimal Control Theory' },
        ],
      },
    ],
  },

  // ── 资源与工具 ──
  {
    slug: 'resources-tools',
    label: '数据与工具',
    labelEn: 'Data and Tools',
    children: [
      { slug: 'datasets', label: '空间数据集', labelEn: 'Space Datasets' },
      { slug: 'e2m2e', label: 'E2M2E 地月空间工具集', labelEn: 'E2M2E Cislunar Toolkit' },
      { slug: 'glossary-api', label: '词典数据接口', labelEn: 'Glossary Data API' },
    ],
  },
];
