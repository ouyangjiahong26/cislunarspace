<template>
  <div class="main-page">
    <div class="welcome-banner">
      <h1 class="welcome-title">
        {{ t('欢迎来到', 'Welcome to')
        }}<span class="welcome-name">{{ t('地月空间入门指南', 'Cislunar Space Guide') }}</span>
      </h1>
      <p class="welcome-sub">
        {{
          t(
            '一个系统梳理地月空间核心概念、轨道力学与工程实践的中文知识库',
            'A knowledge base systematically covering cislunar space concepts, orbital mechanics, and engineering practice',
          )
        }}
      </p>
      <p class="welcome-links">
        <template v-for="(section, index) in sections" :key="section.id">
          <span v-if="index > 0" class="welcome-sep" aria-hidden="true">·</span>
          <a :href="section.path">{{ section.label }}</a>
        </template>
      </p>
    </div>

    <div class="portal-grid">
      <section v-for="band in bands" :key="band.id" class="portal-box">
        <h2 class="portal-bar">
          <a :href="band.path">{{ band.label }}</a>
          <a class="portal-more" :href="band.path">{{ t('更多', 'More') }}</a>
        </h2>
        <div class="portal-body">
          <a v-if="band.image" class="portal-image" :href="band.path">
            <img :src="band.image" :alt="band.label" />
          </a>
          <ul class="portal-links">
            <li v-for="entry in band.entries" :key="entry.path">
              <a :href="entry.path">{{ entry.label }}</a>
              <span v-if="entry.description" class="portal-desc">{{ entry.description }}</span>
              <span v-if="entry.sub.length" class="portal-sub">
                <template v-for="(child, index) in entry.sub" :key="child.path">
                  <span v-if="index > 0" aria-hidden="true">·</span>
                  <a :href="child.path">{{ child.label }}</a>
                </template>
                <span v-if="entry.more" aria-hidden="true">…</span>
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section class="portal-box">
        <h2 class="portal-bar">
          <a :href="path('/glossary/')">{{ t('术语词典', 'Glossary') }}</a>
          <a class="portal-more" :href="path('/glossary/')">{{ t('更多', 'More') }}</a>
        </h2>
        <div class="portal-body">
          <ul class="portal-links is-compact">
            <li v-for="cat in glossaryCategories" :key="cat.path">
              <a :href="cat.path">{{ cat.label }}</a>
              <span v-if="cat.count !== undefined" class="portal-count"
                >（{{ cat.count }} 条）</span
              >
            </li>
          </ul>
        </div>
      </section>

      <section class="portal-box">
        <h2 class="portal-bar">{{ t('工具箱', 'Toolbox') }}</h2>
        <div class="portal-body">
          <ul class="portal-links is-compact">
            <li v-for="entry in toolEntries" :key="entry.path">
              <a :href="entry.path">{{ entry.label }}</a>
            </li>
            <li>
              <a :href="path('/ai-chat')">{{ t('AI 领域助手', 'AI Assistant') }}</a>
            </li>
          </ul>
        </div>
      </section>

      <section class="portal-box">
        <h2 class="portal-bar">{{ t('参与贡献', 'Contribute') }}</h2>
        <div class="portal-body">
          <p v-if="locale === 'zh'">
            本站以开源项目维护，代码与内容托管在
            <a href="https://github.com/ouyangjiahong26/cislunarspace">GitHub</a>，采用 Apache 2.0
            许可。贡献流程见
            <a href="https://github.com/ouyangjiahong26/cislunarspace/blob/master/CONTRIBUTING.md"
              >CONTRIBUTING.md</a
            >，使用 AI 生成内容时按
            <a href="https://github.com/ouyangjiahong26/cislunarspace/blob/master/AGENTS.md"
              >AGENTS.md</a
            >
            的要求添加标识。
          </p>
          <p v-else>
            This site is maintained as an open-source project. Code and content are hosted on
            <a href="https://github.com/ouyangjiahong26/cislunarspace">GitHub</a> under the Apache
            2.0 License. See
            <a href="https://github.com/ouyangjiahong26/cislunarspace/blob/master/CONTRIBUTING.md"
              >CONTRIBUTING.md</a
            >
            for the contribution workflow, and follow
            <a href="https://github.com/ouyangjiahong26/cislunarspace/blob/master/AGENTS.md"
              >AGENTS.md</a
            >
            when labeling AI-generated content.
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { GLOSSARY_ROOT_ID, taxonomy } from '../../taxonomy/index';
import type { TaxonomyNode } from '../../taxonomy/types';
import {
  SITE_SECTION_ORDER,
  buildPortalGlossaryLinks,
  isPortalCardSection,
  parseGlossaryCategoryCounts,
} from '../navigation/page-navigation';
import glossaryIndexSource from '../../../glossary/README.md?raw';
import { localizedLabel, localizePath, type SiteLocale } from '../../utils/locale';
import { useSiteI18n } from '../i18n';

