import { onBeforeUnmount, onMounted, watch, type Ref } from 'vue';

/**
 * 把一个明暗状态同步到文档根的 data-theme 属性，让站点令牌跟随该状态切换。
 * 进入时记下站点原有主题，离开时恢复，不覆盖用户在站点其他页面的选择。
 */
export function useDocumentThemeSync(isDark: Ref<boolean>): void {
  let previousTheme: string | null = null;
  let synced = false;

  function apply(value: boolean): void {
    if (typeof document === 'undefined' || !synced) return;
    document.documentElement.setAttribute('data-theme', value ? 'dark' : 'light');
  }

  onMounted(() => {
    if (typeof document === 'undefined') return;
    previousTheme = document.documentElement.getAttribute('data-theme');
    synced = true;
    apply(isDark.value);
  });

  onBeforeUnmount(() => {
    if (typeof document === 'undefined' || !synced) return;
    if (previousTheme === null) {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', previousTheme);
    }
    synced = false;
  });

  watch(isDark, apply);
}
