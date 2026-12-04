import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowUpFromLine, RotateCcw } from 'lucide-react';
import { VizFrame } from './VizFrame';

const INITIAL = [3, 7, 12];

export function StackViz() {
  const [stack, setStack] = useState<number[]>(INITIAL);
  const [value, setValue] = useState('9');
  const [message, setMessage] = useState(
    '栈只从顶部进出。最后压入的 12 现在位于栈顶，下一次 pop 会先离开。',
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

  const push = () => {
    const next = Number.parseInt(value, 10);
    if (!Number.isFinite(next)) {
      setMessage('请输入一个整数。');
      return;
    }
    if (stack.length >= 7) {
      setMessage('演示最多放 7 个元素。');
      return;
    }
    setStack([...stack, next]);
    flash(stack.length, `push(${next}) → stack.append(${next})：新元素压入栈顶，O(1)。`);
  };

  const pop = () => {
    if (stack.length === 0) {
      setMessage('栈空时不能 pop。先 push 一些元素吧。');
      return;
    }
    const top = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    flash(stack.length - 2, `pop() → ${top}：栈顶元素离开，O(1)。下一个栈顶暴露出来。`);
  };

  const reset = () => {
    setStack(INITIAL);
    setHighlight(null);
    setMessage('已重置。push 和 pop 都只发生在栈顶。');
  };

  return (
    <VizFrame
      title="后进先出"
      hint="栈底固定，栈顶浮动。所有操作只碰栈顶。"
      controls={
        <>
          <input
            className="viz-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="值"
            aria-label="要入栈的值"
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
      status={message}
    >
      <div className="flex min-h-[190px] items-end justify-center gap-5">
        <div className="flex flex-col items-center pb-1">
          <span className="mb-2 font-mono text-[8px] uppercase tracking-[0.16em] text-amber/80">
            top
          </span>
          <div className="h-[126px] w-px bg-gradient-to-b from-amber/60 to-transparent" />
        </div>

        <div className="flex w-[180px] flex-col justify-end">
          {stack.length === 0 ? (
            <div className="flex h-[140px] items-center justify-center rounded-t-lg border border-dashed border-white/10 text-[11px] text-mist-600">
              空栈
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              {[...stack].reverse().map((item, reverseIndex) => {
                const realIndex = stack.length - 1 - reverseIndex;
                const isTop = realIndex === stack.length - 1;
                const active = highlight === realIndex;
                return (
                  <div
                    key={`${realIndex}-${item}`}
                    className="relative flex h-[30px] items-center justify-center rounded-md border font-mono text-[12px] transition-all duration-300"
                    style={{
                      borderColor: active
                        ? 'var(--accent)'
                        : isTop
                          ? 'color-mix(in srgb, var(--accent) 28%, transparent)'
                          : 'rgba(255,255,255,0.1)',
                      background: active
                        ? 'color-mix(in srgb, var(--accent) 16%, transparent)'
                        : isTop
                          ? 'color-mix(in srgb, var(--accent) 7%, transparent)'
                          : 'rgba(255,255,255,0.035)',
                      color: active || isTop ? 'var(--accent)' : '#c6d2de',
                      transform: active ? 'translateY(-3px)' : 'none',
                      boxShadow: active
                        ? '0 0 20px color-mix(in srgb, var(--accent) 22%, transparent)'
                        : 'none',
                    }}
                  >
                    {item}
                    {isTop && (
                      <span className="absolute right-2 font-mono text-[7px] uppercase tracking-wider text-amber/60">
                        top
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          <div className="h-[3px] w-full rounded-full bg-amber/30" />
          <div className="mt-1 text-center font-mono text-[8px] uppercase tracking-[0.16em] text-mist-600">
            bottom
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 pb-8">
          <span className="rounded-full border border-white/10 px-2 py-1 font-mono text-[8px] text-mist-500">
            LIFO
          </span>
          <span className="font-mono text-[8px] text-mist-600">size {stack.length}</span>
        </div>
      </div>
    </VizFrame>
  );
}
