import { useRef, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  Check,
  Download,
  History,
  ListChecks,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { chapters, totalExercises } from '../data/chapters';
import type { Chapter, Exercise } from '../data/types';
import { useProgress } from '../lib/progress';
import {
  applyRecordsBundle,
  buildRecordsBundle,
  clearAllRecords,
  downloadRecordsFile,
  parseRecordsFile,
} from '../lib/records';
import { accentHex } from '../lib/theme';
import { cn } from '../lib/utils';
import { ProgressBar } from '../components/ui/ProgressBar';

interface ExerciseLookup {
  chapter: Chapter;
  exercise: Exercise;
  index: number;
}

const EXERCISE_LOOKUP = new Map<string, ExerciseLookup>();
for (const chapter of chapters) {
  chapter.exercises.forEach((exercise, index) => {
    EXERCISE_LOOKUP.set(exercise.id, { chapter, exercise, index });
  });
}

function formatTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

function formatDuration(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return '—';
  return ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`;
}

function StatCard({
  icon,
  label,
  value,
  note,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note?: string;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-white/[0.022] p-4">
      <div className="flex items-center justify-between">
        <span className="text-[10.5px] text-mist-500">{label}</span>
        <span style={{ color }}>{icon}</span>
      </div>
      <div className="mt-2 font-mono text-[21px] text-mist-100">{value}</div>
      {note && <div className="mt-1 text-[9.5px] text-mist-600">{note}</div>}
    </div>
  );
}

export function RecordsPage() {
  const progress = useProgress();
  const [message, setMessage] = useState<{ tone: 'info' | 'error'; text: string } | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const completedChapters = chapters.filter((chapter) =>
    chapter.exercises.every((exercise) => progress.isComplete(exercise.id)),
  ).length;
  const practiceDays = new Set(
    progress.history
      .map((attempt) => {
        const date = new Date(attempt.createdAt);
        return Number.isNaN(date.getTime()) ? '' : date.toDateString();
      })
      .filter(Boolean),
  ).size;
  const latestAttempt = progress.history[0];
  const nextChapter =
    chapters.find(
      (chapter) =>
        progress.completedIn(chapter.exercises.map((exercise) => exercise.id)) <
        chapter.exercises.length,
    ) ?? chapters[0];
  const recentAttempts = progress.history.slice(0, 12);

  const exportRecords = () => {
    downloadRecordsFile(buildRecordsBundle(progress.completed, progress.history));
    setMessage({ tone: 'info', text: '已导出记录文件。' });
  };

  const chooseImport = () => {
    const confirmed = window.confirm(
      '导入会覆盖当前完成进度、练习历史和保存的代码。确定继续吗？',
    );
    if (!confirmed) return;
    setMessage(null);
    inputRef.current?.click();
  };

  const importFile = async (file: File) => {
    const parsed = await parseRecordsFile(file);
    if (!parsed.ok) {
      setMessage({ tone: 'error', text: parsed.error });
      return;
    }
    applyRecordsBundle(parsed.bundle);
    window.location.reload();
  };

  const clearRecords = () => {
    const confirmed = window.confirm(
      '这会删除本机的完成进度、练习历史和全部保存的代码，且无法恢复。确定继续吗？',
    );
    if (!confirmed) return;
    clearAllRecords();
    window.location.reload();
  };

  return (
    <div className="animate-fade-in">
      <header className="relative pb-7 pt-2">
        <div className="eyebrow flex items-center gap-2">
          <History size={11} className="text-mint/70" />
          学习记录
        </div>
        <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="display text-[36px] leading-tight text-mist-50 sm:text-[44px]">
              本机练习记录
            </h1>
            <p className="mt-2.5 max-w-[620px] text-[13px] leading-[1.8] text-mist-400">
              记录保存在当前浏览器，不会上传到服务器，也不会自动同步到其他电脑。
              换电脑时可以先导出 JSON，再在新电脑导入。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={exportRecords} className="btn btn-primary btn-sm">
              <Download size={13} />
              导出记录
            </button>
            <button type="button" onClick={chooseImport} className="btn btn-secondary btn-sm">
              <Upload size={13} />
              导入记录
            </button>
            <button type="button" onClick={clearRecords} className="btn btn-danger btn-sm">
              <Trash2 size={13} />
              清空
            </button>
            <input
              ref={inputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (file) void importFile(file);
              }}
            />
          </div>
        </div>
        {message && (
          <div
            className={cn(
              'mt-4 flex items-center gap-2 rounded-lg border px-3 py-2 text-[11px]',
              message.tone === 'error'
                ? 'border-rose/20 bg-rose/[0.05] text-rose'
                : 'border-mint/15 bg-mint/[0.04] text-mint/90',
            )}
          >
            {message.tone === 'error' ? <X size={12} /> : <Check size={12} />}
            {message.text}
          </div>
        )}
      </header>

      <section className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<Check size={15} />}
          label="已完成练习"
          value={`${progress.totalCompleted} / ${totalExercises}`}
          note={latestAttempt ? `最近一次：${formatTime(latestAttempt.createdAt)}` : '还没有测试记录'}
          color="#74f2c0"
        />
        <StatCard
          icon={<BookOpen size={15} />}
          label="已完成章节"
          value={`${completedChapters} / ${chapters.length}`}
          note="章节内全部练习通过后计入"
          color="#8ab8ff"
        />
        <StatCard
          icon={<ListChecks size={15} />}
          label="测试次数"
          value={String(progress.history.length)}
          note="只统计点击“运行测试”的次数"
          color="#ffcf7a"
        />
        <StatCard
          icon={<CalendarDays size={15} />}
          label="练习天数"
          value={String(practiceDays)}
          note="按本机日期统计"
          color="#c3a6ff"
        />
      </section>

      <section className="mt-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="eyebrow">各章进度</div>
            <h2 className="display mt-1.5 text-[22px] text-mist-50">章节完成情况</h2>
          </div>
          <a
            href={`#/chapter/${nextChapter.id}/practice`}
            className="btn btn-secondary btn-sm"
          >
            继续练习
          </a>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {chapters.map((chapter) => {
            const done = progress.completedIn(chapter.exercises.map((exercise) => exercise.id));
            const complete = done === chapter.exercises.length;
            const color = accentHex[chapter.accent];
            return (
              <a
                key={chapter.id}
                href={`#/chapter/${chapter.id}/practice`}
                className="group rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition-colors hover:border-white/[0.13] hover:bg-white/[0.035]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[9px]" style={{ color }}>
                    {chapter.number}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-mist-200">
                    {chapter.title}
                  </span>
                  {complete ? (
                    <span className="flex items-center gap-1 font-mono text-[8.5px] text-mint">
                      <Check size={10} strokeWidth={3} />
                      完成
                    </span>
                  ) : (
                    <span className="font-mono text-[8.5px] text-mist-500">
                      {done}/{chapter.exercises.length}
                    </span>
                  )}
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <ProgressBar
                    value={done}
                    total={chapter.exercises.length}
                    accent={color}
                    height={2}
                  />
                  <span className="shrink-0 font-mono text-[8px] text-mist-600">
                    {Math.round((done / chapter.exercises.length) * 100)}%
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="mt-9">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <div className="eyebrow">最近测试</div>
            <h2 className="display mt-1.5 text-[22px] text-mist-50">练习历史</h2>
          </div>
          <span className="font-mono text-[8.5px] text-mist-600">
            显示最近 {recentAttempts.length} 次
          </span>
        </div>

        {recentAttempts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/[0.1] bg-white/[0.015] px-4 py-8 text-center">
            <History size={18} className="mx-auto text-mist-600" />
            <div className="mt-2 text-[12px] text-mist-300">还没有测试记录</div>
            <p className="mx-auto mt-1 max-w-[420px] text-[10.5px] leading-relaxed text-mist-500">
              {progress.totalCompleted > 0
                ? '之前完成的练习没有保存测试时间。从下一道题开始，运行测试后会在这里显示时间和结果。'
                : '去练习页点击“运行测试”，每次尝试都会记录在这里。'}
            </p>
            <a
              href={`#/chapter/${nextChapter.id}/practice`}
              className="btn btn-primary btn-sm mt-4"
            >
              去练习
            </a>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-white/[0.07]">
            {recentAttempts.map((attempt) => {
              const found = EXERCISE_LOOKUP.get(attempt.exerciseId);
              if (!found) return null;
              const href = `#/chapter/${found.chapter.id}/practice/${found.index + 1}`;
              return (
                <a
                  key={attempt.id}
                  href={href}
                  className="flex items-center gap-3 border-b border-white/[0.055] bg-white/[0.015] px-3.5 py-2.5 transition-colors last:border-0 hover:bg-white/[0.035]"
                >
                  <span
                    className={cn(
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                      attempt.passed ? 'bg-mint/12 text-mint' : 'bg-rose/12 text-rose',
                    )}
                  >
                    {attempt.passed ? (
                      <Check size={11} strokeWidth={3} />
                    ) : (
                      <X size={11} strokeWidth={3} />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[11.5px] text-mist-200">
                      {found.exercise.title}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[8.5px] text-mist-600">
                      <span>{found.chapter.number} · {found.chapter.title}</span>
                      <span className="text-white/15">/</span>
                      <span>{formatTime(attempt.createdAt)}</span>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div
                      className={cn(
                        'font-mono text-[9.5px]',
                        attempt.passed ? 'text-mint' : 'text-rose',
                      )}
                    >
                      {attempt.passed ? '通过' : '未通过'}
                    </div>
                    {typeof attempt.complexityPassed === 'boolean' && (
                      <div
                        className={cn(
                          'mt-0.5 font-mono text-[8px]',
                          attempt.complexityPassed ? 'text-mint/60' : 'text-amber',
                        )}
                      >
                        复杂度{attempt.complexityPassed ? '通过' : '未通过'}
                      </div>
                    )}
                    <div className="mt-0.5 font-mono text-[8.5px] text-mist-600">
                      {attempt.passedCount}/{attempt.totalCount} · {formatDuration(attempt.durationMs)}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </section>

      <section className="mt-9 rounded-xl border border-sky/15 bg-sky/[0.035] p-4">
        <div className="text-[11.5px] font-medium text-mist-200">记录说明</div>
        <ul className="mt-1.5 space-y-1 text-[10.5px] leading-[1.8] text-mist-400">
          <li>· 记录只保存在当前浏览器，不会上传，也不会自动同步到其他设备。</li>
          <li>· 不同电脑、不同浏览器、本地地址和线上地址各自拥有独立的记录。</li>
          <li>· 导出文件包含完成进度、练习历史和每道题当前保存的代码。</li>
          <li>· 最多保留最近 200 次测试记录。</li>
        </ul>
      </section>
    </div>
  );
}
