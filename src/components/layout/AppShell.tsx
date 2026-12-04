import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowUpRight,
  Check,
  History,
  Menu,
  ShieldCheck,
  Table2,
  X,
} from 'lucide-react';
import { chapters, totalExercises } from '../../data/chapters';
import type { Route } from '../../lib/router';
import { routeKey } from '../../lib/router';
import { useProgress } from '../../lib/progress';
import { accentHex } from '../../lib/theme';
import { cn } from '../../lib/utils';
import { Logo } from '../ui/Logo';
import { ProgressBar } from '../ui/ProgressBar';

const GROUP_RANGES = [
  { label: '基础', start: 0, end: 3 },
  { label: '核心', start: 3, end: 7 },
  { label: '进阶', start: 7, end: 10 },
];

function SidebarContent({
  activeChapterId,
  activeCheatsheet,
  activeRecords,
  onNavigate,
}: {
  activeChapterId: string | null;
  activeCheatsheet: boolean;
  activeRecords: boolean;
  onNavigate?: () => void;
}) {
  const progress = useProgress();
  const percent =
    totalExercises > 0 ? Math.round((progress.totalCompleted / totalExercises) * 100) : 0;

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-5 pt-6">
        <a href="#/" onClick={onNavigate} aria-label="返回首页">
          <Logo />
        </a>
      </div>

      <div className="mx-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
        <div className="flex items-center justify-between">
          <span className="eyebrow">总进度</span>
          <span className="font-mono text-[10px] text-mint">{percent}%</span>
        </div>
        <div className="mb-2.5 mt-1.5 flex items-baseline gap-1">
          <span className="font-mono text-[24px] font-medium leading-none text-mist-50">
            {progress.totalCompleted}
          </span>
          <span className="font-mono text-[10px] text-mist-500">/ {totalExercises} 道练习</span>
        </div>
        <ProgressBar value={progress.totalCompleted} total={totalExercises} height={3} />
      </div>

      <nav className="no-scrollbar mt-5 flex-1 overflow-y-auto px-3 pb-6" aria-label="章节导航">
        <div className="mb-2 flex items-center justify-between px-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist-600">
            章节
          </span>
          <span className="font-mono text-[8px] text-mist-600">10 章</span>
        </div>

        <div className="space-y-4">
          {GROUP_RANGES.map((group) => (
            <div key={group.label}>
              <div className="mb-1 flex items-center gap-2 px-2">
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600">
                  {group.label}
                </span>
                <span className="h-px flex-1 bg-white/[0.05]" />
              </div>
              <div className="space-y-0.5">
                {chapters.slice(group.start, group.end).map((chapter) => {
                  const done = progress.completedIn(
                    chapter.exercises.map((exercise) => exercise.id),
                  );
                  const active = activeChapterId === chapter.id;
                  const complete = done === chapter.exercises.length;
                  return (
                    <a
                      key={chapter.id}
                      href={`#/chapter/${chapter.id}`}
                      onClick={onNavigate}
                      className={cn(
                        'group relative flex items-center gap-2.5 rounded-lg px-2 py-[7px] transition-colors',
                        active ? 'bg-white/[0.065]' : 'hover:bg-white/[0.035]',
                      )}
                      aria-current={active ? 'page' : undefined}
                    >
                      {active && (
                        <span
                          className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full"
                          style={{ background: accentHex[chapter.accent] }}
                        />
                      )}
                      <span
                        className="w-4 font-mono text-[8.5px]"
                        style={{
                          color: active ? accentHex[chapter.accent] : 'var(--text-3)',
                        }}
                      >
                        {chapter.number}
                      </span>
                      <span
                        className={cn(
                          'min-w-0 flex-1 truncate text-[12px]',
                          active ? 'font-medium text-mist-100' : 'text-mist-400 group-hover:text-mist-200',
                        )}
                      >
                        {chapter.title}
                      </span>
                      {complete ? (
                        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-mint/15 text-mint">
                          <Check size={8} strokeWidth={3} />
                        </span>
                      ) : (
                        <span className="font-mono text-[8px] text-mist-600">
                          {done}/{chapter.exercises.length}
                        </span>
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      <div className="border-t border-white/[0.07] p-3">
        <a
          href="#/records"
          onClick={onNavigate}
          className={cn(
            'mb-1 flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] transition-colors',
            activeRecords
              ? 'bg-white/[0.06] text-mist-100'
              : 'text-mist-400 hover:bg-white/[0.035] hover:text-mist-200',
          )}
          aria-current={activeRecords ? 'page' : undefined}
        >
          <History size={13} className={activeRecords ? 'text-mint' : 'text-mist-500'} />
          学习记录
          <span className="ml-auto font-mono text-[8px] text-mist-600">
            {progress.totalCompleted}/{totalExercises}
          </span>
        </a>
        <a
          href="#/cheatsheet"
          onClick={onNavigate}
          className={cn(
            'flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] transition-colors',
            activeCheatsheet
              ? 'bg-white/[0.06] text-mist-100'
              : 'text-mist-400 hover:bg-white/[0.035] hover:text-mist-200',
          )}
          aria-current={activeCheatsheet ? 'page' : undefined}
        >
          <Table2 size={13} className={activeCheatsheet ? 'text-mint' : 'text-mist-500'} />
          复杂度速查表
          <ArrowUpRight size={11} className="ml-auto text-mist-600" />
        </a>

        <div className="mt-2 rounded-lg border border-white/[0.06] bg-white/[0.018] p-2.5">
          <div className="flex items-center gap-1.5 text-[9.5px] text-mist-400">
            <ShieldCheck size={11} className="text-mint/70" />
            代码只在浏览器内运行
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-mono text-[8px] text-mist-600">Python 3.12 · Pyodide</span>
            <a
              href="https://github.com/zhouheiya415/DataStructure"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[8px] text-mist-600 transition-colors hover:text-mist-300"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ route, children }: { route: Route; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const activeChapterId = route.name === 'chapter' ? route.chapterId : null;
  const activeCheatsheet = route.name === 'cheatsheet';
  const activeRecords = route.name === 'records';

  useEffect(() => {
    setOpen(false);
  }, [routeKey(route)]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="min-h-screen">
      <div className="app-backdrop" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] border-r border-white/[0.07] bg-[#080c11]/90 backdrop-blur-xl lg:block">
        <SidebarContent
          activeChapterId={activeChapterId}
          activeCheatsheet={activeCheatsheet}
          activeRecords={activeRecords}
        />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="导航菜单">
          <button
            type="button"
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-label="关闭菜单"
          />
          <div className="absolute inset-y-0 left-0 w-[290px] border-r border-white/[0.08] bg-[#080c11] shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn btn-ghost btn-icon absolute right-2 top-2 z-10"
              aria-label="关闭菜单"
            >
              <X size={16} />
            </button>
            <SidebarContent
              activeChapterId={activeChapterId}
              activeCheatsheet={activeCheatsheet}
              activeRecords={activeRecords}
              onNavigate={() => setOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="relative z-10 lg:pl-[272px]">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.06] bg-[#070a0f]/85 px-5 backdrop-blur-xl lg:hidden">
          <a href="#/" aria-label="返回首页">
            <Logo compact />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn btn-secondary btn-icon"
            aria-label="打开导航菜单"
          >
            <Menu size={17} />
          </button>
        </header>

        <main className="mx-auto w-full max-w-[1220px] px-5 pb-16 pt-6 sm:px-8 lg:pt-10">
          {children}
        </main>

        <footer className="mx-auto flex w-full max-w-[1220px] flex-col gap-3 border-t border-white/[0.06] px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-1 w-1 rounded-full bg-mint/70" />
            <span className="text-[11px] text-mist-500">
              PyStruct · Python 数据结构练习
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[9px] text-mist-600">
            <span>10 个章节</span>
            <span className="text-white/15">/</span>
            <span>{totalExercises} 道练习</span>
            <span className="text-white/15">/</span>
            <span>浏览器内运行</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
