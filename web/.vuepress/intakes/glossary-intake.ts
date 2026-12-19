/**
 * GlossaryIntake: pure transform from MarkdownFile[] to GlossaryScan.
 */
import path from 'path';
import { parseFrontmatterAndBody } from '../utils/frontmatter-parser.js';
import { categoryRegistry, categoryRegistryEn } from '../taxonomy/adapters/glossary-categories.js';
import { taxonomy, GLOSSARY_ROOT_ID } from '../taxonomy/index.js';
import type { MarkdownFile } from '../utils/markdown-walker.js';
import type { SiteLocale } from '../utils/locale.ts';
import type { GlossaryScan, GlossaryScanEntry } from '../sidebar/types.ts';

export function buildGlossaryScan(files: MarkdownFile[], locale: SiteLocale = 'zh'): GlossaryScan {
  const isReadme = (f: MarkdownFile) => path.basename(f.relPath).startsWith('README');
  const prefix = locale === 'en' ? 'en/glossary/' : 'glossary/';

  const glossaryFiles = files.filter((f) => f.relPath.startsWith(prefix) && !isReadme(f));

  const glossaryRootNode = taxonomy.get(GLOSSARY_ROOT_ID);
  const rootPath = glossaryRootNode.path!;
  const base = locale === 'en' ? `/en${rootPath}` : rootPath;
  const registry = locale === 'en' ? categoryRegistryEn : categoryRegistry;

  const entries: GlossaryScanEntry[] = [];

  for (const file of glossaryFiles.sort((a, b) => a.relPath.localeCompare(b.relPath))) {
    const rest = file.relPath.slice(prefix.length);
    const parts = rest.split('/');
    // 接受 <cat>/<slug>.md 与 <cat>/<sub>/<slug>.md 两种深度
    if (parts.length !== 2 && parts.length !== 3) continue;
    const categorySlug = parts.slice(0, -1).join('/');
    const filename = parts[parts.length - 1];
    const slug = filename.replace(/\.md$/i, '');
    const category = registry.getBySlug(categorySlug);
    if (!category) continue;

    const { frontmatter } = parseFrontmatterAndBody(file.content);
    const title = (frontmatter.title && String(frontmatter.title)) || slug;
    entries.push({ slug, title, path: `${base}${categorySlug}/${slug}/`, category });
  }

  return { entries };
}
