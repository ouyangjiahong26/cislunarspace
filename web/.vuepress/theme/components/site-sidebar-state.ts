import { ref } from 'vue';

/** 左侧目录栏在窄屏下作为抽屉，开合状态由顶部菜单按钮与抽屉共用。 */
export const siteSidebarOpen = ref(false);

export function toggleSiteSidebar(to?: boolean): void {
  siteSidebarOpen.value = typeof to === 'boolean' ? to : !siteSidebarOpen.value;
}
