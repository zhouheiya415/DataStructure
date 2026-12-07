import { useCallback, useEffect, useRef, useState } from 'react';
import type { RunResult } from '../../data/types';

export type RuntimeStatus = 'loading' | 'ready' | 'error';

interface PendingRequest {
  resolve: (result: RunResult) => void;
  reject: (error: Error) => void;
  timer: number;
}

const RUN_TIMEOUT_MS = 12_000;

export function usePythonRunner() {
  const [status, setStatus] = useState<RuntimeStatus>('loading');
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const pendingRef = useRef<Map<number, PendingRequest>>(new Map());
  const nextIdRef = useRef(1);

  const rejectAll = useCallback((message: string) => {
    for (const pending of pendingRef.current.values()) {
      window.clearTimeout(pending.timer);
      pending.reject(new Error(message));
    }
    pendingRef.current.clear();
  }, []);

  const start = useCallback(() => {
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
    rejectAll('Python 运行时已重启');
    setStatus('loading');
    setRuntimeError(null);

    try {
      const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
      workerRef.current = worker;

      worker.onmessage = (
        event: MessageEvent<
          | { type: 'ready' }
          | { type: 'init-error'; message: string }
          | { type: 'result'; id: number; result: RunResult & { wallMs: number } }
          | { type: 'worker-error'; id: number; message: string }
        >,
      ) => {
        const message = event.data;
        if (workerRef.current !== worker) return;

        if (message.type === 'ready') {
          setStatus('ready');
          setRuntimeError(null);
          return;
        }

        if (message.type === 'init-error') {
          setStatus('error');
          setRuntimeError(message.message);
          rejectAll('Python 运行时加载失败');
          return;
        }

        if (message.type === 'result') {
          const pending = pendingRef.current.get(message.id);
          if (!pending) return;
          pendingRef.current.delete(message.id);
          window.clearTimeout(pending.timer);
          pending.resolve(message.result);
          return;
        }

        if (message.type === 'worker-error') {
          const pending = pendingRef.current.get(message.id);
          if (!pending) return;
          pendingRef.current.delete(message.id);
          window.clearTimeout(pending.timer);
          pending.reject(new Error(message.message));
        }
      };

      worker.onerror = (event) => {
        if (workerRef.current !== worker) return;
        setStatus('error');
        setRuntimeError(event.message || 'Worker 发生未知错误');
        rejectAll('Python 运行时异常');
      };
    } catch (error) {
      setStatus('error');
      setRuntimeError(error instanceof Error ? error.message : String(error));
    }
  }, [rejectAll]);

  useEffect(() => {
    start();
    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
        workerRef.current = null;
      }
      rejectAll('页面已关闭');
    };
  }, [start, rejectAll]);

  const run = useCallback(
    (
      code: string,
      tests: { name: string; code: string }[],
      setup = '',
      complexity: { name: string; code: string; maxMs: number }[] = [],
    ) =>
      new Promise<RunResult>((resolve, reject) => {
        const worker = workerRef.current;
        if (!worker || status !== 'ready') {
          reject(new Error('Python 运行时尚未就绪'));
          return;
        }

        const id = nextIdRef.current++;
        const timer = window.setTimeout(() => {
          pendingRef.current.delete(id);
          if (workerRef.current === worker) {
            worker.terminate();
            workerRef.current = null;
          }
          rejectAll('运行超时，运行时已停止');
          setStatus('error');
          setRuntimeError('运行超时（超过 12 秒），可能写了一个无限循环。运行时已停止，请检查代码后重启。');
          reject(new Error('运行超时'));
        }, RUN_TIMEOUT_MS);

        pendingRef.current.set(id, { resolve, reject, timer });
        worker.postMessage({ type: 'run', id, code, setup, tests, complexity });
      }),
    [status, rejectAll],
  );

  const restart = useCallback(() => {
    start();
  }, [start]);

  return { status, runtimeError, run, restart };
}
