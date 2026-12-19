<template>
  <div class="main-page">
    <div class="welcome-banner">
      <h1 class="welcome-title">欢迎来到<span class="welcome-name">地月空间入门指南</span></h1>
      <p class="welcome-sub">一个系统梳理地月空间核心概念、轨道力学与工程实践的中文知识库</p>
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
          <a class="portal-more" :href="band.path">更多</a>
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
          <a href="/glossary/">术语词典</a>
          <a class="portal-more" href="/glossary/">更多</a>
        </h2>
        <div class="portal-body">
          <ul class="portal-links is-compact">
            <li v-for="cat in glossaryCategories" :key="cat.path">
              <a :href="cat.path">{{ cat.label }}</a>
            </li>
          </ul>
        </div>
      </section>

      <section class="portal-box">
        <h2 class="portal-bar">工具箱</h2>
        <div class="portal-body">
          <ul class="portal-links is-compact">
            <li v-for="entry in toolEntries" :key="entry.path">
              <a :href="entry.path">{{ entry.label }}</a>
            </li>
            <li><a href="/ai-chat">AI 领域助手</a></li>
          </ul>
        </div>
      </section>

      <section class="portal-box">
        <h2 class="portal-bar">参与贡献</h2>
        <div class="portal-body">
          <p>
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
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { GLOSSARY_ROOT_ID, taxonomy } from '../../taxonomy/index';
import type { TaxonomyNode } from '../../taxonomy/types';

interface PortalLink {
  label: string;
  path: string;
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

const SECTION_ORDER = [
  'what-is-cislunarspace',
  'background',
  'cislunar-orbits',
  'research-frontiers',
  'resources-tools',
];

const SECTION_IMAGES: Record<string, string> = {
  'what-is-cislunarspace': '/environment/地月空间环境示意图.png',
  'cislunar-orbits': '/地月空间示意图.png',
};

const SUB_LIMIT = 4;

function entryOf(node: TaxonomyNode): PortalEntry | null {
  if (!node.path) return null;
  const description = node.meta?.description;
  const children = taxonomy
    .children(node.id)
    .filter((child) => child.path && !(child.kind === 'index' && child.path === node.path))
    .map((child) => ({ label: child.label, path: child.path as string }));
  return {
    label: node.label,
    path: node.path,
    description: typeof description === 'string' ? description : undefined,
    sub: children.slice(0, SUB_LIMIT),
    more: children.length > SUB_LIMIT,
  };
}

const sections = taxonomy
  .byKind('section', null)
  .filter((section) => section.path)
  .sort((a, b) => SECTION_ORDER.indexOf(a.id) - SECTION_ORDER.indexOf(b.id));

const bands: PortalBand[] = sections.map((section) => ({
  id: section.id,
  label: section.label,
  path: section.path as string,
  image: SECTION_IMAGES[section.id],
  entries: taxonomy.children(section.id).map(entryOf).filter(Boolean) as PortalEntry[],
}));

const glossaryCategories: PortalLink[] = taxonomy
  .children(GLOSSARY_ROOT_ID)
  .filter((node) => node.kind === 'glossary-category')
  .map((node) => ({
    label: node.label,
    path: `/glossary/${String(node.meta?.slug ?? '')}/`,
  }));

const toolEntries: PortalLink[] = taxonomy
  .children('resources-tools')
  .map((node) => (node.path ? { label: node.label, path: node.path } : null))
  .filter(Boolean) as PortalLink[];
</script>
