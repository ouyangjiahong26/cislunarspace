/**
 * issue #196 的回归测试：研究前沿拆成研究方向与核心研究机构两张首页卡片。
 */
import { describe, expect, it } from 'vitest';
import { taxonomy } from '../taxonomy/index';
import { buildPortalCards } from '../theme/navigation/page-navigation';

describe('issue #196: 研究前沿拆成两张卡片', () => {
  it('研究前沿拆成研究方向与核心研究机构两张卡片', () => {
    const cards = buildPortalCards(taxonomy, 'zh', () => true);
    expect(cards.map((card) => card.id)).toEqual([
      'what-is-cislunarspace',
      'cislunar-orbits',
      'research-frontiers',
      'research-institutions',
      'resources-tools',
    ]);

    const research = cards.find((card) => card.id === 'research-frontiers')!;
    expect(research.label).toBe('研究前沿');
    expect(research.path).toBe('/research-frontiers/');
    expect(research.description).toBeTruthy();
    expect(research.description).not.toContain('核心研究机构');
    expect(research.entries.map((entry) => entry.label)).toEqual([
      '研究方向',
      '主流学术期刊与会议',
      '文献发表看板',
      '国内外重大工程项目',
    ]);
    expect(research.entries.map((entry) => entry.path)).toEqual([
      '/research-frontiers/directions/',
      '/research-frontiers/journals-conferences/',
      '/research-frontiers/publications/',
      '/research-frontiers/major-projects/',
    ]);
    expect(research.entries[0]!.subTotal).toBe(5);
    expect(research.entryCount).toBe(4);
    expect(research.hasMoreEntries).toBe(false);
    expect(research.pageCount).toBe(16);
  });

  it('核心研究机构卡片列出代表机构与共 25 家总数', () => {
    const cards = buildPortalCards(taxonomy, 'zh', () => true);
    const institutions = cards.find((card) => card.id === 'research-institutions')!;
    expect(institutions.label).toBe('核心研究机构');
    expect(institutions.path).toBe('/research-frontiers/institutions/');
    expect(institutions.description).toBeTruthy();
    expect(institutions.entries.length).toBeGreaterThanOrEqual(4);
    expect(institutions.entries.length).toBeLessThanOrEqual(6);
    expect(institutions.entries.map((entry) => entry.label)).toEqual([
      '西北工业大学',
      '哈尔滨工业大学',
      '清华大学',
      '国防科技大学',
      'NASA',
      'Purdue University',
    ]);
    expect(
      institutions.entries.every((entry) =>
        entry.path.startsWith('/research-frontiers/institutions/'),
      ),
    ).toBe(true);
    expect(institutions.entryCount).toBe(25);
    expect(institutions.hasMoreEntries).toBe(true);
    expect(institutions.entryTotalLabel).toBe('共 25 家');
    expect(institutions.pageCount).toBe(26);
  });

  it('英文站点返回英文标题、导语与机构总数', () => {
    const cards = buildPortalCards(taxonomy, 'en', (linkPath) => !linkPath.startsWith('/en/'));
    const research = cards.find((card) => card.id === 'research-frontiers')!;
    expect(research.label).toBe('Research Frontiers');
    expect(research.path).toBe('/research-frontiers/');
    expect(research.description).toMatch(/directions|research/i);
    expect(research.entries.map((entry) => entry.label)).toEqual([
      'Research Directions',
      'Major Academic Journals and Conferences',
      'Publication Dashboard',
      'Major Engineering Programs',
    ]);

    const institutions = cards.find((card) => card.id === 'research-institutions')!;
    expect(institutions.label).toBe('Leading Research Institutions');
    expect(institutions.path).toBe('/research-frontiers/institutions/');
    expect(institutions.description).toMatch(/institutions|research/i);
    expect(institutions.entries[0]!.label).toBe('Northwestern Polytechnical University');
    expect(institutions.entries[0]!.path).toBe('/research-frontiers/institutions/npu/');
    expect(institutions.entryTotalLabel).toBe('25 institutions');
  });
});
