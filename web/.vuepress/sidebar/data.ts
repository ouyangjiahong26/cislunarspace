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
  /** 条目用途说明，供首页卡片与检索展示。 */
  description?: string;
  descriptionEn?: string;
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
  /** 栏目导语，供首页卡片与检索展示。 */
  description?: string;
  descriptionEn?: string;
  children: SidebarEntry[];
}

export const sidebarSections: SidebarSection[] = [
  // ── 入门 ──
  {
    slug: 'what-is-cislunarspace',
    label: '什么是地月空间',
    labelEn: 'What Is Cislunar Space',
    description: '地月空间的科学定义、物理环境特征、战略应用价值。',
    descriptionEn:
      'The scientific definition, physical environment features, and strategic application value of cislunar space.',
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
    description:
      '地月空间轨道动力学概览，涵盖圆型限制性三体问题、平动点轨道族、近直线晕轨道、远距离逆行轨道、转移走廊。',
    descriptionEn:
      'An overview of cislunar orbital dynamics, covering the circular restricted three-body problem, libration point orbit families, near-rectilinear halo orbits, distant retrograde orbits, and transfer corridors.',
    children: [
      {
        slug: 'nrho',
        label: 'NRHO 近直线晕轨道',
        labelEn: 'NRHO: Near-Rectilinear Halo Orbit',
        description: '近直线晕轨道动力学机理、稳定性特性、轨道族演化、工程应用。',
        descriptionEn:
          'Dynamical mechanisms, stability characteristics, orbit family evolution, and engineering applications of near-rectilinear halo orbits.',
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
        description: '远距离逆行轨道（DRO）动力学机理、稳定性分析、轨道族演化、工程应用场景。',
        descriptionEn:
          'Dynamical mechanisms, stability analysis, orbit family evolution, and engineering application scenarios of distant retrograde orbits (DROs).',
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
        description:
          '地月转移轨道的分类体系、能量预算、不变流形、弱稳定边界转移机制，另含目标轨道交会对接。',
        descriptionEn:
          'The classification system, energy budget, invariant manifolds, and weak stability boundary transfer mechanisms of cislunar transfer orbits, as well as rendezvous and docking with target orbits.',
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
    description: '地月空间前沿研究方向、主流学术期刊与会议、文献发表看板与重大工程项目索引。',
    descriptionEn:
      'Index of cislunar space research directions, major academic journals and conferences, publication dashboard, and major engineering programs.',
    children: [
      {
        slug: 'directions',
        label: '研究方向',
        labelEn: 'Research Directions',
        description:
          '地月空间轨道设计与优化、广域空间态势感知、分布式编队飞行、空间安全治理等前沿热点方向导引。',
        descriptionEn:
          'Guide to frontier hotspot directions including cislunar orbit design and optimization, wide-area space situational awareness, distributed formation flying, and space security governance.',
        collapsible: true,
        children: [
          {
            slug: 'orbit-design',
            label: '轨道设计与优化',
            labelEn: 'Orbit Design and Optimization',
            description: '地月空间各类轨道的设计方法、优化算法、应用研究。',
            descriptionEn:
              'Design methods, optimization algorithms, and application research for various cislunar orbits.',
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
            description: '地月空间安全挑战、国际法规、全球治理框架。',
            descriptionEn:
              'Cislunar security challenges, international law, and global governance frameworks.',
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
                description: '地月空间轨道博弈的问题定义、研究内容、代表文献。',
                descriptionEn:
                  'Problem definition, research content, and representative literature of cislunar orbital games.',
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
        description:
          '盘点国内外地月空间研究的主要机构、重点实验室、研究团队及其研究方向，为合作交流提供参考。',
        descriptionEn:
          'Overview of major cislunar research institutions, key laboratories, research teams, and their research directions in China and abroad as a reference for cooperation and exchange.',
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
    description: '地月空间研究所需的数学工具、天体力学基础、控制与优化理论体系概览。',
    descriptionEn:
      'Overview of the mathematical tools, celestial mechanics foundations, and control and optimization theory systems required for cislunar space research.',
    children: [
      {
        slug: 'math',
        label: '数学基础',
        labelEn: 'Mathematical Foundations',
        description: '地月空间轨道动力学、轨迹优化所需的数值计算方法、数学工具。',
        descriptionEn:
          'Numerical computation methods and mathematical tools required for cislunar space orbital dynamics and trajectory optimization.',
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
        description: '地月空间天体力学、限制性三体动力学模型、真实空间环境摄动分析。',
        descriptionEn:
          'Cislunar space celestial mechanics, restricted three-body dynamical models and perturbation analysis of the real space environment.',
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
        description: '地月空间轨道机动、轨迹优化、状态估计、自主轨道维持控制理论。',
        descriptionEn:
          'Control theory for cislunar space orbit maneuvers, trajectory optimization, state estimation and autonomous orbit maintenance.',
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
    description: '仿真软件、核心算法库、数据资源、计算平台索引。',
    descriptionEn:
      'Index of simulation software, core algorithm libraries, data resources, and computing platforms.',
    children: [
      {
        slug: 'datasets',
        label: '空间数据集',
        labelEn: 'Space Datasets',
        description: 'JPL 星历、轨道数据、月球地形与空间环境模型下载。',
        descriptionEn:
          'Downloads for JPL ephemerides, orbit data, lunar terrain, and space environment models.',
      },
      {
        slug: 'e2m2e',
        label: 'E2M2E 地月空间工具集',
        labelEn: 'E2M2E Cislunar Toolkit',
        description: 'Python 接口与 Rust 内核的地月空间工具集，覆盖轨道设计与传播。',
        descriptionEn:
          'Cislunar toolkit with a Python interface and Rust core for orbit design and propagation.',
      },
      {
        slug: 'glossary-api',
        label: '词典数据接口',
        labelEn: 'Glossary Data API',
        description: '术语词典的公开 JSON 数据与 MCP 接入说明。',
        descriptionEn: 'Public JSON glossary data and MCP integration notes.',
      },
    ],
  },
];
