/**
 * 生成面向大模型检索与引用的站内 Markdown 索引与语料：
 * - public/llms.txt        符合 llmstxt.org 约定的站点导览（中英双语）
 * - public/llms-full.txt   中文核心知识页面摘要与全部术语词条定义
 * - public/llms-en.txt     英文核心知识页面摘要与全部英文术语词条定义
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseFrontmatterAndBody, type Frontmatter } from '../utils/frontmatter-parser.ts';
import { markdownToPlain } from '../utils/markdown-to-plain.ts';
import type { MarkdownFile } from '../utils/markdown-walker.ts';
import type { GlossaryScan } from '../sidebar/types.ts';
import { taxonomy as defaultTaxonomy } from '../taxonomy/index.ts';
import type { TaxonomyModule } from '../taxonomy/types.ts';
import {
  glossaryCategories,
  glossaryCategoriesEn,
} from '../taxonomy/adapters/glossary-categories.ts';
import { extractDefinition, stripCitationsAndMath } from './glossary.ts';
import { localizedLabel, type SiteLocale } from '../utils/locale.ts';

export const DEFAULT_SITE_BASE_URL = 'https://cislunarspace.cn';
const ARTICLE_SUMMARY_LIMIT = 800;
const GLOSSARY_DEF_LIMIT = 400;

interface ParsedPage {
  relPath: string;
  route: string;
  locale: SiteLocale;
  title: string;
  description: string;
  keywords: string[];
  aliases: string[];
  lastUpdated: string;
  body: string;
  isGlossaryEntry: boolean;
}

function normalizeRoute(relPath: string, frontmatter: Frontmatter): string {
  const permalink = typeof frontmatter.permalink === 'string' ? frontmatter.permalink.trim() : '';
  if (permalink) {
    const withLeading = permalink.startsWith('/') ? permalink : `/${permalink}`;
    return /\.html$/i.test(withLeading)
      ? withLeading
      : withLeading.endsWith('/')
        ? withLeading
        : `${withLeading}/`;
  }
  if (relPath === 'README.md') return '/';
  if (relPath === 'en/README.md') return '/en/';
  if (relPath.endsWith('/README.md')) return `/${relPath.slice(0, -'/README.md'.length)}/`;
  if (relPath === 'ai-chat.md') return '/ai-chat/';
  if (relPath === 'en/ai-chat.md') return '/en/ai-chat/';
  return `/${relPath.replace(/\.md$/i, '')}/`;
}

function parseList(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap((item) => parseList(item));
  if (typeof value !== 'string') return [];
  return value
    .split(/[,，]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function formatDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value.trim())) {
    return value.trim().slice(0, 10);
  }
  return '';
}

function isInternalPage(relPath: string): boolean {
  return (
    relPath === 'GLOSSARY.md' ||
    relPath === 'en/GLOSSARY.md' ||
    relPath === 'ai-chat.md' ||
    relPath === 'en/ai-chat.md'
  );
}

function parseSitePages(files: readonly MarkdownFile[]): ParsedPage[] {
  const pages: ParsedPage[] = [];
  for (const file of files) {
    const relPath = file.relPath.replace(/\\/g, '/');
    if (isInternalPage(relPath)) continue;
    const { frontmatter, body } = parseFrontmatterAndBody(file.content);
    if (frontmatter.draft === true) continue;

    const locale: SiteLocale = relPath.startsWith('en/') ? 'en' : 'zh';
    const glossaryPrefix = locale === 'en' ? 'en/glossary/' : 'glossary/';
    const isGlossaryEntry = relPath.startsWith(glossaryPrefix) && !relPath.endsWith('/README.md');
    const route = normalizeRoute(relPath, frontmatter);
    const title = String(frontmatter.title || route).trim();
    const description = String(frontmatter.description || '').trim();
    const keywords = Array.from(new Set(parseList(frontmatter.keywords)));
    const aliases = Array.from(new Set(parseList(frontmatter.aliases)));
    const lastUpdated = formatDate(frontmatter.lastUpdated) || formatDate(frontmatter.date);

    pages.push({
      relPath,
      route,
      locale,
      title,
      description,
      keywords,
      aliases,
      lastUpdated,
      body,
      isGlossaryEntry,
    });
  }
  return pages.sort((a, b) => a.route.localeCompare(b.route));
}

function summarizeBody(body: string, limit: number): string {
  const plain = markdownToPlain(body)
    .replace(/\\cite\{[^}]*\}/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= limit) return plain;
  return `${plain.slice(0, limit).trim()}…`;
}

function glossaryCountsBySlug(scan: GlossaryScan): Map<string, number> {
  const counts = new Map<string, number>();
  for (const entry of scan.entries) {
    counts.set(entry.category.slug, (counts.get(entry.category.slug) ?? 0) + 1);
  }
  return counts;
}

function sectionPages(
  pages: readonly ParsedPage[],
  sectionPath: string,
  locale: SiteLocale,
): ParsedPage[] {
  const prefix = locale === 'en' ? `/en${sectionPath}` : sectionPath;
  return pages
    .filter((p) => p.locale === locale && !p.isGlossaryEntry && p.route.startsWith(prefix))
    .sort((a, b) => a.route.localeCompare(b.route));
}

function formatLinkLine(title: string, url: string, description: string): string {
  return description ? `- [${title}](${url}): ${description}` : `- [${title}](${url})`;
}

/** 构建符合 llmstxt.org 约定的站点导览文本。 */
export function buildLlmsTxt(
  files: readonly MarkdownFile[],
  glossaryScanZh: GlossaryScan,
  glossaryScanEn: GlossaryScan,
  taxonomy: TaxonomyModule = defaultTaxonomy,
  siteBaseUrl: string = DEFAULT_SITE_BASE_URL,
): string {
  const pages = parseSitePages(files);
  const byRoute = new Map(pages.map((p) => [p.route, p]));
  const sections = taxonomy.byKind('section', null);
  const zhCounts = glossaryCountsBySlug(glossaryScanZh);
  const enCounts = glossaryCountsBySlug(glossaryScanEn);
  const lines: string[] = [
    '# 地月空间入门指南 (Cislunar Space Guide)',
    '',
    '> 面向中文与英文读者的开源地月空间知识库，系统梳理地月空间定义、三体轨道力学、平动点轨道、近直线晕轨道（NRHO）、远距离逆行轨道（DRO）、探月工程与航天任务，并提供中英对照术语词典、文献索引与工具资源。',
    '',
    `- 主站地址（中文）: ${siteBaseUrl}/`,
    `- English Edition: ${siteBaseUrl}/en/`,
    '- 开源仓库: https://github.com/ouyangjiahong26/cislunarspace',
    '- 开源协议: Apache License 2.0',
    `- 收录规模: ${glossaryScanZh.entries.length} 条中文词条、${glossaryScanEn.entries.length} 条英文词条`,
    '',
    '## 核心学习路径（中文）',
    '',
  ];

  for (const section of sections) {
    if (!section.path) continue;
    const label = localizedLabel(section, 'zh');
    const secPage = byRoute.get(section.path);
    lines.push(formatLinkLine(label, `${siteBaseUrl}${section.path}`, secPage?.description ?? ''));
    const children = sectionPages(pages, section.path, 'zh')
      .filter((p) => p.route !== section.path)
      .slice(0, 12);
    for (const child of children) {
      lines.push(
        `  ${formatLinkLine(child.title, `${siteBaseUrl}${child.route}`, child.description)}`,
      );
    }
  }

  lines.push('', '## 术语词典分类（中文）', '');
  lines.push(
    formatLinkLine(
      '地月空间术语词典总览',
      `${siteBaseUrl}/glossary/`,
      `按学科分类收录 ${glossaryScanZh.entries.length} 条地月空间核心术语的中英对照定义。`,
    ),
  );
  for (const cat of glossaryCategories) {
    const count = zhCounts.get(cat.slug) ?? 0;
    if (count === 0) continue;
    const catRoute = `/glossary/${cat.slug}/`;
    const catPage = byRoute.get(catRoute);
    const suffix = catPage?.description
      ? `${catPage.description}（${count} 条）`
      : `共 ${count} 条词条。`;
    lines.push(formatLinkLine(cat.label, `${siteBaseUrl}${catRoute}`, suffix));
  }

  lines.push('', '## 资源、文献与工具', '');
  for (const toolRoute of [
    '/resources-tools/',
    '/resources-tools/datasets/',
    '/resources-tools/e2m2e/',
    '/resources-tools/glossary-api/',
    '/references/',
    '/research-frontiers/publications/',
  ]) {
    const page = byRoute.get(toolRoute);
    if (page) {
      lines.push(formatLinkLine(page.title, `${siteBaseUrl}${page.route}`, page.description));
    }
  }
  lines.push(
    formatLinkLine(
      'AI 领域问答助手',
      `${siteBaseUrl}/ai-chat/`,
      '基于全站知识库与术语词典的地月空间智能问答入口。',
    ),
  );

  lines.push('', '## English Edition', '');
  for (const section of sections) {
    if (!section.path) continue;
    const enRoute = `/en${section.path}`;
    const label = localizedLabel(section, 'en');
    const secPage = byRoute.get(enRoute);
    lines.push(formatLinkLine(label, `${siteBaseUrl}${enRoute}`, secPage?.description ?? ''));
  }
  lines.push(
    formatLinkLine(
      'Cislunar Space Glossary',
      `${siteBaseUrl}/en/glossary/`,
      `${glossaryScanEn.entries.length} bilingual domain terminology entries organized by discipline.`,
    ),
  );
  for (const cat of glossaryCategoriesEn) {
    const count = enCounts.get(cat.slug) ?? 0;
    if (count === 0) continue;
    const catRoute = `/en/glossary/${cat.slug}/`;
    const catPage = byRoute.get(catRoute);
    const suffix = catPage?.description
      ? `${catPage.description} (${count} entries)`
      : `${count} entries.`;
    lines.push(formatLinkLine(cat.label, `${siteBaseUrl}${catRoute}`, suffix));
  }

  lines.push('', '## 机读数据与全文语料（Machine-Readable Endpoints）', '');
  lines.push(
    formatLinkLine(
      'llms-full.txt',
      `${siteBaseUrl}/llms-full.txt`,
      '中文核心文章摘要与全部术语词条定义的完整 Markdown 语料。',
    ),
  );
  lines.push(
    formatLinkLine(
      'llms-en.txt',
      `${siteBaseUrl}/llms-en.txt`,
      'Full English core article summaries and glossary definitions in Markdown.',
    ),
  );
  lines.push(
    formatLinkLine('sitemap.xml', `${siteBaseUrl}/sitemap.xml`, '全站中英文页面站点地图。'),
  );
  lines.push(
    formatLinkLine(
      'glossary-dictionary.json',
      `${siteBaseUrl}/glossary-dictionary.json`,
      '结构化中文术语词典 JSON 数据契约。',
    ),
  );
  lines.push(
    formatLinkLine(
      'glossary-dictionary-en.json',
      `${siteBaseUrl}/glossary-dictionary-en.json`,
      'Structured English glossary JSON contract.',
    ),
  );
  lines.push(
    formatLinkLine(
      'bibliography.json',
      `${siteBaseUrl}/bibliography.json`,
      '全站正文引用文献的结构化数据。',
    ),
  );

  lines.push('', '## 引用建议', '');
  lines.push(
    '引用本站内容时，请保留对应词条或长文页面的规范 URL，并注明来源为“地月空间入门指南（cislunarspace.cn）”及许可证 Apache License 2.0。',
    '',
  );

  return lines.join('\n');
}

