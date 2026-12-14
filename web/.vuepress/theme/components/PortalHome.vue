<template>
  <div class="portal-home">
    <nav class="ph-nav" aria-label="栏目导航">
      <a v-for="item in navSections" :key="item.path" :href="item.path">{{ item.label }}</a>
    </nav>

    <div class="ph-layout">
      <main class="ph-main">
        <section class="ph-lead">
          <p class="ph-kicker">地月空间知识库</p>
          <h1 class="ph-title">地月空间入门指南</h1>
          <p class="ph-abstract">
            地月空间通常指地球静止轨道以外、直至月球表面的空间。这里的航天器同时受到地球、月球与太阳引力的作用，平动点、共振轨道与低能转移通道成为任务设计的核心对象。本站把这一领域的核心概念、轨道力学与工程实践整理成中文知识库。
          </p>
          <ul class="ph-lead-links">
            <li v-for="entry in leadEntries" :key="entry.path">
              <a :href="entry.path">{{ entry.label }}</a>
              <span>{{ entry.description }}</span>
            </li>
          </ul>
        </section>

        <section class="ph-band ph-picks">
          <header class="ph-band-head"><h2 class="ph-band-title">精选条目</h2></header>
          <ul class="ph-pick-grid">
            <li v-for="pick in picks" :key="pick.path">
              <a :href="pick.path">
                <span class="ph-pick-kicker">{{ pick.kicker }}</span>
                <span class="ph-pick-title">{{ pick.label }}</span>
              </a>
            </li>
          </ul>
        </section>

        <section v-for="band in bands" :key="band.id" class="ph-band">
          <header class="ph-band-head">
            <h2 class="ph-band-title">
              <a :href="band.path">{{ band.label }}</a>
            </h2>
            <a class="ph-more" :href="band.path">更多</a>
          </header>
          <div class="ph-band-body">
            <div
              v-for="group in band.groups"
              :key="group.label || band.id + group.index"
              class="ph-group"
            >
              <h3 v-if="group.label" class="ph-group-title">{{ group.label }}</h3>
              <ul class="ph-entries">
                <li v-for="entry in group.entries" :key="entry.path">
                  <a :href="entry.path">{{ entry.label }}</a>
                </li>
              </ul>
              <a v-if="group.morePath" class="ph-group-more" :href="group.morePath">更多条目</a>
            </div>
          </div>
        </section>

        <section class="ph-band ph-about">
          <header class="ph-band-head"><h2 class="ph-band-title">参与贡献</h2></header>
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
        </section>
      </main>

      <aside class="ph-rail">
        <section class="ph-panel">
          <h2>学习路径</h2>
          <ol class="ph-steps">
            <li>
              <span class="ph-step-no">01</span
              ><a href="/background/">背景知识</a>：力学、数学与最优控制的推导。
            </li>
            <li>
              <span class="ph-step-no">02</span
              ><a href="/what-is-cislunarspace/">什么是地月空间</a>：范围、环境与战略价值。
            </li>
            <li>
              <span class="ph-step-no">03</span
              ><a href="/cislunar-orbits/">地月空间轨道</a>：三体动力学与轨道族。
            </li>
            <li>
              <span class="ph-step-no">04</span
              ><a href="/research-frontiers/">科学前沿与工程</a>：方向、机构与重大任务。
            </li>
          </ol>
        </section>
        <section class="ph-panel">
          <h2>术语词典</h2>
          <ul class="ph-cats">
            <li v-for="cat in glossaryCategories" :key="cat.label">
              <a :href="cat.path">{{ cat.label }}</a>
            </li>
          </ul>
        </section>
        <section class="ph-panel">
          <h2>工具箱</h2>
          <ul class="ph-cats">
            <li v-for="entry in toolEntries" :key="entry.path">
              <a :href="entry.path">{{ entry.label }}</a>
            </li>
            <li><a href="/ai-chat">AI 领域助手</a></li>
          </ul>
        </section>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { GLOSSARY_ROOT_ID, taxonomy } from '../../taxonomy/index';
import type { TaxonomyNode } from '../../taxonomy/types';

interface PortalEntry {
  label: string;
  path: string;
  description?: string;
}

