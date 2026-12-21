/**
 * issue #195 的回归测试：首页栏目卡片统一导语、规模统计、入口与第二层总数提示，同行卡片等高。
 */
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass-embedded';
import { describe, expect, it } from 'vitest';
import { taxonomy } from '../taxonomy/index';
import { buildPortalCards, PORTAL_ENTRY_LIMIT } from '../theme/navigation/page-navigation';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const scssPath = path.resolve(__dirname, '..', 'theme', 'styles', 'index.scss');

function ruleBlock(css: string, selector: string): string {
  const start = css.indexOf(`${selector} {`);
  expect(start, `缺少样式规则 ${selector}`).toBeGreaterThanOrEqual(0);
  const open = css.indexOf('{', start);
  const close = css.indexOf('}', open);
  return css.slice(open + 1, close);
}

describe('issue #195: 首页栏目卡片信息结构', () => {
  it('分类法的 section 与 group 节点都有中英文 description', () => {
    const nodes = [...taxonomy.byKind('section', null), ...taxonomy.byKind('group')];
    expect(nodes.length).toBeGreaterThan(0);
    for (const node of nodes) {
      expect(typeof node.meta?.description, `${node.id} 缺 description`).toBe('string');
      expect(String(node.meta?.description).length, `${node.id} description 为空`).toBeGreaterThan(
        0,
      );
      expect(typeof node.meta?.descriptionEn, `${node.id} 缺 descriptionEn`).toBe('string');
      expect(
        String(node.meta?.descriptionEn).length,
        `${node.id} descriptionEn 为空`,
      ).toBeGreaterThan(0);
    }
  });

  it('五张知识栏目卡片都有导语、规模统计和至少三个入口', () => {
    const cards = buildPortalCards(taxonomy, 'zh', () => true);
    expect(cards.map((card) => card.id)).toEqual([
      'what-is-cislunarspace',
      'cislunar-orbits',
      'research-frontiers',
      'research-institutions',
      'resources-tools',
    ]);
    expect(cards.map((card) => [card.id, card.pageCount])).toEqual([
      ['what-is-cislunarspace', 5],
      ['cislunar-orbits', 18],
      ['research-frontiers', 16],
      ['research-institutions', 26],
      ['resources-tools', 4],
    ]);
    for (const card of cards) {
      expect(card.description, `${card.id} 缺栏目导语`).toBeTruthy();
      expect(card.pageCount, `${card.id} 缺页面规模`).toBeGreaterThanOrEqual(3);
      expect(card.entries.length, `${card.id} 入口少于三个`).toBeGreaterThanOrEqual(3);
      expect(card.entries.length).toBeLessThanOrEqual(
        card.id === 'research-institutions' ? 6 : PORTAL_ENTRY_LIMIT,
      );
      expect(card.entryCount).toBeGreaterThanOrEqual(card.entries.length);
    }
  });

  it('研究前沿入口拆到两张卡片并保留研究方向与机构总数', () => {
    const cards = buildPortalCards(taxonomy, 'zh', () => true);
    const research = cards.find((card) => card.id === 'research-frontiers')!;
    expect(research.entryCount).toBe(4);
    expect(research.entries).toHaveLength(4);
    expect(research.hasMoreEntries).toBe(false);

    const directions = research.entries.find((entry) => entry.label === '研究方向')!;
    expect(directions.subTotal).toBe(5);
    const institutions = cards.find((card) => card.id === 'research-institutions')!;
    expect(institutions.entryCount).toBe(25);
    expect(institutions.hasMoreEntries).toBe(true);

    const orbits = cards.find((card) => card.id === 'cislunar-orbits')!;
    expect(orbits.entries.map((entry) => [entry.label, entry.subTotal])).toEqual([
      ['NRHO 近直线晕轨道', 6],
      ['DRO 远距离逆行轨道', 4],
      ['地月转移轨道', 4],
    ]);
  });

  it('英文站点返回英文导语并在无对应页面时回退中文路径', () => {
    const cards = buildPortalCards(taxonomy, 'en', (linkPath) => !linkPath.startsWith('/en/'));
    const orbits = cards.find((card) => card.id === 'cislunar-orbits')!;
    expect(orbits.description).toMatch(/Cislunar|orbital|orbits/i);
    expect(orbits.path).toBe('/cislunar-orbits/');
    expect(orbits.entries[0]!.path).toBe('/cislunar-orbits/nrho/');
  });

  it('门户网格与卡片样式保证同一行卡片等高', () => {
    const css = sass.compile(scssPath).css;
    const grid = ruleBlock(css, '.portal-grid');
    expect(grid).toContain('align-items: stretch');
    expect(grid).not.toContain('align-items: start');
    const box = ruleBlock(css, '.portal-box');
    expect(box).toContain('display: flex');
    expect(box).toContain('flex-direction: column');
    const body = ruleBlock(css, '.portal-body');
    expect(body).toContain('flex: 1');
    const entry = ruleBlock(css, '[vp-content] .portal-entry');
    expect(entry).toContain('flex-wrap: wrap');
    const entryLink = ruleBlock(css, '.portal-entry > a');
    expect(entryLink).toContain('min-width: 0');
    expect(entryLink).not.toContain('white-space: nowrap');
  });
});
