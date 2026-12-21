import { describe, expect, test } from 'vitest';
import {
  SITE_BASE_URL,
  buildAlternates,
  buildJsonLd,
  buildSeoHead,
  parseKeywordList,
  toDateOnly,
} from './seo-plugin';

const ALL_PATHS = new Set([
  '/',
  '/en/',
  '/cislunar-orbits/dro/mechanics/',
  '/en/cislunar-orbits/dro/mechanics/',
  '/glossary/fundamentals/synodic-period/',
  '/en/glossary/fundamentals/synodic-period/',
  '/glossary/',
  '/en/glossary/',
  '/references/',
  '/ai-chat/',
  '/GLOSSARY/',
  '/en/GLOSSARY/',
  '/404.html',
]);

type HeadEntry = [string, Record<string, string>, string?];

function findLinks(head: HeadEntry[], rel: string) {
  return head.filter(([tag, attrs]) => tag === 'link' && attrs.rel === rel);
}

function findMeta(head: HeadEntry[], key: 'name' | 'property', value: string) {
  return head.filter(([tag, attrs]) => tag === 'meta' && attrs[key] === value);
}

function findJsonLd(head: HeadEntry[]) {
  const entry = head.find(
    ([tag, attrs]) => tag === 'script' && attrs.type === 'application/ld+json',
  );
  return entry ? JSON.parse(entry[2] ?? '{}') : null;
}

describe('buildAlternates', () => {
  test('列出同一路径在两种语言下实际存在的页面', () => {
    expect(buildAlternates('/', ALL_PATHS)).toEqual([
      { lang: 'zh-CN', path: '/' },
      { lang: 'en-US', path: '/en/' },
    ]);
    expect(buildAlternates('/glossary/fundamentals/synodic-period/', ALL_PATHS)).toEqual([
      { lang: 'zh-CN', path: '/glossary/fundamentals/synodic-period/' },
      { lang: 'en-US', path: '/en/glossary/fundamentals/synodic-period/' },
    ]);
  });

  test('缺失的英文页面不产生不存在的 alternate', () => {
    expect(buildAlternates('/references/', ALL_PATHS)).toEqual([
      { lang: 'zh-CN', path: '/references/' },
    ]);
  });
});

