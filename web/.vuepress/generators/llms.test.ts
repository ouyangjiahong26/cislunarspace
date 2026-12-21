import { describe, expect, it } from 'vitest';
import { buildLlmsFullTxt, buildLlmsTxt, DEFAULT_SITE_BASE_URL } from './llms.ts';
import type { MarkdownFile } from '../utils/markdown-walker.ts';
import type { GlossaryScan } from '../sidebar/types.ts';

const SAMPLE_FILES: MarkdownFile[] = [
  {
    absPath: '/web/README.md',
    relPath: 'README.md',
    content: `---\ntitle: 地月空间入门指南\ndescription: 面向中文读者的地月空间知识库。\npermalink: /\nlastUpdated: 2026-12-21\n---\n\n# 地月空间入门指南\n`,
  },
  {
    absPath: '/web/what-is-cislunarspace/README.md',
    relPath: 'what-is-cislunarspace/README.md',
    content: `---\ntitle: 什么是地月空间\ndescription: 地月空间定义与范围。\nkeywords: 地月空间, 三体问题\npermalink: /what-is-cislunarspace/\nlastUpdated: 2026-12-19\n---\n\n# 什么是地月空间\n\n地月空间涵盖地球静止轨道以外至月球表面的空间。\n`,
  },
  {
    absPath: '/web/GLOSSARY.md',
    relPath: 'GLOSSARY.md',
    content: `---\ntitle: GLOSSARY：Web（VuePress）\ndescription: 工程内部词汇表。\n---\n\n# GLOSSARY\n`,
  },
  {
    absPath: '/web/glossary/orbits/nrho.md',
    relPath: 'glossary/orbits/nrho.md',
    content: `---\ntitle: 近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）\ndescription: 以稳定性界定的晕轨道族子集。\naliases:\n  - NRHO\n  - 9:2 NRHO\npermalink: /glossary/orbits/nrho/\n---\n\n## 定义\n\n近直线晕轨道是一类接近线性稳定或近稳定的晕轨道 \\cite{test2026}。\n`,
  },
  {
    absPath: '/web/en/glossary/orbits/nrho.md',
    relPath: 'en/glossary/orbits/nrho.md',
    content: `---\ntitle: Near-Rectilinear Halo Orbit (NRHO)\ndescription: A stability-defined subset of halo orbits.\naliases:\n  - NRHO\npermalink: /en/glossary/orbits/nrho/\n---\n\n## Definition\n\nAn NRHO is a nearly stable member of the halo orbit family.\n`,
  },
];

const ZH_SCAN: GlossaryScan = {
  entries: [
    {
      slug: 'nrho',
      title: '近直线晕轨道（Near-Rectilinear Halo Orbit, NRHO）',
      path: '/glossary/orbits/nrho/',
      category: {
        slug: 'orbits',
        label: '任务轨道',
        order: 1,
        description: '',
      },
    },
  ],
};

const EN_SCAN: GlossaryScan = {
  entries: [
    {
      slug: 'nrho',
      title: 'Near-Rectilinear Halo Orbit (NRHO)',
      path: '/en/glossary/orbits/nrho/',
      category: {
        slug: 'orbits',
        label: 'Mission Orbits',
        order: 1,
        description: '',
      },
    },
  ],
};

describe('buildLlmsTxt', () => {
  it('输出符合约定的导览索引并排除内部工程文件', () => {
    const output = buildLlmsTxt(SAMPLE_FILES, ZH_SCAN, EN_SCAN);
    expect(output).toContain('# 地月空间入门指南 (Cislunar Space Guide)');
    expect(output).toContain(`${DEFAULT_SITE_BASE_URL}/what-is-cislunarspace/`);
    expect(output).toContain(`${DEFAULT_SITE_BASE_URL}/glossary/orbits/`);
    expect(output).toContain(`${DEFAULT_SITE_BASE_URL}/llms-full.txt`);
    expect(output).toContain(`${DEFAULT_SITE_BASE_URL}/llms-en.txt`);
    expect(output).not.toContain('/GLOSSARY/');
    expect(output).not.toContain('GLOSSARY.html');
    expect(output).not.toContain('工程内部词汇表');
  });
});

describe('buildLlmsFullTxt', () => {
  it('输出中文核心页面摘要与清理后的术语定义', () => {
    const output = buildLlmsFullTxt(SAMPLE_FILES, ZH_SCAN, 'zh');
    expect(output).toContain('### 什么是地月空间');
    expect(output).toContain('关键词: 地月空间, 三体问题');
    expect(output).toContain('近直线晕轨道是一类接近线性稳定或近稳定的晕轨道。');
    expect(output).not.toContain('\\cite{test2026}');
    expect(output).not.toContain('GLOSSARY：Web');
  });

  it('输出英文语料与术语别名', () => {
    const output = buildLlmsFullTxt(SAMPLE_FILES, EN_SCAN, 'en');
    expect(output).toContain('Cislunar Space Guide - Full Knowledge Digest (English)');
    expect(output).toContain('Aliases: NRHO');
    expect(output).toContain('nearly stable member of the halo orbit family');
  });
});
