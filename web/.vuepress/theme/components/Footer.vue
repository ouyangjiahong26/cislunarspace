<template>
  <footer class="site-footer">
    <ul class="footer-info">
      <li v-if="updated">
        {{ t('本页最后编辑于', 'Last edited on') }} {{ updated }}{{ locale === 'en' ? '.' : '。' }}
      </li>
      <li>
        {{
          t(
            '本站内容采用 Apache 2.0 许可，代码与内容托管在',
            'Site content is licensed under Apache 2.0. Code and content are hosted on',
          )
        }}
        <a :href="github.href" target="_blank" rel="noopener noreferrer">{{ github.label }}</a
        >{{ locale === 'en' ? '.' : '。' }}
      </li>
      <li>
        {{ t('贡献流程见', 'See') }}
        <a :href="contribute.workflow.href" target="_blank" rel="noopener noreferrer">{{
          contribute.workflow.label
        }}</a
        >{{
          locale === 'en'
            ? ' for the contribution workflow, and follow '
            : '，使用 AI 生成内容时按 '
        }}
        <a :href="contribute.aiLabel.href" target="_blank" rel="noopener noreferrer">{{
          contribute.aiLabel.label
        }}</a
        >{{ locale === 'en' ? ' when labeling AI-generated content.' : ' 的要求添加标识。' }}
      </li>
    </ul>
    <ul class="footer-places">
      <li v-for="link in placeLinks" :key="link.href">
        <a :href="link.href">{{ link.label }}</a>
      </li>
      <li class="footer-friends">
        {{ t('友情链接：', 'Links:') }}
        <template v-for="(link, index) in friendLinks" :key="link.href">
          <span v-if="index > 0" aria-hidden="true">·</span>
          <a :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
        </template>
      </li>
    </ul>
    <p class="footer-copyright">
      © {{ currentYear }} {{ brandingName }} ·
      <a :href="copyright.href" target="_blank" rel="noopener noreferrer">{{ copyright.name }}</a>
    </p>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePage } from 'vuepress/client';
import footerConfig from '../data/footer';
import type { PageData } from '../utils/types';
import { useSiteI18n } from '../i18n';

const page = usePage();
const { locale, t, path } = useSiteI18n();

const branding = footerConfig.branding;
const brandingName = computed(() => (locale.value === 'en' ? branding.nameEn : branding.nameZh));
const friendLinks = computed(() =>
  footerConfig.friendLinks.map((link) => ({
    href: link.href,
    label: locale.value === 'en' ? link.labelEn : link.label,
  })),
);
const copyright = footerConfig.copyright;
const contribute = footerConfig.contribute;
const github = footerConfig.social.find((item) => item.icon === 'github') ?? {
  label: 'GitHub',
  href: '#',
};
const placeLinks = computed(() =>
  footerConfig.sections
    .flatMap((section) => section.links)
    .map((link) => ({
      label: locale.value === 'en' ? link.labelEn : link.label,
      href: path(link.href),
    })),
);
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
