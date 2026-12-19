import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useRoutes } from 'vuepress/client';
import {
  localeFromPath,
  localizePath,
  type RouteExists,
  type SiteLocale,
} from '../../utils/locale';

/** 当前路由对应的站点语言。 */
export function useSiteLocale() {
  const route = useRoute();
  return computed<SiteLocale>(() => localeFromPath(route.path));
}

/** 判断路由表中是否存在目标英文页面，用于未翻译页面的中文回退。 */
export function useRouteExists(): RouteExists {
  const routes = useRoutes();
  return (path: string) => {
    const table = (routes.value || {}) as Record<string, unknown>;
    if (table[path]) return true;
    if (!path.endsWith('/') && !/\.html$/i.test(path)) return Boolean(table[`${path}.html`]);
    return false;
  };
}

/**
 * 轻量文案工具：按当前页面语言在中文与英文两段文本之间选择。
 * 返回的 t 在模板与计算属性中读取响应式 locale，切换语言后自动更新。
 */
export function useSiteI18n() {
  const locale = useSiteLocale();
  const routeExists = useRouteExists();
  function t(zh: string, en: string): string {
    return locale.value === 'en' ? en : zh;
  }
  function path(p: string): string {
    return localizePath(p, locale.value, routeExists);
  }
  return { locale, t, path, routeExists };
}
