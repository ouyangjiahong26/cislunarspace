import { describe, expect, it } from 'vitest';
import { buildSiteSearchIndex } from './search-index';

describe('buildSiteSearchIndex', () => {
  it('maps routes, sections, glossary definitions, and plain text', () => {
    const entries = buildSiteSearchIndex([
      {
        absPath: '/tmp/README.md',
        relPath: 'README.md',
        content: '---\ntitle: 地月空间入门指南\n---\n\n# 地月空间入门指南\n\n门户首页。\n',
      },
      {
        absPath: '/tmp/ai-chat.md',
        relPath: 'ai-chat.md',
        content: '---\ntitle: AI问答\n---\n\n# AI问答\n\n使用 AI 助手检索知识库。\n',
      },
      {
        absPath: '/tmp/cislunar-orbits/nrho/README.md',
        relPath: 'cislunar-orbits/nrho/README.md',
        content:
          '---\ntitle: 近直线晕轨道\npermalink: /cislunar-orbits/nrho/\nkeywords: NRHO, Gateway\n---\n\n# 近直线晕轨道\n\n## 动力学机制\n\n需要处理 Mascon 摄动\\cite{key}。\n',
      },
      {
        absPath: '/tmp/glossary/fundamentals/halo.md',
        relPath: 'glossary/fundamentals/halo.md',
        content:
          '---\ntitle: 晕轨道\nkeywords: Halo, 晕轨道\n---\n\n# 晕轨道\n\n## 定义\n\n围绕平动点的周期轨道。\n\n## 其他\n\n不应进入搜索索引的长篇正文。\n',
      },
      {
        absPath: '/tmp/draft.md',
        relPath: 'draft.md',
        content: '---\ntitle: 草稿\ndraft: true\n---\n\n草稿正文。\n',
      },
    ]);

    expect(entries.map((entry) => entry.path)).toEqual([
      '/',
      '/ai-chat',
      '/cislunar-orbits/nrho/',
      '/glossary/fundamentals/halo/',
    ]);
    expect(entries.find((entry) => entry.path === '/cislunar-orbits/nrho/')).toMatchObject({
      title: '近直线晕轨道',
      section: '地月空间轨道',
      headings: ['动力学机制'],
    });
    expect(entries.find((entry) => entry.path === '/cislunar-orbits/nrho/')?.text).toContain(
      'Mascon',
    );
    expect(entries.find((entry) => entry.path === '/cislunar-orbits/nrho/')?.text).not.toContain(
      '\\cite',
    );
    expect(entries.find((entry) => entry.path === '/glossary/fundamentals/halo/')).toMatchObject({
      section: '术语词典',
      keywords: 'Halo, 晕轨道',
    });
    expect(entries.find((entry) => entry.path === '/glossary/fundamentals/halo/')?.text).toBe(
      '围绕平动点的周期轨道。',
    );
  });

  it('indexes English routes, section labels, and English glossary definitions', () => {
    const entries = buildSiteSearchIndex([
      {
        absPath: '/tmp/en/README.md',
        relPath: 'en/README.md',
        content: '---\ntitle: Cislunar Space\n---\n\n# Cislunar Space\n\nPortal home.\n',
      },
      {
        absPath: '/tmp/en/ai-chat.md',
        relPath: 'en/ai-chat.md',
        content: '---\ntitle: AI Q&A\n---\n\n# AI Q&A\n\nAsk the assistant.\n',
      },
      {
        absPath: '/tmp/en/GLOSSARY.md',
        relPath: 'en/GLOSSARY.md',
        content: '---\ntitle: Glossary\n---\n\n# Glossary\n\nIndex.\n',
      },
      {
        absPath: '/tmp/en/cislunar-orbits/nrho.md',
        relPath: 'en/cislunar-orbits/nrho.md',
        content:
          '---\ntitle: Near Rectilinear Halo Orbit\npermalink: /en/cislunar-orbits/nrho/\nkeywords: NRHO, Gateway\n---\n\n# NRHO\n\n## Dynamics\n\nRequires Mascon modeling\\cite{key}.\n',
      },
      {
        absPath: '/tmp/en/glossary/dynamics/foo.md',
        relPath: 'en/glossary/dynamics/foo.md',
        content:
          '---\ntitle: Automatic Differentiation\npermalink: /en/glossary/dynamics/foo/\nkeywords: AD\n---\n\n# Automatic Differentiation\n\n## Definition\n\nA numerical technique.\n\n## Details\n\nLong body text excluded from the index.\n',
      },
    ]);

    expect(entries).toHaveLength(5);
    expect(entries.map((entry) => entry.path)).toEqual(
      expect.arrayContaining([
        '/en/',
        '/en/GLOSSARY.html',
        '/en/ai-chat',
        '/en/cislunar-orbits/nrho/',
        '/en/glossary/dynamics/foo/',
      ]),
    );
    expect(entries.find((entry) => entry.path === '/en/')).toMatchObject({ section: 'Home' });
    expect(entries.find((entry) => entry.path === '/en/ai-chat')).toMatchObject({
      section: 'Site tools',
    });
    expect(entries.find((entry) => entry.path === '/en/cislunar-orbits/nrho/')).toMatchObject({
      title: 'Near Rectilinear Halo Orbit',
      section: 'Cislunar Orbits',
      headings: ['Dynamics'],
      keywords: 'NRHO, Gateway',
    });
    expect(entries.find((entry) => entry.path === '/en/cislunar-orbits/nrho/')?.text).toContain(
      'Mascon',
    );
    expect(entries.find((entry) => entry.path === '/en/cislunar-orbits/nrho/')?.text).not.toContain(
      '\\cite',
    );
    expect(entries.find((entry) => entry.path === '/en/glossary/dynamics/foo/')).toMatchObject({
      section: 'Glossary',
      keywords: 'AD',
      text: 'A numerical technique.',
    });
  });
});
