import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, CornerDownRight, RotateCcw, Trash2, Wand2 } from 'lucide-react';
import { VizFrame } from './VizFrame';

const INITIAL = [12, 7, 24, 3, 18];
const MAX_ITEMS = 12;

export function ArrayViz() {
  const [items, setItems] = useState<number[]>(INITIAL);
  const [capacity, setCapacity] = useState(8);
  const [value, setValue] = useState('42');
  const [index, setIndex] = useState('2');
  const [message, setMessage] = useState(
    'Python list 对外像“可增长数组”，内部仍是一块连续内存。capacity 表示当前预留的格子数。',
  );
  const [highlight, setHighlight] = useState<number[]>([]);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const flash = (indices: number[], text: string) => {
    setHighlight(indices);
    setMessage(text);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setHighlight([]), 900);
  };

  const parseValue = () => {
    const parsed = Number.parseInt(value, 10);
    if (!Number.isFinite(parsed)) {
      setMessage('请输入一个整数值。');
      return null;
    }
    return parsed;
  };

  const append = () => {
    const next = parseValue();
    if (next === null) return;
    if (items.length >= MAX_ITEMS) {
      setMessage(`演示最多放置 ${MAX_ITEMS} 个元素。`);
      return;
    }
    const grew = items.length + 1 > capacity;
    const nextCapacity = grew ? capacity * 2 : capacity;
    setItems([...items, next]);
    setCapacity(nextCapacity);
    flash(
      [items.length],
      grew
        ? `append(${next})：容量满了，申请 ${nextCapacity} 个格子的新空间并复制旧元素，然后写入末尾。均摊仍是 O(1)。`
        : `append(${next})：直接写入末尾空位，O(1)。`,
    );
  };

  const insertAt = () => {
    const next = parseValue();
    if (next === null) return;
    const position = Number.parseInt(index, 10);
    if (!Number.isFinite(position) || position < 0 || position > items.length) {
      setMessage(`索引需要在 0 到 ${items.length} 之间（可以是末尾）。`);
      return;
    }
    if (items.length >= MAX_ITEMS) {
      setMessage(`演示最多放置 ${MAX_ITEMS} 个元素。`);
      return;
    }
    const nextItems = [...items];
    nextItems.splice(position, 0, next);
    const grew = nextItems.length > capacity;
    setItems(nextItems);
    if (grew) setCapacity(capacity * 2);
    flash(
      Array.from({ length: items.length - position + 1 }, (_, i) => position + i),
      `insert(${position}, ${next})：从索引 ${position} 开始的 ${items.length - position} 个元素整体右移，O(n)。`,
    );
  };

  const removeAt = () => {
    if (items.length === 0) {
      setMessage('列表已经空了。');
      return;
    }
    const position = Number.parseInt(index, 10);
    if (!Number.isFinite(position) || position < 0 || position >= items.length) {
      setMessage(`删除时索引需要在 0 到 ${items.length - 1} 之间。`);
      return;
    }
    const removed = items[position];
    const nextItems = items.filter((_, i) => i !== position);
    setItems(nextItems);
    flash(
      Array.from({ length: Math.max(0, items.length - position - 1) }, (_, i) => position + i),
      `删除索引 ${position} 的 ${removed}：后面 ${items.length - position - 1} 个元素左移补位，O(n)。`,
    );
  };

  const reverse = () => {
    setItems([...items].reverse());
    flash(
      items.map((_, i) => i),
      '双指针从两端向中间交换，只用 O(1) 额外空间。',
    );
  };

  const reset = () => {
    setItems(INITIAL);
    setCapacity(8);
    setHighlight([]);
    setMessage('已重置。试试在中间插入或删除，观察后续元素的搬移。');
  };

  const slots = Math.max(capacity, items.length + 1);

  return (
    <VizFrame
      title="数组的内存布局"
      hint="空槽表示已分配但未使用；扩容时容量翻倍。"
      controls={
        <>
          <input
            className="viz-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="值"
            aria-label="要插入的值"
          />
          <input
            className="viz-input !w-14"
            value={index}
            onChange={(event) => setIndex(event.target.value)}
            placeholder="索引"
            aria-label="索引位置"
          />
          <button type="button" className="viz-btn" onClick={append}>
            <ArrowDownToLine size={11} />
            尾部追加
          </button>
          <button type="button" className="viz-btn" onClick={insertAt}>
            <CornerDownRight size={11} />
            插入
          </button>
          <button type="button" className="viz-btn" onClick={removeAt}>
            <Trash2 size={11} />
            删除
          </button>
          <button type="button" className="viz-btn" onClick={reverse}>
            <Wand2 size={11} />
            反转
          </button>
          <button type="button" className="viz-btn" onClick={reset} aria-label="重置演示">
            <RotateCcw size={11} />
          </button>
        </>
      }
      status={message}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-mist-500">
          continuous memory
        </span>
        <div className="flex items-center gap-2 font-mono text-[9px] text-mist-500">
          <span>
            len <span className="text-mist-200">{items.length}</span>
          </span>
          <span className="text-white/15">/</span>
          <span>
            cap <span className="text-amber">{capacity}</span>
          </span>
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="flex min-w-max items-end gap-1.5">
          {Array.from({ length: slots }, (_, i) => {
            const filled = i < items.length;
            const active = highlight.includes(i);
            return (
              <div key={i} className="flex w-10 flex-col items-center gap-1">
                <span className="font-mono text-[8px] text-mist-600">[{i}]</span>
                <div
                  className="flex h-11 w-10 items-center justify-center rounded-md border font-mono text-[12px] transition-all duration-300"
                  style={{
                    borderColor: active
                      ? 'var(--accent)'
                      : filled
                        ? 'rgba(255,255,255,0.14)'
                        : 'rgba(255,255,255,0.06)',
                    background: active
                      ? 'color-mix(in srgb, var(--accent) 16%, transparent)'
                      : filled
                        ? 'rgba(255,255,255,0.04)'
                        : 'rgba(255,255,255,0.012)',
                    color: active ? 'var(--accent)' : filled ? '#dbe7f3' : 'transparent',
                    boxShadow: active
                      ? '0 0 18px color-mix(in srgb, var(--accent) 25%, transparent)'
                      : 'none',
                    transform: active ? 'translateY(-2px)' : 'none',
                  }}
                >
                  {filled ? items[i] : '·'}
                </div>
                <span className="font-mono text-[7px] text-mist-600/70">
                  0x{(0x100 + i * 4).toString(16)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <div className="flex h-1 flex-1 gap-[3px] overflow-hidden rounded-full">
          {Array.from({ length: slots }, (_, i) => (
            <span
              key={i}
              className="h-full flex-1 rounded-full transition-colors"
              style={{
                background:
                  i < items.length
                    ? 'var(--accent)'
                    : 'rgba(255,255,255,0.07)',
                opacity: i < items.length ? 0.65 : 1,
              }}
            />
          ))}
        </div>
        <span className="font-mono text-[8px] text-mist-600">4 bytes / slot</span>
      </div>
    </VizFrame>
  );
}
