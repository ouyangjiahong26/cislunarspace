import { describe, expect, it } from 'vitest';
import { createTaxonomyModule } from '../../taxonomy/module';
import type { TaxonomyNode } from '../../taxonomy/types';
import { GLOSSARY_ROOT_ID, taxonomy as siteTaxonomy } from '../../taxonomy/index';
import {
  buildAdjacentPages,
  buildBreadcrumbs,
  buildPortalGlossaryLinks,
  buildRelatedPages,
  buildSectionNavigation,
  buildSiteNavigation,
  classifyPageTemplate,
  isPortalCardSection,
  isWideSurface,
  parseGlossaryCategoryCounts,
} from './page-navigation';

const nodes: TaxonomyNode[] = [
  {
    id: 'what-is-cislunarspace',
    kind: 'section',
    label: '什么是地月空间',
    path: '/what-is-cislunarspace/',
    order: 5,
    parentId: null,
  },
  {
    id: 'orbits',
    kind: 'section',
    label: '地月空间轨道',
    path: '/cislunar-orbits/',
    order: 10,
    parentId: null,
  },
  {
    id: 'orbits/nrho',
    kind: 'group',
    label: 'NRHO 近直线晕轨道',
    path: '/cislunar-orbits/nrho/',
    order: 10,
    parentId: 'orbits',
  },
  {
    id: 'orbits/nrho/l1',
    kind: 'page',
    label: 'L1 点 NRHO',
    path: '/cislunar-orbits/nrho/l1-nrho/',
    order: 10,
    parentId: 'orbits/nrho',
  },
  {
    id: 'orbits/nrho/l2',
    kind: 'page',
    label: 'L2 点 NRHO',
    path: '/cislunar-orbits/nrho/l2-nrho/',
    order: 20,
    parentId: 'orbits/nrho',
  },
  {
    id: 'orbits/display',
    kind: 'group',
    label: '补充阅读',
    path: null,
    order: 20,
    parentId: 'orbits',
  },
  {
    id: 'orbits/display/extra',
    kind: 'page',
    label: '补充页面',
    path: '/cislunar-orbits/extra/',
    order: 10,
    parentId: 'orbits/display',
  },
  {
    id: 'tools',
    kind: 'section',
    label: '数据与工具',
    path: '/resources-tools/',
    order: 20,
    parentId: null,
  },
  {
    id: 'tools/datasets',
    kind: 'page',
    label: '空间数据集',
    path: '/resources-tools/datasets/',
    order: 10,
    parentId: 'tools',
  },
  {
    id: 'tools/glossary-api',
    kind: 'page',
    label: '词典数据接口',
    path: '/resources-tools/glossary-api/',
    order: 20,
    parentId: 'tools',
  },
];

const taxonomy = createTaxonomyModule(nodes);
const glossaryCategories = [
  {
    slug: 'fundamentals',
    label: '基础概念',
    order: 10,
    parentSlug: null,
  },
  {
    slug: 'dynamics',
    label: '动力学与数学基础',
    order: 20,
    parentSlug: null,
  },
];

describe('classifyPageTemplate', () => {
  it('distinguishes special, section-index, long-article, glossary-entry, and tool-page routes', () => {
    expect(classifyPageTemplate('/', {}, taxonomy)).toBe('special');
    expect(classifyPageTemplate('/ai-chat', {}, taxonomy)).toBe('special');
    expect(classifyPageTemplate('/cislunar-orbits/', {}, taxonomy)).toBe('section-index');
    expect(classifyPageTemplate('/cislunar-orbits/nrho/', {}, taxonomy)).toBe('section-index');
    expect(classifyPageTemplate('/cislunar-orbits/nrho/l1-nrho/', {}, taxonomy)).toBe(
      'long-article',
    );
    expect(classifyPageTemplate('/resources-tools/', {}, taxonomy)).toBe('section-index');
    expect(
      classifyPageTemplate('/glossary/fundamentals/inertial-reference-frames/', {}, taxonomy),
    ).toBe('glossary-entry');
    expect(classifyPageTemplate('/glossary/fundamentals/', {}, taxonomy)).toBe('section-index');
    expect(classifyPageTemplate('/resources-tools/glossary-api/', {}, taxonomy)).toBe('tool-page');
    expect(
      classifyPageTemplate(
        '/research-frontiers/publications/',
        {
          pageClass: 'publication-board-page',
        },
        taxonomy,
      ),
    ).toBe('tool-page');
  });
});

