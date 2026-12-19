import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { taxonomy } from '../taxonomy/index.ts';
import { parseFrontmatterAndBody } from '../utils/frontmatter-parser.ts';
import { walkSiteMarkdown } from '../utils/markdown-walker.ts';

function bodyLength(body: string): number {
  return body.replace(/\s+/g, '').length;
}

const webRoot = process.cwd();
const files = new Map(walkSiteMarkdown(webRoot).map((file) => [file.relPath, file]));

function bodyOf(relPath: string): string {
  const file = files.get(relPath);
  expect(file, `缺少文件 ${relPath}`).toBeDefined();
  const { body } = parseFrontmatterAndBody(file!.content);
  return body;
}

describe('稀疏栏目的首页入口与内容深度', () => {
  it('什么是地月空间卡片至少提供三个有实质内容的主题入口', () => {
    const entries = taxonomy
      .children('what-is-cislunarspace')
      .filter((node) => node.kind !== 'index' && node.path !== null);

    expect(entries.length).toBeGreaterThanOrEqual(3);
    for (const node of entries) {
      const route = node.path!.replace(/^\//, '').replace(/\/$/, '');
      const file = files.get(`${route}.md`) ?? files.get(`${route}/README.md`);
      expect(file, `缺少页面文件 ${route}`).toBeDefined();
      const { body } = parseFrontmatterAndBody(file!.content);
      expect(bodyLength(body), `${route} 正文过短`).toBeGreaterThanOrEqual(800);
    }
  });

  it('研究前沿的提纲页已扩写为与同级方向页相当的正文', () => {
    const outlinePages = [
      'research-frontiers/directions/ssa/README.md',
      'research-frontiers/directions/formation-flying/README.md',
      'research-frontiers/directions/security-governance/README.md',
      'research-frontiers/directions/security-governance/orbital-game/README.md',
      'research-frontiers/directions/security-governance/orbital-game/artemis.md',
      'research-frontiers/directions/radiation-environment.md',
    ];

    for (const relPath of outlinePages) {
      const body = bodyOf(relPath);
      expect(bodyLength(body), `${relPath} 正文仍为提纲级短页`).toBeGreaterThanOrEqual(1000);
      const sections = body.match(/^##\s+/gm) ?? [];
      expect(sections.length, `${relPath} 缺少正文分节`).toBeGreaterThanOrEqual(2);
    }
  });
});
