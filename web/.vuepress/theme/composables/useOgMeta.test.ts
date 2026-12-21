import { beforeEach, describe, expect, test } from 'vitest';
import { normalizePageMetadata } from '../../utils/page-metadata';
import { updateOgMeta } from './useOgMeta';

describe('updateOgMeta', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
  });

  test('preserves og:type article when hydrating long-article pages', () => {
    const metadata = normalizePageMetadata({
      path: '/cislunar-orbits/dro/mechanics/',
      frontmatter: {
        title: 'DRO 动力学',
        description: '远距离逆行轨道的逆行几何与稳定性分析。',
      },
      siteBaseUrl: 'https://cislunarspace.cn',
    });

    updateOgMeta(metadata);

    expect(document.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe(
      'article',
    );
  });

  test('keeps og:type website for homepage and glossary entries', () => {
    const homeMeta = normalizePageMetadata({
      path: '/',
      frontmatter: { title: '地月空间入门指南' },
      siteBaseUrl: 'https://cislunarspace.cn',
    });
    updateOgMeta(homeMeta);
    expect(document.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe(
      'website',
    );

    const glossaryMeta = normalizePageMetadata({
      path: '/glossary/orbits/nrho/',
      frontmatter: { title: 'NRHO' },
      siteBaseUrl: 'https://cislunarspace.cn',
    });
    updateOgMeta(glossaryMeta);
    expect(document.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe(
      'website',
    );
  });
});
