import { describe, expect, it } from 'vitest';
import {
  checkSeoMetadata,
  evalFiguresSync,
  isFigureAsset,
  selectAssetSamples,
} from './verify-dist';

// ── selectAssetSamples ──────────────────────────────────────────────────────

describe('selectAssetSamples', () => {
  const distRoot = '/dist';

  it('samples homepage plus the first two article pages in dictionary order', () => {
    const samples = selectAssetSamples(
      [
        'glossary/dro/index.html',
        'index.html',
        'ai-chat/index.html',
        'about/index.html',
        'zeta/index.html',
      ],
      distRoot,
    );
    expect(samples).toEqual([
      '/dist/index.html',
      '/dist/about/index.html',
      '/dist/glossary/dro/index.html',
    ]);
  });

  it('excludes the glossary landing page from article sampling', () => {
    const samples = selectAssetSamples(['glossary/index.html', 'blog/a/index.html'], distRoot);
    expect(samples).toEqual(['/dist/index.html', '/dist/blog/a/index.html']);
  });

  it('takes fewer article pages when fewer than two exist', () => {
    expect(selectAssetSamples(['blog/a/index.html'], distRoot)).toEqual([
      '/dist/index.html',
      '/dist/blog/a/index.html',
    ]);
  });

  it('falls back to the homepage only when no article pages exist', () => {
    const samples = selectAssetSamples(['index.html', 'ai-chat/index.html'], distRoot);
    expect(samples).toEqual(['/dist/index.html']);
  });

  it('excludes special pages moved to subdirectories from article sampling', () => {
    const samples = selectAssetSamples(
      ['index.html', 'GLOSSARY/index.html', 'ai-chat/index.html', 'background/index.html'],
      distRoot,
    );
    expect(samples).toEqual(['/dist/index.html', '/dist/background/index.html']);
  });
});

// ── checkSeoMetadata ────────────────────────────────────────────────────────

describe('checkSeoMetadata', () => {
  const head = (lang: string, route: string, hreflang: string) =>
    `<html lang="${lang}"><head>` +
    `<link rel="canonical" href="https://cislunarspace.cn${route}">` +
    `<link rel="alternate" hreflang="${hreflang}" href="https://cislunarspace.cn${route}">` +
    `<meta name="robots" content="index,follow,max-image-preview:large">` +
    `<meta name="keywords" content="地月空间, 轨道力学">` +
    `<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage"}</script>` +
    `</head></html>`;

  it('接受完整的中文页面 head', () => {
    expect(
      checkSeoMetadata(
        head('zh-CN', '/glossary/dynamics/', 'zh-CN'),
        'glossary/dynamics/index.html',
      ),
    ).toEqual([]);
  });

  it('接受完整的英文页面 head', () => {
    expect(
      checkSeoMetadata(
        head('en-US', '/en/glossary/dynamics/', 'en-US'),
        'en/glossary/dynamics/index.html',
      ),
    ).toEqual([]);
  });

  it('拒绝写错语言标记的页面', () => {
    const issues = checkSeoMetadata(head('en', '/', 'zh-CN'), 'index.html');
    expect(issues.some((issue) => issue.includes('html lang is en'))).toBe(true);
  });

  it('拒绝缺少 canonical 或 JSON-LD 损坏的页面', () => {
    const noCanonical = head('zh-CN', '/', 'zh-CN').replace(/<link rel="canonical"[^>]*>/, '');
    expect(
      checkSeoMetadata(noCanonical, 'index.html').some((issue) => issue.includes('canonical')),
    ).toBe(true);

    const badJson = head('zh-CN', '/', 'zh-CN').replace('{"@context"', '{bad');
    expect(
      checkSeoMetadata(badJson, 'index.html').some((issue) => issue.includes('invalid JSON-LD')),
    ).toBe(true);
  });

  it('要求 404 页面只输出 noindex', () => {
    expect(
      checkSeoMetadata(
        '<html lang="zh-CN"><meta name="robots" content="noindex,follow"></html>',
        '404.html',
      ),
    ).toEqual([]);
    expect(checkSeoMetadata('<html lang="zh-CN"></html>', '404.html')).toHaveLength(1);
  });

  it('要求内部工程词汇表 GLOSSARY/index.html 输出 noindex,follow', () => {
    const internalHtml = head('zh-CN', '/GLOSSARY/', 'zh-CN').replace(
      'index,follow,max-image-preview:large',
      'noindex,follow',
    );
    expect(checkSeoMetadata(internalHtml, 'GLOSSARY/index.html')).toEqual([]);
  });
});

// ── evalFiguresSync ──────────────────────────────────────────────────────────

describe('evalFiguresSync', () => {
  it('classifies a figure whose content hash appears in dist as present', () => {
    const r = evalFiguresSync({
      figures: [{ rel: 'figures/dro/dro-schematic.png', hash: 'aaa' }],
      distHashes: [{ rel: 'assets/dro-schematic-1234.png', hash: 'aaa' }],
      mdTexts: [],
    });
    expect(r).toEqual({
      present: ['figures/dro/dro-schematic.png'],
      referencedMissing: [],
      orphanMissing: [],
    });
  });

  it('classifies a hash miss cited in markdown as referenced missing', () => {
    const r = evalFiguresSync({
      figures: [{ rel: 'figures/dro/dro-schematic.png', hash: 'aaa' }],
      distHashes: [{ rel: 'assets/other.png', hash: 'bbb' }],
      mdTexts: ['![schematic](../../glossary/figures/dro/dro-schematic.png)'],
    });
    expect(r).toEqual({
      present: [],
      referencedMissing: ['figures/dro/dro-schematic.png'],
      orphanMissing: [],
    });
  });

  it('matches references that URL-encode the non-ASCII path segments', () => {
    const r = evalFiguresSync({
      figures: [{ rel: 'figures/cr3bp/地月会合坐标系.png', hash: 'aaa' }],
      distHashes: [],
      mdTexts: [
        '![图](../../glossary/figures/cr3bp/%E5%9C%B0%E6%9C%88%E4%BC%9A%E5%90%88%E5%9D%90%E6%A0%87%E7%B3%BB.png)',
      ],
    });
    expect(r.referencedMissing).toEqual(['figures/cr3bp/地月会合坐标系.png']);
  });

  it('classifies an uncited hash miss as orphan missing', () => {
    const r = evalFiguresSync({
      figures: [{ rel: 'figures/dro/unused.png', hash: 'aaa' }],
      distHashes: [],
      mdTexts: ['no figures cited here'],
    });
    expect(r).toEqual({
      present: [],
      referencedMissing: [],
      orphanMissing: ['figures/dro/unused.png'],
    });
  });

  it('does not treat a bare filename mention as a reference', () => {
    const r = evalFiguresSync({
      figures: [{ rel: 'figures/dro/image.png', hash: 'aaa' }],
      distHashes: [],
      mdTexts: ['see image.png in the text'],
    });
    expect(r.orphanMissing).toEqual(['figures/dro/image.png']);
  });

  it('only counts image files as figures and skips generation scripts', () => {
    expect(isFigureAsset('figures/orbits/nrho/9-2-south-nrho.svg')).toBe(true);
    expect(isFigureAsset('figures/dro/image.PNG')).toBe(true);
    expect(isFigureAsset('figures/dynamics/zero-velocity-surface/generate_zvc.py')).toBe(false);
  });
});
