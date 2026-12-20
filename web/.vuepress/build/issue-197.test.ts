/**
 * issue #197 的回归测试：首页术语词典卡片显示分类词条数，动力学与数学基础拆为六个子类。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { scanGlossaryFrontmatter } from './check-glossary-frontmatter';
import { scanGlossaryIndex } from './check-glossary-index';
import { buildGlossaryScan } from '../intakes/glossary-intake';
import { taxonomy, GLOSSARY_ROOT_ID } from '../taxonomy/index';
import { glossaryCategories } from '../taxonomy/adapters/glossary-categories';
import {
  buildPortalGlossaryLinks,
  parseGlossaryCategoryCounts,
} from '../theme/navigation/page-navigation';
import { walkSiteMarkdown } from '../utils/markdown-walker';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webDir = path.join(__dirname, '..', '..');
const files = walkSiteMarkdown(webDir);
const scan = buildGlossaryScan(files);

const SUBCATEGORIES = [
  'dynamics/foundations',
  'dynamics/libration-point-orbits',
  'dynamics/optimal-control',
  'dynamics/numerical-methods',
  'dynamics/perturbation-models',
  'dynamics/relative-guidance-control',
];

describe('issue #197: 首页术语词典分类词条数与动力学子类', () => {
  it('首页从 /glossary/ 分类板块表取到的词条数与词条扫描一致', () => {
    const readme = fs.readFileSync(path.join(webDir, 'glossary', 'README.md'), 'utf-8');
    const counts = parseGlossaryCategoryCounts(readme);
    const byTop = new Map<string, number>();
    for (const entry of scan.entries) {
      const top = entry.category.slug.split('/')[0]!;
      byTop.set(top, (byTop.get(top) ?? 0) + 1);
    }
    for (const [slug, count] of byTop) expect(counts[slug]).toBe(count);
    expect(counts.dynamics).toBe(399);
    expect(Object.values(counts).reduce((sum, count) => sum + count, 0)).toBe(scan.entries.length);
  });

  it('首页术语词典卡片带出分类词条数', () => {
    const readme = fs.readFileSync(path.join(webDir, 'glossary', 'README.md'), 'utf-8');
    const counts = parseGlossaryCategoryCounts(readme);
    const routeExists = (linkPath: string) => counts[linkPath.split('/')[2]!] !== undefined;
    const links = buildPortalGlossaryLinks(
      taxonomy.children(GLOSSARY_ROOT_ID),
      'zh',
      routeExists,
      counts,
    );
    expect(links).toHaveLength(8);
    expect(links.find((link) => link.path === '/glossary/dynamics/')?.count).toBe(399);
    expect(links.find((link) => link.path === '/glossary/fundamentals/')?.count).toBe(94);
    for (const link of links) expect(link.count).toBe(counts[link.path.split('/')[2]!]);
  });

  it('动力学与数学基础注册六个一级子类，词条全部进入子类目录', () => {
    const subNodes = taxonomy.children('glossary/dynamics');
    expect(subNodes.map((node) => String(node.meta?.slug))).toEqual(SUBCATEGORIES);
    const dynamicsEntries = scan.entries.filter((entry) =>
      entry.category.slug.startsWith('dynamics'),
    );
    expect(dynamicsEntries).toHaveLength(399);
    expect(new Set(dynamicsEntries.map((entry) => entry.category.slug))).toEqual(
      new Set(SUBCATEGORIES),
    );
    for (const entry of dynamicsEntries) {
      expect(entry.path).toMatch(new RegExp(`^/glossary/dynamics/[a-z-]+/${entry.slug}/$`));
      expect(entry.path.split('/')[3]).toBe(entry.category.slug.split('/')[1]);
    }
    expect(glossaryCategories.filter((c) => c.parentSlug === 'dynamics')).toHaveLength(6);
  });

  it('每个子类的索引页覆盖全部词条，父分类索引只列六个子类入口', () => {
    const parent = fs.readFileSync(path.join(webDir, 'glossary', 'dynamics', 'README.md'), 'utf-8');
    for (const slug of SUBCATEGORIES) {
      expect(parent).toContain(`/glossary/${slug}/`);
    }
    for (const slug of SUBCATEGORIES) {
      const index = fs.readFileSync(path.join(webDir, 'glossary', slug, 'README.md'), 'utf-8');
      const entries = scan.entries.filter((entry) => entry.category.slug === slug);
      expect(index).toContain(`/glossary/${slug}/`);
      for (const entry of entries) expect(index).toContain(`/glossary/${slug}/${entry.slug}/`);
    }
  });

  it('分类索引校验与 frontmatter 校验通过', () => {
    const zhFiles = files.filter((file) => !file.relPath.startsWith('en/'));
    const index = scanGlossaryIndex(zhFiles);
    expect(index.findings).toEqual([]);
    expect(index.entryCount).toBe(scan.entries.length);
    const frontmatter = scanGlossaryFrontmatter(files, (rel) =>
      fs.existsSync(path.join(webDir, rel)),
    );
    expect(frontmatter).toEqual([]);
  });
});
