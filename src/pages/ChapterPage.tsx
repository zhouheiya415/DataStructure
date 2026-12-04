import { useEffect, useRef, type CSSProperties } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  Code2,
  ListChecks,
} from 'lucide-react';
import type { Chapter } from '../data/types';
import { chapters, getChapterNeighbors } from '../data/chapters';
import { useProgress } from '../lib/progress';
import { navigate } from '../lib/router';
import { accentHex } from '../lib/theme';
import { BlockRenderer } from '../components/content/BlockRenderer';
import { AppIcon } from '../components/ui/AppIcon';
import { InlineText } from '../components/ui/InlineText';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ChapterVisualizer } from '../components/viz';
import { PracticeLab } from '../components/practice/PracticeLab';

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[9px] tracking-[0.16em] text-[var(--accent)]">
        /{index}
      </span>
      <h2 className="display text-[22px] font-semibold text-mist-100">{title}</h2>
      <span className="ml-1 h-px flex-1 bg-gradient-to-r from-white/[0.09] to-transparent" />
    </div>
  );
}

function ChapterRing({ done, total, color }: { done: number; total: number; color: string }) {
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? done / total : 0;
  return (
    <div className="relative h-11 w-11">
      <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90">
        <circle cx="22" cy="22" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
          style={{ transition: 'stroke-dashoffset 500ms ease' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] text-mist-200">
        {done}/{total}
      </span>
    </div>
  );
}

function ChapterHeader({
  chapter,
  tab,
  exerciseIndex,
}: {
  chapter: Chapter;
  tab: 'learn' | 'practice';
  exerciseIndex: number | null;
}) {
  const progress = useProgress();
  const done = progress.completedIn(chapter.exercises.map((exercise) => exercise.id));
  const color = accentHex[chapter.accent];
  const learnHref = `#/chapter/${chapter.id}`;
  const practiceHref = `#/chapter/${chapter.id}/practice`;

  return (
    <header className="relative">
      <div
        className="pointer-events-none absolute -right-2 -top-10 select-none font-mono text-[150px] font-bold leading-none tracking-[-0.08em] text-white/[0.022]"
        aria-hidden="true"
      >
        {chapter.number}
      </div>

      <nav className="relative flex items-center gap-2 font-mono text-[9px] tracking-[0.06em] text-mist-600">
        <a href="#/" className="transition-colors hover:text-mist-300">
          学习路径
        </a>
        <span className="text-mist-600/60">/</span>
        <span className="text-mist-400">
          {chapter.number} {chapter.title}
        </span>
      </nav>

      <div className="relative mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="eyebrow"
              style={{ color }}
            >
              CHAPTER {chapter.number}
            </span>
            <span className="h-2.5 w-px bg-white/10" />
            <span className="chip">{chapter.level}</span>
            <span className="chip">
              <Clock size={9} /> {chapter.minutes} MIN
            </span>
            <span className="chip">
              <ListChecks size={9} /> {chapter.exercises.length} EXERCISES
            </span>
          </div>
          <h1 className="display mt-3 text-[38px] leading-[1.1] text-mist-50 sm:text-[46px]">
            {chapter.title}
            <span className="ml-3 align-middle font-mono text-[11px] font-normal tracking-[0.12em] text-mist-500">
              {chapter.en}
            </span>
          </h1>
          <p className="mt-2 max-w-[620px] text-[13.5px] leading-[1.8] text-mist-400">
            {chapter.tagline}
          </p>
        </div>
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <ChapterRing done={done} total={chapter.exercises.length} color={color} />
          <div>
            <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600">
              本章进度
            </div>
            <div className="mt-1 text-[11px] text-mist-300">
              {done === chapter.exercises.length ? '全部完成' : `还剩 ${chapter.exercises.length - done} 道练习`}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-7 flex items-center gap-1 border-b border-white/[0.07]">
        <a
          href={learnHref}
          className="relative flex items-center gap-2 px-3 py-2.5 text-[12.5px] transition-colors"
          style={{ color: tab === 'learn' ? '#e8eef5' : '#8593a3' }}
          aria-current={tab === 'learn' ? 'page' : undefined}
        >
          <BookOpen size={14} className={tab === 'learn' ? 'text-[var(--accent)]' : ''} />
          概念与应用
          {tab === 'learn' && (
            <span
              className="absolute inset-x-2 -bottom-px h-[2px] rounded-full"
              style={{ background: color }}
            />
          )}
        </a>
        <a
          href={practiceHref}
          className="relative flex items-center gap-2 px-3 py-2.5 text-[12.5px] transition-colors"
          style={{ color: tab === 'practice' ? '#e8eef5' : '#8593a3' }}
          aria-current={tab === 'practice' ? 'page' : undefined}
        >
          <Code2 size={14} className={tab === 'practice' ? 'text-[var(--accent)]' : ''} />
          练习场
          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[8px] text-mist-500">
            {chapter.exercises.length}
          </span>
          {tab === 'practice' && (
            <span
              className="absolute inset-x-2 -bottom-px h-[2px] rounded-full"
              style={{ background: color }}
            />
          )}
        </a>
        <span className="ml-auto hidden items-center gap-2 pb-1 pr-1 font-mono text-[9px] text-mist-600 sm:flex">
          <span style={{ color }}>●</span>
          {done}/{chapter.exercises.length} COMPLETE
        </span>
      </div>
      {exerciseIndex !== null && tab === 'practice' && (
        <div className="sr-only">当前练习 {exerciseIndex + 1}</div>
      )}
    </header>
  );
}

function LearnView({ chapter }: { chapter: Chapter }) {
  const progress = useProgress();
  const done = progress.completedIn(chapter.exercises.map((exercise) => exercise.id));
  const color = accentHex[chapter.accent];

  return (
    <div className="mt-7 grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-w-0 max-w-[760px]">
        <section>
          <SectionHeading index="01" title="它是什么" />
          <p className="study-lead mt-5">{chapter.definition.lead}</p>
          <div className="mt-6 xl:hidden">
            <ChapterVisualizer viz={chapter.viz} />
          </div>
          <div className="mt-7 space-y-5">
            {chapter.definition.blocks.map((block, index) => (
              <BlockRenderer key={index} block={block} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <SectionHeading index="02" title="它出现在哪里" />
          <p className="mt-4 text-[12.5px] leading-relaxed text-mist-500">
            数据结构的价值不在考试里，而在你每天使用的软件里。下面三个场景，都能用这一章的结构解释。
          </p>
          <div className="mt-5 space-y-2.5">
            {chapter.applications.map((application, index) => (
              <div
                key={application.title}
                className="group flex gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors hover:border-white/[0.12] hover:bg-white/[0.032]"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: `color-mix(in srgb, ${color} 22%, transparent)`,
                    background: `color-mix(in srgb, ${color} 8%, transparent)`,
                    color,
                  }}
                >
                  <AppIcon name={application.icon} size={16} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[13.5px] font-medium text-mist-100">{application.title}</h3>
                    <span className="font-mono text-[8px] text-mist-600">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-[1.8] text-mist-500">{application.text}</p>
                  <code className="mt-2 inline-block rounded border border-white/[0.06] bg-black/20 px-2 py-1 font-mono text-[9.5px] text-mist-400">
                    {application.example}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <SectionHeading index="03" title="容易踩的坑" />
          <div className="mt-5 space-y-2">
            {chapter.pitfalls.map((pitfall, index) => (
              <div
                key={pitfall}
                className="flex gap-3 rounded-xl border border-amber/[0.14] bg-amber/[0.035] px-4 py-3"
              >
                <span className="mt-0.5 font-mono text-[9px] text-amber/60">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-[12px] leading-[1.8] text-mist-300">
                  <InlineText text={pitfall} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.005] to-white/[0.02] p-5 sm:p-6">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl"
              style={{ background: `${color}12` }}
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="eyebrow" style={{ color }}>
                  READY TO CODE
                </div>
                <h3 className="mt-2 text-[17px] font-medium text-mist-100">
                  把「{chapter.title}」亲手写一遍
                </h3>
                <p className="mt-1.5 max-w-[420px] text-[11.5px] leading-relaxed text-mist-500">
                  {chapter.exercises.length} 道练习，从热身到挑战。代码直接在浏览器里运行，全部通过后自动记录进度。
                </p>
              </div>
              <a
                href={`#/chapter/${chapter.id}/practice`}
                className="btn btn-primary shrink-0"
              >
                进入练习场
                <ArrowRight size={14} />
              </a>
            </div>
            <div className="relative mt-4 flex items-center gap-3">
              <ProgressBar value={done} total={chapter.exercises.length} accent={color} height={2} />
              <span className="shrink-0 font-mono text-[8.5px] text-mist-600">
                {done}/{chapter.exercises.length}
              </span>
            </div>
          </div>
        </section>
      </div>

      <aside className="no-scrollbar min-w-0 space-y-4 xl:sticky xl:top-4 xl:max-h-[calc(100vh-2rem)] xl:self-start xl:overflow-y-auto xl:pr-1">
        <div className="hidden xl:block">
          <ChapterVisualizer viz={chapter.viz} />
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
          <div className="flex items-center justify-between">
            <span className="eyebrow">复杂度速览</span>
            <span className="font-mono text-[8px] text-mist-600">AVERAGE</span>
          </div>
          <div className="mt-2.5">
            {chapter.complexity.map((row) => (
              <div
                key={row.operation}
                className="flex items-baseline gap-2 border-b border-white/[0.055] py-2 last:border-0"
              >
                <span className="min-w-0 flex-1 text-[11.5px] text-mist-300">
                  {row.operation}
                </span>
                {row.note && (
                  <span className="hidden font-mono text-[8px] text-mist-600 sm:inline">
                    {row.note}
                  </span>
                )}
                <span
                  className="font-mono text-[10.5px]"
                  style={{ color: row.time.includes('log') ? '#ffcf7a' : color }}
                >
                  {row.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
          <div className="eyebrow">Python 工具箱</div>
          <div className="mt-2.5 space-y-2">
            {chapter.tools.map((tool) => (
              <div key={tool.name} className="flex items-start gap-2.5">
                <span
                  className="mt-1 h-1 w-1 shrink-0 rounded-full"
                  style={{ background: color }}
                />
                <div>
                  <code className="font-mono text-[10.5px] text-mist-200">{tool.name}</code>
                  <p className="mt-0.5 text-[10px] leading-relaxed text-mist-500">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

function ChapterFooterNav({ chapter }: { chapter: Chapter }) {
  const { previous, next } = getChapterNeighbors(chapter.id);
  return (
    <div className="mt-12 grid gap-3 border-t border-white/[0.07] pt-6 sm:grid-cols-2">
      {previous ? (
        <a
          href={`#/chapter/${previous.id}`}
          className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.018] px-4 py-3 transition-colors hover:border-white/[0.13] hover:bg-white/[0.03]"
        >
          <ArrowLeft size={14} className="text-mist-500 transition-transform group-hover:-translate-x-0.5" />
          <div>
            <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600">
              PREVIOUS · {previous.number}
            </div>
            <div className="mt-0.5 text-[12.5px] text-mist-200">{previous.title}</div>
          </div>
        </a>
      ) : (
        <div className="hidden sm:block" />
      )}
      {next ? (
        <a
          href={`#/chapter/${next.id}`}
          className="group flex items-center justify-end gap-3 rounded-xl border border-white/[0.07] bg-white/[0.018] px-4 py-3 text-right transition-colors hover:border-white/[0.13] hover:bg-white/[0.03]"
        >
          <div>
            <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600">
              NEXT · {next.number}
            </div>
            <div className="mt-0.5 text-[12.5px] text-mist-200">{next.title}</div>
          </div>
          <ArrowRight size={14} className="text-mist-500 transition-transform group-hover:translate-x-0.5" />
        </a>
      ) : (
        <a
          href="#/cheatsheet"
          className="group flex items-center justify-end gap-3 rounded-xl border border-mint/15 bg-mint/[0.035] px-4 py-3 text-right transition-colors hover:border-mint/30"
        >
          <div>
            <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-mint/60">
              ALL CHAPTERS DONE
            </div>
            <div className="mt-0.5 text-[12.5px] text-mist-200">查看复杂度速查表</div>
          </div>
          <ArrowUpRight size={14} className="text-mint/70" />
        </a>
      )}
    </div>
  );
}

export function ChapterPage({
  chapterId,
  tab,
  exerciseIndex,
}: {
  chapterId: string;
  tab: 'learn' | 'practice';
  exerciseIndex: number | null;
}) {
  const chapter = chapters.find((item) => item.id === chapterId);
  const previousExercise = useRef(exerciseIndex);

  useEffect(() => {
    if (tab !== 'practice') return;
    if (previousExercise.current === exerciseIndex) return;
    previousExercise.current = exerciseIndex;
    document
      .getElementById('practice-workspace')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [exerciseIndex, tab]);

  if (!chapter) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="font-mono text-[10px] tracking-[0.18em] text-mist-600">404 / CHAPTER</div>
        <h1 className="display mt-3 text-[30px] text-mist-100">没有找到这个章节</h1>
        <p className="mt-2 text-[13px] text-mist-500">它可能被移动或重命名了。</p>
        <a href="#/" className="btn btn-primary mt-6">
          回到学习路径
        </a>
      </div>
    );
  }

  const accentStyle = {
    '--accent': accentHex[chapter.accent],
    '--accent-soft': `${accentHex[chapter.accent]}18`,
  } as CSSProperties;

  return (
    <div style={accentStyle} className="animate-fade-in">
      <ChapterHeader chapter={chapter} tab={tab} exerciseIndex={exerciseIndex} />
      {tab === 'practice' ? (
        <div className="mt-7" id="practice-workspace">
          <PracticeLab
            key={chapter.id}
            chapter={chapter}
            exerciseIndex={exerciseIndex}
            onNavigateExercise={(index) => {
              navigate(`/chapter/${chapter.id}/practice/${index + 1}`);
            }}
          />
        </div>
      ) : (
        <LearnView chapter={chapter} />
      )}
      <ChapterFooterNav chapter={chapter} />
    </div>
  );
}
