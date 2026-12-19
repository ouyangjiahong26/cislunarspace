import { afterEach, describe, expect, it, vi } from 'vitest';
import { createFetchTransport } from './chat-engine-seams';

function abortOnSignal(_input: string, init?: RequestInit) {
  return new Promise<Response>((_resolve, reject) => {
    const signal = init?.signal;
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
  });
}

describe('createFetchTransport', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('turns a timeout while waiting for headers into a normal error', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', vi.fn(abortOnSignal));
    const transport = createFetchTransport();

    const settled = transport
      .completeJson('/api/ai', {}, new AbortController().signal, { timeoutMs: 30000 })
      .catch((error: Error) => error);
    await vi.advanceTimersByTimeAsync(30000);
    const error = await settled;

    expect(error).toBeInstanceOf(Error);
    expect(error.name).not.toBe('AbortError');
    expect(error.message).toContain('请求超时');
  });

  it('does not add a timeout when options are omitted', async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn(abortOnSignal);
    vi.stubGlobal('fetch', fetchMock);
    const transport = createFetchTransport();

    void transport.completeJson('/api/ai', {}, new AbortController().signal);
    await vi.advanceTimersByTimeAsync(120000);

    const signal = fetchMock.mock.calls[0][1]?.signal as AbortSignal;
    expect(signal.aborted).toBe(false);
  });

  it('keeps a caller abort as AbortError', async () => {
    vi.stubGlobal('fetch', vi.fn(abortOnSignal));
    const transport = createFetchTransport();
    const controller = new AbortController();

    const settled = transport
      .completeJson('/api/ai', {}, controller.signal)
      .catch((error: Error) => error);
    controller.abort();
    const error = await settled;

    expect(error.name).toBe('AbortError');
  });
});
