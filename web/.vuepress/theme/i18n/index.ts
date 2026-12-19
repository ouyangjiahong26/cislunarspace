import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { localeFromPath, localizePath, type SiteLocale } from '../../utils/locale';

/** 当前路由对应的站点语言。 */
export function useSiteLocale() {
  const route = useRoute();
  return computed<SiteLocale>(() => localeFromPath(route.path));
}

/**
 * 轻量文案工具：按当前页面语言在中文与英文两段文本之间选择。
 * 返回的 t 在模板与计算属性中读取响应式 locale，切换语言后自动更新。
 */
export function useSiteI18n() {
  const locale = useSiteLocale();
  function t(zh: string, en: string): string {
    return locale.value === 'en' ? en : zh;
  }
  function path(p: string): string {
    return localizePath(p, locale.value);
  }
  return { locale, t, path };
}
