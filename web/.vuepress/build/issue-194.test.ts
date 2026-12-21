/**
 * issue #194 的回归测试：首页数据与工具卡片入口说明，以及页脚参与贡献链接。
 */
import { describe, expect, it } from 'vitest';
import footerConfig from '../theme/data/footer';
import { buildPortalCards } from '../theme/navigation/page-navigation';
import { taxonomy } from '../taxonomy/index';

describe('issue #194: 首页资源入口去重与参与贡献迁移', () => {
  it('数据与工具卡片的三个入口都带中英文说明', () => {
    const zhCard = buildPortalCards(taxonomy, 'zh', () => true).find(
      (card) => card.id === 'resources-tools',
    )!;
    expect(zhCard.entries.map((entry) => entry.label)).toEqual([
      '空间数据集',
      'E2M2E 地月空间工具集',
      '词典数据接口',
    ]);
    const enCard = buildPortalCards(taxonomy, 'en', () => true).find(
      (card) => card.id === 'resources-tools',
    )!;
    expect(enCard.entries.map((entry) => entry.label)).toEqual([
      'Space Datasets',
      'E2M2E Cislunar Toolkit',
      'Glossary Data API',
    ]);

    zhCard.entries.forEach((entry, index) => {
      expect(entry.description?.length, `${entry.label} 缺中文说明`).toBeGreaterThan(0);
      const enDescription = enCard.entries[index]!.description;
      expect(enDescription?.length, `${enCard.entries[index]!.label} 缺英文说明`).toBeGreaterThan(
        0,
      );
      expect(enDescription).not.toBe(entry.description);
    });
  });

  it('页脚配置包含参与贡献说明与 CONTRIBUTING.md、AGENTS.md 链接', () => {
    expect(footerConfig.contribute.workflow.href).toBe(
      'https://github.com/ouyangjiahong26/cislunarspace/blob/master/CONTRIBUTING.md',
    );
    expect(footerConfig.contribute.aiLabel.href).toBe(
      'https://github.com/ouyangjiahong26/cislunarspace/blob/master/AGENTS.md',
    );
  });
});
