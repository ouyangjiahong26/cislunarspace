<template>
  <header class="site-header" vp-navbar>
    <div class="site-header-inner">
      <div class="site-header-start">
        <button
          type="button"
          class="menu-toggle"
          :aria-expanded="siteSidebarOpen"
          aria-controls="site-rail"
          aria-label="主菜单"
          @click="toggleSiteSidebar"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        <a class="site-logo" href="/">
          <img class="logo-icon logo-light" src="/logo.png" alt="" width="36" height="36" />
          <img class="logo-icon logo-dark" src="/logo-dark.png" alt="" width="36" height="36" />
          <span class="logo-text">
            <span class="logo-wordmark">地月空间入门指南</span>
            <span class="logo-tagline">开放的中文知识库</span>
          </span>
        </a>
      </div>

      <div class="site-header-search">
        <SiteSearch />
      </div>

      <div class="site-header-end">
        <a class="header-link" href="/ai-chat">AI 问答</a>
        <a
          class="header-link"
          href="https://github.com/ouyangjiahong26/cislunarspace"
          target="_blank"
          rel="noopener noreferrer"
          >GitHub</a
        >
        <VPToggleColorModeButton v-if="themeLocale.colorModeSwitch" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useData } from '@theme/useData';
import VPToggleColorModeButton from '@theme/VPToggleColorModeButton.vue';
import SiteSearch from './SiteSearch.vue';
import { siteSidebarOpen, toggleSiteSidebar } from './site-sidebar-state';

const { themeLocale } = useData();
</script>
