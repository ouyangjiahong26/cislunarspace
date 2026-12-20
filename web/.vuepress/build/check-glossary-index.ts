// web/.vuepress/build/check-glossary-index.ts
// Glossary 分类索引与首页计数一致性校验。
//
// 校验两件事：
//   1. 每个分类目录下词条文件（排除 README）的 permalink 集合，与该分类
//      README 索引页中 /glossary/<分类>/ 前缀链接的集合双向比对；
//   2. glossary/README.md 首页表格的分类条目数与合计，与词条文件实际数量比对。
//
// Usage:
//   tsx .vuepress/build/check-glossary-index.ts
//   tsx .vuepress/build/check-glossary-index.ts --json
//
// Exit codes:
//   0  no findings
//   1  findings found
//   2  invocation error

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runChecker } from './checker-runner';
import { extractFrontmatterField, extractLinks, findCommentedLines } from './check-links';
import { parseFrontmatterAndBody } from '../utils/frontmatter-parser.ts';
import { glossaryCategories } from '../taxonomy/adapters/glossary-categories.ts';
import type { MarkdownFile } from '../utils/markdown-walker.ts';

export type GlossaryIndexFindingKind =
  | 'missing-index'
  | 'missing-permalink'
  | 'missing-entry'
  | 'extra-link'
  | 'duplicate-link'
  | 'missing-homepage'
  | 'missing-category-row'
  | 'unparseable-count'
  | 'count-mismatch'
  | 'missing-total'
  | 'total-mismatch';

export interface GlossaryCategorySpec {
  slug: string;
  parentSlug?: string | null;
}

export interface GlossaryIndexFinding {
  category: string | null;
  file: string;
  /** 1-based line number in the file. 0 表示问题不在某一行。 */
  line: number;
  kind: GlossaryIndexFindingKind;
  message: string;
}

export interface GlossaryIndexScanResult {
  findings: GlossaryIndexFinding[];
  categoryCount: number;
  entryCount: number;
}

const LOCALES = ['zh', 'en'] as const;
type GlossaryLocale = (typeof LOCALES)[number];

function homepagePath(locale: GlossaryLocale): string {
  return locale === 'en' ? 'en/glossary/README.md' : 'glossary/README.md';
}

function routePrefix(locale: GlossaryLocale): string {
  return locale === 'en' ? '/en/glossary/' : '/glossary/';
}

function categoryRowPattern(locale: GlossaryLocale): RegExp {
  const prefix = locale === 'en' ? '\\/en\\/glossary\\/' : '\\/glossary\\/';
  return new RegExp(`^\\|\\s*\\[[^\\]]*\\]\\(${prefix}([^)]+?)\\/?\\)\\s*\\|\\s*([^|]*?)\\s*\\|`);
}

function totalPattern(locale: GlossaryLocale): RegExp {
  return locale === 'en'
    ? /The\s+\d+\s+categor(?:y|ies)\s+above\s+contains?\s+(\d+)\s+entr(?:y|ies)/i
    : /以上\s*\d+\s*个分类共\s*(\d+)\s*条词条/;
}

function categoryDir(slug: string, locale: GlossaryLocale = 'zh'): string {
  return `${locale === 'en' ? 'en/' : ''}glossary/${slug}/`;
}

/** 该分类目录直属的词条文件，按路径排序，排除 README。 */
function findEntries(
  files: MarkdownFile[],
  slug: string,
  locale: GlossaryLocale = 'zh',
): MarkdownFile[] {
  const dir = categoryDir(slug, locale);
  return files
    .filter((file) => {
      if (!file.relPath.startsWith(dir)) return false;
      const rest = file.relPath.slice(dir.length);
      if (rest.includes('/') || !rest.endsWith('.md')) return false;
      return !path.basename(rest).startsWith('README');
    })
    .sort((a, b) => a.relPath.localeCompare(b.relPath));
}

