<template>
  <a
    v-if="show"
    class="header-link language-switch"
    :href="target"
    :aria-label="ariaLabel"
    :lang="targetLocale === 'en' ? 'en' : 'zh-CN'"
  >
    {{ targetLocale === 'en' ? 'English' : '中文' }}
  </a>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { localizePath, stripLocalePrefix } from '../../utils/locale';
import { useSiteLocale, useRouteExists } from '../i18n';

const route = useRoute();
const locale = useSiteLocale();
const routeExists = useRouteExists();
const targetLocale = computed(() => (locale.value === 'en' ? 'zh' : 'en'));
const target = computed(() =>
  locale.value === 'en'
    ? stripLocalePrefix(route.path)
    : localizePath(route.path, 'en', routeExists),
);
const ariaLabel = computed(() =>
  targetLocale.value === 'en' ? 'Switch to English' : '切换到中文',
);
const show = computed(() => target.value !== route.path);
</script>
