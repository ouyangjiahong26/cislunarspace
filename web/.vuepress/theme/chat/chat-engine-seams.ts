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
import type { SiteLocale } from '../../utils/locale';

export interface ChatRequestOptions {
  /** 等待响应头的最长时间，不设则不额外超时，只响应调用方取消。 */
  timeoutMs?: number;
}

export interface ChatTransport {
  completeJson(
    endpoint: string,
    payload: Record<string, unknown>,
    signal: AbortSignal,
    options?: ChatRequestOptions,
  ): Promise<unknown>;
  completeStream(
    endpoint: string,
    payload: Record<string, unknown>,
    signal: AbortSignal,
    options?: ChatRequestOptions,
  ): Promise<ReadableStreamDefaultReader<Uint8Array> | null>;
}

/** 发送请求并在指定时限时，超时转成普通错误交给调用方回退，用户主动取消仍抛 AbortError。 */
async function fetchRequest(
  endpoint: string,
  payload: Record<string, unknown>,
  signal: AbortSignal,
  timeoutMs?: number,
): Promise<Response> {
  if (timeoutMs == null) {
    return fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });
  }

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
    completeJson: async (endpoint, payload, signal, options) => {
      const res = await fetchRequest(endpoint, payload, signal, options?.timeoutMs);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    },
    completeStream: async (endpoint, payload, signal, options) => {
      const res = await fetchRequest(endpoint, payload, signal, options?.timeoutMs);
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
  locale?: SiteLocale;
}
