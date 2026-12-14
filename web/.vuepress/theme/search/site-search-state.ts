import { ref } from 'vue';

export const siteSearchOpen = ref(false);

export function openSiteSearch(): void {
  siteSearchOpen.value = true;
}

export function closeSiteSearch(): void {
  siteSearchOpen.value = false;
}
