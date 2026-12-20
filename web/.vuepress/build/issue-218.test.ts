/**
 * Tests for issue #218: 新增 asymmetric libration 词条并收录来源论文 Beaugé 1994。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import { parseBibEntries } from '../generators/bibliography';
import { generateGlossaryDictionary } from '../generators/glossary';
import type { DictCategory, DictEntry } from '../generators/glossary';
import { buildGlossaryScan } from '../intakes/glossary-intake';
import { parseFrontmatterAndBody } from '../utils/frontmatter-parser';
import { walkSiteMarkdown } from '../utils/markdown-walker';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webDir = path.join(__dirname, '..', '..');
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-218-'));

afterAll(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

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

function buildDictionary(locale: 'zh' | 'en'): DictCategory[] {
  const files = walkSiteMarkdown(webDir);
  const scan = buildGlossaryScan(files, locale);
  generateGlossaryDictionary(files, scan, tmpDir, locale);
  const filename = locale === 'en' ? 'glossary-dictionary-en.json' : 'glossary-dictionary.json';
  const raw = fs.readFileSync(path.join(tmpDir, 'public', filename), 'utf-8');
  return (JSON.parse(raw) as { categories: DictCategory[] }).categories;
}

describe('issue #218: 术语表收录 asymmetric libration 词条', () => {
  const categories = buildDictionary('zh');
  const entries = categories.flatMap((category) => category.entries);
  const entry = entries.find((item) => item.slug === 'asymmetric-libration');

  it('dynamics/libration-point-orbits 分类新增非对称天平动词条', () => {
    const category = categories.find((item) => item.slug === 'dynamics/libration-point-orbits');
    const found = category?.entries.find((item) => item.slug === 'asymmetric-libration');
    expect(found).toBeDefined();
    expect(found?.title).toBe('非对称天平动');
    expect(found?.otherTitle).toBe('Asymmetric Libration');
    expect(found?.url).toBe('/glossary/dynamics/libration-point-orbits/asymmetric-libration/');
    expect(found?.aliases).toEqual(
      expect.arrayContaining(['Asymmetric Libration', 'asymmetric libration', '非对称天平动']),
    );
    expect(new Set(found?.aliases ?? []).size).toBe(found?.aliases?.length);
    expect(found?.keywords?.map((kw) => kw.toLowerCase())).toContain('asymmetric libration');
  });

  it('定义覆盖临界角驻定值偏离 0 与 π 的非轴向天平动', () => {
    expect(entry?.definition).toContain('临界角');
    expect(entry?.definition).toContain('不对称天平动');
    expect(entry?.definition).not.toContain('\\cite{');
  });

  it('按 asymmetric libration 与中文题名都能检索命中该词条', () => {
    for (const query of ['asymmetric libration', 'Asymmetric Libration', '非对称天平动']) {
      expect(search(entries, query).map((item) => item.slug)).toContain('asymmetric-libration');
    }
  });

  it('词条引用来源论文 beauge1994asymmetric，且 ref.bib 收录完整题录', () => {
    expect(entry?.citations).toContain('beauge1994asymmetric');
    const bib = fs.readFileSync(path.join(webDir, '.vuepress', 'ref.bib'), 'utf-8');
    const bibEntry = parseBibEntries(bib).find((item) => item.id === 'beauge1994asymmetric');
    expect(bibEntry).toBeDefined();
    expect(bibEntry.title).toBe('Asymmetric librations in exterior resonances');
    expect(bibEntry.author).toEqual([{ given: 'C.', family: 'Beaugé' }]);
    expect(bibEntry.issued?.['date-parts']?.[0]?.[0]).toBe(1994);
    expect(bibEntry['container-title']).toBe('Celestial Mechanics & Dynamical Astronomy');
    expect(bibEntry.volume).toBe('60');
    expect(bibEntry.issue).toBe('2');
    expect(bibEntry.page).toBe('225-248');
    expect(bibEntry.DOI).toBe('10.1007/BF00693323');
    expect(bibEntry.annote).toBe('titleTranslation: 外部共振中的不对称平动');
  });

  it('中文词条 frontmatter 合法，分类索引与英文站同步收录', () => {
    const content = fs.readFileSync(
      path.join(
        webDir,
        'glossary',
        'dynamics',
        'libration-point-orbits',
        'asymmetric-libration.md',
      ),
      'utf-8',
    );
    const { frontmatter } = parseFrontmatterAndBody(content);
    expect(String(frontmatter.title).trim().length).toBeLessThanOrEqual(66);
    expect(frontmatter.permalink).toBe(
      '/glossary/dynamics/libration-point-orbits/asymmetric-libration/',
    );
    const zhIndex = fs.readFileSync(
      path.join(webDir, 'glossary', 'dynamics', 'libration-point-orbits', 'README.md'),
      'utf-8',
    );
    expect(zhIndex).toContain('/glossary/dynamics/libration-point-orbits/asymmetric-libration/');
    const enIndex = fs.readFileSync(
      path.join(webDir, 'en', 'glossary', 'dynamics', 'libration-point-orbits', 'README.md'),
      'utf-8',
    );
    expect(enIndex).toContain('/en/glossary/dynamics/libration-point-orbits/asymmetric-libration/');
  });

  it('英文词典包含对应词条并可按 asymmetric libration 检索', () => {
    const enCategories = buildDictionary('en');
    const enEntries = enCategories.flatMap((category) => category.entries);
    const enEntry = enEntries.find((item) => item.slug === 'asymmetric-libration');
    expect(enEntry).toBeDefined();
    expect(enEntry?.url).toBe('/en/glossary/dynamics/libration-point-orbits/asymmetric-libration/');
    expect(search(enEntries, 'asymmetric libration').map((item) => item.slug)).toContain(
      'asymmetric-libration',
    );
  });

  it('中英文首页的分类条目数与合计覆盖新增词条', () => {
    for (const [locale, readmePath] of [
      ['zh', path.join(webDir, 'glossary', 'README.md')],
      ['en', path.join(webDir, 'en', 'glossary', 'README.md')],
    ] as const) {
      const localeCategories = buildDictionary(locale);
      const total = localeCategories.reduce((sum, category) => sum + category.entries.length, 0);
      const readme = fs.readFileSync(readmePath, 'utf-8');
      if (locale === 'zh') {
        expect(readme).toContain(`以上 8 个分类共 ${total} 条词条`);
      } else {
        expect(readme).toContain(`The 8 categories above contain ${total} entries in total`);
      }
    }
  });
});
