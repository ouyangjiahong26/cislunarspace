<template>
  <nav
    v-if="!isWideSurface && headerList.length"
    class="rail-toc"
    :class="{ collapsed }"
    :aria-label="t('目录', 'Contents')"
  >
    <div class="rail-toc-head">
      <span class="rail-toc-title">{{ t('目录', 'Contents') }}</span>
      <button
        type="button"
        class="rail-toc-toggle"
        :aria-expanded="!collapsed"
        @click="collapsed = !collapsed"
      >
        {{ collapsed ? t('显示', 'Show') : t('隐藏', 'Hide') }}
      </button>
    </div>
    <ol v-if="!collapsed" class="rail-toc-list">
      <li v-for="header in headerList" :key="header.id">
        <a
          class="rail-toc-link"
          :class="{ active: activeId === header.id }"
          :href="'#' + header.id"
          @click.prevent="scrollTo(header.id)"
        >
          <span class="rail-toc-number">{{ header.number }}</span>
          <span class="rail-toc-text">{{ header.text }}</span>
        </a>
        <ol v-if="header.children.length" class="rail-toc-sublist">
          <li v-for="child in header.children" :key="child.id">
            <a
              class="rail-toc-link"
              :class="{ active: activeId === child.id }"
              :href="'#' + child.id"
              @click.prevent="scrollTo(child.id)"
            >
              <span class="rail-toc-number">{{ child.number }}</span>
              <span class="rail-toc-text">{{ child.text }}</span>
            </a>
          </li>
        </ol>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { onContentUpdated, usePage } from 'vuepress/client';
import { isWideSurface as hasWideSurfaceClass } from '../navigation/page-navigation';
import type { PageData } from '../utils/types';
import { useSiteI18n } from '../i18n';

interface TocHeader {
  id: string;
  text: string;
  level: number;
  number: string;
  children: TocHeader[];
}

/** 顶部栏高度加一点余量，锚点跳转后标题不被顶栏遮住 */
const NAV_HEIGHT = 67;

const route = useRoute();
const page = usePage();
const { t } = useSiteI18n();
const activeId = ref('');
const headerList = ref<TocHeader[]>([]);
const collapsed = ref(false);

// 文献发表看板页与门户首页是宽表面，不渲染目录
const isWideSurface = computed(() =>
  hasWideSurfaceClass((page.value as PageData).frontmatter?.pageClass),
);

function extractHeaders(): TocHeader[] {
  const content =
    document.querySelector('[vp-content]') || document.querySelector('.theme-default-content');
  if (!content) return [];

  const result: TocHeader[] = [];
  let currentH2: TocHeader | null = null;

  content.querySelectorAll('h2, h3').forEach((el) => {
    const id = el.getAttribute('id');
    if (!id) return;
    const text = (el.textContent || '').replace(/^#\s*/, '').trim();
    if (!text) return;

    const level = parseInt(el.tagName[1], 10);

    if (level === 2) {
      currentH2 = { id, text, level, number: String(result.length + 1), children: [] };
      result.push(currentH2);
    } else if (level === 3 && currentH2) {
      currentH2.children.push({
        id,
        text,
        level,
        number: `${currentH2.number}.${currentH2.children.length + 1}`,
        children: [],
      });
    }
  });
  return result;
}

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
    window.scrollTo({ top, behavior: 'smooth' });
    history.pushState(null, '', '#' + id); // pushState 保留历史条目，支持后退到上一个目录锚点
    activeId.value = id;
  }
}

function updateActive() {
  const allIds: string[] = [];
  for (const h of headerList.value) {
    allIds.push(h.id);
    for (const c of h.children) {
      allIds.push(c.id);
    }
  }
  if (!allIds.length) return;
  let current = allIds[0];
  for (const id of allIds) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= NAV_HEIGHT + 10) {
      current = id;
    }
  }
  activeId.value = current;
}

function refreshHeaders() {
  headerList.value = extractHeaders();
  if (route.hash) {
    activeId.value = route.hash.replace('#', '');
  } else {
    updateActive();
  }
}

let ticking = false;
function onScroll() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(() => {
      updateActive();
      ticking = false;
    });
  }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  nextTick(refreshHeaders);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
});

onContentUpdated((reason) => {
  if (reason !== 'beforeUnmount') {
    setTimeout(refreshHeaders, 100);
  }
});

watch(
  () => route.path,
  () => setTimeout(refreshHeaders, 200),
);
</script>

<style scoped>
.rail-toc {
  position: sticky;
  top: calc(var(--app-bar-h) + 16px);
  max-height: calc(100vh - var(--app-bar-h) - 32px);
  margin-top: 16px;
  padding-top: 12px;
  overflow-y: auto;
  border-top: 1px solid var(--vp-c-border);
  font-size: 14px;
}

.rail-toc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.rail-toc-title {
  color: var(--vp-c-text);
  font-weight: 700;
}

.rail-toc-toggle {
  padding: 0;
  border: 0;
  background: none;
  color: var(--c-link);
  font: inherit;
  cursor: pointer;
}

.rail-toc-toggle:hover {
  text-decoration: underline;
}

.rail-toc-list,
.rail-toc-sublist {
  margin: 0;
  padding: 0;
  list-style: none;
}

.rail-toc-sublist {
  padding-inline-start: 16px;
}

.rail-toc-link {
  display: flex;
  gap: 6px;
  padding: 3px 0;
  color: var(--c-link);
  line-height: 1.4;
  text-decoration: none;
}

.rail-toc-link:hover {
  text-decoration: underline;
}

.rail-toc-link.active {
  color: var(--vp-c-text);
  font-weight: 700;
}

.rail-toc-number {
  flex: none;
  color: var(--vp-c-text-subtle);
  font-variant-numeric: tabular-nums;
}

.rail-toc-link.active .rail-toc-number {
  color: inherit;
}

/* 窄屏与中等宽度下目录改在正文顶部折叠显示 */
@media (max-width: 1199px) {
  .rail-toc {
    display: none;
  }
}
</style>
