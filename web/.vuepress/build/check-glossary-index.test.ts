import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { scanGlossaryIndex } from './check-glossary-index';
import { walkSiteMarkdown } from '../utils/markdown-walker.ts';
import type { MarkdownFile } from '../utils/markdown-walker.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webRoot = path.join(__dirname, '..', '..');

function entry(relPath: string, permalink: string | null): MarkdownFile {
  const permalinkLine = permalink === null ? '' : `permalink: ${permalink}\n`;
  return {
    absPath: `/web/${relPath}`,
    relPath,
    content: `---\ntitle: 测试词条\n${permalinkLine}---\n\n# 测试词条\n`,
  };
}

function indexPage(slug: string, targets: string[]): MarkdownFile {
  return {
    absPath: `/web/glossary/${slug}/README.md`,
    relPath: `glossary/${slug}/README.md`,
    content: `---\ntitle: ${slug}\npermalink: /glossary/${slug}/\n---\n\n# ${slug}\n\n${targets
      .map((target) => `- [词条](${target})`)
      .join('\n')}\n`,
  };
}

function homepage(
  rows: Array<{ slug: string; count: string }>,
  total: number | undefined,
): MarkdownFile {
  const table = rows
    .map(({ slug, count }) => `| [${slug}](/glossary/${slug}/) | ${count} | 说明。 |`)
    .join('\n');
  const totalLine = total === undefined ? '' : `以上 ${rows.length} 个分类共 ${total} 条词条。`;
  return {
    absPath: '/web/glossary/README.md',
    relPath: 'glossary/README.md',
    content: `---\npermalink: /glossary/\n---\n\n# 地月空间术语词典\n\n| 分类板块 | 条目数 | 涵盖范围 |\n| :--- | ---: | :--- |\n${table}\n\n${totalLine}\n`,
  };
}

const topLevelCategories = [
  { slug: 'fundamentals', parentSlug: null },
  { slug: 'dynamics', parentSlug: null },
];

function alignedFiles(): MarkdownFile[] {
  return [
    entry('glossary/fundamentals/stm.md', '/glossary/fundamentals/stm/'),
    entry('glossary/fundamentals/dro.md', '/glossary/fundamentals/dro/'),
    entry('glossary/dynamics/crtbp.md', '/glossary/dynamics/crtbp/'),
    indexPage('fundamentals', ['/glossary/fundamentals/stm/', '/glossary/fundamentals/dro/']),
    indexPage('dynamics', ['/glossary/dynamics/crtbp/']),
    homepage(
      [
        { slug: 'fundamentals', count: '2' },
        { slug: 'dynamics', count: '1' },
      ],
      3,
    ),
  ];
}

