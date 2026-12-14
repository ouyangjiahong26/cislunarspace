import { describe, expect, it } from 'vitest';
import { searchSite, type SiteSearchEntry } from './search-engine';

const entries: SiteSearchEntry[] = [
  {
    path: '/cislunar-orbits/nrho/',
    title: '近直线晕轨道（NRHO）',
    section: '地月空间轨道',
    headings: ['动力学机制与稳定性', '工程应用价值'],
    keywords: 'Gateway, 月球门户',
    text: 'NRHO 在真实星历模型中需要考虑 Mascon 摄动与轨道维持。',
  },
  {
    path: '/glossary/fundamentals/inertial-reference-frames/',
    title: '惯性参考系',
    section: '术语词典',
    headings: ['地心系', '地固系'],
    keywords: 'ECI, GCRF, 地心惯性系',
    text: '惯性参考系包括地心惯性系、地月质心惯性系与月心惯性系。',
  },
  {
    path: '/what-is-cislunarspace/',
    title: '地月空间是什么',
    section: '什么是地月空间',
    headings: ['空间范围与定义'],
    keywords: '地月空间',
    text: '地月空间从地球静止轨道高度延伸到月球以远。',
  },
];

describe('searchSite', () => {
  it('returns no results for an empty query', () => {
    expect(searchSite(entries, '   ')).toEqual([]);
  });

  it('matches English abbreviations case-insensitively', () => {
    const results = searchSite(entries, 'nrho');
    expect(results[0]?.path).toBe('/cislunar-orbits/nrho/');
  });

  it('requires every whitespace-separated term to match', () => {
    const results = searchSite(entries, '地月 惯性');
    expect(results.map((result) => result.path)).toEqual([
      '/glossary/fundamentals/inertial-reference-frames/',
    ]);
  });

  it('finds body-only terms and returns a readable snippet', () => {
    const [result] = searchSite(entries, 'Mascon');
    expect(result?.path).toBe('/cislunar-orbits/nrho/');
    expect(result?.snippet).toContain('Mascon');
  });

  it('matches keywords and aliases', () => {
    const results = searchSite(entries, 'GCRF');
    expect(results.map((result) => result.path)).toEqual([
      '/glossary/fundamentals/inertial-reference-frames/',
    ]);
  });

  it('respects the result limit', () => {
    expect(searchSite(entries, '地月', 1)).toHaveLength(1);
  });
});
