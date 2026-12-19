import fs from 'fs';
import path from 'path';
import { buildGlossaryScan } from '../intakes/glossary-intake.ts';
import { parseFrontmatterAndBody } from '../utils/frontmatter-parser.ts';
import type { MarkdownFile } from '../utils/markdown-walker.ts';
import {
  glossaryCategories,
  glossaryCategoriesEn,
} from '../taxonomy/adapters/glossary-categories.ts';
import type { SiteLocale } from '../utils/locale.ts';
import type { GlossaryScanEntry, GlossaryScan } from '../sidebar/types.ts';

/**
 * 扫描 glossary 词条，返回 scan 供 AI 索引与客户端词典消费。
 * 不落盘 sidebar-glossary.auto.json：glossary 页面不在构建范围
 * （config.ts pagePatterns 排除），sidebar 树无消费者（ADR-0004）。
 */
export function generateGlossaryArtifacts(
  files: MarkdownFile[],
  locale: SiteLocale = 'zh',
): GlossaryScan {
  const glossaryScan = buildGlossaryScan(files, locale);

  const byCategory = new Map<string, number>();
  for (const entry of glossaryScan.entries) {
    byCategory.set(entry.category.label, (byCategory.get(entry.category.label) || 0) + 1);
  }
  console.log(
    `Glossary scan (${locale}): ${glossaryScan.entries.length} entries in ${byCategory.size} categories`,
  );

  return glossaryScan;
}

// ── 客户端词典数据（glossary-dictionary.json） ──────────────────────────────
// 该工件同时是站内词典页的数据源与对外检索的数据契约，见 ADR-0009。

export interface DictEntry {
  slug: string;
  title: string;
  /** 词条标题括注中的英文名（如「自动微分（Automatic Differentiation）」），无则为 null */
  otherTitle: string | null;
  /** 定义正文，已剥离引用标记与公式定界符 */
  definition: string;
  /** 词条页面路径，取自 frontmatter permalink，缺省用扫描路径 */
  url: string;
  keywords?: string[];
  aliases?: string[];
  citations?: string[];
}

export interface DictCategory {
  slug: string;
  label: string;
  entries: DictEntry[];
}

/** 词条标题形如「自动微分（Automatic Differentiation）」。拆出中英。 */
export function splitTitle(title: string): { zh: string; en: string | null } {
  const m = title.match(/^(.+?)[（(](.+)[)）]\s*$/);
  if (m) return { zh: m[1].trim(), en: m[2].trim() };
  return { zh: title.trim(), en: null };
}

/**
 * 提取正文定义段，压缩为单段文本。
 * 标题接受「## 定义」及其变体（定义与分层、定义与数值等），取不到时返回空串，
 * 由调用方退回 frontmatter description。定义段内的示意图行与图注段落不计入定义。
 */
export function extractDefinition(body: string, locale: SiteLocale = 'zh'): string {
  const lines = body.split('\n');
  const heading = locale === 'en' ? /^##\s*Definition\b/i : /^##\s*定义/;
  const start = lines.findIndex((line) => heading.test(line));
  if (start === -1) return '';
  const collected: string[] = [];
  let inCaption = false;
  for (let i = start + 1; i < lines.length; i += 1) {
    const line = lines[i]!;
    if (/^## /.test(line)) break;
    if (inCaption) {
      if (line.trim() === '') inCaption = false;
      continue;
    }
    if (/^\s*!\[[^\]]*\]\([^)]+\)\s*$/.test(line) || /^\s*<img\b/i.test(line)) continue;
    if (/^\s*(图注|Figure caption|Caption)[：:]/i.test(line)) {
      inCaption = true;
      continue;
    }
    collected.push(line);
  }
  return collected.join(' ').replace(/\s+/g, ' ').trim();
}

/** 提取引用键，多键引用按逗号拆开，按出现顺序去重。 */
export function extractCitations(text: string): string[] {
  const keys: string[] = [];
  for (const m of text.matchAll(/\\cite\{([^}]+)\}/g)) {
    for (const raw of m[1].split(',')) {
      const key = raw.trim();
      if (key && !keys.includes(key)) keys.push(key);
    }
  }
  return keys;
}

/** 去掉引用标记与公式定界符，保留可朗读的正文。 */
export function stripCitationsAndMath(text: string): string {
  return text
    .replace(/\\cite\{[^}]*\}/g, '')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\\\[[\s\S]*?\\\]/g, ' ')
    .replace(/\\\([\s\S]*?\\\)/g, ' ')
    .replace(/\$([^$]*)\$/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/\s+([，。、；：）.,;:!?])/g, '$1')
    .trim();
}