describe('scanGlossaryIndex', () => {
  it('索引页与词条、首页计数一致时零发现', () => {
    const result = scanGlossaryIndex(alignedFiles(), topLevelCategories);
    expect(result.findings).toEqual([]);
    expect(result.categoryCount).toBe(2);
    expect(result.entryCount).toBe(3);
  });

  it('报出索引页漏列的词条及其路径', () => {
    const files = alignedFiles().filter(
      (file) => file.relPath !== 'glossary/fundamentals/README.md',
    );
    files.push(indexPage('fundamentals', ['/glossary/fundamentals/stm/']));

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]).toMatchObject({
      kind: 'missing-entry',
      file: 'glossary/fundamentals/dro.md',
      category: 'fundamentals',
    });
    expect(result.findings[0]!.message).toContain('/glossary/fundamentals/dro/');
    expect(result.findings[0]!.message).toContain('glossary/fundamentals/README.md');
  });

  it('注释掉的索引链接不算已列出', () => {
    const files = alignedFiles().filter(
      (file) => file.relPath !== 'glossary/fundamentals/README.md',
    );
    files.push({
      absPath: '/web/glossary/fundamentals/README.md',
      relPath: 'glossary/fundamentals/README.md',
      content:
        '---\ntitle: fundamentals\n---\n\n- [状态转移矩阵](/glossary/fundamentals/stm/)\n<!-- - [DRO](/glossary/fundamentals/dro/) -->\n',
    });

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]).toMatchObject({
      kind: 'missing-entry',
      file: 'glossary/fundamentals/dro.md',
    });
  });

  it('报出索引页多余的链接及行号', () => {
    const files = alignedFiles().filter((file) => file.relPath !== 'glossary/dynamics/README.md');
    files.push(indexPage('dynamics', ['/glossary/dynamics/crtbp/', '/glossary/dynamics/ghost/']));

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toHaveLength(1);
    const finding = result.findings[0]!;
    expect(finding).toMatchObject({
      kind: 'extra-link',
      file: 'glossary/dynamics/README.md',
      line: 9,
      category: 'dynamics',
    });
    expect(finding.message).toContain('/glossary/dynamics/ghost/');
  });

  it('报出索引页重复出现的同一链接', () => {
    const files = alignedFiles().filter(
      (file) => file.relPath !== 'glossary/fundamentals/README.md',
    );
    files.push(
      indexPage('fundamentals', [
        '/glossary/fundamentals/stm/',
        '/glossary/fundamentals/dro/',
        '/glossary/fundamentals/stm/',
      ]),
    );

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]).toMatchObject({
      kind: 'duplicate-link',
      file: 'glossary/fundamentals/README.md',
      line: 10,
      category: 'fundamentals',
    });
  });

  it('报出首页分类条目数不符', () => {
    const files = alignedFiles().filter((file) => file.relPath !== 'glossary/README.md');
    files.push(
      homepage(
        [
          { slug: 'fundamentals', count: '9' },
          { slug: 'dynamics', count: '1' },
        ],
        3,
      ),
    );

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toHaveLength(1);
    const finding = result.findings[0]!;
    expect(finding.kind).toBe('count-mismatch');
    expect(finding.file).toBe('glossary/README.md');
    expect(finding.message).toContain('fundamentals');
    expect(finding.message).toContain('9');
    expect(finding.message).toContain('2');
  });

  it('报出首页合计不符', () => {
    const files = alignedFiles().filter((file) => file.relPath !== 'glossary/README.md');
    files.push(
      homepage(
        [
          { slug: 'fundamentals', count: '2' },
          { slug: 'dynamics', count: '1' },
        ],
        99,
      ),
    );

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]).toMatchObject({
      kind: 'total-mismatch',
      file: 'glossary/README.md',
    });
  });

  it('报出首页缺少分类行', () => {
    const files = alignedFiles().filter((file) => file.relPath !== 'glossary/README.md');
    files.push(homepage([{ slug: 'dynamics', count: '1' }], 3));

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]).toMatchObject({
      kind: 'missing-category-row',
      file: 'glossary/README.md',
      category: 'fundamentals',
    });
  });

  it('报出首页无法解析的分类计数', () => {
    const files = alignedFiles().filter((file) => file.relPath !== 'glossary/README.md');
    files.push(
      homepage(
        [
          { slug: 'fundamentals', count: '两条' },
          { slug: 'dynamics', count: '1' },
        ],
        3,
      ),
    );

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]).toMatchObject({
      kind: 'unparseable-count',
      file: 'glossary/README.md',
      category: 'fundamentals',
    });
  });

  it('报出首页缺少合计行', () => {
    const files = alignedFiles().filter((file) => file.relPath !== 'glossary/README.md');
    files.push(
      homepage(
        [
          { slug: 'fundamentals', count: '2' },
          { slug: 'dynamics', count: '1' },
        ],
        undefined,
      ),
    );

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]).toMatchObject({
      kind: 'missing-total',
      file: 'glossary/README.md',
    });
  });

  it('报出缺少索引页的分类', () => {
    const files = alignedFiles().filter(
      (file) => file.relPath !== 'glossary/fundamentals/README.md',
    );

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]).toMatchObject({
      kind: 'missing-index',
      file: 'glossary/fundamentals/README.md',
      category: 'fundamentals',
    });
  });

  it('报出词条缺少 permalink', () => {
    const files = alignedFiles().filter((file) => file.relPath !== 'glossary/dynamics/crtbp.md');
    files.push(entry('glossary/dynamics/crtbp.md', null));

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings.map((f) => f.kind)).toContain('missing-permalink');
    expect(result.findings.some((f) => f.file === 'glossary/dynamics/crtbp.md')).toBe(true);
  });

  it('子分类按路径前缀分别比对，首页按分类汇总', () => {
    const categories = [
      { slug: 'orbits', parentSlug: null },
      { slug: 'orbits/halo', parentSlug: 'orbits' },
    ];
    const files = [
      entry('glossary/orbits/dro.md', '/glossary/orbits/dro/'),
      entry('glossary/orbits/halo/nrho.md', '/glossary/orbits/halo/nrho/'),
      indexPage('orbits', ['/glossary/orbits/dro/']),
      indexPage('orbits/halo', ['/glossary/orbits/halo/nrho/']),
      homepage([{ slug: 'orbits', count: '2' }], 2),
    ];

    const result = scanGlossaryIndex(files, categories);
    expect(result.findings).toEqual([]);
    expect(result.categoryCount).toBe(2);
    expect(result.entryCount).toBe(2);
  });

  it('父分类索引链接子分类词条时不计入父分类比对', () => {
    const categories = [
      { slug: 'orbits', parentSlug: null },
      { slug: 'orbits/halo', parentSlug: 'orbits' },
    ];
    const files = [
      entry('glossary/orbits/dro.md', '/glossary/orbits/dro/'),
      entry('glossary/orbits/halo/nrho.md', '/glossary/orbits/halo/nrho/'),
      indexPage('orbits', ['/glossary/orbits/dro/', '/glossary/orbits/halo/nrho/']),
      indexPage('orbits/halo', ['/glossary/orbits/halo/nrho/']),
      homepage([{ slug: 'orbits', count: '2' }], 2),
    ];

    const result = scanGlossaryIndex(files, categories);
    expect(result.findings).toEqual([]);
  });

  it('父分类索引链接子分类索引页时不计入比对', () => {
    const categories = [
      { slug: 'orbits', parentSlug: null },
      { slug: 'orbits/halo', parentSlug: 'orbits' },
    ];
    const files = [
      entry('glossary/orbits/dro.md', '/glossary/orbits/dro/'),
      entry('glossary/orbits/halo/nrho.md', '/glossary/orbits/halo/nrho/'),
      indexPage('orbits', ['/glossary/orbits/dro/', '/glossary/orbits/halo/']),
      indexPage('orbits/halo', ['/glossary/orbits/halo/nrho/']),
      homepage([{ slug: 'orbits', count: '2' }], 2),
    ];

    const result = scanGlossaryIndex(files, categories);
    expect(result.findings).toEqual([]);
  });

  it('跳过磁盘上没有内容的分类', () => {
    const categories = [...topLevelCategories, { slug: 'doctrine', parentSlug: null }];
    const result = scanGlossaryIndex(alignedFiles(), categories);
    expect(result.findings).toEqual([]);
    expect(result.categoryCount).toBe(2);
  });

  it('忽略不以 /glossary/<分类>/ 开头的链接', () => {
    const files = alignedFiles().filter((file) => file.relPath !== 'glossary/dynamics/README.md');
    files.push({
      absPath: '/web/glossary/dynamics/README.md',
      relPath: 'glossary/dynamics/README.md',
      content:
        '---\ntitle: dynamics\n---\n\n- [词条](/glossary/dynamics/crtbp/)\n- [外部](https://example.com/glossary/dynamics/)\n- [其他分类](/glossary/orbits/dro/)\n',
    });

    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings).toEqual([]);
  });

  it('校验英文词条的索引页与首页计数', () => {
    const enEntry = (relPath: string, permalink: string): MarkdownFile => ({
      absPath: `/web/en/${relPath}`,
      relPath: `en/${relPath}`,
      content: `---\ntitle: Entry\npermalink: ${permalink}\n---\n\n# Entry\n`,
    });
    const enFiles = (count: string, total: string): MarkdownFile[] => [
      enEntry('glossary/fundamentals/stm.md', '/en/glossary/fundamentals/stm/'),
      {
        absPath: '/web/en/glossary/fundamentals/README.md',
        relPath: 'en/glossary/fundamentals/README.md',
        content:
          '---\npermalink: /en/glossary/fundamentals/\n---\n\n- [STM](/en/glossary/fundamentals/stm/)\n',
      },
      {
        absPath: '/web/en/glossary/README.md',
        relPath: 'en/glossary/README.md',
        content: `---\npermalink: /en/glossary/\n---\n\n| Category | Entries |\n| :--- | ---: |\n| [Fundamentals](/en/glossary/fundamentals/) | ${count} |\n\nThe 1 category above contains ${total} entries in total.\n`,
      },
    ];

    expect(scanGlossaryIndex(enFiles('1', '1'), topLevelCategories).findings).toEqual([]);
    const findings = scanGlossaryIndex(enFiles('2', '2'), topLevelCategories).findings;
    expect(findings.map((f) => f.kind).sort()).toEqual(['count-mismatch', 'total-mismatch']);
  });

  it('报出英文分类缺少索引页', () => {
    const files: MarkdownFile[] = [
      {
        absPath: '/web/en/glossary/fundamentals/stm.md',
        relPath: 'en/glossary/fundamentals/stm.md',
        content: '---\npermalink: /en/glossary/fundamentals/stm/\n---\nBody\n',
      },
    ];
    const result = scanGlossaryIndex(files, topLevelCategories);
    expect(result.findings.some((f) => f.kind === 'missing-index')).toBe(true);
    expect(result.findings.some((f) => f.kind === 'missing-homepage')).toBe(true);
  });

  it('当前仓库的词条与索引页一致', () => {
    const result = scanGlossaryIndex(walkSiteMarkdown(webRoot));
    expect(result.findings).toEqual([]);
    expect(result.entryCount).toBeGreaterThan(700);
  });
});