interface PortalGroup {
  label: string;
  entries: PortalEntry[];
  index: number;
  morePath?: string;
}

interface PortalBand {
  id: string;
  label: string;
  path: string;
  groups: PortalGroup[];
}

function entryOf(node: TaxonomyNode): PortalEntry | null {
  if (!node.path) return null;
  const description = node.meta?.description;
  return {
    label: node.label,
    path: node.path,
    description: typeof description === 'string' ? description : undefined,
  };
}

const GROUP_LIMIT = 8;

function groupOf(nodes: TaxonomyNode[], sectionPath: string): PortalGroup[] {
  const groups: PortalGroup[] = [];
  const loose: PortalEntry[] = [];
  for (const node of nodes) {
    if (node.kind === 'group') {
      const all = taxonomy.children(node.id).map(entryOf).filter(Boolean) as PortalEntry[];
      groups.push({
        label: node.label,
        entries: all.slice(0, GROUP_LIMIT),
        index: groups.length,
        morePath: all.length > GROUP_LIMIT ? sectionPath : undefined,
      });
    } else {
      const children = taxonomy.children(node.id).map(entryOf).filter(Boolean) as PortalEntry[];
      if (children.length) {
        groups.push({
          label: node.label,
          entries: children.slice(0, GROUP_LIMIT),
          index: groups.length,
        });
        continue;
      }
      const entry = entryOf(node);
      if (entry) loose.push(entry);
    }
  }
  if (loose.length) {
    groups.push({
      label: '',
      entries: loose.slice(0, GROUP_LIMIT),
      index: groups.length,
      morePath: loose.length > GROUP_LIMIT ? sectionPath : undefined,
    });
  }
  return groups;
}

const SECTION_ORDER = [
  'what-is-cislunarspace',
  'cislunar-orbits',
  'research-frontiers',
  'background',
  'resources-tools',
];

const sections = taxonomy
  .byKind('section', null)
  .filter((section) => section.path)
  .sort((a, b) => SECTION_ORDER.indexOf(a.id) - SECTION_ORDER.indexOf(b.id));

const picks = [
  { kicker: '轨道', label: 'NRHO 近直线晕轨道', path: '/cislunar-orbits/nrho/' },
  { kicker: '轨道', label: '远距离逆行轨道 DRO', path: '/cislunar-orbits/dro/' },
  { kicker: '轨道', label: '地月转移轨道', path: '/cislunar-orbits/transfer/' },
  { kicker: '前沿', label: '核心研究机构', path: '/research-frontiers/institutions/' },
  { kicker: '前沿', label: '文献发表看板', path: '/research-frontiers/publications/' },
  { kicker: '工具', label: '词典数据接口', path: '/resources-tools/glossary-api/' },
];

const navSections: PortalEntry[] = [
  ...sections.map((section) => ({ label: section.label, path: section.path as string })),
  { label: '术语词典', path: '/glossary/' },
  { label: 'AI 问答', path: '/ai-chat' },
];

const leadDescriptions = [
  '空间范围、环境特征与战略价值',
  'NRHO、DRO 与地月转移通道',
  '研究方向、机构与重大工程',
];

const leadEntries: PortalEntry[] = [
  'what-is-cislunarspace',
  'cislunar-orbits',
  'research-frontiers',
]
  .map((slug) => sections.find((section) => section.id === slug))
  .filter(Boolean)
  .map((section, i) => ({
    label: (section as TaxonomyNode).label,
    path: (section as TaxonomyNode).path as string,
    description: leadDescriptions[i],
  }));

const bands: PortalBand[] = sections
  .filter((section) => section.id !== 'what-is-cislunarspace')
  .map((section) => ({
    id: section.id,
    label: section.label,
    path: section.path as string,
    groups: groupOf(taxonomy.children(section.id), section.path as string),
  }));

const glossaryCategories: PortalEntry[] = taxonomy
  .children(GLOSSARY_ROOT_ID)
  .filter((node) => node.kind === 'glossary-category')
  .map((node) => ({
    label: node.label,
    path: `/glossary/${String(node.meta?.slug ?? '')}/`,
  }));

const toolEntries: PortalEntry[] = taxonomy
  .children('resources-tools')
  .map(entryOf)
  .filter(Boolean) as PortalEntry[];
</script>
