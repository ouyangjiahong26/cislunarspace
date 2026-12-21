// web/.vuepress/build/check-glossary-depth.ts
// Glossary 词条深度审计：统计每条词条正文的篇幅，列出过短词条并写出报告。
//
// 篇幅只算正文，不计 frontmatter、标题行、链接目标与引用标记。中文词条按汉字数计，
// 英文词条按单词数计。阈值只是筛查起点：一条词条是否够用取决于是否讲清定义、机制、
// 工程意义与出处，但正文只有一两句模板话的词条几乎一定不够。
//
// Usage:
//   tsx .vuepress/build/check-glossary-depth.ts            # 打印汇总并写 ../docs/audits/glossary-depth-report.md
//   tsx .vuepress/build/check-glossary-depth.ts --json     # 只输出 JSON
//   tsx .vuepress/build/check-glossary-depth.ts --fail-under 150   # 存在中文低于 150 字的词条时退出 1
//
// `npm run check` 以 --fail-under 150 运行本脚本，新合入的中文词条正文低于 150 字会使检查失败。
//
// Exit codes:
//   0  没有低于 --fail-under 阈值的词条（未给阈值时恒为 0）
//   1  存在低于阈值的词条
//   2  调用错误

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatterAndBody } from '../utils/frontmatter-parser.ts';
import { walkSiteMarkdown } from '../utils/markdown-walker.ts';
import type { MarkdownFile } from '../utils/markdown-walker.ts';

export interface GlossaryDepthEntry {
  file: string;
  locale: 'zh' | 'en';
  title: string;
  /** 中文为汉字数，英文为单词数。 */
  length: number;
  /** 正文一级小节数量，用于区分模板化词条。 */
  sections: number;
}

export interface GlossaryDepthResult {
  entries: GlossaryDepthEntry[];
  thresholds: { zh: number; en: number };
}

const THIN_DEFAULT = { zh: 150, en: 150 };

const CITE_PATTERN = /\\cite\{[^}]*\}/g;
const LINK_TARGET_PATTERN = /\]\([^)]*\)/g;
const URL_PATTERN = /https?:\/\/\S+/g;
const HEADING_PATTERN = /^#{1,6}\s+.*$/gm;

function stripNoise(body: string): string {
  return body
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$]*\$/g, ' ')
    .replace(CITE_PATTERN, ' ')
    .replace(LINK_TARGET_PATTERN, ']')
    .replace(URL_PATTERN, ' ')
    .replace(HEADING_PATTERN, ' ');
}

function countZh(text: string): number {
  let count = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code >= 0x4e00 && code <= 0x9fff) count += 1;
  }
  return count;
}

function countEn(text: string): number {
  return text.split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word)).length;
}