describe('isWideSurface', () => {
  it('recognizes wide surfaces when template classes are appended', () => {
    expect(isWideSurface('publication-board-page page-template-tool-page')).toBe(true);
    expect(isWideSurface('portal-home page-template-special')).toBe(true);
    expect(isWideSurface('page-template-long-article')).toBe(false);
  });
});

describe('buildBreadcrumbs', () => {
  it('builds the taxonomy ancestor chain for a long article', () => {
    expect(
      buildBreadcrumbs(
        '/cislunar-orbits/nrho/l1-nrho/',
        'L1 近直线晕轨道',
        taxonomy,
        glossaryCategories,
      ),
    ).toEqual([
      { label: '首页', path: '/' },
      { label: '地月空间轨道', path: '/cislunar-orbits/' },
      { label: 'NRHO 近直线晕轨道', path: '/cislunar-orbits/nrho/' },
      { label: 'L1 近直线晕轨道', path: '/cislunar-orbits/nrho/l1-nrho/' },
    ]);
  });

  it('does not duplicate a section or group index title', () => {
    expect(
      buildBreadcrumbs('/cislunar-orbits/nrho/', 'NRHO 近直线晕轨道', taxonomy, glossaryCategories),
    ).toEqual([
      { label: '首页', path: '/' },
      { label: '地月空间轨道', path: '/cislunar-orbits/' },
      { label: 'NRHO 近直线晕轨道', path: '/cislunar-orbits/nrho/' },
    ]);
  });

  it('keeps one current crumb when the page title differs from the section label', () => {
    expect(
      buildBreadcrumbs('/what-is-cislunarspace/', '地月空间是什么？', taxonomy, glossaryCategories),
    ).toEqual([
      { label: '首页', path: '/' },
      { label: '什么是地月空间', path: '/what-is-cislunarspace/' },
    ]);
  });

  it('adds glossary category breadcrumbs for glossary entries', () => {
    expect(
      buildBreadcrumbs(
        '/glossary/fundamentals/inertial-reference-frames/',
        '惯性参考系',
        taxonomy,
        glossaryCategories,
      ),
    ).toEqual([
      { label: '首页', path: '/' },
      { label: '术语词典', path: '/glossary/' },
      { label: '基础概念', path: '/glossary/fundamentals/' },
      { label: '惯性参考系', path: '/glossary/fundamentals/inertial-reference-frames/' },
    ]);
  });
});

describe('buildSectionNavigation', () => {
  it('renders the section tree and marks the current page', () => {
    const nav = buildSectionNavigation('/cislunar-orbits/nrho/l1-nrho/', taxonomy);

    expect(nav?.label).toBe('地月空间轨道');
    expect(nav?.items.map((item) => item.label)).toEqual(['NRHO 近直线晕轨道', '补充阅读']);
    expect(nav?.items[0]?.children[0]).toMatchObject({
      label: 'L1 点 NRHO',
      path: '/cislunar-orbits/nrho/l1-nrho/',
      current: true,
    });
    expect(nav?.items[1]).toMatchObject({ label: '补充阅读', path: null });
  });

  it('returns glossary category navigation for glossary entries', () => {
    const nav = buildSectionNavigation(
      '/glossary/fundamentals/inertial-reference-frames/',
      taxonomy,
      glossaryCategories,
    );

    expect(nav?.label).toBe('术语词典');
    expect(nav?.items).toEqual([
      {
        id: 'glossary/fundamentals',
        label: '基础概念',
        path: '/glossary/fundamentals/',
        depth: 0,
        current: true,
        children: [],
      },
      {
        id: 'glossary/dynamics',
        label: '动力学与数学基础',
        path: '/glossary/dynamics/',
        depth: 0,
        current: false,
        children: [],
      },
    ]);
  });

  it('filters glossary categories without an index page from section navigation', () => {
    const categories = [
      ...glossaryCategories,
      {
        slug: 'doctrine',
        label: '军事太空条令',
        order: 30,
        parentSlug: null,
      },
    ];
    const routeExists = (path: string) =>
      path === '/glossary/fundamentals/' || path === '/glossary/dynamics/';
    const nav = buildSectionNavigation(
      '/glossary/fundamentals/inertial-reference-frames/',
      taxonomy,
      categories,
      routeExists,
    );
    expect(nav?.items.map((item) => item.id)).toEqual([
      'glossary/fundamentals',
      'glossary/dynamics',
    ]);
  });
});

