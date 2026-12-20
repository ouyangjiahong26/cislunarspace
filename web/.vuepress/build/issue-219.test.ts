/**
 * issue #219 的检索回归测试：术语表须能按 Second Fundamental Model for Resonance (SFMR) 检索到第二基本共振模型词条。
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

function buildDictionary(filename: string): DictCategory[] {
  const files = walkSiteMarkdown(webDir);
  const locale = filename.endsWith('-en.json') ? 'en' : 'zh';
  const scan = buildGlossaryScan(files, locale);
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-219-'));
  try {
    generateGlossaryDictionary(files, scan, outDir, locale);
    const written = JSON.parse(fs.readFileSync(path.join(outDir, 'public', filename), 'utf-8')) as {
      categories: DictCategory[];
    };
    return written.categories;
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
}

function bibKeys(): Set<string> {
  const bib = fs.readFileSync(path.join(webDir, '.vuepress', 'ref.bib'), 'utf-8');
  return new Set([...bib.matchAll(/^@\w+\{([^,]+),/gm)].map((match) => match[1]!.trim()));
}

describe('issue #219: 术语表可按 Second Fundamental Model for Resonance (SFMR) 检索', () => {
  const categories = buildDictionary('glossary-dictionary.json');
  const entries = categories.flatMap((category) => category.entries);

  it('dynamics 分类新增第二基本共振模型词条并补齐检索字段', () => {
    const dynamics = categories.find(
      (category) => category.slug === 'dynamics/libration-point-orbits',
    );
    const entry = dynamics?.entries.find(
      (item) => item.slug === 'second-fundamental-model-for-resonance',
    );
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('第二基本共振模型');
    expect(entry?.otherTitle).toBe('Second Fundamental Model for Resonance');
    expect(entry?.url).toBe(
      '/glossary/dynamics/libration-point-orbits/second-fundamental-model-for-resonance/',
    );
    expect(entry?.aliases).toEqual(
      expect.arrayContaining([
        'Second Fundamental Model for Resonance',
        'Second Fundamental Model for Resonance (SFMR)',
        'Second Fundamental Model of Resonance',
        'SFMR',
        '第二基本共振模型',
      ]),
    );
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
    expect(entry?.keywords).toEqual(
      expect.arrayContaining([
        'Second Fundamental Model for Resonance (SFMR)',
        'SFMR',
        'Andoyer Hamiltonian',
        '第二基本共振模型',
      ]),
    );
  });

  it('词条定义覆盖约化 Andoyer 哈密顿量与单谐波近似并带可解析引用', () => {
    const entry = entries.find((item) => item.slug === 'second-fundamental-model-for-resonance');
    expect(entry?.definition).toContain('Andoyer');
    expect(entry?.definition).toContain('平均运动共振');
    expect(entry?.definition).not.toContain('\\cite{');
    expect(entry?.citations).toEqual(
      expect.arrayContaining(['henrardSecondFundamentalModel1983', 'beauge1994asymmetric']),
    );
    const keys = bibKeys();
    expect(entry?.citations?.length).toBeGreaterThan(0);
    for (const key of entry?.citations ?? []) expect(keys.has(key)).toBe(true);
  });

  it('按完整名称、缩写与中文题名都能命中该词条', () => {
    for (const query of [
      'Second Fundamental Model for Resonance (SFMR)',
      'Second Fundamental Model for Resonance',
      'Second Fundamental Model of Resonance',
      'SFMR',
      '第二基本共振模型',
    ]) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain(
        'second-fundamental-model-for-resonance',
      );
    }
    expect(search(entries, 'orbital resonance').map((entry) => entry.slug)).toContain(
      'orbital-resonance',
    );
  });

  it('英文词典同步收录该词条', () => {
    const enEntries = buildDictionary('glossary-dictionary-en.json').flatMap(
      (category) => category.entries,
    );
    const entry = enEntries.find((item) => item.slug === 'second-fundamental-model-for-resonance');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('Second Fundamental Model for Resonance');
    expect(entry?.aliases).toEqual(expect.arrayContaining(['SFMR', '第二基本共振模型']));
    expect(search(enEntries, 'SFMR').map((item) => item.slug)).toContain(
      'second-fundamental-model-for-resonance',
    );
  });
});