/** 构建单语言完整知识语料（核心页面摘要 + 全部术语词条定义）。 */
export function buildLlmsFullTxt(
  files: readonly MarkdownFile[],
  glossaryScan: GlossaryScan,
  locale: SiteLocale,
  siteBaseUrl: string = DEFAULT_SITE_BASE_URL,
): string {
  const isEn = locale === 'en';
  const pages = parseSitePages(files).filter((p) => p.locale === locale);
  const articlePages = pages.filter((p) => !p.isGlossaryEntry);
  const glossaryByRoute = new Map(pages.filter((p) => p.isGlossaryEntry).map((p) => [p.route, p]));
  const categories = isEn ? glossaryCategoriesEn : glossaryCategories;

  const lines: string[] = isEn
    ? [
        '# Cislunar Space Guide - Full Knowledge Digest (English)',
        '',
        '> Structured Markdown digest of core articles and glossary definitions from cislunarspace.cn for retrieval and citation.',
        `- Canonical Site: ${siteBaseUrl}/en/`,
        `- Index: ${siteBaseUrl}/llms.txt`,
        '- Repository: https://github.com/ouyangjiahong26/cislunarspace',
        '- License: Apache License 2.0',
        '',
        '## Core Knowledge Pages',
        '',
      ]
    : [
        '# 地月空间入门指南：完整知识语料（中文）',
        '',
        '> 汇总 cislunarspace.cn 核心知识页面摘要与全部术语词条定义，便于检索增强与准确引用。',
        `- 规范域名: ${siteBaseUrl}/`,
        `- 导览索引: ${siteBaseUrl}/llms.txt`,
        '- 开源仓库: https://github.com/ouyangjiahong26/cislunarspace',
        '- 开源协议: Apache License 2.0',
        '',
        '## 核心知识页面',
        '',
      ];

  for (const page of articlePages) {
    lines.push(`### ${page.title}`);
    lines.push(`- URL: ${siteBaseUrl}${page.route}`);
    if (page.lastUpdated) lines.push(`- ${isEn ? 'Updated' : '更新日期'}: ${page.lastUpdated}`);
    if (page.keywords.length > 0) {
      lines.push(`- ${isEn ? 'Keywords' : '关键词'}: ${page.keywords.join(', ')}`);
    }
    if (page.description) lines.push(`- ${isEn ? 'Summary' : '摘要'}: ${page.description}`);
    const excerpt = summarizeBody(page.body, ARTICLE_SUMMARY_LIMIT);
    if (excerpt && excerpt !== page.description) {
      lines.push('', excerpt);
    }
    lines.push('');
  }

  lines.push(isEn ? '## Glossary Definitions' : '## 术语词条定义', '');

  const entriesByCategory = new Map<string, typeof glossaryScan.entries>();
  for (const entry of glossaryScan.entries) {
    const list = entriesByCategory.get(entry.category.slug) ?? [];
    list.push(entry);
    entriesByCategory.set(entry.category.slug, list);
  }

  for (const cat of categories) {
    const list = entriesByCategory.get(cat.slug);
    if (!list || list.length === 0) continue;
    lines.push(`### ${cat.label}`, '');
    const sorted = [...list].sort((a, b) => a.title.localeCompare(b.title, isEn ? 'en' : 'zh'));
    for (const entry of sorted) {
      const page = glossaryByRoute.get(entry.path);
      const rawDef = page ? extractDefinition(page.body, locale) : '';
      const defSource = rawDef || page?.description || '';
      const cleanDef = stripCitationsAndMath(defSource).slice(0, GLOSSARY_DEF_LIMIT);
      const meta: string[] = [`${siteBaseUrl}${entry.path}`];
      if (page?.aliases.length) {
        meta.push(`${isEn ? 'Aliases' : '别名'}: ${page.aliases.join(', ')}`);
      }
      lines.push(`- **${page?.title ?? entry.title}** (${meta.join(' | ')}): ${cleanDef}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

/** 将 llms.txt、llms-full.txt 与 llms-en.txt 写入 .vuepress/public/。 */
export function generateLlmsArtifacts(
  files: readonly MarkdownFile[],
  glossaryScanZh: GlossaryScan,
  glossaryScanEn: GlossaryScan,
  outDir: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
): void {
  const publicDir = path.join(outDir, 'public');
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

  const outputs: Array<[string, string]> = [
    ['llms.txt', buildLlmsTxt(files, glossaryScanZh, glossaryScanEn, taxonomy)],
    ['llms-full.txt', buildLlmsFullTxt(files, glossaryScanZh, 'zh')],
    ['llms-en.txt', buildLlmsFullTxt(files, glossaryScanEn, 'en')],
  ];

  for (const [filename, content] of outputs) {
    const target = path.join(publicDir, filename);
    fs.writeFileSync(target, content, 'utf8');
    const sizeKb = (fs.statSync(target).size / 1024).toFixed(1);
    console.log(`Generated ${filename} (${sizeKb} KB)`);
  }
}
