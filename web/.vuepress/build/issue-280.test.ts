/**
 * Tests for issue #280: 术语表须能按 KKT system 检索到 KKT 条件词条。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { generateGlossaryDictionary } from '../generators/glossary';
import { buildGlossaryScan } from '../intakes/glossary-intake';
import { walkDir } from '../utils/markdown-walker';
import type { MarkdownFile } from '../utils/markdown-walker';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.join(__dirname, '..', '..');
const glossaryDir = path.join(webDir, 'glossary');

interface DictEntry {
  slug: string;
  title: string;
  otherTitle: string | null;
  definition: string;
  keywords?: string[];
  aliases?: string[];
}

function loadGlossaryFiles(): MarkdownFile[] {
  const files: MarkdownFile[] = [];
  walkDir(glossaryDir, {
    onFile: (absPath, relPath) => {
      if (!relPath.toLowerCase().endsWith('.md')) return;
      files.push({
        absPath,
        relPath: `glossary/${relPath}`,
        content: fs.readFileSync(absPath, 'utf-8'),
      });
    },
  });
  return files;
}

/** 与 GlossaryDict.vue 的检索一致：小写后对 title、otherTitle、keywords、aliases、definition 做子串匹配。 */
function searchableText(entry: DictEntry): string {
  return [
    entry.title,
    entry.otherTitle ?? '',
    ...(entry.keywords ?? []),
    ...(entry.aliases ?? []),
    entry.definition,
  ]
    .join('\n')
    .toLowerCase();
}

describe('issue #280: 术语表可按 KKT system 检索', () => {
  it('生成的 glossary-dictionary.json 含 KKT system 可命中的词条', () => {
    const files = loadGlossaryFiles();
    const scan = buildGlossaryScan(files);
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-kkt-'));
    try {
      generateGlossaryDictionary(files, scan, outDir);
      const written = JSON.parse(
        fs.readFileSync(path.join(outDir, 'public', 'glossary-dictionary.json'), 'utf-8'),
      ) as { categories: Array<{ slug: string; entries: DictEntry[] }> };
      const hits = written.categories
        .flatMap((category) => category.entries)
        .filter((entry) => searchableText(entry).includes('kkt system'));

      // 只要目标词条在命中列表里即可，其他词条正文提到 kkt system 时不算回归。
      const entry = hits.find((item) => item.slug === 'kkt-system');
      expect(entry).toBeDefined();
      expect(entry?.title).toContain('卡罗需');
      expect(entry?.otherTitle).toBe('Karush-Kuhn-Tucker Conditions');
    } finally {
      fs.rmSync(outDir, { recursive: true, force: true });
    }
  });
});
