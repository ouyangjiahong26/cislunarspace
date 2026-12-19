import {
  glossaryCategories as defaultGlossaryCategories,
  type GlossaryCategoryMeta,
} from '../../taxonomy/adapters/glossary-categories';
import { taxonomy as defaultTaxonomy } from '../../taxonomy/index';
import type { TaxonomyModule, TaxonomyNode } from '../../taxonomy/types';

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
): SectionNavigationItem[] {
  const items: SectionNavigationItem[] = [];
  for (const child of taxonomy.children(parent.id)) {
    if (child.kind === 'index' && samePath(child.path, parent.path)) continue;
    const children = childrenNavigation(child, route, taxonomy, depth + 1);
    items.push({
      id: child.id,
      label: child.label,
      path: child.path,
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
): Array<{ label: string; path: string }> {
  const result: Array<{ label: string; path: string }> = [];
  const push = (node: TaxonomyNode) => {
    if (!node.path) return;
    const last = result[result.length - 1];
    if (last && samePath(last.path, node.path)) return;
    result.push({ label: node.label, path: normalizeRoute(node.path) });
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
  const slug = route.replace(/^\/glossary\//, '').split('/')[0] ?? '';
  if (!slug) return null;
  return glossaryCategories.find((category) => category.slug === slug) ?? null;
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
  const route = normalizeRoute(path);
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
  const glossaryCategorySlug = route.match(/^\/glossary\/([^/]+)\/$/)?.[1];
  if (
    glossaryCategorySlug &&
    defaultGlossaryCategories.some((category) => category.slug === glossaryCategorySlug)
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
  glossaryCategories: readonly GlossaryCategoryMeta[] = defaultGlossaryCategories,
): Breadcrumb[] {
  const route = normalizeRoute(path);
  const crumbs: Breadcrumb[] = [{ label: '首页', path: '/' }];
  if (route === '/') return crumbs;

  if (route.startsWith('/glossary/')) {
    crumbs.push({ label: '术语词典', path: '/glossary/' });
    if (isGlossaryEntry(route)) {
      const category = glossaryCategoryForPath(route, glossaryCategories);
      if (category) {
        const categoryPath = `/glossary/${category.slug}/`;
        crumbs.push({ label: category.label, path: categoryPath });
        if (!samePath(categoryPath, route) && pageTitle) {
          crumbs.push({ label: pageTitle, path: route });
        }
      } else if (pageTitle) {
        crumbs.push({ label: pageTitle, path: route });
      }
    }
    return dedupeBreadcrumbs(crumbs);
  }

  const exact = findExactNode(route, taxonomy);
  if (exact) {
    for (const node of collectAncestors(exact, taxonomy)) {
      if (node.kind === 'navbar-root') continue;
      const label = node.kind === 'page' && pageTitle ? pageTitle : node.label;
      crumbs.push({ label, path: node.path });
    }
    const last = crumbs[crumbs.length - 1];
    if (pageTitle && (!last || !samePath(last.path, route))) {
      crumbs.push({ label: pageTitle, path: route });
    }
    return dedupeBreadcrumbs(crumbs);
  }

  const fallback: Record<string, string> = {
    '/references/': '参考文献',
    '/GLOSSARY.html': 'GLOSSARY',
  };
  const label = fallback[route] ?? pageTitle;
  if (label) crumbs.push({ label, path: route });
  return dedupeBreadcrumbs(crumbs);
}

function dedupeBreadcrumbs(crumbs: Breadcrumb[]): Breadcrumb[] {
  const result: Breadcrumb[] = [];
  for (const crumb of crumbs) {
    const previous = result[result.length - 1];
    if (previous && previous.label === crumb.label && samePath(previous.path, crumb.path)) continue;
    result.push(crumb);
  }
  return result;
}

export function buildSectionNavigation(
  path: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
  glossaryCategories: readonly GlossaryCategoryMeta[] = defaultGlossaryCategories,
): SectionNavigation | null {
  const route = normalizeRoute(path);
  if (route.startsWith('/glossary/')) {
    return {
      label: '术语词典',
      path: '/glossary/',
      items: glossaryCategories.map((category) => ({
        id: `glossary/${category.slug}`,
        label: category.label,
        path: `/glossary/${category.slug}/`,
        depth: 0,
        current: route.startsWith(`/glossary/${category.slug}/`),
        children: [],
      })),
    };
  }

  const section = findSectionNode(route, taxonomy);
  if (!section || !section.path) return null;
  return {
    label: section.label,
    path: normalizeRoute(section.path),
    items: childrenNavigation(section, route, taxonomy, 0),
  };
}

export function buildAdjacentPages(
  path: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
): AdjacentPages {
  const route = normalizeRoute(path);
  const section = findSectionNode(route, taxonomy);
  if (!section) return { previous: null, next: null };
  const order = readingOrder(section, taxonomy);
  const index = order.findIndex((item) => samePath(item.path, route));
  if (index === -1) return { previous: null, next: null };
  return {
    previous: order[index - 1] ?? null,
    next: order[index + 1] ?? null,
  };
}

export function buildRelatedPages(
  path: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
  glossaryCategories: readonly GlossaryCategoryMeta[] = defaultGlossaryCategories,
): Array<{ label: string; path: string }> {
  const route = normalizeRoute(path);
  if (isGlossaryEntry(route)) {
    const category = glossaryCategoryForPath(route, glossaryCategories);
    return [
      ...(category ? [{ label: category.label, path: `/glossary/${category.slug}/` }] : []),
      { label: '术语词典', path: '/glossary/' },
    ];
  }

  const section = findSectionNode(route, taxonomy);
  if (!section) return [];
  const exact = findExactNode(route, taxonomy);
  if (exact?.parentId) {
    const siblings = taxonomy
      .children(exact.parentId)
      .filter((node) => node.path && !samePath(node.path, route))
      .map((node) => ({ label: node.label, path: normalizeRoute(node.path as string) }));
    if (siblings.length) return siblings.slice(0, 6);
  }
  return readingOrder(section, taxonomy)
    .filter((item) => !samePath(item.path, route) && !samePath(item.path, section.path))
    .slice(0, 6);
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

/** 板块顺序，按建议学习顺序排列。左侧目录栏与门户首页共用 */
export const SITE_SECTION_ORDER = [
  'what-is-cislunarspace',
  'background',
  'cislunar-orbits',
  'research-frontiers',
  'resources-tools',
];

export function buildSiteNavigation(
  path: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
): SiteNavigationSection[] {
  const route = normalizeRoute(path);
  const activeSection = findSectionNode(route, taxonomy);
  // 不在顺序表里的板块排在表内板块之后，彼此保持 taxonomy 的原顺序
  const rank = (id: string) => {
    const index = SITE_SECTION_ORDER.indexOf(id);
    return index === -1 ? SITE_SECTION_ORDER.length : index;
  };
  return taxonomy
    .byKind('section', null)
    .filter((section) => section.path)
    .sort((a, b) => rank(a.id) - rank(b.id) || a.order - b.order)
    .map((section) => ({
      id: section.id,
      label: section.label,
      path: normalizeRoute(section.path as string),
      current: samePath(section.path, route),
      active: activeSection?.id === section.id,
      items: childrenNavigation(section, route, taxonomy, 0),
    }));
}
