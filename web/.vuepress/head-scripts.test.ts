import { afterEach, describe, expect, it, vi } from 'vitest';

async function loadHeadScripts(clarityId?: string) {
  vi.resetModules();
  if (clarityId === undefined) {
    delete process.env.CLARITY_ID;
  } else {
    process.env.CLARITY_ID = clarityId;
  }
  const { headScripts } = await import('./head-scripts');
  return headScripts;
}

function findClarityScript(headScripts: Awaited<ReturnType<typeof loadHeadScripts>>) {
  return headScripts.find(([, , code]) => code.includes('clarity.ms/tag/'));
}

afterEach(() => {
  delete process.env.CLARITY_ID;
});

describe('head scripts', () => {
  it('loads Clarity with the built-in project id by default', async () => {
    const script = findClarityScript(await loadHeadScripts());

    expect(script).toBeDefined();
    expect(script?.[2]).toContain('"zwje03lzr9"');
    expect(script?.[2]).toContain('addEventListener("load"');
    expect(script?.[2]).toContain('t.fetchPriority="low"');
  });

  it('uses CLARITY_ID when it is set', async () => {
    const script = findClarityScript(await loadHeadScripts('customid123'));

    expect(script?.[2]).toContain('"customid123"');
  });

  it('omits Clarity when CLARITY_ID is empty', async () => {
    expect(findClarityScript(await loadHeadScripts(''))).toBeUndefined();
  });
});
