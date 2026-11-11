/**
 * 公共分类法模块：完成校验后供适配器消费。
 *
 * 导入本文件时会在模块加载阶段运行一次 `validateTaxonomy(nodes)`。
 * 编排错误会抛出 `TaxonomyValidationError`。
 *
 * 分类法统一了 `data.ts` 中的 navbar、wayfinding、glossary、portal
 * 节点与 `sidebar/data.ts` 中的 section、page、group、index 节点。
 * `defineTaxonomy` 把它们展平为一个 `TaxonomyModule` 实例，适配器按
 * `kind` 或 `children(...)` 查询。
 */
import { defineTaxonomy } from './define';
import {
  flatTaxonomyNodes,
  NAVBAR_ROOT_ID,
  WAYFINDING_ROOT_ID,
  GLOSSARY_ROOT_ID,
  PORTAL_ROOT_ID,
} from './data';
import { sidebarSections } from '../sidebar/data.ts';
import { createViewEngine } from './view-engine';

const { taxonomy } = defineTaxonomy({
  flatNodes: flatTaxonomyNodes,
  sections: sidebarSections,
});

/** Shared engine instance bound to the production taxonomy module. */
const engine = createViewEngine(taxonomy);

export { taxonomy, engine, NAVBAR_ROOT_ID, WAYFINDING_ROOT_ID, GLOSSARY_ROOT_ID, PORTAL_ROOT_ID };

export type { NodeId, NodeKind, TaxonomyModule, TaxonomyNode } from './types';
export { TaxonomyValidationError } from './validate';
export { createTaxonomyModule } from './module';
export { validateTaxonomy } from './validate';
export { defineTaxonomy } from './define';
export { createViewEngine } from './view-engine';
export type { TaxonomyViewEngine, ViewQuery, ViewNode } from './view-engine';
