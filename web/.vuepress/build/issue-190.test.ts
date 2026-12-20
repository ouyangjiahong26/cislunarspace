/**
 * issue #190 的检索回归测试：术语表须能按 Gooding's algorithm 检索到 Gooding 方法词条。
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
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-190-'));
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

describe("issue #190: 术语表可按 Gooding's algorithm 检索", () => {
  const entries = buildEntries();

  it("Gooding 方法词条保留既有题名与页面地址，并补齐 Gooding's algorithm 别名", () => {
    const entry = entries.find((item) => item.slug === 'goodings-method');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('Gooding 方法与轨道边值问题数值求解器');
    expect(entry?.url).toBe('/glossary/dynamics/foundations/goodings-method/');
    expect(entry?.aliases).toContain("Gooding's algorithm");
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
  });

  it("按 Gooding's algorithm 能命中 Gooding 方法词条", () => {
    for (const query of ["Gooding's algorithm", "gooding's algorithm"]) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain('goodings-method');
    }
  });
});
