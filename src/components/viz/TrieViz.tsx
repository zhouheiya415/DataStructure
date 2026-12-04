import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, RotateCcw, Search } from 'lucide-react';
import { VizFrame } from './VizFrame';

interface TrieNode {
  id: number;
  char: string;
  children: Map<string, TrieNode>;
  end: boolean;
}

interface Layout {
  positions: Map<number, { x: number; y: number }>;
  width: number;
  height: number;
}

let nextId = 1;

function makeNode(char: string): TrieNode {
  return { id: nextId++, char, children: new Map(), end: false };
}

function buildTrie(words: string[]): TrieNode {
  nextId = 1;
  const root = makeNode('·');
  for (const word of words) {
    let node = root;
    for (const char of word) {
      if (!node.children.has(char)) node.children.set(char, makeNode(char));
      node = node.children.get(char) as TrieNode;
    }
    node.end = true;
  }
  return root;
}

function flatten(root: TrieNode): TrieNode[] {
  const output: TrieNode[] = [];
  const walk = (node: TrieNode) => {
    output.push(node);
    for (const child of node.children.values()) walk(child);
  };
  walk(root);
  return output;
}

function layoutTrie(root: TrieNode): Layout {
  const positions = new Map<number, { x: number; y: number }>();
  let leaves = 0;
  let maxDepth = 0;

  const walk = (node: TrieNode, depth: number): number => {
    maxDepth = Math.max(maxDepth, depth);
    let x: number;
    if (node.children.size === 0) {
      x = 40 + leaves * 46;
      leaves += 1;
    } else {
      const childXs = [...node.children.values()].map((child) => walk(child, depth + 1));
      x = (childXs[0] + childXs[childXs.length - 1]) / 2;
    }
    positions.set(node.id, { x, y: 28 + depth * 50 });
    return x;
  };

  walk(root, 0);
  return {
    positions,
    width: Math.max(260, leaves * 46 + 70),
    height: (maxDepth + 1) * 50 + 24,
  };
}

function findNode(root: TrieNode, prefix: string): TrieNode | null {
  let node = root;
  for (const char of prefix) {
    const child = node.children.get(char);
    if (!child) return null;
    node = child;
  }
  return node;
}

function pathTo(root: TrieNode, prefix: string): number[] {
  const ids = [root.id];
  let node = root;
  for (const char of prefix) {
    const child = node.children.get(char);
    if (!child) return [];
    node = child;
    ids.push(node.id);
  }
  return ids;
}

function collectWords(node: TrieNode, prefix: string): string[] {
  const result: string[] = [];
  const walk = (current: TrieNode, text: string) => {
    if (current.end) result.push(text);
    for (const [char, child] of current.children) walk(child, text + char);
  };
  walk(node, prefix);
  return result.sort();
}

const INITIAL_WORDS = ['cat', 'car', 'card', 'dog', 'do'];