/** 去掉 anchor 与 query，统一去掉末尾斜杠，用于集合比对。 */
function canonicalGlossaryPath(target: string): string | null {
  const trimmed = target.trim();
  if (!trimmed.startsWith('/')) return null;
  const pathPart = trimmed.split(/[?#]/, 1)[0]!;
  const normalized = pathPart.replace(/\/+$/, '');
  return normalized === '' ? '/' : normalized;
}

function belongsToCategory(
  canonical: string,
  slug: string,
  locale: GlossaryLocale = 'zh',
): boolean {
  const prefix = `${routePrefix(locale)}${slug}/`;
  if (!canonical.startsWith(prefix)) return false;
  return !canonical.slice(prefix.length).includes('/');
}

/** 解析 frontmatter 并给出正文相对整文件的起始行偏移，与 check-links 一致。 */
function bodyAndLineOffset(content: string): { body: string; lineOffset: number } {
  const { body: rawBody } = parseFrontmatterAndBody(content);
  const hasLeadingNewline = rawBody.startsWith('\r\n') || rawBody.startsWith('\n');
  const nlLen = rawBody.startsWith('\r\n') ? 2 : 1;
  const fmEnd = content.length - rawBody.length + (hasLeadingNewline ? nlLen : 0);
  const lineOffset =
    fmEnd > 0
      ? content
          .slice(0, fmEnd)
          .replace(/\r?\n?$/, '')
          .split('\n').length
      : 0;
  return { body: hasLeadingNewline ? rawBody.slice(nlLen) : rawBody, lineOffset };
}

interface CategoryState {
  spec: GlossaryCategorySpec;
  entries: MarkdownFile[];
}

function scanIndexPage(
  slug: string,
  entries: MarkdownFile[],
  index: MarkdownFile | undefined,
  categoryIndexes: Set<string>,
  findings: GlossaryIndexFinding[],
  locale: GlossaryLocale = 'zh',
): void {
  const expected = new Map<string, MarkdownFile>();

  for (const entry of entries) {
    const permalink = extractFrontmatterField(entry.content, 'permalink');
    const canonical = permalink === null ? null : canonicalGlossaryPath(permalink);
    if (canonical === null) {
      findings.push({
        category: slug,
        file: entry.relPath,
        line: 0,
        kind: 'missing-permalink',
        message: '词条缺少可用的 frontmatter permalink，无法与分类索引比对',
      });
      continue;
    }
    expected.set(canonical, entry);
  }

  const indexPath = `${categoryDir(slug, locale)}README.md`;
  if (index === undefined) {
    findings.push({
      category: slug,
      file: indexPath,
      line: 0,
      kind: 'missing-index',
      message: `分类目录有 ${entries.length} 个词条但缺少索引页`,
    });
    return;
  }

  const { body, lineOffset } = bodyAndLineOffset(index.content);
  const firstLineByPath = new Map<string, number>();
  const commentedLines = findCommentedLines(body);

  for (const link of extractLinks(body)) {
    if (link.kind !== 'link' || commentedLines.has(link.line)) continue;
    const canonical = canonicalGlossaryPath(link.target);
    if (
      canonical === null ||
      categoryIndexes.has(canonical) ||
      !belongsToCategory(canonical, slug, locale)
    ) {
      continue;
    }

    const line = link.line + lineOffset;
    const previousLine = firstLineByPath.get(canonical);
    if (previousLine !== undefined) {
      findings.push({
        category: slug,
        file: indexPath,
        line,
        kind: 'duplicate-link',
        message: `索引页重复链接 ${link.target.trim()}，首次出现在第 ${previousLine} 行`,
      });
      continue;
    }
    firstLineByPath.set(canonical, line);

    if (!expected.has(canonical)) {
      findings.push({
        category: slug,
        file: indexPath,
        line,
        kind: 'extra-link',
        message: `链接 ${link.target.trim()} 没有对应的词条文件`,
      });
    }
  }

  for (const [canonical, entry] of expected) {
    if (!firstLineByPath.has(canonical)) {
      findings.push({
        category: slug,
        file: entry.relPath,
        line: 0,
        kind: 'missing-entry',
        message: `分类索引 ${indexPath} 缺少指向 ${canonical}/ 的链接`,
      });
    }
  }
}

function scanHomepage(
  filesByPath: Map<string, MarkdownFile>,
  states: CategoryState[],
  totalEntries: number,
  findings: GlossaryIndexFinding[],
  locale: GlossaryLocale = 'zh',
): void {
  const homepageRelPath = homepagePath(locale);
  const homepage = filesByPath.get(homepageRelPath);
  if (homepage === undefined) {
    findings.push({
      category: null,
      file: homepageRelPath,
      line: 0,
      kind: 'missing-homepage',
      message: '术语词典首页不存在，无法校验分类条目数与合计',
    });
    return;
  }

  const rowBySlug = new Map<string, { line: number; rawCount: string }>();
  const lines = homepage.content.split('\n');
  let totalLine: { line: number; total: number } | null = null;
  const rowPattern = categoryRowPattern(locale);
  const totalPatternRe = totalPattern(locale);

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]!;
    const row = line.match(rowPattern);
    if (row && !rowBySlug.has(row[1]!)) {
      rowBySlug.set(row[1]!, { line: i + 1, rawCount: row[2]! });
    }
    if (totalLine === null) {
      const total = line.match(totalPatternRe);
      if (total) totalLine = { line: i + 1, total: Number(total[1]) };
    }
  }

  const topLevel = states.filter((state) => !state.spec.parentSlug);
  for (const state of topLevel) {
    const slug = state.spec.slug;
    const expectedCount = states
      .filter(
        (candidate) => candidate.spec.slug === slug || candidate.spec.slug.startsWith(`${slug}/`),
      )
      .reduce((sum, candidate) => sum + candidate.entries.length, 0);
    if (expectedCount === 0) continue;

    const row = rowBySlug.get(slug);
    if (row === undefined) {
      findings.push({
        category: slug,
        file: homepageRelPath,
        line: 0,
        kind: 'missing-category-row',
        message: `首页表格缺少分类 ${slug} 的条目行`,
      });
      continue;
    }
    if (!/^\d+$/.test(row.rawCount)) {
      findings.push({
        category: slug,
        file: homepageRelPath,
        line: row.line,
        kind: 'unparseable-count',
        message: `分类 ${slug} 的条目数无法解析：${JSON.stringify(row.rawCount)}`,
      });
      continue;
    }
    if (Number(row.rawCount) !== expectedCount) {
      findings.push({
        category: slug,
        file: homepageRelPath,
        line: row.line,
        kind: 'count-mismatch',
        message: `分类 ${slug} 的条目数为 ${row.rawCount}，实际 ${expectedCount}`,
      });
    }
  }

  if (totalLine === null) {
    findings.push({
      category: null,
      file: homepageRelPath,
      line: 0,
      kind: 'missing-total',
      message: '首页缺少“以上 N 个分类共 M 条词条”合计行',
    });
  } else if (totalLine.total !== totalEntries) {
    findings.push({
      category: null,
      file: homepageRelPath,
      line: totalLine.line,
      kind: 'total-mismatch',
      message: `首页合计为 ${totalLine.total} 条词条，实际 ${totalEntries}`,
    });
  }
}

