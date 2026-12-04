import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Info, Sparkles } from 'lucide-react';
import { chapters } from '../data/chapters';
import { cheatRows, selectionGuide } from '../data/cheatsheet';
import { accentHex } from '../lib/theme';
import { AppIcon } from '../components/ui/AppIcon';
import { CodeBlock } from '../components/ui/CodeBlock';

function complexityClass(value: string): string {
  if (value.includes('α') || value.startsWith('O(1)')) return 'text-mint';
  if (value.includes('log')) return 'text-amber';
  if (value === 'O(n)' || value === 'O(n²)') return 'text-mist-300';
  if (value === '—' || value === '不支持') return 'text-mist-600';
  return 'text-sky';
}

const TEMPLATES = [
  {
    title: '栈',
    chapterId: 'stack',
    caption: 'stack.py',
    code: `stack = []
stack.append(x)     # push
top = stack[-1]     # peek
item = stack.pop()  # pop`,
  },
  {
    title: '队列 / 双端队列',
    chapterId: 'queue',
    caption: 'queue.py',
    code: `from collections import deque

q = deque()
q.append(x)         # enqueue
front = q[0]        # peek
item = q.popleft()  # dequeue`,
  },
  {
    title: '堆 / 优先队列',
    chapterId: 'heap',
    caption: 'heap.py',
    code: `import heapq

heap = []
heapq.heappush(heap, x)
smallest = heap[0]
item = heapq.heappop(heap)`,
  },
  {
    title: '哈希表 / 计数',
    chapterId: 'hash-table',
    caption: 'hash.py',
    code: `seen = {}
for i, x in enumerate(nums):
    if target - x in seen:
        return [seen[target - x], i]
    seen[x] = i`,
  },
];

