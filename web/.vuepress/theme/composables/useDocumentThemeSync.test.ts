import { describe, expect, it } from 'vitest';
import { createApp, defineComponent, h, nextTick, ref, type App, type Ref } from 'vue';
import { useDocumentThemeSync } from './useDocumentThemeSync';

function mountHost(initial: boolean): { app: App; isDark: Ref<boolean> } {
  const isDark = ref(initial);
  const Host = defineComponent({
    setup() {
      useDocumentThemeSync(isDark);
      return () => h('div');
    },
  });
  const root = document.createElement('div');
  document.body.append(root);
  const app = createApp(Host);
  app.mount(root);
  return { app, isDark };
}

function unmount(app: App): void {
  const root = app._container;
  app.unmount();
  root?.remove();
}

describe('useDocumentThemeSync', () => {
  it('进入时把明暗状态写到文档根', () => {
    document.documentElement.setAttribute('data-theme', 'light');
    const { app } = mountHost(true);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    unmount(app);
  });

  it('离开时恢复进入前的站点主题', async () => {
    document.documentElement.setAttribute('data-theme', 'light');
    const { app, isDark } = mountHost(false);
    isDark.value = true;
    await nextTick();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    unmount(app);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('进入前没有属性时离开就移除属性', () => {
    document.documentElement.removeAttribute('data-theme');
    const { app } = mountHost(true);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    unmount(app);
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });
});
