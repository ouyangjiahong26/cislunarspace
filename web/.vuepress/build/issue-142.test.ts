/**
 * issue #142 的检索回归测试：术语表须能按 collocation point 检索到配点法词条。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { generateGlossaryDictionary } from '../generators/glossary';
import type { DictEntry } from '../generators/glossary';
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

function buildEntries(): DictEntry[] {
  const files = walkSiteMarkdown(webDir);
  const scan = buildGlossaryScan(files);
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-142-'));
  try {
    generateGlossaryDictionary(files, scan, outDir);
    const written = JSON.parse(
      fs.readFileSync(path.join(outDir, 'public', 'glossary-dictionary.json'), 'utf-8'),
    ) as { categories: Array<{ entries: DictEntry[] }> };
    return written.categories.flatMap((category) => category.entries);
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
}

describe('issue #142: 术语表可按 collocation point 检索', () => {
  const entries = buildEntries();

  it('配点法词条保留既有题名与页面地址，并补齐 collocation point 别名', () => {
    const entry = entries.find((item) => item.slug === 'collocation');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('配点法');
    expect(entry?.url).toBe('/glossary/dynamics/optimal-control/collocation/');
    expect(entry?.aliases).toContain('collocation point');
    expect(entry?.aliases).toContain('collocation points');
    expect(entry?.keywords).toContain('Collocation Point');
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
  });

  it('按 collocation point 与 collocation points 都能命中配点法词条', () => {
    for (const query of ['collocation point', 'collocation points']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain('collocation');
    }
  });

  it('配点相关既有检索不受影响', () => {
    for (const query of ['Collocation', 'collocation method', '配点法']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain('collocation');
    }
    for (const slug of [
      'direct-collocation',
      'pseudospectral-method',
      'gauss-legendre-collocation-method',
    ]) {
      expect(search(entries, 'Collocation').map((entry) => entry.slug)).toContain(slug);
    }
  });
});