export function scanGlossaryDepth(files: MarkdownFile[]): GlossaryDepthResult {
  const entries: GlossaryDepthEntry[] = [];
  for (const file of files) {
    const isZh = /^glossary\/.+\/[^/]+\.md$/.test(file.relPath);
    const isEn = /^en\/glossary\/.+\/[^/]+\.md$/.test(file.relPath);
    if (!isZh && !isEn) continue;
    if (path.basename(file.relPath).startsWith('README')) continue;
    const { frontmatter, body } = parseFrontmatterAndBody(file.content);
    const text = stripNoise(body);
    const locale = isEn ? 'en' : 'zh';
    entries.push({
      file: file.relPath,
      locale,
      title: String(frontmatter.title ?? path.basename(file.relPath, '.md')),
      length: locale === 'zh' ? countZh(text) : countEn(text),
      sections: (body.match(/^##\s+/gm) ?? []).length,
    });
  }
  entries.sort((a, b) => a.length - b.length || a.file.localeCompare(b.file));
  return { entries, thresholds: THIN_DEFAULT };
}

export function formatDepthReport(result: GlossaryDepthResult): string {
  const { entries, thresholds } = result;
  const lines: string[] = [];
  lines.push('# 术语词条深度审计');
  lines.push('');
  lines.push(
    '由 `web/.vuepress/build/check-glossary-depth.ts` 生成。篇幅只算正文，不计 frontmatter、标题行、链接目标与引用标记。中文按汉字数计，英文按单词数计。',
  );
  lines.push('');
  for (const locale of ['zh', 'en'] as const) {
    const subset = entries.filter((entry) => entry.locale === locale);
    const lengths = subset.map((entry) => entry.length).sort((a, b) => a - b);
    const median = lengths[Math.floor(lengths.length / 2)] ?? 0;
    const threshold = thresholds[locale];
    const thin = subset.filter((entry) => entry.length < threshold);
    const under100 = subset.filter((entry) => entry.length < 100).length;
    const under200 = subset.filter((entry) => entry.length < 200).length;
    const unit = locale === 'zh' ? '字' : '词';
    lines.push(`## ${locale === 'zh' ? '中文' : '英文'}词条`);
    lines.push('');
    lines.push(
      `共 ${subset.length} 条，中位数 ${median} ${unit}，低于 ${threshold} ${unit}的 ${thin.length} 条，低于 200 ${unit}的 ${under200} 条，低于 100 ${unit}的 ${under100} 条。`,
    );
    lines.push('');
    lines.push(`低于 ${threshold} ${unit}的词条按篇幅升序：`);
    lines.push('');
    lines.push('| 篇幅 | 词条 | 小节数 |');
    lines.push('| ---: | --- | ---: |');
    for (const entry of thin) {
      lines.push(
        '| ' + entry.length + ' | ' + '`web/' + entry.file + '`' + ' | ' + entry.sections + ' |',
      );
    }
    lines.push('');
  }
  return lines.join('\n');
}

/** 低于阈值的中文词条，按篇幅升序。阈值只作用于中文，英文阈值另行约定。 */
export function thinZhEntries(
  result: GlossaryDepthResult,
  threshold: number,
): GlossaryDepthEntry[] {
  return result.entries.filter((entry) => entry.locale === 'zh' && entry.length < threshold);
}

export function parseArgs(argv: string[]): { json: boolean; failUnder?: number; help: boolean } {
  const args = { json: false, help: false } as { json: boolean; failUnder?: number; help: boolean };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--json') args.json = true;
    else if (arg === '-h' || arg === '--help') args.help = true;
    else if (arg === '--fail-under') {
      const value = Number(argv[i + 1]);
      if (!Number.isFinite(value) || value <= 0) {
        throw new Error('--fail-under 需要一个正整数');
      }
      args.failUnder = value;
      i += 1;
    } else throw new Error(`未知参数：${arg}`);
  }
  return args;
}

function printHelp(): void {
  console.log(`check-glossary-depth: 术语词条深度审计

Usage:
  tsx .vuepress/build/check-glossary-depth.ts [--json] [--fail-under <汉字数>]

Options:
  --json              只输出 JSON
  --fail-under <n>    存在中文词条正文低于 n 个汉字时退出 1
  -h, --help          显示本帮助

Exit codes:
  0  没有低于阈值的词条
  1  存在低于阈值的词条
  2  调用错误
`);
}

const isMain =
  process.argv[1] && path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1]);

if (isMain) {
  try {
    const args = parseArgs(process.argv.slice(2));
    if (args.help) {
      printHelp();
    } else {
      const webRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
      const result = scanGlossaryDepth(walkSiteMarkdown(webRoot));
      if (args.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        for (const locale of ['zh', 'en'] as const) {
          const subset = result.entries.filter((entry) => entry.locale === locale);
          const lengths = subset.map((entry) => entry.length).sort((a, b) => a - b);
          const median = lengths[Math.floor(lengths.length / 2)] ?? 0;
          const unit = locale === 'zh' ? '字' : '词';
          console.log(
            `${locale === 'zh' ? '中文' : '英文'}词条 ${subset.length} 条，中位数 ${median} ${unit}，低于 ${result.thresholds[locale]} ${unit}的 ${subset.filter((entry) => entry.length < result.thresholds[locale]).length} 条`,
          );
        }
        const reportPath = path.join(webRoot, '..', 'docs', 'audits', 'glossary-depth-report.md');
        fs.writeFileSync(reportPath, formatDepthReport(result));
        console.log(`报告写入 ${path.relative(webRoot, reportPath)}`);
      }
      if (args.failUnder !== undefined) {
        const thin = thinZhEntries(result, args.failUnder);
        if (thin.length > 0) {
          console.error(
            `${thin.length} 条中文词条正文低于 ${args.failUnder} 个汉字，最短的是 ${thin[0]!.file}（${thin[0]!.length} 个汉字）`,
          );
          process.exit(1);
        }
      }
    }
  } catch (error) {
    console.error((error as Error).message);
    process.exit(2);
  }
}