describe('buildAdjacentPages', () => {
  it('moves through the section reading order', () => {
    expect(buildAdjacentPages('/cislunar-orbits/nrho/l1-nrho/', taxonomy)).toEqual({
      previous: { label: 'NRHO 近直线晕轨道', path: '/cislunar-orbits/nrho/' },
      next: { label: 'L2 点 NRHO', path: '/cislunar-orbits/nrho/l2-nrho/' },
    });
  });

  it('returns no previous page at the start of a section and no next page at the end', () => {
    expect(buildAdjacentPages('/cislunar-orbits/', taxonomy)).toEqual({
      previous: null,
      next: { label: 'NRHO 近直线晕轨道', path: '/cislunar-orbits/nrho/' },
    });
    expect(buildAdjacentPages('/cislunar-orbits/extra/', taxonomy)).toEqual({
      previous: { label: 'L2 点 NRHO', path: '/cislunar-orbits/nrho/l2-nrho/' },
      next: null,
    });
  });
});

describe('buildSiteNavigation', () => {
  it('按建议学习顺序列出板块，并标记当前板块与当前页', () => {
    const sections = buildSiteNavigation('/cislunar-orbits/nrho/l1-nrho/', taxonomy);
    // 夹具里地月空间轨道的 id 是 orbits，不在学习顺序表内，排在表内板块之后
    expect(sections.map((section) => section.id)).toEqual([
      'what-is-cislunarspace',
      'orbits',
      'tools',
    ]);
    const orbits = sections[1]!;
    expect(orbits.current).toBe(false);
    expect(orbits.active).toBe(true);
    expect(orbits.items[0]).toMatchObject({
      label: 'NRHO 近直线晕轨道',
      current: false,
    });
    expect(orbits.items[0]!.children[0]).toMatchObject({
      label: 'L1 点 NRHO',
      current: true,
    });
  });

  it('板块入口页把板块本身标为当前页', () => {
    const sections = buildSiteNavigation('/what-is-cislunarspace/', taxonomy);
    expect(sections[0]).toMatchObject({ current: true, active: true });
  });

  it('不在任何板块内的页面不标记任何板块', () => {
    const sections = buildSiteNavigation('/references/', taxonomy);
    expect(sections.every((section) => !section.current && !section.active)).toBe(true);
  });
});

describe('buildRelatedPages', () => {
  it('returns sibling tools for a tool page', () => {
    expect(buildRelatedPages('/resources-tools/glossary-api/', taxonomy)).toEqual([
      { label: '空间数据集', path: '/resources-tools/datasets/' },
    ]);
  });

  it('returns glossary category and index links for a glossary entry', () => {
    expect(
      buildRelatedPages(
        '/glossary/fundamentals/inertial-reference-frames/',
        taxonomy,
        glossaryCategories,
      ),
    ).toEqual([
      { label: '基础概念', path: '/glossary/fundamentals/' },
      { label: '术语词典', path: '/glossary/' },
    ]);
  });
});

