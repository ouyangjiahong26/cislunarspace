import type { Plugin } from 'vuepress';
import { buildBreadcrumbs, classifyPageTemplate } from './theme/navigation/page-navigation';
import { localeFromPath, stripLocalePrefix, type SiteLocale } from './utils/locale';

export const SITE_BASE_URL = 'https://cislunarspace.cn';

type HeadEntry = [string, Record<string, string>, string?];

export interface SeoPage {
  path: string;
  title?: string;
  frontmatter: Record<string, unknown>;
}

interface LocaleMeta {
  prefix: string;
  lang: string;
  ogLocale: string;
  siteName: string;
  siteDescription: string;
  glossaryName: string;
  defaultKeywords: string;
}

const LOCALE_META: Record<SiteLocale, LocaleMeta> = {
  zh: {
    prefix: '/',
    lang: 'zh-CN',
    ogLocale: 'zh_CN',
    siteName: '地月空间入门指南',
    siteDescription:
      '面向中文读者的地月空间知识库，梳理地月空间定义、轨道力学、平动点轨道、探月工程与航天任务，提供术语词典、研究前沿与工具资源。',
    glossaryName: '地月空间术语词典',
    defaultKeywords: '地月空间, 轨道力学, 平动点轨道, NRHO, 探月工程, 术语词典',
  },
  en: {
    prefix: '/en/',
    lang: 'en-US',
    ogLocale: 'en_US',
    siteName: 'Cislunar Space Guide',
    siteDescription:
      'A systematic guide to cislunar space science, orbital mechanics, libration point orbits, and lunar exploration, with a glossary, research frontiers, and tool resources.',
    glossaryName: 'Cislunar Space Glossary',
    defaultKeywords:
      'cislunar space, orbital mechanics, libration point orbits, NRHO, lunar exploration, glossary',
  },
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}/;

/** 把页面路径拆成语言前缀与不含前缀的路径尾部。 */
function routeSuffix(path: string, prefix: string): string {
  if (path === prefix) return '';
  if (path.startsWith(prefix)) return path.slice(prefix.length);
  return path.replace(/^\//, '');
}

function toText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** 接受逗号分隔字符串或字符串数组，输出去空白后的关键词列表。 */
export function parseKeywordList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item) => parseKeywordList(item));
  }
  if (typeof value !== 'string') return [];
  return value
    .split(/[,，]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

/** 把 frontmatter 日期或 Date 对象统一成 YYYY-MM-DD，无法解析时返回 undefined。 */
export function toDateOnly(value: unknown): string | undefined {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? undefined : value.toISOString().slice(0, 10);
  }
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return DATE_RE.test(trimmed) ? trimmed.slice(0, 10) : undefined;
}

/** 计算某页面在其他语言下的对应路径，只保留页面集合中实际存在的语言版本。 */
export function buildAlternates(
  path: string,
  allPaths: ReadonlySet<string>,
): Array<{ lang: string; path: string }> {
  const currentLocale = localeFromPath(path);
  const prefix = LOCALE_META[currentLocale].prefix;
  const suffix = routeSuffix(path, prefix);
  const alternates: Array<{ lang: string; path: string }> = [];
  for (const meta of Object.values(LOCALE_META)) {
    const candidate = `${meta.prefix}${suffix}`;
    if (candidate === path || allPaths.has(candidate)) {
      alternates.push({ lang: meta.lang, path: candidate });
    }
  }
  return alternates;
}

function buildHreflangLinks(path: string, allPaths: ReadonlySet<string>): HeadEntry[] {
  const alternates = buildAlternates(path, allPaths);
  const links: HeadEntry[] = alternates.map((alternate) => [
    'link',
    { rel: 'alternate', hreflang: alternate.lang, href: SITE_BASE_URL + alternate.path },
  ]);
  if (alternates.length > 1) {
    const fallback = alternates.find((alternate) => alternate.lang === 'zh-CN') ?? alternates[0];
    links.push([
      'link',
      { rel: 'alternate', hreflang: 'x-default', href: SITE_BASE_URL + fallback.path },
    ]);
  }
  return links;
}

function buildBreadcrumbNode(
  crumbs: Array<{ label: string; path: string | null }>,
  id: string,
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      ...(crumb.path ? { item: SITE_BASE_URL + crumb.path } : {}),
    })),
  };
}

