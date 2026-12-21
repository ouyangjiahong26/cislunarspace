import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  formatDepthReport,
  parseArgs,
  scanGlossaryDepth,
  thinZhEntries,
} from './check-glossary-depth';
import type { MarkdownFile } from '../utils/markdown-walker';

function file(relPath: string, content: string): MarkdownFile {
  return { absPath: '/tmp/' + relPath, relPath, content };
}

describe('scanGlossaryDepth', () => {
  it('统计中文汉字数与英文单词数，剔除引用、链接目标、公式与标题行', () => {
    const result = scanGlossaryDepth([
      file(
        'glossary/orbits/a.md',
        '---\ntitle: 甲\n---\n\n# 甲\n\n## 定义\n\n平动点是两天体引力与离心力平衡的点\\cite{koon2000}，见[晕轨道](/glossary/orbits/halo/)。\n\n## 应用价值\n\n用于转移设计 $x^2+y^2$。\n',
      ),
      file(
        'en/glossary/orbits/a.md',
        '---\ntitle: A\n---\n\n# A\n\n## Definition\n\nA libration point balances gravity and centrifugal force \\cite{koon2000}, see [halo](/en/glossary/orbits/halo/).\n',
      ),
      file('glossary/orbits/README.md', '---\ntitle: 索引\n---\n\n# 索引\n'),
      file('background/README.md', '---\ntitle: 背景\n---\n\n# 背景\n'),
    ]);
    expect(result.entries.map((entry) => entry.file).sort()).toEqual([
      'en/glossary/orbits/a.md',
      'glossary/orbits/a.md',
    ]);
    const zh = result.entries.find((entry) => entry.locale === 'zh')!;
    const en = result.entries.find((entry) => entry.locale === 'en')!;
    expect(zh.locale).toBe('zh');
    expect(zh.length).toBe(27);
    expect(zh.sections).toBe(2);
    expect(en.locale).toBe('en');
    expect(en.length).toBe(10);
  });

  it('按篇幅升序排列并保留标题', () => {
    const result = scanGlossaryDepth([
      file(
        'glossary/orbits/long.md',
        '---\ntitle: 长词条\n---\n\n## 定义\n\n一二三四五六七八九十\n',
      ),
      file('glossary/orbits/short.md', '---\ntitle: 短词条\n---\n\n## 定义\n\n一二\n'),
    ]);
    expect(result.entries.map((entry) => entry.title)).toEqual(['短词条', '长词条']);
  });
});

describe('thinZhEntries', () => {
  const result = {
    thresholds: { zh: 150, en: 150 },
    entries: [
      { file: 'glossary/orbits/a.md', locale: 'zh' as const, title: '甲', length: 80, sections: 3 },
      {
        file: 'glossary/orbits/b.md',
        locale: 'zh' as const,
        title: '乙',
        length: 160,
        sections: 3,
      },
      {
        file: 'en/glossary/orbits/a.md',
        locale: 'en' as const,
        title: 'A',
        length: 20,
        sections: 3,
      },
    ],
  };

  it('阈值只筛中文词条，低于阈值才算', () => {
    expect(thinZhEntries(result, 150).map((entry) => entry.file)).toEqual(['glossary/orbits/a.md']);
    expect(thinZhEntries(result, 80)).toEqual([]);
    expect(thinZhEntries(result, 60)).toEqual([]);
  });
});

describe('parseArgs', () => {
  it('解析 --json、--help 与 --fail-under', () => {
    expect(parseArgs(['--json'])).toEqual({ json: true, help: false });
    expect(parseArgs(['--fail-under', '150'])).toEqual({
      json: false,
      help: false,
      failUnder: 150,
    });
    expect(parseArgs(['-h'])).toEqual({ json: false, help: true });
  });

  it('拒绝缺值、非正数与未知参数', () => {
    expect(() => parseArgs(['--fail-under', 'abc'])).toThrow();
    expect(() => parseArgs(['--fail-under', '0'])).toThrow();
    expect(() => parseArgs(['--fail-under'])).toThrow();
    expect(() => parseArgs(['--unknown'])).toThrow();
  });
});

describe('formatDepthReport', () => {
  it('列出低于阈值的词条及其文件路径', () => {
    const report = formatDepthReport({
      thresholds: { zh: 150, en: 150 },
      entries: [
        { file: 'glossary/orbits/short.md', locale: 'zh', title: '短', length: 12, sections: 3 },
        { file: 'glossary/orbits/long.md', locale: 'zh', title: '长', length: 400, sections: 4 },
        {
          file: 'en/glossary/orbits/short.md',
          locale: 'en',
          title: 'Short',
          length: 20,
          sections: 3,
        },
      ],
    });
    expect(report).toContain('中文词条');
    expect(report).toContain('| 12 | `web/glossary/orbits/short.md` | 3 |');
    expect(report).not.toContain('web/glossary/orbits/long.md');
    expect(report).toContain('| 20 | `web/en/glossary/orbits/short.md` | 3 |');
  });
});

describe('npm run check 接入深度阻断', () => {
  it('check 脚本以 --fail-under 150 运行深度审计，中文词条低于 150 字时检查失败', async () => {
    const pkg = JSON.parse(
      await fs.promises.readFile(path.join(__dirname, '..', '..', 'package.json'), 'utf8'),
    ) as { scripts: Record<string, string> };
    expect(pkg.scripts.check).toContain('check-glossary-depth.ts --fail-under 150');
  });
});
