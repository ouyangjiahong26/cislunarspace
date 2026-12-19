/**
 * Sidebar sections adapter: derives the VueSidebarItem tree per section
 * from the unified taxonomy module via the TaxonomyViewEngine.
 */
import { engine as defaultEngine, createViewEngine } from '..';
import type { NodeId, TaxonomyModule } from '../types';
import type { ViewNode } from '../view-engine';
import type { VueSidebarItem } from '../../sidebar/types.ts';
import { localizedLabel, localizePath, type SiteLocale } from '../../utils/locale';

type SidebarEntry = string | VueSidebarItem;

function pickCollapsible(vn: ViewNode): boolean | undefined {
  const value = vn.node.meta?.collapsible;
  return typeof value === 'boolean' ? value : undefined;
}

function makeProjector(locale: SiteLocale) {
  return function sidebarProjector(vn: ViewNode, children: SidebarEntry[]): SidebarEntry | null {
    const text = localizedLabel(vn.node, locale);
    const path = vn.path === null ? null : localizePath(vn.path, locale);

    if (vn.node.kind === 'index') {
      return path;
    }

    const collapsible = pickCollapsible(vn);

    if (vn.node.kind === 'group') {
      if (path === null) {
        return {
          text,
          collapsible: collapsible ?? true,
          children,
        };
      }
      return {
        text,
        link: path,
        collapsible: collapsible ?? true,
        children,
      };
    }

    return path;
  };
}

export function buildSectionSidebar(
  sectionId: NodeId,
  taxonomyModule?: TaxonomyModule,
  locale: SiteLocale = 'zh',
): VueSidebarItem {
  const viewEngine = taxonomyModule ? createViewEngine(taxonomyModule) : defaultEngine;
  const query = viewEngine.fromRoot(sectionId);
  const root = query.root();

  if (!root || !root.path) {
    return {
      text: root ? localizedLabel(root.node, locale) : sectionId,
      collapsible: false,
      children: [],
    };
  }

  return {
    text: localizedLabel(root.node, locale),
    collapsible: false,
    children: [localizePath(root.path, locale), ...query.buildTree(makeProjector(locale))],
  };
}

export function buildAllSectionSidebars(
  taxonomyModule?: TaxonomyModule,
  locale: SiteLocale = 'zh',
): Record<string, VueSidebarItem> {
  const viewEngine = taxonomyModule ? createViewEngine(taxonomyModule) : defaultEngine;
  const result: Record<string, VueSidebarItem> = {};
  const sections = viewEngine.fromRoot(null).list();
  for (const vn of sections) {
    if (vn.node.kind !== 'section') continue;
    result[vn.node.id] = buildSectionSidebar(vn.node.id, taxonomyModule, locale);
  }
  return result;
}
