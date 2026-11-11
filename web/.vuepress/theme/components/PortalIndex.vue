<template>
  <section class="portal-index" aria-label="内部工作台入口">
    <section
      v-for="(group, groupIndex) in groups"
      :key="group.label"
      class="portal-group"
      :aria-labelledby="`portal-group-${groupIndex}`"
    >
      <h2 :id="`portal-group-${groupIndex}`" class="portal-group__title">{{ group.label }}</h2>
      <div class="service-grid">
        <a
          v-for="item in group.items"
          :key="item.href"
          class="service-card"
          :href="item.href"
          :target="item.target"
          rel="noopener noreferrer"
        >
          <h3 class="service-card__title">{{ item.label }}</h3>
          <p v-if="item.description" class="service-card__description">{{ item.description }}</p>
          <span class="service-card__address">{{ item.href }}</span>
        </a>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import { buildPortalIndex } from '../../taxonomy/adapters/portal';

const groups = buildPortalIndex();
</script>

<style scoped>
.portal-index {
  margin-top: 1.5rem;
}

.portal-group + .portal-group {
  margin-top: 2.5rem;
}

.portal-group__title {
  margin-bottom: 1rem;
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

[vp-content] .service-card {
  display: flex;
  flex-direction: column;
  min-height: 9rem;
  padding: 1.15rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--radius-lg);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text);
  text-decoration: none;
  border-bottom: none;
  transition:
    transform 0.2s var(--ease-smooth),
    border-color 0.2s var(--ease-smooth),
    box-shadow 0.2s var(--ease-smooth);
}

[vp-content] .service-card:hover,
[vp-content] .service-card:focus-visible {
  color: var(--vp-c-text);
  border-color: var(--vp-c-border-hard);
  border-bottom: none;
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

[vp-content] .service-card:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 2px;
}

.service-card__title {
  margin: 0 0 0.55rem;
  font-size: 1.05rem;
}

.service-card__description {
  margin: 0;
  color: var(--vp-c-text-mute);
  font-size: 0.9rem;
  line-height: 1.6;
}

.service-card__address {
  margin-top: auto;
  padding-top: 1rem;
  color: var(--vp-c-text-subtle);
  font-size: 0.78rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

@media (max-width: 959px) {
  .service-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 719px) {
  .service-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