export function scanGlossaryIndex(
  files: MarkdownFile[],
  categories: readonly GlossaryCategorySpec[] = glossaryCategories,
): GlossaryIndexScanResult {
  const filesByPath = new Map(files.map((file) => [file.relPath, file]));
  const findings: GlossaryIndexFinding[] = [];
  let categoryCount = 0;
  let entryCount = 0;

  for (const locale of LOCALES) {
    const states: CategoryState[] = [];

    for (const spec of categories) {
      const entries = findEntries(files, spec.slug, locale);
      const index = filesByPath.get(`${categoryDir(spec.slug, locale)}README.md`);
      if (entries.length === 0 && index === undefined) continue;
      states.push({ spec, entries });
    }

    if (states.length === 0) continue;

    const categoryIndexes = new Set(categories.map((spec) => `${routePrefix(locale)}${spec.slug}`));
    for (const state of states) {
      scanIndexPage(
        state.spec.slug,
        state.entries,
        filesByPath.get(`${categoryDir(state.spec.slug, locale)}README.md`),
        categoryIndexes,
        findings,
        locale,
      );
    }

    const totalEntries = states.reduce((sum, state) => sum + state.entries.length, 0);
    scanHomepage(filesByPath, states, totalEntries, findings, locale);
    categoryCount += states.length;
    entryCount += totalEntries;
  }

  return { findings, categoryCount, entryCount };
}

// ── CLI entry via shared runner ──────────────────────────────────────────────

interface GlossaryIndexArgs {
  json: boolean;
}

function parseArgs(argv: string[]): GlossaryIndexArgs {
  const args: GlossaryIndexArgs = { json: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--json') args.json = true;
    else if (arg === '--max-severity') i += 1;
    else if (arg === '-h' || arg === '--help') {
      // help is handled by the runner
    } else {
      throw new Error(`unknown argument: ${arg}`);
    }
  }
  return args;
}

function formatTerminalOutput(result: GlossaryIndexScanResult): {
  summary: string;
  details: string[];
} {
  const { findings, categoryCount, entryCount } = result;
  return {
    summary:
      findings.length === 0
        ? `${categoryCount} categories, ${entryCount} entries, no findings.`
        : `${findings.length} finding(s) across ${categoryCount} categories (${entryCount} entries):`,
    details: findings.map(
      (finding) =>
        `  ${finding.file}${finding.line > 0 ? `:${finding.line}` : ''}  ${finding.message}`,
    ),
  };
}

function buildJsonReport(result: GlossaryIndexScanResult): unknown {
  return {
    summary: {
      categories: result.categoryCount,
      entries: result.entryCount,
      findings: result.findings.length,
    },
    findings: result.findings,
  };
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isMain =
  process.argv[1] && path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1]);
if (isMain) {
  runChecker<GlossaryIndexArgs, GlossaryIndexScanResult>({
    name: 'check-glossary-index',
    description: 'Glossary category index and homepage count validator.',
    scanMessage: 'glossary category indexes and homepage counts',
    usageExamples: [
      'npx tsx .vuepress/build/check-glossary-index.ts',
      'npx tsx .vuepress/build/check-glossary-index.ts --json',
    ],
    extraOptions: [{ flag: '--json', description: 'Output JSON instead of terminal report' }],
    defaultSeverity: 'error',
    supportedSeverities: ['error'],
    scriptDir: __dirname,
    parseArgs,
    scan: (files) => scanGlossaryIndex(files),
    formatTerminal: (result, args) =>
      args.json
        ? { summary: JSON.stringify(buildJsonReport(result), null, 2), details: [] }
        : formatTerminalOutput(result),
    buildJsonReport: (result) => buildJsonReport(result),
    reportPath: 'glossary-index-report.json',
    computeExitCode: (result) => (result.findings.length > 0 ? 1 : 0),
    shouldWriteReport: () => false,
  });
}