/** frontmatter keywords 可能是逗号分隔字符串或数组，统一成去重数组。 */
export function parseKeywords(value: unknown): string[] | undefined {
  const raw = Array.isArray(value)
    ? value.map((item) => String(item))
    : typeof value === 'string'
      ? value.split(',')
      : [];
  const list = raw.map((item) => item.trim()).filter(Boolean);
  return list.length > 0 ? Array.from(new Set(list)) : undefined;
}

function entryRelPath(entry: GlossaryScanEntry, locale: SiteLocale = 'zh'): string {
  const prefix = locale === 'en' ? /^\/en\/glossary\// : /^\/glossary\//;
  return entry.path.replace(prefix, '').replace(/\/$/, '');
}

function buildDictionary(
  files: MarkdownFile[],
  entries: GlossaryScanEntry[],
  locale: SiteLocale = 'zh',
): DictCategory[] {
  // 键用分类加词条 slug：跨分类存在同名 slug，裸 slug 会互相覆盖。
  const prefix = locale === 'en' ? 'en/glossary/' : 'glossary/';
  const contentByRelPath = new Map<string, string>();
  for (const f of files) {
    if (f.relPath.startsWith(prefix) && !f.relPath.endsWith('README.md')) {
      contentByRelPath.set(f.relPath.slice(prefix.length).replace(/\.md$/, ''), f.content);
    }
  }

  const byCategory = new Map<string, DictEntry[]>();
  for (const entry of entries) {
    const raw = contentByRelPath.get(entryRelPath(entry, locale));
    let title = entry.title;
    let otherTitle: string | null = locale === 'en' ? null : splitTitle(entry.title).en;
    let definition = '';
    let url = entry.path;
    let keywords: string[] | undefined;
    let aliases: string[] | undefined;
    let citations: string[] | undefined;

    if (raw) {
      const { frontmatter, body } = parseFrontmatterAndBody(raw);
      const rawDefinition = extractDefinition(body, locale);
      const sourceText = rawDefinition || String(frontmatter.description ?? '');
      definition = stripCitationsAndMath(sourceText);
      citations = extractCitations(rawDefinition);
      if (citations.length === 0) citations = undefined;
      const fullTitle = String(frontmatter.title ?? entry.title);
      if (locale === 'en') {
        title = fullTitle.trim();
        otherTitle = null;
      } else {
        title = splitTitle(fullTitle).zh;
        otherTitle = splitTitle(entry.title).en;
      }
      if (frontmatter.permalink) url = String(frontmatter.permalink);
      keywords = parseKeywords(frontmatter.keywords);
      aliases = Array.isArray(frontmatter.aliases)
        ? frontmatter.aliases.map((item) => String(item))
        : undefined;
    }

    const catSlug = entry.category.slug;
    if (!byCategory.has(catSlug)) byCategory.set(catSlug, []);
    byCategory.get(catSlug)!.push({
      slug: entry.slug,
      title,
      otherTitle,
      definition,
      url,
      ...(keywords ? { keywords } : {}),
      ...(aliases ? { aliases } : {}),
      ...(citations ? { citations } : {}),
    });
  }

  const categories: DictCategory[] = [];
  const categoryList = locale === 'en' ? glossaryCategoriesEn : glossaryCategories;
  const collator = locale === 'en' ? 'en' : 'zh';
  for (const cat of categoryList) {
    const list = byCategory.get(cat.slug);
    if (!list || list.length === 0) continue;
    categories.push({
      slug: cat.slug,
      label: cat.label,
      entries: list.sort((a, b) => a.title.localeCompare(b.title, collator)),
    });
  }
  return categories;
}

/** 生成客户端词典数据 public/glossary-dictionary.json 或 glossary-dictionary-en.json。 */
export function generateGlossaryDictionary(
  files: MarkdownFile[],
  scan: GlossaryScan,
  outDir: string,
  locale: SiteLocale = 'zh',
): void {
  const data = { categories: buildDictionary(files, scan.entries, locale) };
  const publicDir = path.join(outDir, 'public');
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
  const filename = locale === 'en' ? 'glossary-dictionary-en.json' : 'glossary-dictionary.json';
  const target = path.join(publicDir, filename);
  fs.writeFileSync(target, JSON.stringify(data));
  const count = data.categories.reduce((n, c) => n + c.entries.length, 0);
  const cited = data.categories.reduce(
    (n, c) => n + c.entries.filter((e) => (e.citations?.length ?? 0) > 0).length,
    0,
  );
  console.log(`Generated ${filename} (${count} entries, ${cited} with citations)`);
}