describe('English navigation fallback', () => {
  const englishNodes: TaxonomyNode[] = [
    {
      id: 'orbits',
      kind: 'section',
      label: '地月空间轨道',
      labelEn: 'Cislunar Orbits',
      path: '/cislunar-orbits/',
      order: 10,
      parentId: null,
    },
    {
      id: 'orbits/nrho',
      kind: 'group',
      label: 'NRHO 近直线晕轨道',
      labelEn: 'NRHO',
      path: '/cislunar-orbits/nrho/',
      order: 10,
      parentId: 'orbits',
    },
    {
      id: 'orbits/nrho/l1',
      kind: 'page',
      label: 'L1 点 NRHO',
      labelEn: 'L1 NRHO',
      path: '/cislunar-orbits/nrho/l1-nrho/',
      order: 10,
      parentId: 'orbits/nrho',
    },
    {
      id: 'orbits/nrho/l2',
      kind: 'page',
      label: 'L2 点 NRHO',
      labelEn: 'L2 NRHO',
      path: '/cislunar-orbits/nrho/l2-nrho/',
      order: 20,
      parentId: 'orbits/nrho',
    },
  ];
  const englishTaxonomy = createTaxonomyModule(englishNodes);
  const englishCategories = [
    { slug: 'dynamics', label: 'Dynamics and Mathematics', order: 20, parentSlug: null },
  ];
  const onlyNrhoExists = (path: string) => path === '/en/cislunar-orbits/nrho/';

  it('falls back to Chinese paths in breadcrumbs when an English target is missing', () => {
    expect(
      buildBreadcrumbs(
        '/en/cislunar-orbits/nrho/',
        'NRHO',
        englishTaxonomy,
        englishCategories,
        onlyNrhoExists,
      ),
    ).toEqual([
      { label: 'Home', path: '/' },
      { label: 'Cislunar Orbits', path: '/cislunar-orbits/' },
      { label: 'NRHO', path: '/en/cislunar-orbits/nrho/' },
    ]);
  });

  it('falls back in section and site navigation while keeping existing English routes', () => {
    const sectionNav = buildSectionNavigation(
      '/en/cislunar-orbits/nrho/',
      englishTaxonomy,
      englishCategories,
      onlyNrhoExists,
    );
    expect(sectionNav?.label).toBe('Cislunar Orbits');
    expect(sectionNav?.path).toBe('/cislunar-orbits/');
    expect(sectionNav?.items[0]).toMatchObject({
      label: 'NRHO',
      path: '/en/cislunar-orbits/nrho/',
      current: true,
    });

    const orbits = buildSiteNavigation(
      '/en/cislunar-orbits/nrho/',
      englishTaxonomy,
      onlyNrhoExists,
    )[0];
    expect(orbits).toMatchObject({
      id: 'orbits',
      label: 'Cislunar Orbits',
      path: '/cislunar-orbits/',
      active: true,
    });
  });

  it('falls back to Chinese glossary paths when English glossary pages are missing', () => {
    expect(
      buildBreadcrumbs(
        '/en/glossary/dynamics/foo/',
        'Foo',
        englishTaxonomy,
        englishCategories,
        onlyNrhoExists,
      ),
    ).toEqual([
      { label: 'Home', path: '/' },
      { label: 'Glossary', path: '/glossary/' },
      { label: 'Dynamics and Mathematics', path: '/glossary/dynamics/' },
      { label: 'Foo', path: '/glossary/dynamics/foo/' },
    ]);
  });

  it('falls back in adjacent reading order while keeping existing English targets', () => {
    expect(
      buildAdjacentPages('/en/cislunar-orbits/nrho/', englishTaxonomy, onlyNrhoExists),
    ).toEqual({
      previous: { label: 'Cislunar Orbits', path: '/cislunar-orbits/' },
      next: { label: 'L1 NRHO', path: '/cislunar-orbits/nrho/l1-nrho/' },
    });
  });

  it('falls back in related pages for English glossary entries and sibling pages', () => {
    expect(
      buildRelatedPages(
        '/en/glossary/dynamics/foo/',
        englishTaxonomy,
        englishCategories,
        onlyNrhoExists,
      ),
    ).toEqual([
      { label: 'Dynamics and Mathematics', path: '/glossary/dynamics/' },
      { label: 'Glossary', path: '/glossary/' },
    ]);
    expect(
      buildRelatedPages(
        '/en/cislunar-orbits/nrho/l1-nrho/',
        englishTaxonomy,
        englishCategories,
        onlyNrhoExists,
      ),
    ).toEqual([{ label: 'L2 NRHO', path: '/cislunar-orbits/nrho/l2-nrho/' }]);
  });
});

