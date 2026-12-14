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
});