describe('buildSeoHead', () => {
  test('术语词条输出 canonical、hreflang、robots、关键词与 DefinedTerm', () => {
    const head = buildSeoHead(
      {
        path: '/glossary/fundamentals/synodic-period/',
        title: '会合周期（Synodic Period）',
        frontmatter: {
          title: '会合周期（Synodic Period）',
          description: '两个运动天体回到相同相对构型所需的时间。',
          keywords: '会合周期, synodic period, 月球会合周期',
          author: '天疆说',
          date: '2026-07-31',
          lastUpdated: '2026-11-12',
          aliases: ['Synodic Period'],
        },
      },
      ALL_PATHS,
    );

    expect(findLinks(head, 'canonical')).toEqual([
      [
        'link',
        { rel: 'canonical', href: `${SITE_BASE_URL}/glossary/fundamentals/synodic-period/` },
      ],
    ]);
    const hreflangs = findLinks(head, 'alternate').map(([, attrs]) => attrs);
    expect(hreflangs).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ hreflang: 'zh-CN' }),
        expect.objectContaining({ hreflang: 'en-US' }),
        expect.objectContaining({ hreflang: 'x-default' }),
      ]),
    );
    expect(findMeta(head, 'name', 'robots')[0]?.[1].content).toBe(
      'index,follow,max-image-preview:large',
    );
    expect(findMeta(head, 'name', 'keywords')[0]?.[1].content).toBe(
      '会合周期, synodic period, 月球会合周期',
    );
    expect(findMeta(head, 'name', 'author')[0]?.[1].content).toBe('天疆说');
    expect(findMeta(head, 'property', 'og:locale')[0]?.[1].content).toBe('zh_CN');
    expect(findMeta(head, 'property', 'og:locale:alternate')[0]?.[1].content).toBe('en_US');

    const jsonLd = findJsonLd(head);
    const term = jsonLd['@graph'].find(
      (node: Record<string, unknown>) => node['@type'] === 'DefinedTerm',
    );
    expect(term).toMatchObject({
      '@type': 'DefinedTerm',
      name: '会合周期（Synodic Period）',
      url: `${SITE_BASE_URL}/glossary/fundamentals/synodic-period/`,
      alternateName: ['Synodic Period'],
    });
    expect(term.inDefinedTermSet.name).toBe('地月空间术语词典');
    expect(
      jsonLd['@graph'].some((node: Record<string, unknown>) => node['@type'] === 'BreadcrumbList'),
    ).toBe(true);
  });

  test('长文页输出 Article 与发布日期、修改日期', () => {
    const head = buildSeoHead(
      {
        path: '/cislunar-orbits/dro/mechanics/',
        title: 'DRO 动力学',
        frontmatter: {
          title: 'DRO 动力学',
          description: '远距离逆行轨道的逆行几何与稳定性分析。',
          keywords: 'DRO, 远距离逆行轨道',
          author: '天疆说',
          date: '2026-07-31',
          lastUpdated: '2026-11-07',
        },
      },
      ALL_PATHS,
    );

    const jsonLd = findJsonLd(head);
    const article = jsonLd['@graph'].find(
      (node: Record<string, unknown>) => node['@type'] === 'Article',
    );
    expect(article).toMatchObject({
      '@type': 'Article',
      headline: 'DRO 动力学',
      datePublished: '2026-07-31',
      dateModified: '2026-11-07',
    });
    expect(findMeta(head, 'property', 'article:modified_time')[0]?.[1].content).toBe('2026-11-07');
  });

  test('英文页面使用英文站点名与语言标记', () => {
    const head = buildSeoHead(
      {
        path: '/en/glossary/fundamentals/synodic-period/',
        title: 'Synodic Period',
        frontmatter: {
          title: 'Synodic Period',
          description:
            'The time required for two moving bodies to return to the same relative configuration.',
        },
      },
      ALL_PATHS,
    );

    expect(findMeta(head, 'property', 'og:locale')[0]?.[1].content).toBe('en_US');
    const hreflangs = findLinks(head, 'alternate').map(([, attrs]) => attrs.hreflang);
    expect(hreflangs).toContain('zh-CN');
    const jsonLd = findJsonLd(head);
    const term = jsonLd['@graph'].find(
      (node: Record<string, unknown>) => node['@type'] === 'DefinedTerm',
    );
    expect(term.inLanguage).toBe('en-US');
    expect(term.inDefinedTermSet.url).toBe(`${SITE_BASE_URL}/en/glossary/`);
    expect(term.isPartOf).toMatchObject({
      '@id': `${SITE_BASE_URL}/en/#website`,
      url: `${SITE_BASE_URL}/en/`,
    });
  });

  test('首页输出 WebSite 结构', () => {
    const head = buildSeoHead(
      {
        path: '/',
        title: '地月空间入门指南',
        frontmatter: {
          title: '地月空间入门指南',
          description: '面向中文读者的地月空间知识库。',
        },
      },
      ALL_PATHS,
    );
    const jsonLd = findJsonLd(head);
    expect(jsonLd).toMatchObject({
      '@type': 'WebSite',
      '@id': `${SITE_BASE_URL}/#website`,
      url: `${SITE_BASE_URL}/`,
      name: '地月空间入门指南',
      inLanguage: 'zh-CN',
    });
  });

  test('英文首页输出指向 /en/ 的 WebSite 结构', () => {
    const head = buildSeoHead(
      {
        path: '/en/',
        title: 'Cislunar Space Guide',
        frontmatter: {
          title: 'Cislunar Space Guide',
          description: 'A systematic guide to cislunar space.',
        },
      },
      ALL_PATHS,
    );
    const jsonLd = findJsonLd(head);
    expect(jsonLd).toMatchObject({
      '@type': 'WebSite',
      '@id': `${SITE_BASE_URL}/en/#website`,
      url: `${SITE_BASE_URL}/en/`,
      name: 'Cislunar Space Guide',
      inLanguage: 'en-US',
    });
  });

  test('缺少 keywords 时回退到站点默认关键词', () => {
    const zhHead = buildSeoHead(
      {
        path: '/ai-chat/',
        title: 'AI问答',
        frontmatter: {
          title: 'AI问答',
          description: '使用 AI 助手了解地月空间知识。',
        },
      },
      ALL_PATHS,
    );
    expect(findMeta(zhHead, 'name', 'keywords')[0]?.[1].content).toBe(
      '地月空间, 轨道力学, 平动点轨道, NRHO, 探月工程, 术语词典',
    );

    const enHead = buildSeoHead(
      {
        path: '/en/GLOSSARY/',
        title: 'Glossary',
        frontmatter: {
          title: 'Glossary',
          description: 'Engineering glossary for the site.',
        },
      },
      ALL_PATHS,
    );
    expect(findMeta(enHead, 'name', 'keywords')[0]?.[1].content).toBe(
      'cislunar space, orbital mechanics, libration point orbits, NRHO, lunar exploration, glossary',
    );
  });

  test('非文章的普通页面输出 WebPage 与 BreadcrumbList 结构', () => {
    const head = buildSeoHead(
      {
        path: '/references/',
        title: '参考文献',
        frontmatter: {
          title: '参考文献',
          description: '全站正文引用的地月空间文献汇总。',
          keywords: '参考文献, 地月空间',
        },
      },
      ALL_PATHS,
    );
    const jsonLd = findJsonLd(head);
    const page = jsonLd['@graph'].find(
      (node: Record<string, unknown>) => node['@type'] === 'WebPage',
    );
    expect(page).toMatchObject({
      '@type': 'WebPage',
      name: '参考文献',
      url: `${SITE_BASE_URL}/references/`,
      inLanguage: 'zh-CN',
    });
    expect(page.isPartOf).toMatchObject({
      '@id': `${SITE_BASE_URL}/#website`,
      url: `${SITE_BASE_URL}/`,
    });
    const breadcrumb = jsonLd['@graph'].find(
      (node: Record<string, unknown>) => node['@type'] === 'BreadcrumbList',
    );
    expect(breadcrumb).toBeDefined();
    expect(breadcrumb.itemListElement.length).toBeGreaterThanOrEqual(2);
  });

  test('术语词典首页输出 DefinedTermSet，AI 问答页输出 WebApplication，内部工程词汇表输出 noindex', () => {
    const glossaryHead = buildSeoHead(
      {
        path: '/glossary/',
        title: '地月空间术语词典',
        frontmatter: {
          title: '地月空间术语词典',
          description: '地月空间专业术语体系。',
        },
      },
      ALL_PATHS,
    );
    const termSet = findJsonLd(glossaryHead)['@graph'].find(
      (node: Record<string, unknown>) => node['@type'] === 'DefinedTermSet',
    );
    expect(termSet).toMatchObject({
      '@type': 'DefinedTermSet',
      '@id': `${SITE_BASE_URL}/glossary/#termset`,
      isAccessibleForFree: true,
    });

    const aiHead = buildSeoHead(
      {
        path: '/ai-chat/',
        title: 'AI问答',
        frontmatter: {
          title: 'AI问答',
          description: '使用 AI 助手了解地月空间知识。',
        },
      },
      ALL_PATHS,
    );
    const app = findJsonLd(aiHead)['@graph'].find(
      (node: Record<string, unknown>) => node['@type'] === 'WebApplication',
    );
    expect(app).toMatchObject({
      '@type': 'WebApplication',
      applicationCategory: 'EducationalApplication',
      isAccessibleForFree: true,
    });

    const internalHead = buildSeoHead(
      {
        path: '/GLOSSARY/',
        title: 'GLOSSARY',
        frontmatter: { title: 'GLOSSARY', description: '内部词汇表。' },
      },
      ALL_PATHS,
    );
    expect(findMeta(internalHead, 'name', 'robots')[0]?.[1].content).toBe('noindex,follow');
  });

  test('首页与长文输出 Organization sameAs、license 与关键词等实体字段', () => {
    const homeLd = findJsonLd(
      buildSeoHead(
        {
          path: '/',
          title: '地月空间入门指南',
          frontmatter: { title: '地月空间入门指南', description: '地月空间知识库。' },
        },
        ALL_PATHS,
      ),
    );
    expect(homeLd.alternateName).toContain('Cislunar Space Guide');
    expect(homeLd.publisher.sameAs).toContain('https://github.com/ouyangjiahong26/cislunarspace');
    expect(homeLd.isAccessibleForFree).toBe(true);

    const articleLd = findJsonLd(
      buildSeoHead(
        {
          path: '/cislunar-orbits/dro/mechanics/',
          title: 'DRO 动力学',
          frontmatter: {
            title: 'DRO 动力学',
            description: '远距离逆行轨道的逆行几何与稳定性分析。',
            keywords: 'DRO, 远距离逆行轨道',
          },
        },
        ALL_PATHS,
      ),
    );
    const article = articleLd['@graph'].find(
      (node: Record<string, unknown>) => node['@type'] === 'Article',
    );
    expect(article.keywords).toEqual(['DRO', '远距离逆行轨道']);
    expect(article.image).toBe(`${SITE_BASE_URL}/logo.png`);
    expect(article.isAccessibleForFree).toBe(true);
    expect(article.publisher.sameAs).toContain('https://github.com/ouyangjiahong26/cislunarspace');
  });

  test('术语词条从别名或标题括号提取 termCode', () => {
    const head = buildSeoHead(
      {
        path: '/glossary/fundamentals/synodic-period/',
        title: '近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）',
        frontmatter: {
          title: '近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）',
          description: '近稳定的晕轨道族子集。',
          aliases: ['9:2 NRHO', 'NRHO'],
        },
      },
      ALL_PATHS,
    );
    const term = findJsonLd(head)['@graph'].find(
      (node: Record<string, unknown>) => node['@type'] === 'DefinedTerm',
    );
    expect(term.termCode).toBe('NRHO');
    expect(term.inDefinedTermSet['@id']).toBe(`${SITE_BASE_URL}/glossary/#termset`);
  });

  test('404 页面只输出 noindex', () => {
    const head = buildSeoHead({ path: '/404.html', frontmatter: {} }, ALL_PATHS);
    expect(head).toEqual([['meta', { name: 'robots', content: 'noindex,follow' }]]);
    expect(buildJsonLd({ path: '/404.html', frontmatter: {} }, ALL_PATHS)).toBeNull();
  });
});

describe('parseKeywordList', () => {
  test('解析逗号分隔字符串与数组', () => {
    expect(parseKeywordList('地月空间, 轨道力学，NRHO')).toEqual(['地月空间', '轨道力学', 'NRHO']);
    expect(parseKeywordList(['A', 'B, C'])).toEqual(['A', 'B', 'C']);
    expect(parseKeywordList(undefined)).toEqual([]);
  });
});

describe('toDateOnly', () => {
  test('统一字符串日期与 Date 对象', () => {
    expect(toDateOnly('2026-11-12')).toBe('2026-11-12');
    expect(toDateOnly('2026-11-12T00:00:00.000Z')).toBe('2026-11-12');
    expect(toDateOnly(new Date('2026-11-12T00:00:00.000Z'))).toBe('2026-11-12');
    expect(toDateOnly('not-a-date')).toBeUndefined();
  });
});
