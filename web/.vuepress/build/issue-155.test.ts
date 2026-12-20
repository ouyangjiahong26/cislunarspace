/**
 * issue #155 的检索回归测试：术语表须能按 Poincaré 截面检索到庞加莱截面词条。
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
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-155-'));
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

describe('issue #155: 术语表可按 Poincaré 截面检索', () => {
  const entries = buildEntries();

  it('庞加莱截面词条保留既有题名与页面地址，并补齐中英混合别名', () => {
    const entry = entries.find((item) => item.slug === 'poincare-section');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('庞加莱截面');
    expect(entry?.url).toBe('/glossary/dynamics/libration-point-orbits/poincare-section/');
    expect(entry?.aliases).toEqual(expect.arrayContaining(['Poincaré 截面', 'Poincare 截面']));
  });

  it('按 Poincaré 截面 与 Poincare 截面 都能命中该词条', () => {
    for (const query of ['Poincaré 截面', 'Poincare 截面']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain('poincare-section');
    }
  });

  it('既有检索写法仍能命中该词条', () => {
    for (const query of ['Poincaré Section', '庞加莱截面']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain('poincare-section');
    }
  });
});
