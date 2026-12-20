/**
 * issue #179 的检索回归测试：术语表须能按 strong tracking filter 与 STF 检索到强跟踪滤波词条。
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
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-179-'));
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

describe('issue #179: 术语表可按 strong tracking filter 与 STF 检索强跟踪滤波词条', () => {
  const categories = buildDictionary();
  const entries = categories.flatMap((category) => category.entries);

  it('navigation 分类新增强跟踪滤波词条并补齐检索字段', () => {
    const navigation = categories.find((category) => category.slug === 'navigation');
    const entry = navigation?.entries.find((item) => item.slug === 'strong-tracking-filter');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('强跟踪滤波');
    expect(entry?.otherTitle).toBe('Strong Tracking Filter');
    expect(entry?.url).toBe('/glossary/navigation/strong-tracking-filter/');
    expect(entry?.aliases).toEqual(
      expect.arrayContaining([
        'Strong Tracking Filter',
        'strong tracking filter',
        'STF',
        '强跟踪滤波',
        '强跟踪滤波器',
      ]),
    );
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
    expect(entry?.keywords).toEqual(
      expect.arrayContaining([
        'strong tracking filter',
        'Strong Tracking Filter',
        'STF',
        '强跟踪滤波',
        '渐消因子',
        'fading factor',
        '正交性原理',
        '仅测角跟踪',
        'angles-only tracking',
        '非合作机动目标',
        '观测间隙',
      ]),
    );
  });

  it('词条定义覆盖渐消因子、预测协方差与正交性条件并带可解析引用', () => {
    const entry = entries.find((item) => item.slug === 'strong-tracking-filter');
    expect(entry?.definition).toContain('渐消因子');
    expect(entry?.definition).toContain('预测协方差');
    expect(entry?.definition).toContain('正交性');
    expect(entry?.definition).not.toContain('\\cite{');
    expect(entry?.citations).toEqual(expect.arrayContaining(['zhouStrongTrackingFiltering1996']));
    const keys = bibKeys();
    expect(entry?.citations?.length).toBeGreaterThan(0);
    for (const key of entry?.citations ?? []) expect(keys.has(key)).toBe(true);
  });

  it('按 strong tracking filter、STF 与强跟踪滤波都能命中强跟踪滤波词条', () => {
    for (const query of ['strong tracking filter', 'Strong Tracking Filter', 'STF', '强跟踪滤波']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain('strong-tracking-filter');
    }
  });
});
