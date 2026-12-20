/**
 * issue #189 的检索回归测试：术语表须能按 angles-only measurement 检索到纯角度定轨词条。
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
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-189-'));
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

describe('issue #189: 术语表可按 angles-only measurement 检索', () => {
  const entries = buildEntries();

  it('纯角度定轨词条保留既有题名与页面地址，并补齐 angles-only measurement 别名', () => {
    const entry = entries.find((item) => item.slug === 'angles-only-orbit-determination');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('纯角度定轨');
    expect(entry?.otherTitle).toBe('Angles-Only Orbit Determination');
    expect(entry?.url).toBe('/glossary/navigation/angles-only-orbit-determination/');
    expect(entry?.aliases).toContain('angles-only measurement');
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
  });

  it('按 angles-only measurement 能命中既有词条', () => {
    for (const query of ['angles-only measurement', 'Angles-Only Measurement']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain(
        'angles-only-orbit-determination',
      );
    }
  });

  it('既有 angles-only tracking 与 angles-only orbit determination 检索不受影响', () => {
    for (const query of ['angles-only tracking', 'angles-only orbit determination']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain(
        'angles-only-orbit-determination',
      );
    }
  });
});
