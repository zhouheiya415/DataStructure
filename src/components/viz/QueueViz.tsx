import { useEffect, useRef, useState } from 'react';
import { ArrowLeftToLine, ArrowRightFromLine, RotateCcw } from 'lucide-react';
import { VizFrame } from './VizFrame';

const INITIAL = [8, 3, 6];

export function QueueViz() {
  const [queue, setQueue] = useState<number[]>(INITIAL);
  const [value, setValue] = useState('11');
  const [message, setMessage] = useState(
    '队头是 8，队尾是 6。入队只发生在队尾，出队只发生在队头。',
  );
  const [highlight, setHighlight] = useState<number | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const flash = (index: number | null, text: string) => {
    setHighlight(index);
    setMessage(text);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setHighlight(null), 700);
  };

  const enqueue = () => {
    const next = Number.parseInt(value, 10);
    if (!Number.isFinite(next)) {
      setMessage('请输入一个整数。');
      return;
    }
    if (queue.length >= 6) {
      setMessage('演示最多排 6 个元素。');
      return;
    }
    setQueue([...queue, next]);
    flash(queue.length, `enqueue(${next}) → q.append(${next})：从队尾进入，O(1)。`);
  };

  const dequeue = () => {
    if (queue.length === 0) {
      setMessage('队列为空，没有可以出队的元素。');
      return;
    }
    const front = queue[0];
    setQueue(queue.slice(1));
    flash(0, `dequeue() → ${front}：队头离开，O(1)。后面的元素依次向前补位。`);
  };

  const reset = () => {
    setQueue(INITIAL);
    setHighlight(null);
    setMessage('已重置。FIFO：先进入的 8 会先离开。');
  };

  return (
    <VizFrame
      title="先进先出"
      hint="元素从右侧进入，从左侧离开。"
      controls={
        <>
          <input
            className="viz-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="值"
            aria-label="要入队的值"
          />
          <button type="button" className="viz-btn viz-btn-accent" onClick={enqueue}>
            <ArrowLeftToLine size={11} />
            enqueue
          </button>
          <button type="button" className="viz-btn" onClick={dequeue}>
            <ArrowRightFromLine size={11} />
            dequeue
          </button>
          <button type="button" className="viz-btn" onClick={reset} aria-label="重置演示">
            <RotateCcw size={11} />
          </button>
        </>
      }
      status={message}
    >
      <div className="flex min-h-[170px] flex-col justify-center">
        <div className="mb-2 flex justify-between px-1 font-mono text-[8px] uppercase tracking-[0.14em]">
          <span className="text-sky">← 队头 head</span>
          <span className="text-mist-500">队尾 tail →</span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {Array.from({ length: 6 }, (_, i) => {
            const filled = i < queue.length;
            const active = highlight === i;
            const isHead = i === 0 && queue.length > 0;
            const isTail = i === queue.length - 1 && queue.length > 0;
            return (
              <div key={i} className="flex min-w-[48px] flex-1 flex-col items-center gap-1.5">
                <div className="flex h-3 items-center font-mono text-[7px] text-sky/70">
                  {isHead ? 'HEAD' : ''}
                </div>
                <div
                  className="flex h-12 w-full items-center justify-center rounded-md border font-mono text-[12px] transition-all duration-300"
                  style={{
                    borderColor: active
                      ? 'var(--accent)'
                      : filled
                        ? 'rgba(255,255,255,0.13)'
                        : 'rgba(255,255,255,0.05)',
                    background: active
                      ? 'color-mix(in srgb, var(--accent) 16%, transparent)'
                      : filled
                        ? 'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))'
                        : 'rgba(255,255,255,0.01)',
                    color: filled ? (active ? 'var(--accent)' : '#dbe7f3') : 'transparent',
                    transform: active ? 'translateY(-2px)' : 'none',
                  }}
                >
                  {filled ? queue[i] : '·'}
                </div>
                <div className="flex h-3 items-center font-mono text-[7px] text-mist-500">
                  {isTail ? 'TAIL' : ''}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-1 flex items-center justify-between px-1">
          <span className="font-mono text-[8px] text-mist-600">out ←</span>
          <div className="mx-2 flex flex-1 items-center gap-1">
            <div className="h-px flex-1 bg-gradient-to-r from-sky/30 via-white/10 to-sky/30" />
            <span className="text-[8px] text-mist-600">FIFO flow</span>
            <div className="h-px flex-1 bg-gradient-to-r from-sky/30 via-white/10 to-sky/30" />
          </div>
          <span className="font-mono text-[8px] text-mist-600">→ in</span>
        </div>
        <div className="mt-3 text-center font-mono text-[8px] text-mist-600">
          size {queue.length} / 6
        </div>
      </div>
    </VizFrame>
  );
}
