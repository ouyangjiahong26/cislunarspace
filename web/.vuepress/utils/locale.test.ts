import { describe, expect, it } from 'vitest';
import { localeFromPath, localizePath, localizedLabel, stripLocalePrefix } from './locale';

describe('locale utilities', () => {
  it('detects English paths with and without query or hash', () => {
    expect(localeFromPath('/en/')).toBe('en');
    expect(localeFromPath('/en/glossary/dynamics/foundations/allowed-region/')).toBe('en');
    expect(localeFromPath('/en/ai-chat?x=1')).toBe('en');
    expect(localeFromPath('/en/GLOSSARY.html')).toBe('en');
    expect(localeFromPath('/english/')).toBe('zh');
    expect(localeFromPath('/')).toBe('zh');
    expect(localeFromPath(null)).toBe('zh');
  });

  it('strips the English prefix and leaves Chinese paths untouched', () => {
    expect(stripLocalePrefix('/en')).toBe('/');
    expect(stripLocalePrefix('/en/ai-chat')).toBe('/ai-chat');
    expect(stripLocalePrefix('/en/glossary/')).toBe('/glossary/');
    expect(stripLocalePrefix('/glossary/')).toBe('/glossary/');
    expect(stripLocalePrefix('/')).toBe('/');
  });

  it('localizes Chinese root paths and falls back when the English route is missing', () => {
    expect(localizePath('/glossary/', 'zh')).toBe('/glossary/');
    expect(localizePath('/glossary/', 'en')).toBe('/en/glossary/');
    expect(localizePath('/', 'en')).toBe('/en/');
    expect(localizePath('/en/about/', 'en')).toBe('/en/about/');
    expect(localizePath('https://cislunarspace.cn', 'en')).toBe('https://cislunarspace.cn');
    expect(localizePath('/glossary/', 'en', (path) => path === '/en/glossary/')).toBe(
      '/en/glossary/',
    );
    expect(localizePath('/glossary/', 'en', () => false)).toBe('/glossary/');
    expect(localizePath('/', 'en', () => false)).toBe('/');
    expect(localizePath('/ai-chat', 'en', (path) => path === '/en/ai-chat')).toBe('/en/ai-chat');
  });

  it('prefers labelEn only on English routes', () => {
    const node = { label: '地月空间轨道', labelEn: 'Cislunar Orbits' };
    expect(localizedLabel(node, 'zh')).toBe('地月空间轨道');
    expect(localizedLabel(node, 'en')).toBe('Cislunar Orbits');
    expect(localizedLabel({ label: 'NASA', labelEn: 'NASA' }, 'en')).toBe('NASA');
    expect(localizedLabel({ label: '只有中文' }, 'en')).toBe('只有中文');
  });
});
