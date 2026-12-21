/**
 * Tests for issue #221: 首页缺少切换英文的按钮，补齐英文首页页面与路由。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { buildRouteTable } from './check-links';
import { taxonomy, GLOSSARY_ROOT_ID } from '../taxonomy/index';
import {
  buildPortalCards,
  buildPortalGlossaryLinks,
  parseGlossaryCategoryCounts,
} from '../theme/navigation/page-navigation';
import { parseFrontmatterAndBody } from '../utils/frontmatter-parser';
import { localizePath, stripLocalePrefix } from '../utils/locale';
import { walkSiteMarkdown } from '../utils/markdown-walker';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webDir = path.join(__dirname, '..', '..');
const files = walkSiteMarkdown(webDir);
const routeTable = buildRouteTable(files);
const routeExists = (routePath: string) => routeTable.has(routePath);

describe('issue #221: 英文首页路由与语言切换', () => {
  it('路由表包含 /en/，对应英文首页渲染 PortalHome', () => {
    expect(routeTable.get('/en/')).toBe('en/README.md');
    const content = fs.readFileSync(path.join(webDir, 'en', 'README.md'), 'utf-8');
    const { frontmatter, body } = parseFrontmatterAndBody(content);
    expect(frontmatter.permalink).toBe('/en/');
    expect(body).toContain('<PortalHome />');
  });

  it('英文首页 frontmatter 为英文门户首页且使用首页样式类', () => {
    const content = fs.readFileSync(path.join(webDir, 'en', 'README.md'), 'utf-8');
    const { frontmatter } = parseFrontmatterAndBody(content);
    const cjk = /[\u3400-\u9fff]/;
    for (const field of ['title', 'description', 'keywords']) {
      expect(typeof frontmatter[field]).toBe('string');
      expect(cjk.test(String(frontmatter[field]))).toBe(false);
    }
    expect(String(frontmatter.pageClass)).toContain('portal-home');
  });

  it('英文首页可切换到中文，中文首页可切换到英文首页', () => {
    expect(localizePath('/', 'en', routeExists)).toBe('/en/');
    expect(stripLocalePrefix('/en/')).toBe('/');
  });

  it('英文首页的栏目与术语词典入口都指向存在的英文路由', () => {
    const cards = buildPortalCards(taxonomy, 'en', routeExists);
    expect(cards.length).toBeGreaterThan(0);
    for (const card of cards) {
      expect(card.path.startsWith('/en/')).toBe(true);
      expect(routeExists(card.path)).toBe(true);
      for (const entry of card.entries) {
        expect(entry.path.startsWith('/en/')).toBe(true);
        expect(routeExists(entry.path)).toBe(true);
      }
    }
    const counts = parseGlossaryCategoryCounts(
      fs.readFileSync(path.join(webDir, 'glossary', 'README.md'), 'utf-8'),
    );
    const links = buildPortalGlossaryLinks(
      taxonomy.children(GLOSSARY_ROOT_ID),
      'en',
      routeExists,
      counts,
    );
    expect(links).toHaveLength(8);
    for (const link of links) {
      expect(link.path.startsWith('/en/glossary/')).toBe(true);
      expect(routeExists(link.path)).toBe(true);
    }
  });
});
