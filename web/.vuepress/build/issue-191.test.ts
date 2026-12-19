/**
 * issue #191 的检索回归测试：术语表须能按 long short-term memory (LSTM) 检索到长短期记忆网络词条。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { generateGlossaryDictionary } from '../generators/glossary';
import type { DictCategory, DictEntry } from '../generators/glossary';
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

function buildDictionary(): DictCategory[] {
  const files = walkSiteMarkdown(webDir);
  const scan = buildGlossaryScan(files);
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'glossary-191-'));
  try {
    generateGlossaryDictionary(files, scan, outDir);
    const written = JSON.parse(
      fs.readFileSync(path.join(outDir, 'public', 'glossary-dictionary.json'), 'utf-8'),
    ) as { categories: DictCategory[] };
    return written.categories;
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
}

function bibKeys(): Set<string> {
  const bib = fs.readFileSync(path.join(webDir, '.vuepress', 'ref.bib'), 'utf-8');
  return new Set([...bib.matchAll(/^@\w+\{([^,]+),/gm)].map((match) => match[1]!.trim()));
}

describe('issue #191: 术语表可按 long short-term memory (LSTM) 检索长短期记忆网络词条', () => {
  const categories = buildDictionary();
  const entries = categories.flatMap((category) => category.entries);

  it('dynamics 分类新增长短期记忆网络词条并补齐检索字段', () => {
    const dynamics = categories.find((category) => category.slug === 'dynamics');
    const entry = dynamics?.entries.find((item) => item.slug === 'long-short-term-memory');
    expect(entry).toBeDefined();
    expect(entry?.title).toBe('长短期记忆网络');
    expect(entry?.otherTitle).toBe('Long Short-Term Memory');
    expect(entry?.url).toBe('/glossary/dynamics/long-short-term-memory/');
    expect(entry?.aliases).toEqual(
      expect.arrayContaining([
        'LSTM',
        'long short-term memory',
        'long short-term memory (LSTM)',
        '长短期记忆网络',
        '长短期记忆',
      ]),
    );
    expect(new Set(entry?.aliases ?? []).size).toBe(entry?.aliases?.length);
    expect(entry?.keywords).toEqual(
      expect.arrayContaining([
        'LSTM',
        'long short-term memory',
        'LSTM neural network',
        'recurrent neural network',
        '长短期记忆网络',
        '循环神经网络',
        '梯度消失',
      ]),
    );
  });

  it('词条定义覆盖门控结构与梯度消失机制并带可解析引用', () => {
    const entry = entries.find((item) => item.slug === 'long-short-term-memory');
    expect(entry?.definition).toContain('遗忘门');
    expect(entry?.definition).toContain('输入门');
    expect(entry?.definition).toContain('输出门');
    expect(entry?.definition).toContain('记忆单元');
    expect(entry?.definition).toContain('梯度消失');
    expect(entry?.definition).not.toContain('\\cite{');
    expect(entry?.citations).toEqual(
      expect.arrayContaining([
        'hochreiterLongShortTermMemory1997',
        'gersLearningForgetContinual2000',
      ]),
    );
    const keys = bibKeys();
    expect(entry?.citations?.length).toBeGreaterThan(0);
    for (const key of entry?.citations ?? []) expect(keys.has(key)).toBe(true);
    const source = fs.readFileSync(
      path.join(webDir, 'glossary', 'dynamics', 'long-short-term-memory.md'),
      'utf-8',
    );
    expect(source).toContain('平动点轨道');
    expect(source).toContain('\\cite{zhouLibrationPointOrbitFamily2026}');
    expect(keys.has('zhouLibrationPointOrbitFamily2026')).toBe(true);
  });

  it('按 long short-term memory (LSTM)、LSTM 与长短期记忆都能命中新词条', () => {
    for (const query of [
      'long short-term memory (LSTM)',
      'long short-term memory',
      'LSTM',
      '长短期记忆',
    ]) {
      expect(search(entries, query).map((entry) => entry.slug)).toContain('long-short-term-memory');
    }
  });
});
