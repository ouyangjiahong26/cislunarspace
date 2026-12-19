/**
 * issue #183 的检索回归测试：术语表须能按 isoperimetric reformulation 检索到等周重构词条。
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
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-183-'));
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

describe('issue #183: 术语表可按 isoperimetric reformulation 检索等周重构词条', () => {
  const categories = buildDictionary();
  const entries = categories.flatMap((category) => category.entries);

  it('dynamics 分类新增等周重构词条并补齐检索字段', () => {
    const dynamics = categories.find((category) => category.slug === 'dynamics');
    const entry = dynamics?.entries.find((item) => item.slug === 'isoperimetric-reformulation');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('等周重构');
    expect(entry?.otherTitle).toBe('Isoperimetric Reformulation');
    expect(entry?.url).toBe('/glossary/dynamics/isoperimetric-reformulation/');
    expect(entry?.aliases).toEqual(
      expect.arrayContaining([
        'isoperimetric reformulation',
        'isoperimetric constraint reformulation',
        'isoperimetric form',
        '等周重构',
        '等周约束重构',
      ]),
    );
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
    expect(entry?.keywords).toEqual(
      expect.arrayContaining([
        'isoperimetric reformulation',
        'isoperimetric constraint',
        'isoperimetric form',
        'continuous-time path constraint',
        'continuous-time constraint satisfaction',
        'path constraint',
        'sequential convex programming',
        '等周重构',
        '等周约束',
        '连续时间路径约束',
        '路径约束',
        '序列凸规划',
      ]),
    );
  });

  it('词条定义覆盖积分等价形式、增广状态与 LICQ 松弛并带可解析引用', () => {
    const entry = entries.find((item) => item.slug === 'isoperimetric-reformulation');
    expect(entry?.definition).toContain('等周重构');
    expect(entry?.definition).toContain('路径约束');
    expect(entry?.definition).toContain('积分');
    expect(entry?.definition).toContain('松弛状态');
    expect(entry?.definition).toContain('LICQ');
    expect(entry?.definition).not.toContain('\\cite{');
    expect(entry?.citations).toEqual(
      expect.arrayContaining([
        'hartlSurveyMaximumPrinciples1995',
        'shimaneMultiVehicleGuidance2025',
        'elangoContinuousTimeSuccessiveConvexification2025',
      ]),
    );
    const keys = bibKeys();
    expect(entry?.citations?.length).toBeGreaterThan(0);
    for (const key of entry?.citations ?? []) expect(keys.has(key)).toBe(true);
  });

  it('按 isoperimetric reformulation 与 等周重构都能命中等周重构词条', () => {
    for (const query of [
      'isoperimetric reformulation',
      'Isoperimetric Reformulation',
      'isoperimetric',
      '等周重构',
    ]) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain(
        'isoperimetric-reformulation',
      );
    }
  });
});
