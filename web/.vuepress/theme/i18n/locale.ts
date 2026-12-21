import { computed, getCurrentInstance } from 'vue';
import { useRoute } from 'vue-router';
import { localeFromPath, type SiteLocale } from '../../utils/locale';

function currentRoute() {
  const instance = getCurrentInstance();
  if (!instance?.appContext.config.globalProperties.$router) return undefined;
  try {
    return useRoute();
  } catch {
    return undefined;
  }
}

/** 当前路由对应的站点语言。无路由环境（如独立组件测试）回退中文。 */
export function useSiteLocale() {
  const route = currentRoute();
  return computed<SiteLocale>(() => localeFromPath(route?.path));
}
