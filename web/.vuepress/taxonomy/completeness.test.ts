import { describe, expect, it } from 'vitest';
import { taxonomy } from './index';
import { parseFrontmatterAndBody } from '../utils/frontmatter-parser.ts';
import { walkSiteMarkdown } from '../utils/markdown-walker.ts';
import { stripLocalePrefix } from '../utils/locale.ts';

const SPECIAL_ROOT_FILES = new Set(['README.md', 'GLOSSARY.md', 'ai-chat.md', 'references.md']);

function sourceRelativePath(relPath: string): string {
  return relPath.startsWith('en/') ? relPath.slice('en/'.length) : relPath;
}

function routeFor(relPath: string, permalink: unknown): string {
  const raw = typeof permalink === 'string' && permalink.trim() ? permalink.trim() : '';
  const value =
    raw ||
    (relPath.endsWith('/README.md')
      ? `/${relPath.slice(0, -'README.md'.length)}`
      : `/${relPath.replace(/\.md$/i, '')}/`);
  const withLeading = value.startsWith('/') ? value : `/${value}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

describe('taxonomy content completeness', () => {
  it('covers every non-glossary content page outside the root special pages', () => {
    const webRoot = `${process.cwd()}`;
    const taxonomyPaths = new Set(taxonomy.all().flatMap((node) => (node.path ? [node.path] : [])));
    const uncovered = walkSiteMarkdown(webRoot)
      .map((file) => ({ ...file, sourceRel: sourceRelativePath(file.relPath) }))
      .filter(
        (file) =>
          !file.sourceRel.startsWith('glossary/') &&
          !SPECIAL_ROOT_FILES.has(file.sourceRel) &&
          !file.sourceRel.startsWith('public/'),
      )
      .map((file) => {
        const { frontmatter } = parseFrontmatterAndBody(file.content);
        return {
          file: file.relPath,
          path: stripLocalePrefix(routeFor(file.sourceRel, frontmatter.permalink)),
        };
      })
      .filter(({ path }) => !taxonomyPaths.has(path));

    expect(uncovered).toEqual([]);
  });
});
