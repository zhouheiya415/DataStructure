import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Search, Trash2, Plus } from 'lucide-react';
import { VizFrame } from './VizFrame';

const BUCKET_COUNT = 7;

function hashKey(key: string): number {
  let total = 0;
  for (let i = 0; i < key.length; i += 1) {
    total += (i + 1) * key.charCodeAt(i);
  }
  return total % BUCKET_COUNT;
}

function createBuckets(keys: string[]): string[][] {
  const buckets: string[][] = Array.from({ length: BUCKET_COUNT }, () => []);
  for (const key of keys) buckets[hashKey(key)].push(key);
  return buckets;
}

const INITIAL = createBuckets(['apple', 'kiwi', 'melon']);

export function HashTableViz() {
  const [buckets, setBuckets] = useState<string[][]>(INITIAL);
  const [key, setKey] = useState('pear');
  const [message, setMessage] = useState(
    'h(key) = (Σ 位置 × 字符编码) % 7。apple 与 melon 都落在桶 5，形成一条链。',
  );
  const [activeBucket, setActiveBucket] = useState<number | null>(null);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const flash = (bucketIndex: number, item: string | null, text: string) => {
    setActiveBucket(bucketIndex);
    setActiveKey(item);
    setMessage(text);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setActiveBucket(null);
      setActiveKey(null);
    }, 1000);
  };

  const normalizedKey = () => {
    const cleaned = key.trim().toLowerCase();
    if (!cleaned) {
      setMessage('请输入一个 key。');
      return null;
    }
    if (cleaned.length > 10) {
      setMessage('演示中 key 最多 10 个字符。');
      return null;
    }
    return cleaned;
  };

  const total = buckets.reduce((sum, bucket) => sum + bucket.length, 0);

  const insert = () => {
    const cleaned = normalizedKey();
    if (!cleaned) return;
    const index = hashKey(cleaned);
    if (buckets[index].includes(cleaned)) {
      flash(index, cleaned, `"${cleaned}" 已经在桶 ${index} 中，put 会更新它的 value，不会重复插入。`);
      return;
    }
    if (total >= 12) {
      setMessage('演示最多放 12 个 key。真实哈希表会在此时扩容并 rehash。');
      return;
    }
    const next = buckets.map((bucket, i) => (i === index ? [...bucket, cleaned] : bucket));
    setBuckets(next);
    flash(
      index,
      cleaned,
      `put("${cleaned}")：h = ${hashKey(cleaned)} → 桶 ${index}，挂到链尾。平均 O(1)。`,
    );
  };

  const find = () => {
    const cleaned = normalizedKey();
    if (!cleaned) return;
    const index = hashKey(cleaned);
    const exists = buckets[index].includes(cleaned);
    flash(
      index,
      exists ? cleaned : null,
      exists
        ? `get("${cleaned}")：定位桶 ${index}，在桶内找到它，平均 O(1)。`
        : `get("${cleaned}")：定位桶 ${index}，桶内没有这个 key，返回 -1。`,
    );
  };

  const remove = () => {
    const cleaned = normalizedKey();
    if (!cleaned) return;
    const index = hashKey(cleaned);
    if (!buckets[index].includes(cleaned)) {
      flash(index, null, `"${cleaned}" 不在桶 ${index} 中，无需删除。`);
      return;
    }
    const next = buckets.map((bucket, i) =>
      i === index ? bucket.filter((item) => item !== cleaned) : bucket,
    );
    setBuckets(next);
    flash(index, cleaned, `remove("${cleaned}")：从桶 ${index} 的链中摘除，后面的元素补位。`);
  };

  const reset = () => {
    setBuckets(createBuckets(['apple', 'kiwi', 'melon']));
    setActiveBucket(null);
    setActiveKey(null);
    setMessage('已重置。试试插入 "pear" 或查找 "kiwi"。');
  };

  return (
    <VizFrame
      title="哈希桶与链地址法"
      hint="哈希到同一个桶的 key 会排成一条链。"
      controls={
        <>
          <input
            className="viz-input !w-[84px]"
            value={key}
            onChange={(event) => setKey(event.target.value)}
            placeholder="key"
            aria-label="哈希表的 key"
          />
          <button type="button" className="viz-btn viz-btn-accent" onClick={insert}>
            <Plus size={11} />
            put
          </button>
          <button type="button" className="viz-btn" onClick={find}>
            <Search size={11} />
            get
          </button>
          <button type="button" className="viz-btn" onClick={remove}>
            <Trash2 size={11} />
            remove
          </button>
          <button type="button" className="viz-btn" onClick={reset} aria-label="重置演示">
            <RotateCcw size={11} />
          </button>
        </>
      }
      status={
        <span>
          {message}
          <span className="mt-1 flex items-center gap-2 text-[9px]">
            <span>load factor</span>
            <span className="h-1 w-16 overflow-hidden rounded-full bg-white/[0.06]">
              <span
                className="block h-full rounded-full bg-rose/60 transition-all"
                style={{ width: `${(total / BUCKET_COUNT) * 100}%` }}
              />
            </span>
            <span>
              {total}/{BUCKET_COUNT}
            </span>
          </span>
        </span>
      }
    >
      <div className="space-y-1">
        {buckets.map((bucket, index) => {
          const active = activeBucket === index;
          return (
            <div
              key={index}
              className="flex min-h-[26px] items-center gap-1.5 rounded-md px-1 py-0.5 transition-colors"
              style={{
                background: active ? 'color-mix(in srgb, var(--accent) 6%, transparent)' : 'transparent',
              }}
            >
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded border font-mono text-[8px] transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'rgba(255,255,255,0.09)',
                  color: active ? 'var(--accent)' : '#6d7a89',
                  background: active ? 'color-mix(in srgb, var(--accent) 10%, transparent)' : 'rgba(0,0,0,0.15)',
                }}
              >
                {index}
              </span>
              <span className="w-3 text-center font-mono text-[8px] text-mist-600">→</span>
              {bucket.length === 0 ? (
                <span className="font-mono text-[8px] text-mist-600/60">empty</span>
              ) : (
                <div className="flex flex-wrap items-center gap-1">
                  {bucket.map((item, itemIndex) => {
                    const itemActive = active && activeKey === item;
                    return (
                      <span key={item} className="flex items-center gap-1">
                        {itemIndex > 0 && (
                          <span className="font-mono text-[8px] text-mist-600">→</span>
                        )}
                        <span
                          className="rounded border px-1.5 py-0.5 font-mono text-[9px] transition-colors"
                          style={{
                            borderColor: itemActive
                              ? 'var(--accent)'
                              : 'rgba(255,255,255,0.1)',
                            background: itemActive
                              ? 'color-mix(in srgb, var(--accent) 13%, transparent)'
                              : 'rgba(255,255,255,0.035)',
                            color: itemActive ? 'var(--accent)' : '#a4b1c1',
                          }}
                        >
                          {item}
                        </span>
                      </span>
                    );
                  })}
                  <span className="font-mono text-[8px] text-mist-600">→ NULL</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </VizFrame>
  );
}