export function CheatsheetPage() {
  return (
    <div className="animate-fade-in">
      <header className="relative pb-8 pt-2">
        <div className="eyebrow flex items-center gap-2">
          <Sparkles size={11} className="text-mint/70" />
          REFERENCE · 10 STRUCTURES
        </div>
        <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="display max-w-[640px] text-[38px] leading-[1.12] text-mist-50 sm:text-[48px]">
              一页看懂，
              <span className="text-mint">何时用什么。</span>
            </h1>
            <p className="mt-3 max-w-[600px] text-[13.5px] leading-[1.85] text-mist-400">
              下面是最常用的 10 种结构在 Python 里的对应实现、平均复杂度和典型场景。
              选型时先问自己：数据怎么进来、怎么出去、最常做哪个操作。
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <span className="chip">AVG. COMPLEXITY</span>
            <span className="chip">PYTHON 3.12</span>
          </div>
        </div>
      </header>

      <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.018]">
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-mist-400">
              structure index
            </span>
          </div>
          <span className="font-mono text-[8.5px] text-mist-600">
            * 为平均 / 特定条件；最坏情况见章节
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="study-table min-w-[860px] !border-0 !border-spacing-0">
            <thead>
              <tr>
                <th>结构</th>
                <th>Python</th>
                <th>访问</th>
                <th>查找</th>
                <th>插入</th>
                <th>删除</th>
                <th>典型场景</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {cheatRows.map((row) => {
                const chapter = chapters.find((item) => item.id === row.id);
                const color = chapter ? accentHex[chapter.accent] : '#74f2c0';
                return (
                  <tr key={row.id} className="group">
                    <td className="whitespace-nowrap">
                      <a
                        href={`#/chapter/${row.id}`}
                        className="flex items-center gap-2.5 transition-colors hover:text-mist-100"
                        style={{ color }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: color }}
                        />
                        <span className="font-medium text-mist-200 group-hover:text-mist-100">
                          {row.structure}
                        </span>
                        <span className="font-mono text-[8px] text-mist-600">{row.en}</span>
                      </a>
                    </td>
                    <td>
                      <code className="rounded border border-white/[0.06] bg-black/20 px-1.5 py-0.5 font-mono text-[10px] text-mist-300">
                        {row.python}
                      </code>
                    </td>
                    <td className={`font-mono text-[10.5px] ${complexityClass(row.access)}`}>
                      {row.access}
                    </td>
                    <td className={`font-mono text-[10.5px] ${complexityClass(row.search)}`}>
                      {row.search}
                    </td>
                    <td className={`font-mono text-[10.5px] ${complexityClass(row.insert)}`}>
                      {row.insert}
                    </td>
                    <td className={`font-mono text-[10.5px] ${complexityClass(row.remove)}`}>
                      {row.remove}
                    </td>
                    <td className="text-[11.5px]">{row.scene}</td>
                    <td className="w-8">
                      <a
                        href={`#/chapter/${row.id}/practice`}
                        className="text-mist-600 transition-colors hover:text-mint"
                        aria-label={`练习${row.structure}`}
                      >
                        <ArrowUpRight size={13} />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <div className="eyebrow">DECISION GUIDE</div>
            <h2 className="display mt-2 text-[26px] text-mist-50">按问题选结构</h2>
          </div>
          <span className="hidden font-mono text-[8.5px] text-mist-600 sm:block">
            8 QUESTIONS · 8 STRUCTURES
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {selectionGuide.map((item) => {
            const chapter = chapters.find((entry) => entry.id === item.chapterId);
            const color = chapter ? accentHex[chapter.accent] : '#74f2c0';
            return (
              <a
                key={item.chapterId}
                href={`#/chapter/${item.chapterId}`}
                className="group flex gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all hover:border-white/[0.13] hover:bg-white/[0.035]"
                style={{ '--accent': color } as CSSProperties}
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: `${color}2e`,
                    background: `${color}0d`,
                    color,
                  }}
                >
                  <AppIcon name={item.icon} size={15} />
                </span>
                <div className="min-w-0">
                  <div className="text-[12.5px] font-medium text-mist-100">{item.question}</div>
                  <p className="mt-1 text-[11px] leading-[1.75] text-mist-500">{item.answer}</p>
                  <div
                    className="mt-2 flex items-center gap-1 font-mono text-[9px]"
                    style={{ color }}
                  >
                    {item.chapterTitle}
                    <ArrowRight
                      size={10}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <div className="eyebrow">SNIPPETS</div>
            <h2 className="display mt-2 text-[26px] text-mist-50">四段最常用的模板</h2>
          </div>
          <span className="hidden font-mono text-[8.5px] text-mist-600 sm:block">
            COPY &amp; PASTE READY
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {TEMPLATES.map((template) => {
            const chapter = chapters.find((entry) => entry.id === template.chapterId);
            const color = chapter ? accentHex[chapter.accent] : '#74f2c0';
            return (
              <div key={template.title}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[12px] font-medium text-mist-200">{template.title}</span>
                  <a
                    href={`#/chapter/${template.chapterId}`}
                    className="flex items-center gap-1 font-mono text-[8.5px]"
                    style={{ color }}
                  >
                    章节
                    <ArrowUpRight size={10} />
                  </a>
                </div>
                <CodeBlock code={template.code} caption={template.caption} compact />
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-col gap-4 rounded-2xl border border-sky/15 bg-sky/[0.035] p-5 sm:flex-row sm:items-start">
          <Info size={16} className="mt-0.5 shrink-0 text-sky/80" />
          <div>
            <h3 className="text-[13px] font-medium text-mist-100">读表之前，记住三件事</h3>
            <ul className="mt-2 space-y-1.5 text-[11.5px] leading-[1.8] text-mist-400">
              <li>· 大 O 描述增长趋势，不描述绝对速度。n 很小时，常数因子可能更重要。</li>
              <li>· 哈希表和 BST 的 O(1) / O(log n) 都是平均情况，最坏会退化到 O(n)。</li>
              <li>· 先明确最频繁的操作，再选结构；没有一种结构在所有操作上都最优。</li>
            </ul>
          </div>
          <a
            href="#/chapter/array/practice"
            className="btn btn-secondary btn-sm shrink-0 sm:ml-auto"
          >
            去练习
            <ArrowRight size={12} />
          </a>
        </div>
      </section>
    </div>
  );
}
