/**
 * 站点语言路径工具：中文是根路径，英文位于 /en/ 前缀下。
 *
 * 同构函数同时供 Node 侧（分类法、生成器、检查器）与浏览器侧（主题组件）使用。
 */

export type SiteLocale = 'zh' | 'en';

/** 判断站内目标路径是否存在对应页面。 */
export type RouteExists = (path: string) => boolean;

export const EN_PREFIX = '/en/';

/** 从站内路径判断语言。带查询串或锚点的路径按首个 ? 或 # 之前的部分判断。 */
export function localeFromPath(path: string | null | undefined): SiteLocale {
  if (!path) return 'zh';
  const pure = path.split(/[?#]/, 1)[0] || '/';
  return pure === '/en' || pure.startsWith(EN_PREFIX) ? 'en' : 'zh';
}

/** 去掉英文前缀，得到对应的中文根路径；中文路径原样返回。 */
export function stripLocalePrefix(path: string): string {
  if (path === '/en') return '/';
  if (path.startsWith(EN_PREFIX)) return path.slice('/en'.length) || '/';
  return path;
}

/**
 * 把中文根路径映射到指定语言的路径。
 * 外链（http/https）、锚点、已带前缀的路径原样返回。
 * 传入 routeExists 时，英文目标页面尚未生成的情况下退回中文路径。
 */
export function localizePath(path: string, locale: SiteLocale, routeExists?: RouteExists): string {
  if (locale === 'zh') return path;
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  if (path === '/en' || path.startsWith(EN_PREFIX)) return path;
  const candidate = path === '/' ? EN_PREFIX : `/en${path}`;
  if (routeExists && !routeExists(candidate)) return path;
  return candidate;
}

/** 取节点的当前语言标签：英文优先 labelEn，缺失时退回中文 label。 */
export function localizedLabel(
  node: { label: string; labelEn?: string },
  locale: SiteLocale,
): string {
  if (locale === 'en') return node.labelEn || node.label;
  return node.label;
}
