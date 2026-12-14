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
          <button type="button" class="ph-search-launch" @click="openSiteSearch">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <span class="ph-search-title">搜索全站</span>
            <span class="ph-search-desc">章节正文、术语定义与工具</span>
            <kbd>/</kbd>
          </button>
          <ul class="ph-lead-links">
            <li v-for="entry in leadEntries" :key="entry.path">
              <a :href="entry.path">{{ entry.label }}</a>
              <span>{{ entry.description }}</span>
            </li>
          </ul>
        </section>

        <section class="ph-learning" aria-label="建议学习顺序">
          <header class="ph-band-head">
            <h2 class="ph-band-title">建议学习顺序</h2>
            <span class="ph-learning-note">第一次系统了解地月空间时，按这个顺序阅读</span>
          </header>
          <ol class="ph-learning-grid">
            <li v-for="step in learningSteps" :key="step.id" class="ph-learning-step">
              <a :href="step.path">
                <span class="ph-learning-no">{{ step.no }}</span>
                <span class="ph-learning-title">{{ step.label }}</span>
                <span class="ph-learning-desc">{{ step.description }}</span>
              </a>
            </li>
          </ol>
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
import { openSiteSearch } from '../search/site-search-state';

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

const bands: PortalBand[] = sections.map((section) => ({
  id: section.id,
  label: section.label,
  path: section.path as string,
  groups: groupOf(taxonomy.children(section.id), section.path as string),
}));

const LEARNING_PATH = [
  {
    no: '01',
    id: 'what-is-cislunarspace',
    description: '先确认空间范围、物理环境与战略价值。',
  },
  {
    no: '02',
    id: 'background',
    description: '补齐数学、天体力学与控制优化基础。',
  },
  {
    no: '03',
    id: 'cislunar-orbits',
    description: '理解三体动力学、NRHO、DRO 与转移通道。',
  },
  {
    no: '04',
    id: 'research-frontiers',
    description: '进入研究方向、机构、期刊与重大工程。',
  },
];

const learningSteps = LEARNING_PATH.map((step) => {
  const section = sections.find((item) => item.id === step.id);
  return section?.path
    ? {
        ...step,
        label: section.label,
        path: section.path,
      }
    : null;
}).filter(Boolean) as Array<{
  no: string;
  id: string;
  description: string;
  label: string;
  path: string;
}>;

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