export function TrieViz() {
  const [words, setWords] = useState<string[]>(INITIAL_WORDS);
  const [draft, setDraft] = useState('ca');
  const [message, setMessage] = useState(
    '输入前缀 ca，观察 cat、car、card 如何共享 c → a 这段路径。',
  );
  const [highlighted, setHighlighted] = useState<number[]>([]);
  const [candidates, setCandidates] = useState<string[]>([]);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const trie = useMemo(() => buildTrie(words), [words]);
  const layout = useMemo(() => layoutTrie(trie), [trie]);
  const nodes = useMemo(() => flatten(trie), [trie]);
  const highlightedSet = new Set(highlighted);

  const insert = () => {
    const cleaned = draft.trim().toLowerCase();
    if (!cleaned) {
      setMessage('请输入一个单词。');
      return;
    }
    if (!/^[a-z]+$/.test(cleaned)) {
      setMessage('这里只演示小写英文字母。');
      return;
    }
    if (words.includes(cleaned)) {
      setMessage(`"${cleaned}" 已经存在，is_end 已经为 True，不会重复添加。`);
      return;
    }
    if (words.length >= 8) {
      setMessage('演示最多 8 个单词。');
      return;
    }
    setWords([...words, cleaned]);
    setHighlighted([]);
    setCandidates([]);
    setMessage(`insert("${cleaned}")：沿字符找路径，缺失的节点补上，最后把 is_end 设为 True。`);
  };

  const query = () => {
    const cleaned = draft.trim().toLowerCase();
    if (!/^[a-z]*$/.test(cleaned)) {
      setMessage('前缀只能包含小写英文字母。');
      return;
    }
    const node = findNode(trie, cleaned);
    if (!node) {
      setHighlighted([]);
      setCandidates([]);
      setMessage(`starts_with("${cleaned}") → False：路径在 Trie 中走不通。`);
      return;
    }
    const path = pathTo(trie, cleaned);
    setHighlighted(path);
    const results = collectWords(node, cleaned);
    setCandidates(results);
    setMessage(
      cleaned === ''
        ? `空前缀可以从根节点收集所有单词，共 ${results.length} 个。`
        : `starts_with("${cleaned}") → True；从该节点向下收集到 ${results.length} 个完整单词。`,
    );
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setHighlighted([]), 4000);
  };

  const reset = () => {
    setWords(INITIAL_WORDS);
    setDraft('ca');
    setHighlighted([]);
    setCandidates([]);
    setMessage('已重置。试试查询 "car"，再插入 "care" 观察路径扩展。');
  };

  return (
    <VizFrame
      title="共享前缀的字符树"
      hint="从根到节点的一条路径就是一个前缀；圆点表示单词结束。"
      controls={
        <>
          <input
            className="viz-input !w-[80px]"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="word"
            aria-label="要插入或查询的单词"
          />
          <button type="button" className="viz-btn viz-btn-accent" onClick={insert}>
            <Plus size={11} />
            insert
          </button>
          <button type="button" className="viz-btn" onClick={query}>
            <Search size={11} />
            starts_with
          </button>
          <button type="button" className="viz-btn" onClick={reset} aria-label="重置演示">
            <RotateCcw size={11} />
          </button>
        </>
      }
      status={
        <span>
          {message}
          {candidates.length > 0 && (
            <span className="mt-2 flex flex-wrap gap-1">
              {candidates.map((word) => (
                <span
                  key={word}
                  className="rounded border border-violet/25 bg-violet/[0.07] px-1.5 py-0.5 font-mono text-[8.5px] text-violet/90"
                >
                  {word}
                </span>
              ))}
            </span>
          )}
        </span>
      }
    >
      <div className="min-h-[200px] overflow-x-auto">
        <svg
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          className="mx-auto block w-full"
          style={{ maxHeight: 240, minWidth: Math.min(layout.width, 300) }}
          role="img"
          aria-label="前缀树结构图"
        >
          {nodes.map((node) =>
            [...node.children.values()].map((child) => {
              const parentPosition = layout.positions.get(node.id);
              const childPosition = layout.positions.get(child.id);
              if (!parentPosition || !childPosition) return null;
              const active = highlightedSet.has(node.id) && highlightedSet.has(child.id);
              return (
                <line
                  key={`${node.id}-${child.id}`}
                  x1={parentPosition.x}
                  y1={parentPosition.y}
                  x2={childPosition.x}
                  y2={childPosition.y}
                  stroke={
                    active
                      ? 'color-mix(in srgb, var(--accent) 60%, transparent)'
                      : 'rgba(255,255,255,0.14)'
                  }
                  strokeWidth={active ? 1.8 : 1.1}
                />
              );
            }),
          )}
          {nodes.map((node) => {
            const position = layout.positions.get(node.id);
            if (!position) return null;
            const active = highlightedSet.has(node.id);
            return (
              <g key={node.id}>
                <circle
                  cx={position.x}
                  cy={position.y}
                  r={node.char === '·' ? 17 : 15}
                  fill={
                    active
                      ? 'color-mix(in srgb, var(--accent) 20%, #0d141d)'
                      : '#0d141d'
                  }
                  stroke={
                    active
                      ? 'var(--accent)'
                      : 'rgba(255,255,255,0.2)'
                  }
                  strokeWidth={active ? 1.6 : 1.1}
                />
                <text
                  x={position.x}
                  y={position.y + 3.5}
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono Variable', monospace"
                  fontSize={node.char === '·' ? 12 : 11.5}
                  fill={active ? 'var(--accent)' : '#c6d2de'}
                >
                  {node.char}
                </text>
                {node.end && (
                  <circle
                    cx={position.x + 10}
                    cy={position.y + 10}
                    r="3"
                    fill="var(--accent)"
                    stroke="#0d141d"
                    strokeWidth="1"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-1 flex items-center justify-between font-mono text-[8px] text-mist-600">
        <span>{words.length} words · {nodes.length} nodes</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          is_end
        </span>
      </div>
    </VizFrame>
  );
}
