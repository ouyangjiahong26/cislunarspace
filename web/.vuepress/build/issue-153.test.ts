/**
 * issue #153 的检索回归测试：术语表须能按 LVLH frame 检索到航天器局部轨道坐标系词条。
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
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-153-'));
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

describe('issue #153: 术语表可按 LVLH frame 检索', () => {
  const entries = buildEntries();

  it('航天器局部轨道坐标系词条保留既有题名与页面地址，并补齐 LVLH frame 别名', () => {
    const entry = entries.find((item) => item.slug === 'orbital-coordinate-frames');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('航天器局部轨道坐标系');
    expect(entry?.url).toBe('/glossary/dynamics/libration-point-orbits/orbital-coordinate-frames/');
    expect(entry?.aliases).toContain('LVLH frame');
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
  });

  it('按 LVLH frame、LVLH、RSW 都能命中航天器局部轨道坐标系词条', () => {
    for (const query of ['LVLH frame', 'LVLH', 'RSW']) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain(
        'orbital-coordinate-frames',
      );
    }
  });

  it('太阳参考 LVLH 系的既有检索不受影响', () => {
    expect(search(entries, 'Sun-Referenced LVLH').map((entry) => entry.slug)).toContain(
      'sun-referenced-lvlh',
    );
  });
});
