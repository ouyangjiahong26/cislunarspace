import { describe, it, expect } from 'vitest';
import {
  buildAnswerRulesBlock,
  buildAnswerSystemWithRetrieved,
  buildRouterSystemPrompt,
  buildRouterUserMessage,
  buildSystemPrompt,
} from './chat-prompts';

describe('buildAnswerRulesBlock', () => {
  it('returns Chinese rules with the writing requirements', () => {
    const result = buildAnswerRulesBlock();
    expect(result).toContain('地月空间入门指南');
    expect(result).toContain('中文');
    expect(result).toContain('弯引号');
    expect(result).toContain('不堆砌细节');
    expect(result).not.toContain('「');
    expect(result).not.toContain('」');
  });
});

describe('buildSystemPrompt', () => {
  it('embeds rules and site index', () => {
    const rules = 'RULES';
    const index = '- /foo: Foo';
    const result = buildSystemPrompt(rules, index);
    expect(result).toContain(rules);
    expect(result).toContain('站点索引');
    expect(result).toContain(index);
  });
});

describe('buildAnswerSystemWithRetrieved', () => {
  it('includes excerpts and index', () => {
    const result = buildAnswerSystemWithRetrieved('rules', 'excerpt', 'index');
    expect(result).toContain('rules');
    expect(result).toContain('本站节选');
    expect(result).toContain('excerpt');
    expect(result).toContain('站点索引');
    expect(result).toContain('index');
  });
});

describe('buildRouterSystemPrompt', () => {
  it('mentions maxPaths', () => {
    const result = buildRouterSystemPrompt(5);
    expect(result).toContain('3～5');
    expect(result).toContain('JSON 对象');
  });
});

describe('English prompts', () => {
  it('builds English answer and router prompts without Chinese instructions', () => {
    const rules = buildAnswerRulesBlock('en');
    expect(rules).toContain('English');
    expect(rules).not.toContain('中文');
    expect(buildSystemPrompt(rules, 'INDEX', 'en')).toContain('Site index');
    expect(buildAnswerSystemWithRetrieved(rules, 'EXCERPT', 'INDEX', 'en')).toContain(
      'Excerpts from this site',
    );
    const routerPrompt = buildRouterSystemPrompt(5, 'en');
    expect(routerPrompt).toContain('site map');
    expect(routerPrompt).toContain('JSON');
    expect(routerPrompt).not.toContain('站点');
    const user = buildRouterUserMessage(
      [{ role: 'user', content: 'hi' }],
      'question',
      { path: '/en/glossary/orbits/halo-orbit/', title: 'Halo Orbit' },
      'en',
    );
    expect(user).toContain('Currently reading');
    expect(user).toContain('Halo Orbit');
    expect(user).toContain('Current question:');
    expect(user).not.toContain('当前用户问题');
  });
});

describe('buildRouterUserMessage', () => {
  it('includes current question', () => {
    const result = buildRouterUserMessage([], '问题');
    expect(result).toContain('当前用户问题：');
    expect(result).toContain('问题');
  });

  it('includes condensed history with long messages truncated', () => {
    const history = [
      { role: 'user', content: 'a'.repeat(600) },
      { role: 'assistant', content: 'short' },
    ];
    const result = buildRouterUserMessage(history, 'q');
    expect(result).toContain('近期对话摘要');
    expect(result).toContain('a'.repeat(500) + '…');
    expect(result).toContain('short');
  });

  it('keeps only the last 6 messages', () => {
    const history = Array.from({ length: 10 }, (_, i) => ({
      role: 'user',
      content: `msg${i}`,
    }));
    const result = buildRouterUserMessage(history, 'q');
    expect(result).toContain('msg9');
    expect(result).toContain('msg4');
    expect(result).not.toContain('msg3');
  });

  it('prepends the reading context when provided', () => {
    const result = buildRouterUserMessage([], '这个公式什么意思', {
      path: '/glossary/orbits/halo-orbit/',
      title: '晕轨道',
    });
    expect(result).toContain('用户当前正在阅读：《晕轨道》（/glossary/orbits/halo-orbit/）');
    expect(result).toContain('优先指该页面');
    expect(result).toContain('当前用户问题：');
    expect(result).toContain('这个公式什么意思');
  });

  it('omits the reading context block when absent', () => {
    const result = buildRouterUserMessage([], '问题');
    expect(result).not.toContain('正在阅读');
  });
});
