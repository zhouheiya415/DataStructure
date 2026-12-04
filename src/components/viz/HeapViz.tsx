import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowUpFromLine, RotateCcw } from 'lucide-react';
import { VizFrame } from './VizFrame';

const INITIAL = [2, 5, 8, 9, 11, 15, 20];

function siftUp(values: number[], index: number): number {
  let current = index;
  while (current > 0) {
    const parent = (current - 1) >> 1;
    if (values[parent] <= values[current]) break;
    [values[parent], values[current]] = [values[current], values[parent]];
    current = parent;
  }
  return current;
}

function siftDown(values: number[], index: number): number {
  let current = index;
  while (true) {
    let smallest = current;
    const left = 2 * current + 1;
    const right = 2 * current + 2;
    if (left < values.length && values[left] < values[smallest]) smallest = left;
    if (right < values.length && values[right] < values[smallest]) smallest = right;
    if (smallest === current) break;
    [values[current], values[smallest]] = [values[smallest], values[current]];
    current = smallest;
  }
  return current;
}

function positionsFor(size: number) {
  const width = 360;
  const depth = size > 0 ? Math.floor(Math.log2(size)) : 0;
  const height = (depth + 1) * 64 + 24;
  const positions = Array.from({ length: size }, (_, index) => {
    const level = Math.floor(Math.log2(index + 1));
    const start = 2 ** level - 1;
    const offset = index - start;
    const count = 2 ** level;
    return {
      x: ((offset + 0.5) * width) / count,
      y: 30 + level * 64,
    };
  });
  return { positions, width, height };
}

export function HeapViz() {
  const [heap, setHeap] = useState<number[]>(INITIAL);
  const [value, setValue] = useState('3');
  const [message, setMessage] = useState(
    '最小堆：每个父节点都不大于它的孩子。堆顶 2 永远是当前最小值。',
  );
  const [active, setActive] = useState<number | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const flash = (index: number | null, text: string) => {
    setActive(index);
    setMessage(text);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(null), 1100);
  };

  const push = () => {
    const next = Number.parseInt(value, 10);
    if (!Number.isFinite(next)) {
      setMessage('请输入一个整数。');
      return;
    }
    if (heap.length >= 12) {
      setMessage('演示最多 12 个元素。');
      return;
    }
    const copy = [...heap, next];
    const finalIndex = siftUp(copy, copy.length - 1);
    setHeap(copy);
    flash(
      finalIndex,
      `push(${next})：放到数组末尾，然后不断与父节点比较上浮，最终停在索引 ${finalIndex}。O(log n)。`,
    );
  };

  const pop = () => {
    if (heap.length === 0) {
      setMessage('堆为空。');
      return;
    }
    const root = heap[0];
    const copy = [...heap];
    const last = copy.pop() as number;
    if (copy.length > 0) {
      copy[0] = last;
      const finalIndex = siftDown(copy, 0);
      setHeap(copy);
      flash(
        finalIndex,
        `pop() → ${root}：把末尾的 ${last} 放到根，再与较小的孩子交换下沉，停在索引 ${finalIndex}。O(log n)。`,
      );
    } else {
      setHeap([]);
      flash(null, `pop() → ${root}：堆已经空了。`);
    }
  };

  const reset = () => {
    setHeap(INITIAL);
    setActive(null);
    setMessage('已重置。试试 push(3)，观察它如何一路上浮到堆顶。');
  };

  const { positions, width, height } = positionsFor(heap.length);

  return (
    <VizFrame
      title="数组里的完全二叉树"
      hint="父节点索引 (i-1)//2，孩子 2i+1 / 2i+2。"
      controls={
        <>
          <input
            className="viz-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="值"
            aria-label="要插入的值"
          />
          <button type="button" className="viz-btn viz-btn-accent" onClick={push}>
            <ArrowDownToLine size={11} />
            push
          </button>
          <button type="button" className="viz-btn" onClick={pop}>
            <ArrowUpFromLine size={11} />
            pop
          </button>
          <button type="button" className="viz-btn" onClick={reset} aria-label="重置演示">
            <RotateCcw size={11} />
          </button>
        </>
      }
      status={
        <span>
          {message}
          <span className="mt-1 block font-mono text-[9px] text-mist-500">
            array = [{heap.join(', ')}]
          </span>
        </span>
      }
    >
      <div className="min-h-[210px]">
        {heap.length === 0 ? (
          <div className="flex h-[180px] items-center justify-center font-mono text-[10px] text-mist-600">
            空堆
          </div>
        ) : (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="mx-auto block w-full"
            style={{ maxHeight: 240 }}
            role="img"
            aria-label="最小堆的完全二叉树结构"
          >
            {heap.map((_, index) => {
              if (index === 0) return null;
              const parent = (index - 1) >> 1;
              const from = positions[parent];
              const to = positions[index];
              return (
                <line
                  key={`edge-${index}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.1"
                />
              );
            })}
            {heap.map((item, index) => {
              const position = positions[index];
              const isActive = active === index;
              const isRoot = index === 0;
              return (
                <g key={`heap-node-${index}-${item}`}>
                  {isActive && (
                    <circle
                      cx={position.x}
                      cy={position.y}
                      r="20"
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity="0.28"
                    />
                  )}
                  <circle
                    cx={position.x}
                    cy={position.y}
                    r="13"
                    fill={
                      isActive
                        ? 'var(--accent)'
                        : isRoot
                          ? 'color-mix(in srgb, var(--accent) 17%, #0d141d)'
                          : '#0d141d'
                    }
                    stroke={
                      isActive
                        ? 'var(--accent)'
                        : isRoot
                          ? 'color-mix(in srgb, var(--accent) 45%, transparent)'
                          : 'rgba(255,255,255,0.19)'
                    }
                    strokeWidth="1.1"
                  />
                  <text
                    x={position.x}
                    y={position.y + 3.4}
                    textAnchor="middle"
                    fontFamily="'JetBrains Mono Variable', monospace"
                    fontSize="12"
                    fill={isActive ? '#06150e' : '#c6d2de'}
                  >
                    {item}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      <div className="no-scrollbar mt-2 flex items-center gap-1.5 overflow-x-auto pb-1">
        {heap.map((item, index) => (
          <div key={`${index}-${item}`} className="flex min-w-[32px] flex-col items-center gap-1">
            <span
              className="flex h-8 w-8 items-center justify-center rounded border font-mono text-[10px] transition-colors"
              style={{
                borderColor:
                  active === index
                    ? 'var(--accent)'
                    : 'rgba(255,255,255,0.09)',
                background:
                  active === index
                    ? 'color-mix(in srgb, var(--accent) 14%, transparent)'
                    : 'rgba(255,255,255,0.025)',
                color: active === index ? 'var(--accent)' : '#a4b1c1',
              }}
            >
              {item}
            </span>
            <span className="font-mono text-[7px] text-mist-600">{index}</span>
          </div>
        ))}
        {heap.length === 0 && (
          <span className="font-mono text-[9px] text-mist-600">[]</span>
        )}
      </div>
    </VizFrame>
  );
}
