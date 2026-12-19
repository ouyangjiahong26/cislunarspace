/**
 * issue #180 的检索回归测试：术语表须能按 Variable Range Pointing Vector 与 VRPV 检索到词条。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { generateGlossaryDictionary } from '../generators/glossary';
import type { DictCategory, DictEntry } from '../generators/glossary';
import { buildGlossaryScan } from '../intakes/glossary-intake';
import { walkSiteMarkdown } from '../utils/markdown-walker';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.join(__dirname, '..', '..');

/** 与 GlossaryDict.vue 的检索一致：小写后对可检索字段做子串匹配。 */
function search(entries: DictEntry[], keyword: string): DictEntry[] {
  const kw = keyword.trim().toLowerCase();
  return entries.filter((entry) =>
    [
      entry.title,
      entry.otherTitle ?? '',
      ...(entry.keywords ?? []),
      ...(entry.aliases ?? []),
      entry.definition,
    ].some((field) => field.toLowerCase().includes(kw)),
  );
}

function buildDictionary(): DictCategory[] {
  const files = walkSiteMarkdown(webDir);
  const scan = buildGlossaryScan(files);
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-180-'));
  try {
    generateGlossaryDictionary(files, scan, outDir);
    const written = JSON.parse(
      fs.readFileSync(path.join(outDir, 'public', 'glossary-dictionary.json'), 'utf-8'),
    ) as { categories: DictCategory[] };
    return written.categories;
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
}

function bibKeys(): Set<string> {
  const bib = fs.readFileSync(path.join(webDir, '.vuepress', 'ref.bib'), 'utf-8');
  return new Set([...bib.matchAll(/^@\w+\{([^,]+),/gm)].map((match) => match[1]!.trim()));
}

describe('issue #180: 术语表可按 Variable Range Pointing Vector 检索可变距离指向矢量词条', () => {
  const categories = buildDictionary();
  const entries = categories.flatMap((category) => category.entries);

  it('navigation 分类新增可变距离指向矢量词条并补齐检索字段', () => {
    const navigation = categories.find((category) => category.slug === 'navigation');
    const entry = navigation?.entries.find(
      (item) => item.slug === 'variable-range-pointing-vector',
    );
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('可变距离指向矢量');
    expect(entry?.otherTitle).toBe('Variable Range Pointing Vector');
    expect(entry?.url).toBe('/glossary/navigation/variable-range-pointing-vector/');
    expect(entry?.aliases).toEqual(
      expect.arrayContaining([
        'Variable Range Pointing Vector',
        'VRPV',
        'variable range pointing vector',
        '可变距离指向矢量',
      ]),
    );
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
    expect(entry?.keywords).toEqual(
      expect.arrayContaining([
        'Variable Range Pointing Vector',
        'VRPV',
        'pseudo-measurement',
        '伪量测',
        '仅测角跟踪',
        'angles-only tracking',
      ]),
    );
  });

  it('词条定义覆盖预测距离与视线方向的伪量测构造及人工径向噪声并带可解析引用', () => {
    const entry = entries.find((item) => item.slug === 'variable-range-pointing-vector');
    expect(entry?.definition).toContain('预测距离');
    expect(entry?.definition).toContain('视线方向');
    expect(entry?.definition).toContain('三维伪量测');
    expect(entry?.definition).toContain('径向噪声');
    expect(entry?.definition).not.toContain('\\cite{');
    expect(entry?.citations).toEqual(expect.arrayContaining(['luoRobustAnglesOnlyTracking2026']));
    const keys = bibKeys();
    expect(entry?.citations?.length).toBeGreaterThan(0);
    for (const key of entry?.citations ?? []) expect(keys.has(key)).toBe(true);
  });

  it('按 Variable Range Pointing Vector、VRPV 与可变距离指向矢量都能命中新词条', () => {
    for (const query of [
      'Variable Range Pointing Vector',
      'VRPV',
      'variable range pointing vector',
      '可变距离指向矢量',
    ]) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain(
        'variable-range-pointing-vector',
      );
    }
  });
});
