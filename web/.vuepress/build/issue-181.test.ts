/**
 * issue #181 的检索回归测试：术语表须能按 costate mapping 检索到协态映射词条。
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
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-181-'));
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

describe('issue #181: 术语表可按 costate mapping 检索协态映射词条', () => {
  const categories = buildDictionary();
  const entries = categories.flatMap((category) => category.entries);

  it('dynamics 分类新增协态映射词条并补齐检索字段', () => {
    const dynamics = categories.find((category) => category.slug === 'dynamics');
    const entry = dynamics?.entries.find((item) => item.slug === 'costate-mapping');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('协态映射');
    expect(entry?.otherTitle).toBe('Costate Mapping');
    expect(entry?.url).toBe('/glossary/dynamics/costate-mapping/');
    expect(entry?.aliases).toEqual(
      expect.arrayContaining(['costate mapping', 'costate maps', '协态映射']),
    );
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
    expect(entry?.keywords).toEqual(
      expect.arrayContaining([
        'costate mapping',
        'costate map',
        'costate mapping principle',
        '协态映射',
        '协态映射定理',
      ]),
    );
  });

  it('词条定义覆盖坐标间映射与伪谱乘子映射并带可解析引用', () => {
    const entry = entries.find((item) => item.slug === 'costate-mapping');
    expect(entry?.definition).toContain('雅可比矩阵');
    expect(entry?.definition).toContain('Gauss 与 Radau 配点');
    expect(entry?.definition).toContain('KKT 条件');
    expect(entry?.definition).not.toContain('\\cite{');
    expect(entry?.citations).toEqual(
      expect.arrayContaining([
        'taheriCostateMappingIndirect2021',
        'zhangZeroInitialGuessAlgorithm2025',
      ]),
    );
    const keys = bibKeys();
    expect(entry?.citations?.length).toBeGreaterThan(0);
    for (const key of entry?.citations ?? []) expect(keys.has(key)).toBe(true);
  });

  it('按 costate mapping、costate map 与协态映射都能命中协态映射词条', () => {
    for (const query of ['costate mapping', 'costate map', 'Costate Mapping', '协态映射']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain('costate-mapping');
    }
  });
});
