import { useEffect, useRef, useState } from 'react';
import { ArrowLeftToLine, ArrowRightToLine, RotateCcw, Trash2, Undo2 } from 'lucide-react';
import { VizFrame } from './VizFrame';

const INITIAL = [4, 9, 2];
const INITIAL_ADDRESSES = ['0x7A2', '0x1C4', '0x9F0'];

export function LinkedListViz() {
  const [values, setValues] = useState<number[]>(INITIAL);
  const [addresses, setAddresses] = useState<string[]>(INITIAL_ADDRESSES);
  const [value, setValue] = useState('5');
  const [message, setMessage] = useState(
    '节点在内存里可以不相邻，next 指针把它们串起来。头部插入只需改两条指针，O(1)。',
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
    timer.current = window.setTimeout(() => setHighlight(null), 750);
  };

  const makeAddress = () =>
    `0x${Math.floor(0x100 + Math.random() * 0xeff)
      .toString(16)
      .toUpperCase()}`;

  const parseValue = () => {
    const parsed = Number.parseInt(value, 10);
    if (!Number.isFinite(parsed)) {
      setMessage('请输入一个整数。');
      return null;
    }
    return parsed;
  };

  const pushHead = () => {
    const next = parseValue();
    if (next === null) return;
    if (values.length >= 8) {
      setMessage('演示最多 8 个节点。');
      return;
    }
    setValues([next, ...values]);
    setAddresses([makeAddress(), ...addresses]);
    flash(0, `头插 ${next}：新节点的 next 指向原 head，head 指向新节点。O(1)。`);
  };

  const pushTail = () => {
    const next = parseValue();
    if (next === null) return;
    if (values.length >= 8) {
      setMessage('演示最多 8 个节点。');
      return;
    }
    setValues([...values, next]);
    setAddresses([...addresses, makeAddress()]);
    flash(values.length, `尾插 ${next}：单链表需要从头走到最后一个节点，O(n)。`);
  };

  const removeHead = () => {
    if (values.length === 0) {
      setMessage('链表为空。');
      return;
    }
    const removed = values[0];
    setValues(values.slice(1));
    setAddresses(addresses.slice(1));
    flash(0, `删除头节点 ${removed}：head = head.next，O(1)。`);
  };

  const reverse = () => {
    setValues([...values].reverse());
    setAddresses([...addresses].reverse());
    flash(
      null,
      '反转链表：依次把每个节点的 next 指向前一个节点，最后更新 head。O(n)。',
    );
  };

  const reset = () => {
    setValues(INITIAL);
    setAddresses(INITIAL_ADDRESSES);
    setHighlight(null);
    setMessage('已重置。试试头插和尾插，再观察指针的变化。');
  };

  return (
    <VizFrame
      title="节点与指针"
      hint="每个节点保存 val 和 next；NULL 表示链表结束。"
      controls={
        <>
          <input
            className="viz-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="值"
            aria-label="节点值"
          />
          <button type="button" className="viz-btn viz-btn-accent" onClick={pushHead}>
            <ArrowLeftToLine size={11} />
            头插
          </button>
          <button type="button" className="viz-btn" onClick={pushTail}>
            <ArrowRightToLine size={11} />
            尾插
          </button>
          <button type="button" className="viz-btn" onClick={removeHead}>
            <Trash2 size={11} />
            删头
          </button>
          <button type="button" className="viz-btn" onClick={reverse}>
            <Undo2 size={11} />
            反转
          </button>
          <button type="button" className="viz-btn" onClick={reset} aria-label="重置演示">
            <RotateCcw size={11} />
          </button>
        </>
      }
      status={message}
    >
      <div className="flex min-h-[170px] flex-col justify-center">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-violet">head</span>
          <span className="font-mono text-[8px] text-mist-600">size {values.length}</span>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="flex min-w-max items-center">
            {values.length === 0 ? (
              <div className="flex h-[68px] w-28 items-center justify-center rounded-lg border border-dashed border-white/10 font-mono text-[10px] text-mist-600">
                空链表
                <span className="ml-1 text-violet">head = None</span>
              </div>
            ) : (
              values.map((item, index) => {
                const active = highlight === index;
                return (
                  <div key={`${index}-${addresses[index]}`} className="flex items-center">
                    <div className="flex flex-col items-center gap-1">
                      <span className="font-mono text-[7px] text-mist-600">
                        {addresses[index]}
                      </span>
                      <div
                        className="relative min-w-[54px] rounded-lg border px-2 pb-2 pt-4 transition-all duration-300"
                        style={{
                          borderColor: active
                            ? 'var(--accent)'
                            : 'rgba(255,255,255,0.13)',
                          background: active
                            ? 'color-mix(in srgb, var(--accent) 14%, transparent)'
                            : 'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
                          boxShadow: active
                            ? '0 0 22px color-mix(in srgb, var(--accent) 22%, transparent)'
                            : 'none',
                          transform: active ? 'translateY(-3px)' : 'none',
                        }}
                      >
                        <span className="absolute left-2 top-1 font-mono text-[6.5px] uppercase tracking-wider text-mist-600">
                          node {index}
                        </span>
                        <div className="text-center font-mono text-[13px] text-mist-100">
                          {item}
                        </div>
                        <span
                          className="absolute right-[-4px] top-1/2 h-[7px] w-[7px] -translate-y-1/2 rounded-full border"
                          style={{
                            background: 'var(--accent)',
                            borderColor: 'rgba(0,0,0,0.35)',
                            opacity: 0.75,
                          }}
                        />
                      </div>
                      <span className="font-mono text-[7px] text-mist-600">next</span>
                    </div>
                    <div className="flex h-[50px] w-5 items-center justify-center">
                      <div className="relative h-px w-full bg-white/20">
                        <span className="absolute -right-0.5 -top-[3px] h-[6px] w-[6px] rotate-45 border-r border-t border-white/30" />
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            {values.length > 0 && (
              <div className="flex flex-col items-center gap-1">
                <span className="font-mono text-[7px] text-mist-600">end</span>
                <div className="flex h-[50px] min-w-[42px] items-center justify-center rounded-lg border border-dashed border-white/10 px-2 font-mono text-[9px] text-mist-600">
                  NULL
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-2 flex items-center gap-4 font-mono text-[8px] text-mist-600">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-violet/70" />
            val
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full border border-white/25" />
            next pointer
          </span>
        </div>
      </div>
    </VizFrame>
  );
}
