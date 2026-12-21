/**
 * issue #220 的检索回归测试：术语表须收录 Andoyer Hamiltonian 独立词条。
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
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-220-'));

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
  const written = JSON.parse(raw) as { categories: DictCategory[] };
  return written.categories;
}

describe('issue #220: 术语表收录 Andoyer Hamiltonian 词条', () => {
  const categories = buildDictionary('zh');
  const entries = categories.flatMap((category) => category.entries);
  const entry = entries.find((item) => item.slug === 'andoyer-hamiltonian');

  it('dynamics/libration-point-orbits 分类新增 Andoyer 哈密顿量词条', () => {
    const category = categories.find((item) => item.slug === 'dynamics/libration-point-orbits');
    const found = category?.entries.find((item) => item.slug === 'andoyer-hamiltonian');
    expect(found).toBeDefined();
    expect(found?.title).toBe('Andoyer 哈密顿量');
    expect(found?.otherTitle).toBe('Andoyer Hamiltonian');
    expect(found?.url).toBe('/glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/');
    expect(found?.aliases).toEqual(
      expect.arrayContaining(['Andoyer Hamiltonian', 'Andoyer 哈密顿量']),
    );
    expect(new Set(found?.aliases ?? []).size).toBe(found?.aliases?.length);
    expect(found?.keywords?.map((kw) => kw.toLowerCase())).toContain('andoyer hamiltonian');
  });

  it('定义覆盖二阶作用量展开与第 k 阶谐波项，且无残留引用标记', () => {
    expect(entry?.definition).toContain('Andoyer');
    expect(entry?.definition).toContain('二阶展开');
    expect(entry?.definition).toContain('谐波项');
    expect(entry?.definition).not.toContain('\\cite{');
  });

  it('按 Andoyer Hamiltonian 与中文题名都能检索命中该词条', () => {
    for (const query of ['Andoyer Hamiltonian', 'andoyer hamiltonian', 'Andoyer 哈密顿量']) {
      expect(search(entries, query).map((item) => item.slug)).toContain('andoyer-hamiltonian');
    }
    expect(search(entries, 'SFMR').map((item) => item.slug)).toContain(
      'second-fundamental-model-for-resonance',
    );
  });

  it('词条引用 Andoyer 1903 与 Ferraz-Mello 2007，且 ref.bib 收录完整题录', () => {
    expect(entry?.citations).toEqual(
      expect.arrayContaining([
        'andoyerContributionTheoriePetites1903',
        'ferrazMelloCanonicalPerturbationTheories2007',
        'henrardSecondFundamentalModel1983',
        'beauge1994asymmetric',
        'leiMultiharmonicHamiltonianModels2020',
      ]),
    );
    const bib = fs.readFileSync(path.join(webDir, '.vuepress', 'ref.bib'), 'utf-8');
    const andoyer = parseBibEntries(bib).find(
      (item) => item.id === 'andoyerContributionTheoriePetites1903',
    );
    expect(andoyer).toBeDefined();
    expect(andoyer?.author).toEqual([{ given: 'H.', family: 'Andoyer' }]);
    expect(andoyer?.issued?.['date-parts']?.[0]?.[0]).toBe(1903);
    expect(andoyer?.['container-title']).toBe('Bulletin Astronomique');
    expect(andoyer?.volume).toBe('20');
    expect(andoyer?.issue).toBe('1');
    expect(andoyer?.page).toBe('321-356');

    const book = parseBibEntries(bib).find(
      (item) => item.id === 'ferrazMelloCanonicalPerturbationTheories2007',
    );
    expect(book).toBeDefined();
    expect(book?.author).toEqual([{ given: 'Sylvio', family: 'Ferraz-Mello' }]);
    expect(book?.issued?.['date-parts']?.[0]?.[0]).toBe(2007);
    expect(book?.publisher).toBe('Springer');
    expect(book?.DOI).toBe('10.1007/978-0-387-38905-9');
  });

  it('中文词条 frontmatter 合法，分类索引与英文站同步收录', () => {
    const content = fs.readFileSync(
      path.join(webDir, 'glossary', 'dynamics', 'libration-point-orbits', 'andoyer-hamiltonian.md'),
      'utf-8',
    );
    const { frontmatter } = parseFrontmatterAndBody(content);
    expect(String(frontmatter.title).trim().length).toBeLessThanOrEqual(66);
    expect(frontmatter.permalink).toBe(
      '/glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/',
    );
    const zhIndex = fs.readFileSync(
      path.join(webDir, 'glossary', 'dynamics', 'libration-point-orbits', 'README.md'),
      'utf-8',
    );
    expect(zhIndex).toContain('/glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/');
    const enIndex = fs.readFileSync(
      path.join(webDir, 'en', 'glossary', 'dynamics', 'libration-point-orbits', 'README.md'),
      'utf-8',
    );
    expect(enIndex).toContain('/en/glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/');
  });

  it('英文词典包含对应词条并可按 Andoyer Hamiltonian 检索', () => {
    const enCategories = buildDictionary('en');
    const enEntries = enCategories.flatMap((category) => category.entries);
    const enEntry = enEntries.find((item) => item.slug === 'andoyer-hamiltonian');
    expect(enEntry).toBeDefined();
    expect(enEntry?.title).toBe('Andoyer Hamiltonian');
    expect(enEntry?.url).toBe('/en/glossary/dynamics/libration-point-orbits/andoyer-hamiltonian/');
    expect(enEntry?.aliases).toEqual(
      expect.arrayContaining(['Andoyer Hamiltonian', 'Andoyer 哈密顿量']),
    );
    for (const query of ['Andoyer Hamiltonian', 'Andoyer 哈密顿量']) {
      expect(search(enEntries, query).map((item) => item.slug)).toContain('andoyer-hamiltonian');
    }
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
        expect(readme).toContain(`| [动力学与数学基础](/glossary/dynamics/) | 402 |`);
      } else {
        expect(readme).toContain(`The 8 categories above contain ${total} entries in total`);
        expect(readme).toContain(`| [Dynamics and Mathematics](/en/glossary/dynamics/) | 402 |`);
      }
    }
  });
});
