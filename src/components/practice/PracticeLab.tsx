import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Eye,
  FileCode2,
  Gauge,
  Lightbulb,
  ListChecks,
  Loader2,
  Play,
  RefreshCw,
  RotateCcw,
  Terminal,
  X,
} from 'lucide-react';
import type { Chapter, Exercise, RunResult } from '../../data/types';
import { useProgress } from '../../lib/progress';
import { cn } from '../../lib/utils';
import { useExerciseCode } from '../../lib/exercise-code';
import { usePythonRunner } from '../../lib/python/usePythonRunner';
import { CodeEditor } from './CodeEditor';
import { CodeBlock } from '../ui/CodeBlock';
import { InlineText } from '../ui/InlineText';
import { DifficultyBadge, ProgressBar } from '../ui/ProgressBar';

type ResultState = { kind: 'run' | 'test'; result: RunResult } | null;
type ResultView = 'tests' | 'complexity' | 'output';

export function PracticeLab({
  chapter,
  exerciseIndex,
  onNavigateExercise,
}: {
  chapter: Chapter;
  exerciseIndex: number | null;
  onNavigateExercise: (index: number) => void;
}) {
  const progress = useProgress();
  const firstIncomplete = chapter.exercises.findIndex(
    (exercise) => !progress.isComplete(exercise.id),
  );
  const initialFallback = useRef<number | null>(null);
  if (initialFallback.current === null) {
    initialFallback.current = firstIncomplete >= 0 ? firstIncomplete : 0;
  }
  const fallback = initialFallback.current;
  const activeIndex = Math.min(
    Math.max(exerciseIndex ?? fallback, 0),
    chapter.exercises.length - 1,
  );
  const exercise = chapter.exercises[activeIndex];
  const runner = usePythonRunner();

  return (
    <div>
      <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {chapter.exercises.map((item, index) => {
          const done = progress.isComplete(item.id);
          const active = index === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateExercise(index)}
              className={cn(
                'group relative overflow-hidden rounded-xl border px-3 py-3 text-left transition-all',
                active
                  ? 'border-[color:var(--accent)]/40 bg-white/[0.055]'
                  : 'border-white/[0.075] bg-white/[0.025] hover:border-white/[0.15] hover:bg-white/[0.04]',
              )}
              aria-current={active ? 'step' : undefined}
            >
              {active && (
                <span
                  className="absolute inset-x-0 top-0 h-[2px]"
                  style={{ background: 'var(--accent)' }}
                />
              )}
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono text-[9px] tracking-[0.14em]"
                  style={{ color: active ? 'var(--accent)' : 'var(--text-3)' }}
                >
                  第 {index + 1} 题
                </span>
                {done ? (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-mint/15 text-mint">
                    <Check size={10} strokeWidth={3} />
                  </span>
                ) : (
                  <DifficultyBadge difficulty={item.difficulty} />
                )}
              </div>
              <div className="mt-1.5 truncate text-[12.5px] font-medium text-mist-200 group-hover:text-mist-100">
                {item.title}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mb-4 flex items-center gap-3">
        <ProgressBar
          value={progress.completedIn(chapter.exercises.map((exercise) => exercise.id))}
          total={chapter.exercises.length}
          height={3}
          className="max-w-[180px]"
        />
        <span className="font-mono text-[10px] text-mist-500">
          {progress.completedIn(chapter.exercises.map((exercise) => exercise.id))} /{' '}
          {chapter.exercises.length} 完成
        </span>
      </div>

      <ExerciseWorkspace
        key={exercise.id}
        chapter={chapter}
        exercise={exercise}
        exerciseIndex={activeIndex}
        onNavigateExercise={onNavigateExercise}
        runner={runner}
      />
    </div>
  );
}

type Runner = ReturnType<typeof usePythonRunner>;

function ExerciseWorkspace({
  chapter,
  exercise,
  exerciseIndex,
  onNavigateExercise,
  runner,
}: {
  chapter: Chapter;
  exercise: Exercise;
  exerciseIndex: number;
  onNavigateExercise: (index: number) => void;
  runner: Runner;
}) {
  const progress = useProgress();
  const { code, setCode, reset, saved } = useExerciseCode(exercise);
  const [result, setResult] = useState<ResultState>(null);
  const [view, setView] = useState<ResultView>('tests');
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const aliveRef = useRef(true);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const execute = async (mode: 'run' | 'test') => {
    if (runner.status !== 'ready' || running) return;
    setRunning(true);
    setRunError(null);
    setResult(null);
    setView(mode === 'test' ? 'tests' : 'output');
    const complexityChecks = exercise.complexity?.checks ?? [];
    try {
      const next = await runner.run(
        code,
        mode === 'test' ? exercise.tests : [],
        exercise.testSetup ?? '',
        mode === 'test' ? complexityChecks : [],
      );
      if (!aliveRef.current) return;
      setResult({ kind: mode, result: next });
      if (mode === 'test') {
        const fullyPassed = next.ok && next.complexityOk;
        const complexityResults = next.complexity ?? [];
        progress.recordAttempt({
          exerciseId: exercise.id,
          chapterId: chapter.id,
          passed: fullyPassed,
          passedCount: next.tests.filter((test) => test.passed).length,
          totalCount: exercise.tests.length,
          createdAt: new Date().toISOString(),
          durationMs: next.durationMs,
          complexityPassed: complexityChecks.length > 0 ? next.complexityOk : undefined,
          complexityPassedCount: complexityResults.filter((check) => check.passed).length,
          complexityTotalCount: complexityChecks.length,
        });
        if (fullyPassed) {
          progress.markComplete(exercise.id);
          setView('tests');
        } else if (next.ok && !next.complexityOk) {
          setView('complexity');
        }
      }
    } catch (error) {
      if (!aliveRef.current) return;
      setRunError(error instanceof Error ? error.message : String(error));
    } finally {
      if (aliveRef.current) setRunning(false);
    }
  };

  const loadSolution = () => {
    if (window.confirm('将参考答案载入编辑器会覆盖当前代码，确定继续吗？')) {
      setCode(exercise.solution);
    }
  };

  const prev = exerciseIndex > 0 ? chapter.exercises[exerciseIndex - 1] : null;
  const next =
    exerciseIndex < chapter.exercises.length - 1
      ? chapter.exercises[exerciseIndex + 1]
      : null;
  const completed = progress.isComplete(exercise.id);

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
      <article className="panel h-fit p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className="font-mono text-[10px] tracking-[0.14em]"
              style={{ color: 'var(--accent)' }}
            >
              第 {exerciseIndex + 1} 题
            </span>
            <span className="h-3 w-px bg-white/10" />
            <DifficultyBadge difficulty={exercise.difficulty} />
          </div>
          {completed && (
            <span className="flex items-center gap-1.5 rounded-full border border-mint/20 bg-mint/[0.07] px-2.5 py-1 font-mono text-[9px] text-mint">
              <Check size={10} strokeWidth={3} />
              已通过
            </span>
          )}
        </div>

        <h2 className="mt-3 text-[24px] font-semibold tracking-[-0.03em] text-mist-50">
          {exercise.title}
        </h2>
        <button
          type="button"
          onClick={() =>
            document
              .getElementById('exercise-editor')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
          className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-white/[0.09] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[9.5px] text-mist-400 transition-colors hover:border-white/[0.16] hover:text-mist-200 xl:hidden"
        >
          <Code2 size={11} />
          跳到代码编辑器
          <ArrowDown size={10} />
        </button>
        <p className="mt-2.5 text-[14px] leading-[1.9] text-mist-300">
          <InlineText text={exercise.prompt} />
        </p>

        <div className="mt-5">
          <div className="eyebrow mb-2">函数签名</div>
          <CodeBlock code={exercise.signature} caption="signature" compact showCopy={false} />
        </div>

        {exercise.points && (
          <div className="mt-5">
            <div className="eyebrow mb-2.5">思路提示</div>
            <ul className="space-y-2">
              {exercise.points.map((point) => (
                <li key={point} className="flex gap-2 text-[12.5px] leading-[1.75] text-mist-400">
                  <span className="mt-[3px] flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                    <Check size={8} className="text-mist-400" />
                  </span>
                  <span>
                    <InlineText text={point} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5">
          <div className="eyebrow mb-2.5">示例</div>
          <div className="space-y-2">
            {exercise.examples.map((example, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/[0.07] bg-black/20 p-3"
              >
                <div className="grid gap-1.5 font-mono text-[10.5px] leading-relaxed">
                  <div className="flex gap-2">
                    <span className="w-10 shrink-0 text-mist-500">输入</span>
                    <span className="break-all text-mist-200">{example.input}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-10 shrink-0 text-mist-500">输出</span>
                    <span className="break-all" style={{ color: 'var(--accent)' }}>
                      {example.output}
                    </span>
                  </div>
                </div>
                {example.explain && (
                  <div className="mt-2 border-t border-white/[0.055] pt-2 text-[10.5px] leading-relaxed text-mist-500">
                    {example.explain}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {exercise.constraints && (
          <div className="mt-5">
            <div className="eyebrow mb-2">约束</div>
            <div className="flex flex-wrap gap-1.5">
              {exercise.constraints.map((constraint) => (
                <span key={constraint} className="chip">
                  {constraint}
                </span>
              ))}
            </div>
          </div>
        )}

        {exercise.complexity && (
          <div className="mt-5">
            <div className="eyebrow mb-2">复杂度要求</div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip chip-accent">
                  <Gauge size={9} />
                  {exercise.complexity.label}
                </span>
                <span className="text-[10.5px] leading-relaxed text-mist-500">
                  {exercise.complexity.note ?? '使用大规模输入检查运行时间，超过预算会判定为未通过。'}
                </span>
              </div>
              <div className="mt-1.5 font-mono text-[8.5px] text-mist-600">
                {exercise.complexity.checks.length} 项耗时检查
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 space-y-2 border-t border-white/[0.07] pt-5">
          <button
            type="button"
            onClick={() => setShowHints((value) => !value)}
            className="flex w-full items-center justify-between rounded-lg px-1 py-1.5 text-left text-[12px] text-mist-300 transition-colors hover:text-mist-100"
            aria-expanded={showHints}
          >
            <span className="flex items-center gap-2">
              <Lightbulb size={14} className="text-amber" />
              提示（{exercise.hints.length}）
            </span>
            {showHints ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
          {showHints && (
            <ol className="animate-fade-in space-y-2.5 rounded-xl border border-amber/15 bg-amber/[0.04] p-3.5">
              {exercise.hints.map((hint, index) => (
                <li key={index} className="flex gap-2.5 text-[12px] leading-[1.8] text-mist-300">
                  <span className="font-mono text-[10px] text-amber/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{hint}</span>
                </li>
              ))}
            </ol>
          )}

          <button
            type="button"
            onClick={() => setShowSolution((value) => !value)}
            className="flex w-full items-center justify-between rounded-lg px-1 py-1.5 text-left text-[12px] text-mist-300 transition-colors hover:text-mist-100"
            aria-expanded={showSolution}
          >
            <span className="flex items-center gap-2">
              <Eye size={14} className="text-mist-400" />
              参考答案
            </span>
            {showSolution ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
          {showSolution && (
            <div className="animate-fade-in space-y-2.5">
              <div className="flex items-start gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-[10.5px] leading-relaxed text-mist-500">
                <AlertTriangle size={12} className="mt-0.5 shrink-0 text-amber/70" />
                建议先独立完成后，再看参考实现。
              </div>
              <CodeBlock code={exercise.solution} caption="reference.py" />
              {exercise.solutionNote && (
                <p className="px-1 text-[11px] leading-[1.75] text-mist-500">
                  {exercise.solutionNote}
                </p>
              )}
              <button type="button" onClick={loadSolution} className="btn btn-secondary btn-sm">
                载入到编辑器
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-4">
          <button
            type="button"
            disabled={!prev}
            onClick={() => prev && onNavigateExercise(exerciseIndex - 1)}
            className="btn btn-ghost btn-sm"
          >
            <ArrowLeft size={13} />
            上一题
          </button>
          {next ? (
            <button
              type="button"
              onClick={() => onNavigateExercise(exerciseIndex + 1)}
              className="btn btn-secondary btn-sm"
            >
              下一题
              <ArrowRight size={13} />
            </button>
          ) : (
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-mist-600">
              本章完成
            </span>
          )}
        </div>
      </article>

      <div id="exercise-editor" className="panel scroll-mt-20 overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.07] bg-white/[0.018] px-3 py-2.5">
          <div className="flex items-center gap-2 rounded-t-md border-b border-mint/40 px-2 py-1">
            <FileCode2 size={12} className="text-mint/80" />
            <span className="font-mono text-[10.5px] text-mist-200">solution.py</span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber/70" />
          </div>
          <span className="hidden items-center gap-1.5 font-mono text-[9px] text-mist-600 sm:flex">
            {saved ? (
              <>
                <Check size={10} /> 已保存
              </>
            ) : (
              <>
                <Loader2 size={10} className="animate-spin" /> 保存中
              </>
            )}
          </span>
          <div className="ml-auto flex items-center gap-2">
            <RuntimePill runner={runner} />
          </div>
        </div>

        <div className="h-[330px] sm:h-[360px]">
          <CodeEditor
            value={code}
            onChange={setCode}
            onRun={() => void execute('run')}
            onTest={() => void execute('test')}
            ariaLabel={`${exercise.title} 的代码编辑器`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.07] bg-white/[0.018] px-3 py-2.5">
          <button
            type="button"
            onClick={() => void execute('run')}
            disabled={runner.status !== 'ready' || running}
            className="btn btn-secondary btn-sm"
          >
            <Play size={12} />
            运行
            <span className="ml-1 hidden items-center gap-0.5 font-mono text-[8.5px] text-mist-500 sm:flex">
              <span className="kbd !h-4 !min-w-4 !text-[8px]">Ctrl</span>
              <span className="kbd !h-4 !min-w-4 !text-[8px]">↵</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => void execute('test')}
            disabled={runner.status !== 'ready' || running}
            className="btn btn-primary btn-sm"
          >
            {running ? <Loader2 size={12} className="animate-spin" /> : <ListChecks size={13} />}
            {running ? '执行中…' : `运行测试 · ${exercise.tests.length}`}
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('重置为初始代码？当前修改会丢失。')) reset();
            }}
            className="btn btn-ghost btn-sm ml-auto"
            title="重置代码"
          >
            <RotateCcw size={12} />
            <span className="hidden sm:inline">重置</span>
          </button>
        </div>

        <ResultPanel
          runner={runner}
          exercise={exercise}
          result={result}
          view={view}
          setView={setView}
          running={running}
          runError={runError}
          onRetry={() => void execute('test')}
          onRestartRuntime={runner.restart}
        />
      </div>
    </div>
  );
}

function RuntimePill({ runner }: { runner: Runner }) {
  if (runner.status === 'ready') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/15 bg-mint/[0.05] px-2 py-1 font-mono text-[9px] text-mint/80">
        <span className="h-1.5 w-1.5 rounded-full bg-mint" />
        Python 就绪
      </span>
    );
  }
  if (runner.status === 'loading') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/15 bg-amber/[0.05] px-2 py-1 font-mono text-[9px] text-amber/80">
        <Loader2 size={9} className="animate-spin" />
        加载 Python…
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-rose/20 bg-rose/[0.06] px-2 py-1 font-mono text-[9px] text-rose">
      <AlertTriangle size={9} />
      运行环境异常
    </span>
  );
}

function ResultPanel({
  runner,
  exercise,
  result,
  view,
  setView,
  running,
  runError,
  onRetry,
  onRestartRuntime,
}: {
  runner: Runner;
  exercise: Exercise;
  result: ResultState;
  view: ResultView;
  setView: (view: ResultView) => void;
  running: boolean;
  runError: string | null;
  onRetry: () => void;
  onRestartRuntime: () => void;
}) {
  if (runner.status === 'loading') {
    return (
      <div className="border-t border-white/[0.07] px-4 py-5">
        <div className="flex items-start gap-3">
          <Loader2 size={16} className="mt-0.5 animate-spin text-amber" />
          <div>
            <div className="text-[12px] font-medium text-mist-200">正在启动 Python 运行时</div>
            <p className="mt-1 text-[11px] leading-relaxed text-mist-500">
              首次加载大约需要 5–15 秒，之后会保持就绪。运行时完全在你的浏览器里执行，代码不会上传到服务器。
            </p>
            <div className="mt-3 h-1 w-44 overflow-hidden rounded-full bg-white/[0.06]">
              <div className="h-full w-1/2 animate-pulse rounded-full bg-amber/60" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (runner.status === 'error') {
    const isTimeout = (runner.runtimeError ?? '').includes('超时');
    return (
      <div className="border-t border-rose/15 bg-rose/[0.03] px-4 py-5">
        <div className="flex items-start gap-3">
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-rose" />
          <div className="min-w-0">
            <div className="text-[12px] font-medium text-rose">
              {isTimeout ? 'Python 运行时已停止' : 'Python 运行时启动失败'}
            </div>
            <p className="mt-1 break-words text-[11px] leading-relaxed text-mist-400">
              {runner.runtimeError ?? '请检查网络连接后重试。Pyodide 需要从 CDN 加载 WebAssembly。'}
            </p>
            <button type="button" onClick={onRestartRuntime} className="btn btn-secondary btn-sm mt-3">
              <RefreshCw size={12} />
              {isTimeout ? '重新启动运行时' : '重试加载'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (running) {
    return (
      <div className="border-t border-white/[0.07] px-4 py-6">
        <div className="flex items-center gap-2.5 text-[12px] text-mist-300">
          <Loader2 size={15} className="animate-spin text-mint" />
          正在执行代码…
        </div>
        <p className="mt-1.5 pl-[26px] text-[10.5px] text-mist-500">
          如果写了死循环，执行会在 12 秒后自动停止。
        </p>
      </div>
    );
  }

  if (runError) {
    return (
      <div className="border-t border-amber/15 bg-amber/[0.03] px-4 py-4">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[11.5px] text-amber">
            <AlertTriangle size={13} />
            {runError}
          </span>
          <button type="button" onClick={onRetry} className="btn btn-ghost btn-sm">
            重试
          </button>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="border-t border-white/[0.07] px-4 py-5">
        <div className="flex items-start gap-3">
          <Terminal size={15} className="mt-0.5 text-mist-500" />
          <div>
            <div className="text-[11.5px] text-mist-300">
              写好代码后，点击<span className="mx-1 text-mist-100">运行测试</span>检查{' '}
              {exercise.tests.length} 条用例
              {exercise.complexity
                ? `和 ${exercise.complexity.checks.length} 项复杂度检查`
                : ''}
              。
            </div>
            <p className="mt-1 text-[10.5px] leading-relaxed text-mist-500">
              测试会在同一个命名空间里依次执行。全部通过后，这道题会自动记入进度。
            </p>
          </div>
        </div>
      </div>
    );
  }

  const { result: data, kind } = result;
  const passed = data.tests.filter((test) => test.passed).length;
  const hasTests = data.tests.length > 0;
  const hasOutput = data.stdout.trim().length > 0;
  const complexityResults = data.complexity ?? [];
  const hasComplexity = complexityResults.length > 0;
  const complexityPassed = complexityResults.filter((check) => check.passed).length;
  const fullyPassed = !data.error && data.ok && (data.complexityOk ?? true);

  return (
    <div className="border-t border-white/[0.07]">
      <div className="flex items-center gap-1 px-3 pt-2.5">
        <button
          type="button"
          onClick={() => setView('tests')}
          className={cn(
            'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-[10px] transition-colors',
            view === 'tests'
              ? 'bg-white/[0.06] text-mist-100'
              : 'text-mist-500 hover:text-mist-300',
          )}
        >
          <ListChecks size={11} />
          测试结果
          {hasTests && (
            <span className={passed === data.tests.length ? 'text-mint' : 'text-amber'}>
              {passed}/{data.tests.length}
            </span>
          )}
        </button>
        {hasComplexity && (
          <button
            type="button"
            onClick={() => setView('complexity')}
            className={cn(
              'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-[10px] transition-colors',
              view === 'complexity'
                ? 'bg-white/[0.06] text-mist-100'
                : 'text-mist-500 hover:text-mist-300',
            )}
          >
            <Gauge size={11} />
            复杂度
            <span
              className={
                complexityPassed === complexityResults.length ? 'text-mint' : 'text-amber'
              }
            >
              {complexityPassed}/{complexityResults.length}
            </span>
          </button>
        )}
        <button
          type="button"
          onClick={() => setView('output')}
          className={cn(
            'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-[10px] transition-colors',
            view === 'output'
              ? 'bg-white/[0.06] text-mist-100'
              : 'text-mist-500 hover:text-mist-300',
          )}
        >
          <Terminal size={11} />
          输出
          {hasOutput && <span className="h-1 w-1 rounded-full bg-mint" />}
        </button>
        <span className="ml-auto flex items-center gap-1 font-mono text-[9px] text-mist-600">
          <Clock size={9} />
          {Math.round(data.durationMs)} ms
        </span>
      </div>

      <div className="max-h-[300px] overflow-y-auto px-3 pb-3 pt-2">
        {view === 'tests' ? (
          <div className="space-y-2">
            {data.error && <GlobalError error={data.error} />}

            {fullyPassed && hasTests && (
              <div className="animate-pop flex items-center justify-between gap-3 rounded-lg border border-mint/20 bg-mint/[0.06] px-3 py-2.5">
                <div className="flex items-center gap-2 text-[12px] font-medium text-mint">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint text-[#06130d]">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  全部用例通过
                  {hasComplexity && (
                    <span className="font-normal text-mint/75">· 复杂度检查通过</span>
                  )}
                </div>
                <span className="font-mono text-[9px] text-mint/70">进度已更新</span>
              </div>
            )}

            {!data.error && data.ok && hasComplexity && !data.complexityOk && (
              <div className="flex items-start justify-between gap-3 rounded-lg border border-amber/20 bg-amber/[0.06] px-3 py-2.5">
                <div className="flex items-start gap-2">
                  <Gauge size={14} className="mt-0.5 shrink-0 text-amber" />
                  <div>
                    <div className="text-[12px] font-medium text-amber">
                      正确性通过，但复杂度检查未通过
                    </div>
                    <p className="mt-0.5 text-[10.5px] leading-relaxed text-mist-400">
                      这道题不会记为完成。切换到「复杂度」查看耗时，优化后重新运行测试。
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!data.error && !hasTests && (
              <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-3 text-[11px] text-mist-400">
                这次只运行了代码，没有执行测试。切换到「输出」查看打印结果，或点击「运行测试」。
              </div>
            )}

            {data.tests.length > 0 && (
              <ul className="space-y-1.5">
                {data.tests.map((test, index) => (
                  <li
                    key={index}
                    className={cn(
                      'rounded-lg border px-3 py-2',
                      test.passed
                        ? 'border-white/[0.06] bg-white/[0.018]'
                        : 'border-rose/20 bg-rose/[0.04]',
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                          test.passed ? 'bg-mint/15 text-mint' : 'bg-rose/15 text-rose',
                        )}
                      >
                        {test.passed ? <Check size={9} strokeWidth={3} /> : <X size={9} strokeWidth={3} />}
                      </span>
                      <span
                        className={cn(
                          'text-[11.5px]',
                          test.passed ? 'text-mist-300' : 'text-mist-100',
                        )}
                      >
                        {test.name}
                      </span>
                      <span className="ml-auto font-mono text-[9px] text-mist-600">
                        {test.durationMs !== undefined ? `${Math.max(0.1, test.durationMs).toFixed(1)} ms` : ''}
                      </span>
                    </div>
                    {!test.passed && test.message && (
                      <pre className="mt-1.5 ml-6 whitespace-pre-wrap break-words font-mono text-[10px] leading-[1.7] text-rose/85">
                        {test.message}
                      </pre>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {kind === 'run' && !hasTests && !data.error && hasOutput && (
              <pre className="whitespace-pre-wrap break-words rounded-lg border border-white/[0.06] bg-black/25 p-3 font-mono text-[10.5px] leading-[1.75] text-mist-300">
                {data.stdout}
              </pre>
            )}
          </div>
        ) : view === 'complexity' ? (
          <div className="space-y-2">
            <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip chip-accent">
                  <Gauge size={9} />
                  {exercise.complexity?.label ?? '未设置'}
                </span>
                <span className="text-[10px] text-mist-500">
                  基于大规模输入和耗时预算的近似检查
                </span>
              </div>
              {exercise.complexity?.note && (
                <p className="mt-1.5 text-[10px] leading-relaxed text-mist-500">
                  {exercise.complexity.note}
                </p>
              )}
            </div>

            {data.error && <GlobalError error={data.error} />}

            {complexityResults.length === 0 ? (
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.018] px-3 py-3 text-[11px] text-mist-500">
                这次只运行了代码，没有执行复杂度检查。点击「运行测试」会同时检查。
              </div>
            ) : (
              <ul className="space-y-1.5">
                {complexityResults.map((check, index) => (
                  <li
                    key={index}
                    className={cn(
                      'rounded-lg border px-3 py-2',
                      check.passed
                        ? 'border-white/[0.06] bg-white/[0.018]'
                        : 'border-amber/20 bg-amber/[0.04]',
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                          check.passed ? 'bg-mint/15 text-mint' : 'bg-amber/15 text-amber',
                        )}
                      >
                        {check.passed ? (
                          <Check size={9} strokeWidth={3} />
                        ) : (
                          <AlertTriangle size={9} />
                        )}
                      </span>
                      <span className="text-[11.5px] text-mist-200">{check.name}</span>
                      <span className="ml-auto font-mono text-[9px] text-mist-600">
                        {check.durationMs !== undefined
                          ? `${Math.round(check.durationMs)} ms`
                          : ''}
                        {check.budgetMs !== undefined
                          ? ` / 预算 ${Math.round(check.budgetMs)} ms`
                          : ''}
                      </span>
                    </div>
                    {!check.passed && check.message && (
                      <pre className="mt-1.5 ml-6 whitespace-pre-wrap break-words font-mono text-[10px] leading-[1.7] text-amber/90">
                        {check.message}
                      </pre>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <p className="px-1 text-[9px] leading-relaxed text-mist-600">
              复杂度检查通过大规模输入的运行时间判断，不是形式化的复杂度证明；不同设备耗时会有差异。
            </p>
          </div>
        ) : (
          <div>
            {hasOutput ? (
              <pre className="whitespace-pre-wrap break-words rounded-lg border border-white/[0.06] bg-black/25 p-3 font-mono text-[10.5px] leading-[1.75] text-mist-300">
                {data.stdout}
              </pre>
            ) : (
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.018] px-3 py-3 text-[11px] text-mist-500">
                没有输出。可以用 print() 打印中间结果来调试。
              </div>
            )}
            {data.error && <GlobalError error={data.error} />}
          </div>
        )}
      </div>
    </div>
  );
}

function GlobalError({ error }: { error: NonNullable<RunResult['error']> }) {
  return (
    <div className="rounded-lg border border-rose/20 bg-rose/[0.05] p-3">
      <div className="flex items-center gap-2 font-mono text-[10px] text-rose">
        <AlertTriangle size={11} />
        {error.type}
        {error.line ? <span className="text-rose/70">· 第 {error.line} 行</span> : null}
      </div>
      <pre className="mt-1.5 whitespace-pre-wrap break-words font-mono text-[10.5px] leading-[1.75] text-rose/85">
        {error.message}
      </pre>
      {error.stage === 'setup' && (
        <p className="mt-1.5 text-[10px] text-mist-500">测试辅助代码初始化失败，请检查是否改动了题目提供的类或函数定义。</p>
      )}
    </div>
  );
}