interface PortalLink {
  label: string;
  path: string;
  count?: number;
}

interface PortalEntry extends PortalLink {
  description?: string;
  sub: PortalLink[];
  more: boolean;
}

interface PortalBand {
  id: string;
  label: string;
  path: string;
  image?: string;
  entries: PortalEntry[];
}

const SECTION_IMAGES: Record<string, string> = {
  'what-is-cislunarspace': '/environment/地月空间环境示意图.png',
  'cislunar-orbits': '/地月空间示意图.png',
};

const SUB_LIMIT = 4;

const { locale, t, path, routeExists } = useSiteI18n();

function entryOf(node: TaxonomyNode, loc: SiteLocale): PortalEntry | null {
  if (!node.path) return null;
  const description = node.meta?.description;
  const children = taxonomy
    .children(node.id)
    .filter((child) => child.path && !(child.kind === 'index' && child.path === node.path))
    .map((child) => ({
      label: localizedLabel(child, loc),
      path: localizePath(child.path as string, loc, routeExists),
    }));
  return {
    label: localizedLabel(node, loc),
    path: localizePath(node.path, loc, routeExists),
    description: typeof description === 'string' ? description : undefined,
    sub: children.slice(0, SUB_LIMIT),
    more: children.length > SUB_LIMIT,
  };
}

const sections = computed(() =>
  taxonomy
    .byKind('section', null)
    .filter((section) => section.path)
    .sort((a, b) => SITE_SECTION_ORDER.indexOf(a.id) - SITE_SECTION_ORDER.indexOf(b.id))
    .map((section) => ({
      id: section.id,
      label: localizedLabel(section, locale.value),
      path: localizePath(section.path as string, locale.value, routeExists),
    })),
);

const bands = computed<PortalBand[]>(() =>
  sections.value
    .filter((section) => isPortalCardSection(section.id))
    .map((section) => ({
      id: section.id,
      label: section.label,
      path: section.path,
      image: SECTION_IMAGES[section.id],
      entries: taxonomy
        .children(section.id)
        .map((node) => entryOf(node, locale.value))
        .filter(Boolean) as PortalEntry[],
    })),
);

const glossaryCategoryCounts = parseGlossaryCategoryCounts(glossaryIndexSource);

const glossaryCategories = computed<PortalLink[]>(() =>
  buildPortalGlossaryLinks(
    taxonomy.children(GLOSSARY_ROOT_ID),
    locale.value,
    routeExists,
    glossaryCategoryCounts,
  ),
);

const toolEntries = computed<PortalLink[]>(
  () =>
    taxonomy
      .children('resources-tools')
      .map((node) =>
        node.path
          ? {
              label: localizedLabel(node, locale.value),
              path: localizePath(node.path, locale.value, routeExists),
            }
          : null,
      )
      .filter(Boolean) as PortalLink[],
);
</script>
