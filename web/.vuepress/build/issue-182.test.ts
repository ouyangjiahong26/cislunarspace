/**
 * issue #182 的检索回归测试：术语表须能按 high-fidelity ephemeris model 检索到数值历表与完整历表模型词条。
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
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-182-'));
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

describe('issue #182: 术语表可按 high-fidelity ephemeris model 检索', () => {
  const entries = buildEntries();

  it('数值历表与完整历表模型词条保留既有题名与页面地址，并补齐 high-fidelity ephemeris model 别名', () => {
    const entry = entries.find((item) => item.slug === 'numerical-ephemeris');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('数值历表（Numerical Ephemeris）与完整历表模型');
    expect(entry?.url).toBe('/glossary/fundamentals/numerical-ephemeris/');
    expect(entry?.aliases).toContain('high-fidelity ephemeris model');
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
  });

  it('按 high-fidelity ephemeris model 能命中既有词条', () => {
    for (const query of ['high-fidelity ephemeris model', 'High-Fidelity Ephemeris Model']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain('numerical-ephemeris');
    }
  });

  it('既有 full ephemeris model 与中文名称检索不受影响', () => {
    for (const query of ['full ephemeris model', '高保真星历模型', '完整历表模型']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain('numerical-ephemeris');
    }
  });
});
