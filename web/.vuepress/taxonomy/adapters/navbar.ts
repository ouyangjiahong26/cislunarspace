/**
 * Navbar adapter: derives VuePress NavbarConfig from the taxonomy module
 * via the TaxonomyViewEngine.
 */
import type { NavbarConfig } from 'vuepress';
import { engine as defaultEngine, NAVBAR_ROOT_ID, createViewEngine } from '..';
import type { TaxonomyModule } from '../types';
import type { ViewNode } from '../view-engine';
import { localizedLabel, localizePath, type SiteLocale } from '../../utils/locale';

interface VuepressNavbarItem {
  text: string;
  link?: string;
  children?: VuepressNavbarItem[];
}

function makeProjector(locale: SiteLocale) {
  return function navbarProjector(
    vn: ViewNode,
    children: VuepressNavbarItem[],
  ): VuepressNavbarItem | null {
    const text = localizedLabel(vn.node, locale);
    const path =
      vn.path === null
        ? null
        : vn.node.kind === 'external-link'
          ? vn.path
          : localizePath(vn.path, locale);

    if (children.length > 0) {
      return path ? { text, link: path, children } : { text, children };
    }

    if (path) {
      return { text, link: path };
    }

    return null;
  };
}

/** Build the VuePress NavbarConfig for one locale. */
export function buildNavbar(
  taxonomyModule?: TaxonomyModule,
  locale: SiteLocale = 'zh',
): NavbarConfig {
  const viewEngine = taxonomyModule ? createViewEngine(taxonomyModule) : defaultEngine;
  const items = viewEngine.fromRoot(NAVBAR_ROOT_ID).buildTree(makeProjector(locale));
  return items as NavbarConfig;
}
