import fs from 'node:fs';
import path from 'node:path';
import { parseFrontmatterAndBody, type Frontmatter } from '../utils/frontmatter-parser.ts';
import { markdownToPlain } from '../utils/markdown-to-plain.ts';
import type { MarkdownFile } from '../utils/markdown-walker.ts';
import { taxonomy as defaultTaxonomy } from '../taxonomy/index.ts';
import type { TaxonomyModule } from '../taxonomy/types.ts';
import type { SiteSearchEntry } from '../theme/search/search-engine.ts';
import { localeFromPath, localizedLabel, stripLocalePrefix } from '../utils/locale.ts';

const CONTENT_TEXT_LIMIT = 12000;
const GLOSSARY_DEFINITION_LIMIT = 800;

function routePathFor(relPath: string, frontmatter: Frontmatter): string {
  const permalink = typeof frontmatter.permalink === 'string' ? frontmatter.permalink.trim() : '';
  if (permalink) {
    const withLeading = permalink.startsWith('/') ? permalink : `/${permalink}`;
    return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
  }
  if (relPath === 'README.md') return '/';
  if (relPath.endsWith('/README.md')) return `/${relPath.slice(0, -'/README.md'.length)}/`;
  if (relPath === 'ai-chat.md') return '/ai-chat';
  if (relPath === 'GLOSSARY.md') return '/GLOSSARY.html';
  if (relPath === 'en/ai-chat.md') return '/en/ai-chat';
  if (relPath === 'en/GLOSSARY.md') return '/en/GLOSSARY.html';
  return `/${relPath.replace(/\.md$/i, '')}/`;
}

function keywordsFor(frontmatter: Frontmatter): string {
  const raw = [frontmatter.keywords, frontmatter.aliases].flatMap((value) => {
    if (Array.isArray(value)) return value.map((item) => String(item).trim());
    if (typeof value === 'string') {
      return value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
    }
    return [];
  });
  return Array.from(new Set(raw.filter(Boolean))).join(', ');
}

function extractHeadings(body: string): string[] {
  return Array.from(body.matchAll(/^#{2,3}\s+(.+)$/gm))
    .map((match) => match[1].replace(/[*_`]/g, '').trim())
    .filter(Boolean);
}

function extractGlossaryDefinition(body: string, locale: 'zh' | 'en' = 'zh'): string {
  const lines = body.split('\n');
  const heading = locale === 'en' ? /^##\s*Definition\b/i : /^##\s*定义/;
  const start = lines.findIndex((line) => heading.test(line));
  if (start === -1) return '';
  const collected: string[] = [];
  for (let index = start + 1; index < lines.length; index += 1) {
    if (/^##\s/.test(lines[index])) break;
    collected.push(lines[index]);
  }
  return markdownToPlain(collected.join('\n')).slice(0, GLOSSARY_DEFINITION_LIMIT);
}

function searchableText(body: string): string {
  return markdownToPlain(body)
    .replace(/\\cite\{[^}]*\}/g, '')
    .replace(/\$([^$]+)\$/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function sectionLabelFor(route: string, taxonomy: TaxonomyModule): string {
  const locale = localeFromPath(route);
  const pure = stripLocalePrefix(route);
  if (pure.startsWith('/glossary')) return locale === 'en' ? 'Glossary' : '术语词典';
  if (pure === '/') return locale === 'en' ? 'Home' : '首页';
  if (pure.startsWith('/ai-chat') || pure.startsWith('/references')) {
    return locale === 'en' ? 'Site tools' : '站点工具';
  }

  const section = taxonomy
    .byKind('section', null)
    .filter((node) => node.path && pure.startsWith(node.path))
    .sort((a, b) => (b.path?.length ?? 0) - (a.path?.length ?? 0))[0];
  if (section) return localizedLabel(section, locale);
  return locale === 'en' ? 'Site content' : '站点内容';
}

export function buildSiteSearchIndex(
  files: readonly MarkdownFile[],
  taxonomy: TaxonomyModule = defaultTaxonomy,
): SiteSearchEntry[] {
  const entries: SiteSearchEntry[] = [];
  for (const file of files) {
    const { frontmatter, body } = parseFrontmatterAndBody(file.content);
    if (frontmatter.draft === true) continue;

    const route = routePathFor(file.relPath, frontmatter);
    const isEnglish = file.relPath.startsWith('en/');
    const glossaryPrefix = isEnglish ? 'en/glossary/' : 'glossary/';
    const isGlossary =
      file.relPath.startsWith(glossaryPrefix) && !file.relPath.endsWith('README.md');
    const text = isGlossary
      ? extractGlossaryDefinition(body, isEnglish ? 'en' : 'zh') ||
        searchableText(String(frontmatter.description ?? ''))
      : searchableText(body).slice(0, CONTENT_TEXT_LIMIT);

    entries.push({
      path: route,
      title: String(frontmatter.title || route),
      section: sectionLabelFor(route, taxonomy),
      headings: extractHeadings(body),
      keywords: keywordsFor(frontmatter),
      text,
    });
  }
  return entries.sort((a, b) => a.path.localeCompare(b.path));
}

export function generateSiteSearchIndex(
  files: readonly MarkdownFile[],
  outDir: string,
  taxonomy: TaxonomyModule = defaultTaxonomy,
): void {
  const entries = buildSiteSearchIndex(files, taxonomy);
  const publicDir = path.join(outDir, 'public');
  fs.mkdirSync(publicDir, { recursive: true });
  const target = path.join(publicDir, 'site-search-index.json');
  fs.writeFileSync(target, JSON.stringify({ entries }));
  const size = (fs.statSync(target).size / 1024).toFixed(1);
  console.log(`Generated site-search-index.json (${entries.length} pages, ${size} KB)`);
}
