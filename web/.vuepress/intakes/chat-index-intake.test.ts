import { describe, expect, it } from 'vitest';
import { buildChatIndexIntake } from './chat-index-intake';
import { glossaryCategories, glossaryCategoriesEn } from '../taxonomy/adapters/glossary-categories';
import type { GlossaryScan } from '../sidebar/types.ts';

const fundamentals = glossaryCategories.find((c) => c.slug === 'fundamentals')!;

function makeScan(): GlossaryScan {
  return {
    entries: [
      {
        slug: 'cr3bp',
        title: 'CR3BP',
        path: '/glossary/fundamentals/cr3bp/',
        category: fundamentals,
      },
    ],
  };
}

describe('buildChatIndexIntake', () => {
  it('builds glossary categories from taxonomy adapter ordering', () => {
    const index = buildChatIndexIntake(makeScan());

    expect(index[0]).toEqual({
      category: '基础概念',
      entries: [{ path: '/glossary/fundamentals/cr3bp/', title: 'CR3BP' }],
    });
  });

  it('appends non-glossary section categories from section taxonomy', () => {
    const index = buildChatIndexIntake(makeScan());

    const section = index.find((c) => c.category === '地月空间轨道');

    expect(section?.entries).toContainEqual({
      path: '/cislunar-orbits/nrho/l1-nrho/',
      title: 'L1 点 NRHO',
    });
  });

  it('includes institution pages in the index', () => {
    const index = buildChatIndexIntake(makeScan());
    const json = JSON.stringify(index);

    expect(json).toContain('/research-frontiers/institutions/npu/');
  });
});

describe('buildChatIndexIntake English locale', () => {
  it('builds English glossary categories and English section categories', () => {
    const fundamentalsEn = glossaryCategoriesEn.find((c) => c.slug === 'fundamentals')!;
    const scanEn: GlossaryScan = {
      entries: [
        {
          slug: 'cr3bp',
          title: 'CR3BP',
          path: '/en/glossary/fundamentals/cr3bp/',
          category: fundamentalsEn,
        },
      ],
    };
    const index = buildChatIndexIntake(scanEn, 'en');
    expect(index[0]).toEqual({
      category: 'Fundamentals',
      entries: [{ path: '/en/glossary/fundamentals/cr3bp/', title: 'CR3BP' }],
    });
    const section = index.find((c) =>
      c.entries.some((e) => e.path.startsWith('/en/cislunar-orbits/')),
    );
    expect(section).toBeDefined();
    expect(section!.category).toMatch(/[A-Za-z]/);
    expect(section!.entries.every((e) => e.path.startsWith('/en/'))).toBe(true);
  });
});