describe('buildPortalGlossaryLinks', () => {
  const publishedSlugs = [
    'fundamentals',
    'dynamics',
    'orbits',
    'navigation',
    'observation',
    'communication',
    'programs',
    'other',
  ];
  const publishedRoute = (path: string) =>
    publishedSlugs.some((slug) => path === `/glossary/${slug}/`);

  it('keeps only glossary categories with an existing route on the Chinese homepage', () => {
    const links = buildPortalGlossaryLinks(
      siteTaxonomy.children(GLOSSARY_ROOT_ID),
      'zh',
      publishedRoute,
    );
    expect(links).toEqual([
      { label: '基础概念', path: '/glossary/fundamentals/' },
      { label: '动力学与数学基础', path: '/glossary/dynamics/' },
      { label: '任务轨道', path: '/glossary/orbits/' },
      { label: '导航技术与系统', path: '/glossary/navigation/' },
      { label: '天文观测技术', path: '/glossary/observation/' },
      { label: '通信', path: '/glossary/communication/' },
      { label: '计划与项目', path: '/glossary/programs/' },
      { label: '其他技术', path: '/glossary/other/' },
    ]);
  });

  it('uses the existing English route fallback without hiding published categories', () => {
    const categories: TaxonomyNode[] = [
      {
        id: 'glossary/fundamentals',
        kind: 'glossary-category',
        label: '基础概念',
        labelEn: 'Fundamentals',
        path: null,
        order: 10,
        parentId: 'glossary',
        meta: { slug: 'fundamentals' },
      },
      {
        id: 'glossary/dynamics',
        kind: 'glossary-category',
        label: '动力学与数学基础',
        labelEn: 'Dynamics and Mathematics',
        path: null,
        order: 20,
        parentId: 'glossary',
        meta: { slug: 'dynamics' },
      },
      {
        id: 'glossary/doctrine',
        kind: 'glossary-category',
        label: '军事太空条令',
        labelEn: 'Military Space Doctrine',
        path: null,
        order: 30,
        parentId: 'glossary',
        meta: { slug: 'doctrine' },
      },
    ];
    const routeExists = (path: string) =>
      path === '/glossary/fundamentals/' || path === '/en/glossary/dynamics/';

    expect(buildPortalGlossaryLinks(categories, 'en', routeExists)).toEqual([
      { label: 'Fundamentals', path: '/glossary/fundamentals/' },
      { label: 'Dynamics and Mathematics', path: '/en/glossary/dynamics/' },
    ]);
  });
});

describe('isPortalCardSection', () => {
  it('把背景知识降级为学习路径节点，不放入首页栏目卡片', () => {
    expect(isPortalCardSection('background')).toBe(false);
    expect(isPortalCardSection('what-is-cislunarspace')).toBe(true);
    expect(isPortalCardSection('cislunar-orbits')).toBe(true);
    expect(isPortalCardSection('research-frontiers')).toBe(true);
    expect(isPortalCardSection('resources-tools')).toBe(true);
  });
});

describe('glossary subcategory navigation and homepage counts', () => {
  const subCategories = [
    ...glossaryCategories,
    {
      slug: 'dynamics/optimal-control',
      label: '最优控制与轨迹优化',
      order: 21,
      parentSlug: 'dynamics',
    },
  ];

  it('classifies a subcategory index as section-index and its entries as glossary-entry', () => {
    expect(classifyPageTemplate('/glossary/dynamics/optimal-control/')).toBe('section-index');
    expect(classifyPageTemplate('/glossary/dynamics/optimal-control/collocation/')).toBe(
      'glossary-entry',
    );
  });

  it('builds breadcrumbs with both the parent category and the subcategory', () => {
    expect(
      buildBreadcrumbs(
        '/glossary/dynamics/optimal-control/collocation/',
        '配点法',
        taxonomy,
        subCategories,
      ),
    ).toEqual([
      { label: '首页', path: '/' },
      { label: '术语词典', path: '/glossary/' },
      { label: '动力学与数学基础', path: '/glossary/dynamics/' },
      { label: '最优控制与轨迹优化', path: '/glossary/dynamics/optimal-control/' },
      { label: '配点法', path: '/glossary/dynamics/optimal-control/collocation/' },
    ]);
  });

  it('nests subcategories under their parent in glossary section navigation', () => {
    const nav = buildSectionNavigation(
      '/glossary/dynamics/optimal-control/collocation/',
      taxonomy,
      subCategories,
    );
    const dynamics = nav?.items.find((item) => item.id === 'glossary/dynamics');
    expect(dynamics?.children).toEqual([
      {
        id: 'glossary/dynamics/optimal-control',
        label: '最优控制与轨迹优化',
        path: '/glossary/dynamics/optimal-control/',
        depth: 1,
        current: true,
        children: [],
      },
    ]);
  });

  it('parses glossary homepage counts and attaches them to portal links', () => {
    const counts = parseGlossaryCategoryCounts(
      '| [基础概念](/glossary/fundamentals/) | 94 | 概览。 |\n' +
        '| [动力学与数学基础](/glossary/dynamics/) | 399 | 概览。 |\n',
    );
    expect(counts).toEqual({ fundamentals: 94, dynamics: 399 });
    const links = buildPortalGlossaryLinks(
      siteTaxonomy.children(GLOSSARY_ROOT_ID),
      'zh',
      (path) => path === '/glossary/fundamentals/' || path === '/glossary/dynamics/',
      counts,
    );
    expect(links).toEqual([
      { label: '基础概念', path: '/glossary/fundamentals/', count: 94 },
      { label: '动力学与数学基础', path: '/glossary/dynamics/', count: 399 },
    ]);
  });
});
