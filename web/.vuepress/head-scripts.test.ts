import { Window } from 'happy-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildHeadScripts } from './head-scripts';

function clarityCode(clarityId?: string): string {
  if (clarityId === undefined) {
    delete process.env.CLARITY_ID;
  } else {
    process.env.CLARITY_ID = clarityId;
  }
  const script = buildHeadScripts().find(([, , code]) => code.includes('clarity.ms/tag/'));
  if (!script) throw new Error('Clarity script not found');
  return script[2];
}

type TestWindow = Window & { requestIdleCallback?: (callback: () => void) => number };

function runClarityScript(code: string, { withIdleCallback = true } = {}) {
  const browser = new Window({ settings: { disableJavaScriptFileLoading: true } }) as TestWindow;
  const idleCallbacks: Array<() => void> = [];
  if (withIdleCallback) {
    browser.requestIdleCallback = (callback) => idleCallbacks.push(callback);
  }
  // 真实页面里的内联脚本本身就是第一个 script 元素，插入位置依赖它存在
  browser.document.head.appendChild(browser.document.createElement('script'));
  vi.useFakeTimers();
  new Function('window', 'document', 'setTimeout', code)(browser, browser.document, setTimeout);
  browser.dispatchEvent(new browser.Event('load'));
  if (withIdleCallback) {
    idleCallbacks.forEach((callback) => callback());
  } else {
    vi.runAllTimers();
  }
  vi.useRealTimers();
  const script = browser.document.head.querySelector('script[src^="https://www.clarity.ms/tag/"]');
  const result = script
    ? {
        src: script.getAttribute('src'),
        async: (script as unknown as { async: boolean }).async,
        fetchPriority: (script as unknown as { fetchPriority: string }).fetchPriority,
      }
    : null;
  browser.close();
  return result;
}

afterEach(() => {
  delete process.env.CLARITY_ID;
  vi.useRealTimers();
});

describe('head scripts', () => {
  it('injects Clarity after load with the built-in project id', () => {
    expect(runClarityScript(clarityCode())).toEqual({
      src: 'https://www.clarity.ms/tag/zwje03lzr9',
      async: true,
      fetchPriority: 'low',
    });
  });

  it('uses CLARITY_ID when it is set', () => {
    expect(runClarityScript(clarityCode('customid123'))?.src).toBe(
      'https://www.clarity.ms/tag/customid123',
    );
  });

  it('falls back to setTimeout when requestIdleCallback is unavailable', () => {
    expect(runClarityScript(clarityCode(), { withIdleCallback: false })?.src).toBe(
      'https://www.clarity.ms/tag/zwje03lzr9',
    );
  });

  it('omits Clarity when CLARITY_ID is empty', () => {
    process.env.CLARITY_ID = '';
    const hasClarity = buildHeadScripts().some(([, , code]) => code.includes('clarity.ms/tag/'));

    expect(hasClarity).toBe(false);
  });
});
