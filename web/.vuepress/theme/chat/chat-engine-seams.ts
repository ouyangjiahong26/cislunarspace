/**
 * Transport-level seams for the chat engine.
 *
 * Router, context-manager, and answer-engine live in their own modules.
 * This file holds the *transport* seam (the only thing that actually
 * touches the network) and the aggregated dependency type used by
 * ChatSession's constructor.
 */
import type { ChatAnswerEngine } from './chat-answer-engine';
import type { ChatContextManager } from './chat-context-manager';
import type { ChatRouter } from './chat-router';

export interface ChatTransport {
  completeJson(
    endpoint: string,
    payload: Record<string, unknown>,
    signal: AbortSignal,
  ): Promise<unknown>;
  completeStream(
    endpoint: string,
    payload: Record<string, unknown>,
    signal: AbortSignal,
  ): Promise<ReadableStreamDefaultReader<Uint8Array> | null>;
}

const REQUEST_TIMEOUT_MS = 30000;

/** 发送请求并在等待响应期间限时，超时转成普通错误交给调用方回退，用户主动取消仍抛 AbortError。 */
async function fetchWithTimeout(
  endpoint: string,
  payload: Record<string, unknown>,
  signal: AbortSignal,
  timeoutMs = REQUEST_TIMEOUT_MS,
): Promise<Response> {
  const controller = new AbortController();
  const abortFromCaller = () => controller.abort(signal.reason);
  if (signal.aborted) abortFromCaller();
  else signal.addEventListener('abort', abortFromCaller, { once: true });

  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timer);
    return res;
  } catch (err) {
    clearTimeout(timer);
    if (timedOut) {
      throw new Error(`请求超时（${Math.round(timeoutMs / 1000)} 秒）`, { cause: err });
    }
    throw err;
  }
}

/** Default fetch-backed transport. */
export function createFetchTransport(): ChatTransport {
  return {
    completeJson: async (endpoint, payload, signal) => {
      const res = await fetchWithTimeout(endpoint, payload, signal);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    },
    completeStream: async (endpoint, payload, signal) => {
      const res = await fetchWithTimeout(endpoint, payload, signal);
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
      return res.body?.getReader() ?? null;
    },
  };
}

/** Aggregated dependency bundle for ChatSession. Each piece is independently
 *  swappable. If any is omitted, ChatSession wires in the default. */
export interface ChatSessionDeps {
  router?: ChatRouter;
  answerEngine?: ChatAnswerEngine;
  transport?: ChatTransport;
  contextManager?: ChatContextManager;
}
