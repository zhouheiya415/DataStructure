/// <reference lib="webworker" />
import runnerSource from './runner.py?raw';

const PYODIDE_VERSION = '0.27.7';
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

type WorkerRequest = {
  type: 'run';
  id: number;
  code: string;
  setup?: string;
  tests: { name: string; code: string }[];
  complexity: { name: string; code: string; maxMs: number }[];
};

type PyodideLike = {
  runPython: (code: string) => unknown;
  globals: { get: (name: string) => ((...args: unknown[]) => string) & { destroy: () => void } };
};

let pyodidePromise: Promise<PyodideLike> | null = null;

function getPyodide(): Promise<PyodideLike> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      const moduleUrl = `${PYODIDE_BASE}pyodide.mjs`;
      const mod = (await import(/* @vite-ignore */ moduleUrl)) as {
        loadPyodide: (options: { indexURL: string }) => Promise<PyodideLike>;
      };
      const py = await mod.loadPyodide({ indexURL: PYODIDE_BASE });
      py.runPython(runnerSource);
      return py;
    })();
  }
  return pyodidePromise;
}

const scope = self as DedicatedWorkerGlobalScope;

getPyodide()
  .then(() => {
    scope.postMessage({ type: 'ready' });
  })
  .catch((error: unknown) => {
    scope.postMessage({
      type: 'init-error',
      message: error instanceof Error ? error.message : String(error),
    });
  });

scope.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const message = event.data;
  if (!message || message.type !== 'run') return;

  const started = performance.now();
  try {
    const py = await getPyodide();
    const evaluate = py.globals.get('evaluate');
    const raw = evaluate(
      message.code,
      JSON.stringify(message.tests ?? []),
      message.setup ?? '',
      JSON.stringify(message.complexity ?? []),
    );
    evaluate.destroy();
    const parsed = JSON.parse(String(raw));
    scope.postMessage({
      type: 'result',
      id: message.id,
      result: { ...parsed, wallMs: Math.round(performance.now() - started) },
    });
  } catch (error) {
    scope.postMessage({
      type: 'worker-error',
      id: message.id,
      message: error instanceof Error ? error.message : String(error),
    });
  }
};
