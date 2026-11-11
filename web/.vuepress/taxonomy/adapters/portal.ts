/**
 * 内部工作台适配器：从分类法派生首页的站点索引分组。
 *
 * 站内入口读取 page 节点的 path，外站入口由 view engine 解析
 * external-link 的 meta.href。两类入口都统一输出为新标签页链接。
 */
import { engine as defaultEngine, PORTAL_ROOT_ID, createViewEngine } from '..';
import type { TaxonomyModule } from '../types';
import type { ViewNode } from '../view-engine';

export interface PortalEntry {
  label: string;
  description: string;
  href: string;
  target: '_blank';
}

export interface PortalGroup {
  label: string;
  items: PortalEntry[];
}

type PortalProjection = PortalGroup | PortalEntry;

function isPortalGroup(item: PortalProjection): item is PortalGroup {
  return 'items' in item;
}

function isPortalEntry(item: PortalProjection): item is PortalEntry {
  return !isPortalGroup(item);
}

function descriptionOf(vn: ViewNode): string {
  const description = vn.node.meta?.description;
  return typeof description === 'string' ? description : '';
}

function portalProjector(vn: ViewNode, children: PortalProjection[]): PortalProjection | null {
  if (vn.node.kind === 'group') {
    const nestedGroup = children.find(isPortalGroup);
    if (nestedGroup) {
      throw new Error(`内部工作台分组 "${vn.label}" 下不能再嵌套分组`);
    }
    return {
      label: vn.label,
      items: children.filter(isPortalEntry),
    };
  }

  if (!vn.path) return null;
  return {
    label: vn.label,
    description: descriptionOf(vn),
    href: vn.path,
    target: '_blank',
  };
}

/** 按 order 输出内部工作台的分组视图。 */
export function buildPortalIndex(taxonomyModule?: TaxonomyModule): PortalGroup[] {
  const viewEngine = taxonomyModule ? createViewEngine(taxonomyModule) : defaultEngine;
  const query = viewEngine.fromRoot(PORTAL_ROOT_ID);
  if (query.list().some((vn) => vn.node.kind !== 'group')) {
    throw new Error('内部工作台根节点下只能有分组');
  }
  const groups = query.buildTree<PortalProjection>(portalProjector).filter(isPortalGroup);
  return groups;
}
