import {
  glossaryCategories as defaultGlossaryCategories,
  glossaryCategoriesEn,
  type GlossaryCategoryMeta,
} from '../../taxonomy/adapters/glossary-categories';
import { taxonomy as defaultTaxonomy } from '../../taxonomy/index';
import type { TaxonomyModule, TaxonomyNode } from '../../taxonomy/types';
import {
  localeFromPath,
  localizePath,
  localizedLabel,
  stripLocalePrefix,
  type RouteExists,
  type SiteLocale,
} from '../../utils/locale';

export type PageTemplateKind =
  'special' | 'long-article' | 'section-index' | 'glossary-entry' | 'tool-page';

export interface Breadcrumb {
  label: string;
  path: string | null;
}

export interface SectionNavigationItem {
  id: string;
  label: string;
  path: string | null;
  depth: number;
  current: boolean;
  children: SectionNavigationItem[];
}

export interface SectionNavigation {
  label: string;
  path: string;
  items: SectionNavigationItem[];
}

export interface AdjacentPages {
  previous: { label: string; path: string } | null;
  next: { label: string; path: string } | null;
}

function normalizeRoute(path: string): string {
  const raw = path.split(/[?#]/, 1)[0] || '/';
  if (raw === '/') return '/';
  if (/\.html$/i.test(raw)) return raw;
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function samePath(a: string | null, b: string | null): boolean {
  if (!a || !b) return false;
  return normalizeRoute(a) === normalizeRoute(b);
}

function categoriesFor(
  locale: SiteLocale,
  provided?: readonly GlossaryCategoryMeta[],
): readonly GlossaryCategoryMeta[] {
  if (provided) return provided;
  return locale === 'en' ? glossaryCategoriesEn : defaultGlossaryCategories;
}

function findSectionNode(route: string, taxonomy: TaxonomyModule): TaxonomyNode | null {
  let match: TaxonomyNode | null = null;
  for (const section of taxonomy.byKind('section', null)) {
    if (!section.path) continue;
    const sectionPath = normalizeRoute(section.path);
    if (!route.startsWith(sectionPath)) continue;
    if (!match || sectionPath.length > normalizeRoute(match.path ?? '').length) {
      match = section;
    }
  }
  return match;
}

function kindPriority(node: TaxonomyNode): number {
  switch (node.kind) {
    case 'section':
      return 0;
    case 'group':
      return 1;
    case 'page':
      return 2;
    case 'index':
      return 3;
    default:
      return 4;
  }
}

function findExactNode(route: string, taxonomy: TaxonomyModule): TaxonomyNode | null {
  const matches = taxonomy
    .all()
    .filter((node) => node.path !== null && samePath(node.path, route))
    .sort((a, b) => kindPriority(a) - kindPriority(b));
  return matches[0] ?? null;
}

function collectAncestors(node: TaxonomyNode, taxonomy: TaxonomyModule): TaxonomyNode[] {
  const chain: TaxonomyNode[] = [];
  let current: TaxonomyNode | null = node;
  while (current && current.kind !== 'navbar-root') {
    chain.push(current);
    current = current.parentId ? taxonomy.get(current.parentId) : null;
  }
  return chain.reverse();
}

function childrenNavigation(
  parent: TaxonomyNode,
  route: string,
  taxonomy: TaxonomyModule,
  depth: number,
  locale: SiteLocale,
  routeExists?: RouteExists,
): SectionNavigationItem[] {
  const items: SectionNavigationItem[] = [];
  for (const child of taxonomy.children(parent.id)) {
    if (child.kind === 'index' && samePath(child.path, parent.path)) continue;
    const children = childrenNavigation(child, route, taxonomy, depth + 1, locale, routeExists);
    items.push({
      id: child.id,
      label: localizedLabel(child, locale),
      path: child.path === null ? null : localizePath(child.path, locale, routeExists),
      depth,
      current: samePath(child.path, route),
      children,
    });
  }
  return items;
}

function readingOrder(
  section: TaxonomyNode,
  taxonomy: TaxonomyModule,
  locale: SiteLocale,
  routeExists?: RouteExists,
): Array<{ label: string; path: string; basePath: string }> {
  const result: Array<{ label: string; path: string; basePath: string }> = [];
  const push = (node: TaxonomyNode) => {
    if (!node.path) return;
    const basePath = normalizeRoute(node.path);
    const last = result[result.length - 1];
    if (last && samePath(last.basePath, basePath)) return;
    result.push({
      label: localizedLabel(node, locale),
      path: localizePath(basePath, locale, routeExists),
      basePath,
    });
  };

  const visit = (parent: TaxonomyNode) => {
    for (const child of taxonomy.children(parent.id)) {
      if (child.kind === 'index' && samePath(child.path, parent.path)) continue;
      push(child);
      visit(child);
    }
  };

  push(section);
  visit(section);
  return result;
}

function glossaryCategoryForPath(
  route: string,
  glossaryCategories: readonly GlossaryCategoryMeta[],
): GlossaryCategoryMeta | null {
  const rest = route.replace(/^\/glossary\//, '').replace(/\/$/, '');
  let match: GlossaryCategoryMeta | null = null;
  for (const category of glossaryCategories) {
    if (rest === category.slug || rest.startsWith(`${category.slug}/`)) {
      if (!match || category.slug.length > match.slug.length) match = category;
    }
  }
  return match;
}

function isGlossaryEntry(route: string): boolean {
  return route.startsWith('/glossary/') && route !== '/glossary/';
}

const WIDE_SURFACE_CLASSES = new Set(['publication-board-page', 'portal-home']);

export function isWideSurface(pageClass: unknown): boolean {
  if (typeof pageClass !== 'string') return false;
  return pageClass.split(/\s+/).some((name) => WIDE_SURFACE_CLASSES.has(name));
}

export function classifyPageTemplate(
  path: string,
  frontmatter: Record<string, unknown> = {},
  taxonomy: TaxonomyModule = defaultTaxonomy,
): PageTemplateKind {
  const locale = localeFromPath(path);
  const route = normalizeRoute(stripLocalePrefix(path));
  if (route === '/' || route === '/404.html' || route.startsWith('/ai-chat')) return 'special';

  const exact = findExactNode(route, taxonomy);
  if (exact && ['section', 'group', 'index'].includes(exact.kind)) return 'section-index';

  const pageClass = typeof frontmatter.pageClass === 'string' ? frontmatter.pageClass : '';
  if (
    pageClass.split(/\s+/).includes('publication-board-page') ||
    route === '/references/' ||
    route === '/research-frontiers/publications/' ||
    route.startsWith('/resources-tools/')
  ) {
    return 'tool-page';
  }

  if (route === '/glossary/') return 'section-index';
  const glossaryCategorySlug = route.replace(/^\/glossary\//, '').replace(/\/$/, '');
  const categories = categoriesFor(locale);
  if (
    glossaryCategorySlug &&
    categories.some((category) => category.slug === glossaryCategorySlug)
  ) {
    return 'section-index';
  }
  if (route.startsWith('/glossary/')) return 'glossary-entry';

  return 'long-article';
}

export function buildBreadcrumbs(
  path: string,
  pageTitle: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
  glossaryCategories?: readonly GlossaryCategoryMeta[],
  routeExists?: RouteExists,
): Breadcrumb[] {
  const locale = localeFromPath(path);
  const route = normalizeRoute(stripLocalePrefix(path));
  const categories = categoriesFor(locale, glossaryCategories);
  const homeLabel = locale === 'en' ? 'Home' : '首页';
  const glossaryLabel = locale === 'en' ? 'Glossary' : '术语词典';
  const crumbs: Breadcrumb[] = [{ label: homeLabel, path: localizePath('/', locale, routeExists) }];
  if (route === '/') return crumbs;

  if (route.startsWith('/glossary/')) {
    crumbs.push({
      label: glossaryLabel,
      path: localizePath('/glossary/', locale, routeExists),
    });
    if (isGlossaryEntry(route)) {
      const category = glossaryCategoryForPath(route, categories);
      if (category) {
        if (category.parentSlug) {
          const parent = categories.find((candidate) => candidate.slug === category.parentSlug);
          if (parent) {
            crumbs.push({
              label: parent.label,
              path: localizePath(`/glossary/${parent.slug}/`, locale, routeExists),
            });
          }
        }
        const baseCategoryPath = `/glossary/${category.slug}/`;
        const categoryPath = localizePath(baseCategoryPath, locale, routeExists);
        crumbs.push({ label: category.label, path: categoryPath });
        if (!samePath(baseCategoryPath, route) && pageTitle) {
          crumbs.push({ label: pageTitle, path: localizePath(route, locale, routeExists) });
        }
      } else if (pageTitle) {
        crumbs.push({ label: pageTitle, path: localizePath(route, locale, routeExists) });
      }
    }
    return dedupeBreadcrumbs(crumbs);
  }

  const exact = findExactNode(route, taxonomy);
  if (exact) {
    for (const node of collectAncestors(exact, taxonomy)) {
      if (node.kind === 'navbar-root') continue;
      const label = node.kind === 'page' && pageTitle ? pageTitle : localizedLabel(node, locale);
      crumbs.push({
        label,
        path:
          node.path === null ? null : localizePath(normalizeRoute(node.path), locale, routeExists),
      });
    }
    const last = crumbs[crumbs.length - 1];
    if (pageTitle && (!last || !samePath(stripLocalePrefix(last.path ?? ''), route))) {
      crumbs.push({ label: pageTitle, path: localizePath(route, locale, routeExists) });
    }
    return dedupeBreadcrumbs(crumbs);
  }

  const fallback: Record<string, string> =
    locale === 'en'
      ? { '/references/': 'References', '/GLOSSARY/': 'GLOSSARY' }
      : { '/references/': '参考文献', '/GLOSSARY/': 'GLOSSARY' };
  const label = fallback[route] ?? pageTitle;
  if (label) crumbs.push({ label, path: localizePath(route, locale, routeExists) });
  return dedupeBreadcrumbs(crumbs);
}

function dedupeBreadcrumbs(crumbs: Breadcrumb[]): Breadcrumb[] {
  const result: Breadcrumb[] = [];
  for (const crumb of crumbs) {
    const previous = result[result.length - 1];
    if (
      previous &&
      previous.label === crumb.label &&
      samePath(
        previous.path ? stripLocalePrefix(previous.path) : null,
        crumb.path ? stripLocalePrefix(crumb.path) : null,
      )
    ) {
      continue;
    }
    result.push(crumb);
  }
  return result;
}

export function buildSectionNavigation(
  path: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
  glossaryCategories?: readonly GlossaryCategoryMeta[],
  routeExists?: RouteExists,
): SectionNavigation | null {
  const locale = localeFromPath(path);
  const route = normalizeRoute(stripLocalePrefix(path));
  if (route.startsWith('/glossary/')) {
    const categories = categoriesFor(locale, glossaryCategories);
    const categoryExists = (slug: string) => {
      if (!routeExists) return true;
      return routeExists(localizePath(`/glossary/${slug}/`, locale, routeExists));
    };
    const topLevel = categories.filter(
      (category) => !category.parentSlug && categoryExists(category.slug),
    );
    return {
      label: locale === 'en' ? 'Glossary' : '术语词典',
      path: localizePath('/glossary/', locale, routeExists),
      items: topLevel.map((category) => ({
        id: `glossary/${category.slug}`,
        label: category.label,
        path: localizePath(`/glossary/${category.slug}/`, locale, routeExists),
        depth: 0,
        current: route.startsWith(`/glossary/${category.slug}/`),
        children: categories
          .filter((child) => child.parentSlug === category.slug && categoryExists(child.slug))
          .map((child) => ({
            id: `glossary/${child.slug}`,
            label: child.label,
            path: localizePath(`/glossary/${child.slug}/`, locale, routeExists),
            depth: 1,
            current: route.startsWith(`/glossary/${child.slug}/`),
            children: [],
          })),
      })),
    };
  }

  const section = findSectionNode(route, taxonomy);
  if (!section || !section.path) return null;
  return {
    label: localizedLabel(section, locale),
    path: localizePath(normalizeRoute(section.path), locale, routeExists),
    items: childrenNavigation(section, route, taxonomy, 0, locale, routeExists),
  };
}

export function buildAdjacentPages(
  path: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
  routeExists?: RouteExists,
): AdjacentPages {
  const locale = localeFromPath(path);
  const route = normalizeRoute(stripLocalePrefix(path));
  const section = findSectionNode(route, taxonomy);
  if (!section) return { previous: null, next: null };
  const order = readingOrder(section, taxonomy, locale, routeExists);
  const index = order.findIndex((item) => samePath(item.basePath, route));
  if (index === -1) return { previous: null, next: null };
  const previous = order[index - 1];
  const next = order[index + 1];
  return {
    previous: previous ? { label: previous.label, path: previous.path } : null,
    next: next ? { label: next.label, path: next.path } : null,
  };
}

export function buildRelatedPages(
  path: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
  glossaryCategories?: readonly GlossaryCategoryMeta[],
  routeExists?: RouteExists,
): Array<{ label: string; path: string }> {
  const locale = localeFromPath(path);
  const route = normalizeRoute(stripLocalePrefix(path));
  const categories = categoriesFor(locale, glossaryCategories);
  if (isGlossaryEntry(route)) {
    const category = glossaryCategoryForPath(route, categories);
    const parents = category?.parentSlug
      ? categories.filter((candidate) => candidate.slug === category.parentSlug)
      : [];
    return [
      ...parents.map((parent) => ({
        label: parent.label,
        path: localizePath(`/glossary/${parent.slug}/`, locale, routeExists),
      })),
      ...(category
        ? [
            {
              label: category.label,
              path: localizePath(`/glossary/${category.slug}/`, locale, routeExists),
            },
          ]
        : []),
      {
        label: locale === 'en' ? 'Glossary' : '术语词典',
        path: localizePath('/glossary/', locale, routeExists),
      },
    ];
  }

  const section = findSectionNode(route, taxonomy);
  if (!section) return [];
  const exact = findExactNode(route, taxonomy);
  if (exact?.parentId) {
    const siblings = taxonomy
      .children(exact.parentId)
      .filter((node) => node.path && !samePath(node.path, route))
      .map((node) => ({
        label: localizedLabel(node, locale),
        path: localizePath(normalizeRoute(node.path as string), locale, routeExists),
      }));
    if (siblings.length) return siblings.slice(0, 6);
  }
  return readingOrder(section, taxonomy, locale, routeExists)
    .filter((item) => !samePath(item.basePath, route) && !samePath(item.basePath, section.path))
    .slice(0, 6)
    .map((item) => ({ label: item.label, path: item.path }));
}

export interface SiteNavigationSection {
  id: string;
  label: string;
  path: string;
  /** 当前页面就是板块入口页 */
  current: boolean;
  /** 当前页面落在该板块内 */
  active: boolean;
  items: SectionNavigationItem[];
}

const LEARNING_PATH_ONLY_SECTION_IDS = new Set(['background']);

/** 背景知识降级为建议学习顺序节点，不再占一个首页栏目卡片。 */
export function isPortalCardSection(sectionId: string): boolean {
  return !LEARNING_PATH_ONLY_SECTION_IDS.has(sectionId);
}

/** 板块顺序，按建议学习顺序排列。左侧目录栏与门户首页共用 */
export const SITE_SECTION_ORDER = [
  'what-is-cislunarspace',
  'background',
  'cislunar-orbits',
  'research-frontiers',
  'resources-tools',
];

function orderedSections(taxonomy: TaxonomyModule): TaxonomyNode[] {
  const rank = (id: string) => {
    const index = SITE_SECTION_ORDER.indexOf(id);
    return index === -1 ? SITE_SECTION_ORDER.length : index;
  };
  return taxonomy
    .byKind('section', null)
    .filter((section) => section.path !== null)
    .sort((a, b) => rank(a.id) - rank(b.id) || a.order - b.order);
}

export function buildSiteNavigation(
  path: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
  routeExists?: RouteExists,
): SiteNavigationSection[] {
  const locale = localeFromPath(path);
  const route = normalizeRoute(stripLocalePrefix(path));
  const activeSection = findSectionNode(route, taxonomy);
  return orderedSections(taxonomy).map((section) => ({
    id: section.id,
    label: localizedLabel(section, locale),
    path: localizePath(normalizeRoute(section.path as string), locale, routeExists),
    current: samePath(section.path, route),
    active: activeSection?.id === section.id,
    items: childrenNavigation(section, route, taxonomy, 0, locale, routeExists),
  }));
}

export interface PortalLink {
  label: string;
  path: string;
}

export interface PortalGlossaryLink extends PortalLink {
  count?: number;
}

/** 通用卡片一级入口上限。 */
export const PORTAL_ENTRY_LIMIT = 4;

const RESEARCH_FRONTIERS_ID = 'research-frontiers';
const RESEARCH_INSTITUTIONS_ID = 'research-frontiers/institutions';
const RESEARCH_INSTITUTIONS_ENTRY_LIMIT = 6;
const RESEARCH_REPRESENTATIVE_INSTITUTIONS = [
  'research-frontiers/institutions/npu',
  'research-frontiers/institutions/hit',
  'research-frontiers/institutions/thu',
  'research-frontiers/institutions/nudt',
  'research-frontiers/institutions/nasa',
  'research-frontiers/institutions/purdue',
];

export interface PortalCardEntry {
  label: string;
  path: string;
  description?: string;
  /** 第二层子项总数，零表示叶入口。 */
  subTotal: number;
}

export interface PortalCard {
  id: string;
  label: string;
  path: string;
  description?: string;
  entryCount: number;
  pageCount: number;
  entries: PortalCardEntry[];
  hasMoreEntries: boolean;
  /** 入口总数的完整提示，缺省时按“共 N 个入口”渲染。 */
  entryTotalLabel?: string;
}

const GLOSSARY_COUNT_ROW = /^\|\s*\[[^\]]*\]\(\/glossary\/([^)]+?)\/?\)\s*\|\s*(\d+)\s*\|/;

/** 从 /glossary/ 首页的分类板块表读出各分类词条数。 */
export function parseGlossaryCategoryCounts(markdown: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const line of markdown.split('\n')) {
    const match = line.match(GLOSSARY_COUNT_ROW);
    if (match) counts[match[1]!] = Number(match[2]);
  }
  return counts;
}

/** 首页术语词典卡片入口：只保留存在实际页面（含英文路径回退）的分类。 */
export function buildPortalGlossaryLinks(
  categories: readonly TaxonomyNode[],
  locale: SiteLocale,
  routeExists: RouteExists,
  counts?: Readonly<Record<string, number>>,
): PortalGlossaryLink[] {
  return categories
    .filter((node) => node.kind === 'glossary-category')
    .map((node) => {
      const slug = String(node.meta?.slug ?? '');
      const path = localizePath(`/glossary/${slug}/`, locale, routeExists);
      const count = counts?.[slug];
      return {
        label: localizedLabel(node, locale),
        path,
        ...(count === undefined ? {} : { count }),
      };
    })
    .filter((link) => routeExists(link.path));
}

function localizedDescription(node: TaxonomyNode, locale: SiteLocale): string | undefined {
  const zh = node.meta?.description;
  const en = node.meta?.descriptionEn;
  const value = locale === 'en' ? (en ?? zh) : zh;
  return typeof value === 'string' && value.length > 0 ? value : undefined;
}

function countSubtreePages(node: TaxonomyNode, taxonomy: TaxonomyModule): number {
  const paths = new Set<string>();
  const visit = (current: TaxonomyNode) => {
    if (current.path) paths.add(current.path);
    for (const child of taxonomy.children(current.id)) visit(child);
  };
  visit(node);
  return paths.size;
}

function contentChildren(node: TaxonomyNode, taxonomy: TaxonomyModule): TaxonomyNode[] {
  return taxonomy
    .children(node.id)
    .filter(
      (child) => child.path !== null && !(child.kind === 'index' && child.path === node.path),
    );
}

function portalEntries(
  nodes: readonly TaxonomyNode[],
  limit: number,
  taxonomy: TaxonomyModule,
  locale: SiteLocale,
  routeExists?: RouteExists,
): PortalCardEntry[] {
  return nodes.slice(0, limit).map((node) => {
    const description = localizedDescription(node, locale);
    return {
      label: localizedLabel(node, locale),
      path: localizePath(node.path as string, locale, routeExists),
      ...(description ? { description } : {}),
      subTotal: contentChildren(node, taxonomy).length,
    };
  });
}

function buildSectionCard(
  section: TaxonomyNode,
  taxonomy: TaxonomyModule,
  locale: SiteLocale,
  routeExists?: RouteExists,
): PortalCard {
  const children = contentChildren(section, taxonomy);
  const description = localizedDescription(section, locale);
  return {
    id: section.id,
    label: localizedLabel(section, locale),
    path: localizePath(section.path as string, locale, routeExists),
    ...(description ? { description } : {}),
    entryCount: children.length,
    pageCount: countSubtreePages(section, taxonomy),
    entries: portalEntries(children, PORTAL_ENTRY_LIMIT, taxonomy, locale, routeExists),
    hasMoreEntries: children.length > PORTAL_ENTRY_LIMIT,
  };
}

/** 研究前沿拆成研究方向与核心研究机构两张卡片，前者承载其余四个入口。 */
function buildResearchFrontierCards(
  section: TaxonomyNode,
  taxonomy: TaxonomyModule,
  locale: SiteLocale,
  routeExists?: RouteExists,
): PortalCard[] {
  const children = contentChildren(section, taxonomy);
  const institutions = children.find((child) => child.id === RESEARCH_INSTITUTIONS_ID);
  if (!institutions) return [buildSectionCard(section, taxonomy, locale, routeExists)];

  const researchChildren = children.filter((child) => child.id !== RESEARCH_INSTITUTIONS_ID);
  const researchDescription = localizedDescription(section, locale);
  const researchCard: PortalCard = {
    id: section.id,
    label: localizedLabel(section, locale),
    path: localizePath(section.path as string, locale, routeExists),
    ...(researchDescription ? { description: researchDescription } : {}),
    entryCount: researchChildren.length,
    pageCount: countSubtreePages(section, taxonomy) - countSubtreePages(institutions, taxonomy),
    entries: portalEntries(researchChildren, PORTAL_ENTRY_LIMIT, taxonomy, locale, routeExists),
    hasMoreEntries: researchChildren.length > PORTAL_ENTRY_LIMIT,
  };

  const institutionChildren = contentChildren(institutions, taxonomy);
  const featured = RESEARCH_REPRESENTATIVE_INSTITUTIONS.map((id) =>
    institutionChildren.find((child) => child.id === id),
  ).filter((node): node is TaxonomyNode => Boolean(node));
  const institutionDescription = localizedDescription(institutions, locale);
  const institutionCard: PortalCard = {
    id: 'research-institutions',
    label: localizedLabel(institutions, locale),
    path: localizePath(institutions.path as string, locale, routeExists),
    ...(institutionDescription ? { description: institutionDescription } : {}),
    entryCount: institutionChildren.length,
    pageCount: countSubtreePages(institutions, taxonomy),
    entries: portalEntries(
      featured,
      RESEARCH_INSTITUTIONS_ENTRY_LIMIT,
      taxonomy,
      locale,
      routeExists,
    ),
    hasMoreEntries: institutionChildren.length > featured.length,
    entryTotalLabel:
      locale === 'en'
        ? `${institutionChildren.length} institutions`
        : `共 ${institutionChildren.length} 家`,
  };
  return [researchCard, institutionCard];
}

/** 首页知识栏目卡片：导语、页面规模、入口截断与第二层总数提示。 */
export function buildPortalCards(
  taxonomy: TaxonomyModule = defaultTaxonomy,
  locale: SiteLocale = 'zh',
  routeExists?: RouteExists,
): PortalCard[] {
  const cards: PortalCard[] = [];
  for (const section of orderedSections(taxonomy).filter((node) => isPortalCardSection(node.id))) {
    if (section.id === RESEARCH_FRONTIERS_ID) {
      cards.push(...buildResearchFrontierCards(section, taxonomy, locale, routeExists));
    } else {
      cards.push(buildSectionCard(section, taxonomy, locale, routeExists));
    }
  }
  return cards;
}
