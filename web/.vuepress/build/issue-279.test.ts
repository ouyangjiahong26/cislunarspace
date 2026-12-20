/**
 * Tests for issue #279: 术语表缺词条 rephasing。
 *
 * 断言生成后的词典能按 rephasing 检索到相位重调词条，并核对词条 frontmatter、
 * 分类索引、首页计数与引用键是否与词条文件一致。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import { generateGlossaryDictionary } from '../generators/glossary.ts';
import { buildGlossaryScan } from '../intakes/glossary-intake.ts';
import { parseFrontmatterAndBody } from '../utils/frontmatter-parser.ts';
import { walkSiteMarkdown } from '../utils/markdown-walker.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webDir = path.join(__dirname, '..', '..');
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-279-'));
const ENTRY = 'glossary/dynamics/libration-point-orbits/rephasing.md';

afterAll(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

interface DictEntry {
  slug: string;
  title: string;
  otherTitle: string | null;
  definition: string;
  url: string;
  keywords?: string[];
  aliases?: string[];
  citations?: string[];
}

interface DictCategory {
  slug: string;
  label: string;
  entries: DictEntry[];
}

function buildDictionary(): DictCategory[] {
  const files = walkSiteMarkdown(webDir);
  const scan = buildGlossaryScan(files);
  generateGlossaryDictionary(files, scan, tmpDir);
  const raw = fs.readFileSync(path.join(tmpDir, 'public', 'glossary-dictionary.json'), 'utf-8');
  return (JSON.parse(raw) as { categories: DictCategory[] }).categories;
}

function entryOf(categories: DictCategory[]): DictEntry {
  const entry = categories
    .flatMap((category) => category.entries)
    .find((item) => item.slug === 'rephasing');
  if (entry === undefined) throw new Error('词典里没有 dynamics/libration-point-orbits/rephasing');
  return entry;
}

/** 模拟 GlossaryDict 的检索：标题、英文名、关键词、别名与定义一并匹配。 */
function search(categories: DictCategory[], keyword: string): DictEntry[] {
  const kw = keyword.trim().toLowerCase();
  return categories.flatMap((category) =>
    category.entries.filter((entry) =>
      [
        entry.title,
        entry.otherTitle ?? '',
        ...(entry.keywords ?? []),
        ...(entry.aliases ?? []),
        entry.definition,
      ].some((field) => field.toLowerCase().includes(kw)),
    ),
  );
}

function bibKeys(): Set<string> {
  const bib = fs.readFileSync(path.join(webDir, '.vuepress', 'ref.bib'), 'utf-8');
  return new Set([...bib.matchAll(/^@\w+\{([^,]+),/gm)].map((match) => match[1]!.trim()));
}

function homepageRows(): Map<string, number> {
  const readme = fs.readFileSync(path.join(webDir, 'glossary', 'README.md'), 'utf-8');
  const rows = new Map<string, number>();
  for (const line of readme.split('\n')) {
    const row = line.match(/^\|\s*\[[^\]]*\]\(\/glossary\/([^)]+?)\/?\)\s*\|\s*(\d+)\s*\|/);
    if (row) rows.set(row[1]!, Number(row[2]));
  }
  return rows;
}

describe('issue #279: rephasing 词条可检索', () => {
  const categories = buildDictionary();

  it('按 rephasing 检索命中相位重调词条', () => {
    expect(search(categories, 'rephasing').map((entry) => entry.slug)).toContain('rephasing');
  });

  it('词条的标题、别名、关键词与路由符合约定', () => {
    const entry = entryOf(categories);
    expect(entry.title).toBe('相位重调');
    expect(entry.otherTitle).toBe('Rephasing');
    expect(entry.url).toBe('/glossary/dynamics/libration-point-orbits/rephasing/');
    expect(entry.aliases).toContain('Rephasing Maneuver');
    expect(entry.keywords?.map((kw) => kw.toLowerCase())).toContain('rephasing');
    expect(entry.keywords).toContain('相对平均经度');
  });

  it('定义段讲清相对平均经度、相对半长轴与漂移时间的关系', () => {
    const entry = entryOf(categories);
    expect(entry.definition).toContain('相对平均经度');
    expect(entry.definition).toContain('相对半长轴');
    expect(entry.definition).toContain('漂移');
    expect(entry.definition).not.toContain('\\cite{');
  });

  it('引用的每个键都能在 ref.bib 解析', () => {
    const entry = entryOf(categories);
    const keys = bibKeys();
    expect(entry.citations?.length).toBeGreaterThan(0);
    for (const key of entry.citations ?? []) expect(keys.has(key)).toBe(true);
  });

  it('词条 frontmatter 的标题不超长且 permalink 与目录一致', () => {
    const content = fs.readFileSync(path.join(webDir, ENTRY), 'utf-8');
    const { frontmatter } = parseFrontmatterAndBody(content);
    expect(String(frontmatter.title).trim().length).toBeLessThanOrEqual(66);
    expect(frontmatter.permalink).toBe('/glossary/dynamics/libration-point-orbits/rephasing/');
  });

  it('分类索引页收录该词条', () => {
    const index = fs.readFileSync(
      path.join(webDir, 'glossary', 'dynamics', 'libration-point-orbits', 'README.md'),
      'utf-8',
    );
    expect(index).toContain('/glossary/dynamics/libration-point-orbits/rephasing/');
  });

  it('首页的分类条目数与合计与实际词条数一致', () => {
    const rows = homepageRows();
    const topCounts = new Map<string, number>();
    for (const category of categories) {
      const top = category.slug.split('/')[0]!;
      topCounts.set(top, (topCounts.get(top) ?? 0) + category.entries.length);
    }
    for (const [slug, count] of topCounts) {
      expect(rows.get(slug)).toBe(count);
    }
    const total = categories.reduce((sum, category) => sum + category.entries.length, 0);
    const readme = fs.readFileSync(path.join(webDir, 'glossary', 'README.md'), 'utf-8');
    expect(readme).toContain(`以上 ${topCounts.size} 个分类共 ${total} 条词条`);
  });
});
