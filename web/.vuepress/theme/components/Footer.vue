<template>
  <footer class="site-footer">
    <ul class="footer-info">
      <li v-if="updated">本页最后编辑于 {{ updated }}。</li>
      <li>
        本站内容采用 Apache 2.0 许可，代码与内容托管在
        <a :href="github.href" target="_blank" rel="noopener noreferrer">{{ github.label }}</a
        >。
      </li>
    </ul>
    <ul class="footer-places">
      <li v-for="link in placeLinks" :key="link.href">
        <a :href="link.href">{{ link.label }}</a>
      </li>
      <li class="footer-friends">
        友情链接：
        <template v-for="(link, index) in friendLinks" :key="link.href">
          <span v-if="index > 0" aria-hidden="true">·</span>
          <a :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
        </template>
      </li>
    </ul>
    <p class="footer-copyright">
      © {{ currentYear }} {{ branding.nameZh }} ·
      <a :href="copyright.href" target="_blank" rel="noopener noreferrer">{{ copyright.name }}</a>
    </p>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePage } from 'vuepress/client';
import footerConfig from '../data/footer';
import type { PageData } from '../utils/types';

const page = usePage();

const branding = footerConfig.branding;
const friendLinks = footerConfig.friendLinks;
const copyright = footerConfig.copyright;
const github = footerConfig.social.find((item) => item.icon === 'github') ?? {
  label: 'GitHub',
  href: '#',
};
const placeLinks = footerConfig.sections.flatMap((section) => section.links);
const currentYear = computed(() => String(new Date().getFullYear()));
const updated = computed(() => {
  const fm = (page.value as PageData).frontmatter ?? {};
  const value = fm.lastUpdated ?? fm.date;
  if (typeof value !== 'string' || !value) return '';
  const match = value.match(/^\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : value;
});
</script>

<style scoped>
.site-footer {
  max-width: var(--content-width);
  margin-top: 32px;
  padding: 16px 0 24px;
  border-top: 1px solid var(--vp-c-border);
  color: var(--vp-c-text-mute);
  font-size: 13px;
  line-height: 1.6;
}

.footer-info,
.footer-places {
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-info li {
  margin: 4px 0;
}

.footer-places {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  margin-top: 8px;
}

.footer-friends {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0 6px;
}

.footer-copyright {
  margin: 12px 0 0;
}

.site-footer a {
  color: var(--c-link);
  text-decoration: none;
}

.site-footer a:hover {
  text-decoration: underline;
}
</style>