/** 按页面类型生成 schema.org JSON-LD 结构。 */
export function buildJsonLd(
  page: SeoPage,
  allPaths: ReadonlySet<string>,
): Record<string, unknown> | null {
  if (page.path === '/404.html') return null;

  const fm = page.frontmatter ?? {};
  const locale = localeFromPath(page.path);
  const meta = LOCALE_META[locale];
  const url = SITE_BASE_URL + page.path;
  const route = stripLocalePrefix(page.path);
  const title = toText(page.title) || toText(fm.title) || meta.siteName;
  const description = toText(fm.description) || meta.siteDescription;
  const siteRoot = `${SITE_BASE_URL}${locale === 'en' ? '/en/' : '/'}`;
  const websiteId = `${siteRoot}#website`;
  const websiteRef = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: meta.siteName,
    url: siteRoot,
  };

  if (route === '/') {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteRoot,
      name: meta.siteName,
      description,
      inLanguage: meta.lang,
    };
  }

  const routeExists = (candidate: string) => allPaths.has(candidate);
  const crumbs = buildBreadcrumbs(page.path, title, undefined, undefined, routeExists);
  const templateKind = classifyPageTemplate(page.path, fm);
  const graph: Array<Record<string, unknown>> = [];

  if (templateKind === 'glossary-entry') {
    const aliases = parseKeywordList(fm.aliases);
    graph.push({
      '@type': 'DefinedTerm',
      '@id': `${url}#term`,
      name: title,
      description,
      url,
      inLanguage: meta.lang,
      inDefinedTermSet: {
        '@type': 'DefinedTermSet',
        name: meta.glossaryName,
        url: `${SITE_BASE_URL}${locale === 'en' ? '/en/glossary/' : '/glossary/'}`,
      },
      ...(aliases.length > 0 ? { alternateName: aliases } : {}),
      isPartOf: websiteRef,
    });
  } else if (templateKind === 'long-article') {
    const published = toDateOnly(fm.date);
    const modified = toDateOnly(fm.lastUpdated) ?? published;
    const authorName = toText(fm.author);
    graph.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: title,
      description,
      url,
      mainEntityOfPage: url,
      inLanguage: meta.lang,
      ...(published ? { datePublished: published } : {}),
      ...(modified ? { dateModified: modified } : {}),
      ...(authorName ? { author: { '@type': 'Organization', name: authorName } } : {}),
      publisher: {
        '@type': 'Organization',
        name: meta.siteName,
        url: `${SITE_BASE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${SITE_BASE_URL}/logo.png` },
      },
      isPartOf: websiteRef,
    });
  } else {
    graph.push({
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      name: title,
      description,
      url,
      inLanguage: meta.lang,
      isPartOf: websiteRef,
    });
  }

  if (crumbs.length > 1) {
    graph.push(buildBreadcrumbNode(crumbs, `${url}#breadcrumb`));
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** 生成页面需要的 SEO head 项，包含 canonical、hreflang、robots、关键词与 JSON-LD。 */
export function buildSeoHead(page: SeoPage, allPaths: ReadonlySet<string>): HeadEntry[] {
  const fm = page.frontmatter ?? {};

  if (page.path === '/404.html') {
    return [['meta', { name: 'robots', content: 'noindex,follow' }]];
  }

  const locale = localeFromPath(page.path);
  const meta = LOCALE_META[locale];
  const head: HeadEntry[] = [];

  head.push(['link', { rel: 'canonical', href: SITE_BASE_URL + page.path }]);
  head.push(...buildHreflangLinks(page.path, allPaths));
  head.push(['meta', { name: 'robots', content: 'index,follow,max-image-preview:large' }]);

  const keywords = parseKeywordList(fm.keywords);
  const keywordList = keywords.length > 0 ? keywords : parseKeywordList(meta.defaultKeywords);
  head.push(['meta', { name: 'keywords', content: keywordList.join(', ') }]);

  const author = toText(fm.author);
  if (author) head.push(['meta', { name: 'author', content: author }]);

  head.push(['meta', { property: 'og:locale', content: meta.ogLocale }]);
  const alternates = buildAlternates(page.path, allPaths);
  for (const alternate of alternates) {
    if (alternate.path === page.path) continue;
    const alternateMeta = Object.values(LOCALE_META).find(
      (candidate) => candidate.lang === alternate.lang,
    );
    if (alternateMeta) {
      head.push(['meta', { property: 'og:locale:alternate', content: alternateMeta.ogLocale }]);
    }
  }

  const templateKind = classifyPageTemplate(page.path, fm);
  if (templateKind === 'long-article' || templateKind === 'glossary-entry') {
    const published = toDateOnly(fm.date);
    const modified = toDateOnly(fm.lastUpdated) ?? published;
    if (published) {
      head.push(['meta', { property: 'article:published_time', content: published }]);
    }
    if (modified) {
      head.push(['meta', { property: 'article:modified_time', content: modified }]);
    }
  }

  const jsonLd = buildJsonLd(page, allPaths);
  if (jsonLd) {
    const payload = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
    head.push(['script', { type: 'application/ld+json' }, payload]);
  }

  return head;
}

const seoPlugin: Plugin = {
  name: 'cislunar-seo',

  onInitialized(app) {
    const allPaths = new Set(app.pages.map((page) => page.path));
    for (const page of app.pages) {
      const fm = page.frontmatter as Record<string, unknown>;
      const head = (fm.head as HeadEntry[] | undefined) ?? [];
      head.push(...buildSeoHead({ path: page.path, title: page.title, frontmatter: fm }, allPaths));
      fm.head = head;
    }
  },
};

export default seoPlugin;
