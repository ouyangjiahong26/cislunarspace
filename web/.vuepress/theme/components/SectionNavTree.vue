<template>
  <ul class="reading-nav-list" :class="{ 'is-child': depth > 0 }">
    <li v-for="item in items" :key="item.id" class="reading-nav-item">
      <a v-if="item.path" :href="item.path" :aria-current="item.current ? 'page' : undefined">
        {{ item.label }}
      </a>
      <span v-else class="reading-nav-group">{{ item.label }}</span>
      <SectionNavTree v-if="item.children.length" :items="item.children" :depth="depth + 1" />
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { SectionNavigationItem } from '../navigation/page-navigation';

withDefaults(
  defineProps<{
    items: SectionNavigationItem[];
    depth?: number;
  }>(),
  { depth: 0 },
);
</script>
