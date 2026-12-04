import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  ListChecks,
  MousePointer2,
  Sparkles,
} from 'lucide-react';
import { chapters, totalExercises } from '../data/chapters';
import { useProgress } from '../lib/progress';
import { accentHex } from '../lib/theme';
import { ProgressBar } from '../components/ui/ProgressBar';

function HeroVisual() {
  const codeLines = [
    <span key="1">
      <span className="tok-keyword">def</span>{' '}
      <span className="tok-class">two_sum</span>(nums, target):
    </span>,
    <span key="2">
      {'    '}seen = {'{}'}
    </span>,
    <span key="3">
      {'    '}
      <span className="tok-keyword">for</span> i, x <span className="tok-keyword">in</span>{' '}
      <span className="tok-builtin">enumerate</span>(nums):
    </span>,
    <span key="4">
      {'        '}
      <span className="tok-keyword">if</span> target - x <span className="tok-keyword">in</span>{' '}
      seen:
    </span>,
    <span key="5">
      {'            '}
      <span className="tok-keyword">return</span> [seen[target - x], i]
    </span>,
    <span key="6">
      {'        '}seen[x] = i
    </span>,
  ];

  return (
    <div className="relative mx-auto w-full max-w-[480px] animate-fade-up [animation-delay:120ms]">
      <div
        className="pointer-events-none absolute -inset-8 rounded-[36px] opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(60% 60% at 40% 20%, rgba(116,242,192,0.18), transparent 70%), radial-gradient(50% 50% at 80% 80%, rgba(138,184,255,0.13), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="panel relative overflow-hidden p-2 shadow-panel">
        <div className="flex items-center gap-2 px-2 py-1.5">
          <div className="code-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="font-mono text-[9px] text-mist-500">playground.py</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-mint/15 bg-mint/[0.05] px-2 py-0.5 font-mono text-[8px] text-mint/80">
            <span className="h-1 w-1 rounded-full bg-mint" />
            runtime ready
          </span>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#080d13] p-4">
          <div className="space-y-0.5 font-mono text-[11px] leading-[1.85] text-mist-200">
            {codeLines.map((line, index) => (
              <div key={index} className="flex gap-3">
                <span className="w-3 shrink-0 select-none text-right text-[9px] text-mist-600/70">
                  {index + 1}
                </span>
                <span className="whitespace-pre">{line}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600">
              linked list · memory view
            </span>
            <span className="font-mono text-[8px] text-violet/80">3 nodes</span>
          </div>
          <div className="flex items-center">
            {[12, 7, 24].map((value, index) => (
              <div key={value} className="flex items-center">
                <div className="rounded-md border border-violet/25 bg-violet/[0.06] px-2.5 py-1.5 text-center font-mono text-[11px] text-mist-100">
                  {value}
                  <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-violet/70 align-middle" />
                </div>
                <div className="flex w-6 items-center justify-center">
                  <div className="relative h-px w-full bg-white/20">
                    <span className="absolute -right-0.5 -top-[3px] h-[6px] w-[6px] rotate-45 border-r border-t border-white/30" />
                  </div>
                </div>
                {index === 2 && (
                  <span className="rounded-md border border-dashed border-white/10 px-2 py-1 font-mono text-[8px] text-mist-600">
                    NULL
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between px-1.5 py-1">
          <span className="flex items-center gap-1.5 font-mono text-[8.5px] text-mint/80">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-mint text-[#06130d]">
              <Check size={8} strokeWidth={3} />
            </span>
            4 / 4 tests passed
          </span>
          <span className="font-mono text-[8px] text-mist-600">python 3.12 · wasm</span>
        </div>
      </div>

      <div className="absolute -right-4 -top-3 hidden rotate-2 rounded-lg border border-mint/20 bg-[#0d1714]/95 px-3 py-2 shadow-panel backdrop-blur sm:block">
        <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-mist-500">
          access
        </div>
        <div className="mt-0.5 font-mono text-[11px] text-mint">array[i] → O(1)</div>
      </div>
    </div>
  );
}

export function HomePage() {
  const progress = useProgress();
  const overall = Math.round((progress.totalCompleted / totalExercises) * 100) || 0;
  const nextChapter =
    chapters.find(
      (chapter) =>
        progress.completedIn(chapter.exercises.map((exercise) => exercise.id)) <
        chapter.exercises.length,
    ) ?? chapters[0];
  const hasStarted = progress.totalCompleted > 0;

  return (
    <div>
      <section className="relative pb-14 pt-2 sm:pt-6 lg:pb-20 lg:pt-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
          <div className="animate-fade-up">
            <div className="eyebrow flex items-center gap-2.5">
              <span className="accent-dot" />
              PYTHON × DATA STRUCTURES
            </div>
            <h1 className="display mt-5 text-balance text-[42px] leading-[1.06] text-mist-50 sm:text-[56px] lg:text-[64px]">
              把数据结构
              <br />
              <span className="text-mint">写进肌肉记忆。</span>
            </h1>
            <p className="mt-5 max-w-[540px] text-[14.5px] leading-[1.95] text-mist-400 sm:text-[15.5px]">
              10 个章节，从数组到并查集。先看懂模型，再在浏览器里直接写 Python、跑测试。
              每一个数据结构都有可交互的演示，每一道练习都有逐条用例反馈。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                className="btn btn-primary btn-lg"
                href={`#/chapter/${nextChapter.id}/practice`}
              >
                {hasStarted ? `继续学习 · ${nextChapter.title}` : '开始练习 · 数组'}
                <ArrowRight size={15} />
              </a>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={() =>
                  document.getElementById('learning-path')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                查看学习路径
              </button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              {[
                ['10', '个章节'],
                ['40', '道练习'],
                ['0', '次安装'],
                ['100%', '浏览器内运行'],
              ].map(([value, label]) => (
                <div key={label} className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[17px] text-mist-100">{value}</span>
                  <span className="text-[10.5px] text-mist-500">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <HeroVisual />
        </div>
      </section>

      <section className="border-y border-white/[0.06] py-10">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: Cpu,
              title: '浏览器里的 Python',
              text: 'Pyodide 把 CPython 编译成 WebAssembly。代码在你的浏览器里执行，不上传、不等待环境配置。',
              tag: 'WASM',
            },
            {
              icon: MousePointer2,
              title: '每一步都看得见',
              text: '栈怎么进出、堆怎么上浮、图怎么扩散。不是静态示意图，是能点、能改、会动的结构。',
              tag: 'INTERACTIVE',
            },
            {
              icon: ListChecks,
              title: '测试就是反馈',
              text: '每个练习都有多组用例，逐条显示通过与否和失败原因。全部通过，自动记录进度。',
              tag: 'FEEDBACK',
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-colors hover:border-white/[0.13] hover:bg-white/[0.035]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-mint/80">
                    <Icon size={15} />
                  </span>
                  <span className="font-mono text-[8px] tracking-[0.14em] text-mist-600">
                    0{index + 1} / {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-[14px] font-medium text-mist-100">{item.title}</h3>
                <p className="mt-2 text-[12px] leading-[1.8] text-mist-500">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="learning-path" className="scroll-mt-24 py-12 lg:py-16">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="eyebrow flex items-center gap-2">
              <Sparkles size={11} className="text-mint/70" />
              LEARNING PATH
            </div>
            <h2 className="display mt-3 text-[30px] leading-tight text-mist-50 sm:text-[36px]">
              一条从直觉到熟练的路径
            </h2>
            <p className="mt-2 max-w-[520px] text-[13px] leading-relaxed text-mist-500">
              按顺序学最稳，也可以直接从你感兴趣的结构开始。每章包含定义、应用、交互演示与 4 道练习。
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
            <div>
              <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-mist-600">
                OVERALL
              </div>
              <div className="mt-0.5 font-mono text-[16px] text-mist-100">{overall}%</div>
            </div>
            <ProgressBar
              value={progress.totalCompleted}
              total={totalExercises}
              className="w-24"
              height={3}
            />
            <span className="font-mono text-[9px] text-mist-500">
              {progress.totalCompleted}/{totalExercises}
            </span>
          </div>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {chapters.map((chapter) => {
            const done = progress.completedIn(chapter.exercises.map((exercise) => exercise.id));
            const complete = done === chapter.exercises.length;
            const isNext = chapter.id === nextChapter.id && !complete;
            const color = accentHex[chapter.accent];
            return (
              <a
                key={chapter.id}
                href={`#/chapter/${chapter.id}`}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.022] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.15] hover:bg-white/[0.04]"
                style={{ '--accent': color } as React.CSSProperties}
              >
                <span
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
                  style={{ background: `${color}18` }}
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono text-[11px] tracking-[0.18em]"
                      style={{ color }}
                    >
                      {chapter.number}
                    </span>
                    <span className="h-3 w-px bg-white/10" />
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-mist-600">
                      {chapter.en}
                    </span>
                    {isNext && (
                      <span
                        className="rounded-full border px-2 py-0.5 font-mono text-[8px]"
                        style={{
                          borderColor: `${color}35`,
                          background: `${color}10`,
                          color,
                        }}
                      >
                        继续学习
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="chip">{chapter.level}</span>
                    {complete ? (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mint/15 text-mint">
                        <Check size={11} strokeWidth={3} />
                      </span>
                    ) : (
                      <ArrowUpRight
                        size={14}
                        className="text-mist-600 transition-colors group-hover:text-mist-300"
                      />
                    )}
                  </div>
                </div>

                <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.02em] text-mist-100">
                  {chapter.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 min-h-[38px] text-[12px] leading-[1.7] text-mist-500">
                  {chapter.summary}
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <ProgressBar
                    value={done}
                    total={chapter.exercises.length}
                    accent={color}
                    height={2}
                    className="max-w-[160px]"
                  />
                  <span className="font-mono text-[8.5px] text-mist-600">
                    {done}/{chapter.exercises.length} EX
                  </span>
                  <span className="ml-auto font-mono text-[8.5px] text-mist-600">
                    ~{chapter.minutes} MIN
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="pb-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#0f1a18] via-[#0c1319] to-[#0b1017] p-6 sm:p-9">
          <div
            className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full blur-3xl"
            style={{ background: 'rgba(116,242,192,0.09)' }}
            aria-hidden="true"
          />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="eyebrow">NO SETUP REQUIRED</div>
              <h2 className="display mt-2.5 text-[26px] text-mist-50">
                不需要装 Python，也不需要开 IDE。
              </h2>
              <p className="mt-2 max-w-[540px] text-[12.5px] leading-[1.8] text-mist-400">
                打开一个章节，读五分钟，写十行代码。所有的运行、测试和进度记录都在这个页面里完成。
              </p>
            </div>
            <a
              className="btn btn-primary btn-lg shrink-0"
              href={`#/chapter/${nextChapter.id}/practice`}
            >
              {hasStarted ? '继续下一道练习' : '现在就写第一行'}
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
