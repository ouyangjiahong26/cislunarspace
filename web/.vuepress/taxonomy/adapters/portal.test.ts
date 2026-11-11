import { describe, expect, it } from 'vitest';
import { buildPortalIndex } from './portal';
import { createTaxonomyModule } from '../module';
import type { TaxonomyNode } from '../types';

const fixtureNodes: TaxonomyNode[] = [
  {
    id: 'portal',
    kind: 'group',
    label: '内部工作台',
    path: null,
    order: 0,
    parentId: null,
  },
  {
    id: 'portal/workbench',
    kind: 'group',
    label: '常用工作台',
    path: null,
    order: 20,
    parentId: 'portal',
  },
  {
    id: 'portal/workbench/default',
    kind: 'page',
    label: '默认入口',
    path: '/default/',
    order: 20,
    parentId: 'portal/workbench',
  },
  {
    id: 'portal/workbench/mineru',
    kind: 'external-link',
    label: 'MinerU 文库',
    path: null,
    order: 10,
    parentId: 'portal/workbench',
    meta: { href: 'https://mineru.example/', description: '解析与整理论文' },
  },
  {
    id: 'portal/workbench/openair',
    kind: 'external-link',
    label: 'OpenAIR',
    path: null,
    order: 30,
    parentId: 'portal/workbench',
    meta: { href: 'https://openair.example/' },
  },
  {
    id: 'portal/knowledge',
    kind: 'group',
    label: '知识库',
    path: null,
    order: 10,
    parentId: 'portal',
  },
  {
    id: 'portal/knowledge/ai-chat',
    kind: 'page',
    label: 'AI 问答',
    path: '/ai-chat',
    order: 10,
    parentId: 'portal/knowledge',
  },
];

const fixtureModule = createTaxonomyModule(fixtureNodes);

describe('内部工作台适配器', () => {
  it('按同级顺序返回分组与入口', () => {
    const groups = buildPortalIndex(fixtureModule);

    expect(groups.map((group) => group.label)).toEqual(['知识库', '常用工作台']);
    expect(groups[1].items.map((item) => item.label)).toEqual([
      'MinerU 文库',
      '默认入口',
      'OpenAIR',
    ]);
  });

  it('把站内路径与外站链接归一为入口地址', () => {
    const groups = buildPortalIndex(fixtureModule);
    const workbench = groups.find((group) => group.label === '常用工作台')!;

    expect(workbench.items).toEqual([
      {
        label: 'MinerU 文库',
        description: '解析与整理论文',
        href: 'https://mineru.example/',
        target: '_blank',
      },
      {
        label: '默认入口',
        description: '',
        href: '/default/',
        target: '_blank',
      },
      {
        label: 'OpenAIR',
        description: '',
        href: 'https://openair.example/',
        target: '_blank',
      },
    ]);
  });

  it('拒绝直接挂在内部工作台根节点下的条目', () => {
    const module = createTaxonomyModule([
      {
        id: 'portal',
        kind: 'group',
        label: '内部工作台',
        path: null,
        order: 0,
        parentId: null,
      },
      {
        id: 'portal/openair',
        kind: 'external-link',
        label: 'OpenAIR',
        path: null,
        order: 10,
        parentId: 'portal',
        meta: { href: 'https://openair.example/' },
      },
    ]);

    expect(() => buildPortalIndex(module)).toThrow('内部工作台根节点下只能有分组');
  });

  it('拒绝在内部工作台分组下继续嵌套分组', () => {
    const module = createTaxonomyModule([
      {
        id: 'portal',
        kind: 'group',
        label: '内部工作台',
        path: null,
        order: 0,
        parentId: null,
      },
      {
        id: 'portal/workbench',
        kind: 'group',
        label: '常用工作台',
        path: null,
        order: 10,
        parentId: 'portal',
      },
      {
        id: 'portal/workbench/nested',
        kind: 'group',
        label: '嵌套分组',
        path: null,
        order: 10,
        parentId: 'portal/workbench',
      },
      {
        id: 'portal/workbench/nested/openair',
        kind: 'external-link',
        label: 'OpenAIR',
        path: null,
        order: 10,
        parentId: 'portal/workbench/nested',
        meta: { href: 'https://openair.example/' },
      },
    ]);

    expect(() => buildPortalIndex(module)).toThrow('内部工作台分组 "常用工作台" 下不能再嵌套分组');
  });
});
