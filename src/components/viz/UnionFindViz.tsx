import { useMemo, useState } from 'react';
import { GitMerge, RotateCcw, Search } from 'lucide-react';
import { VizFrame } from './VizFrame';

const N = 8;
const INITIAL_UNIONS: [number, number][] = [
  [0, 1],
  [2, 3],
  [3, 4],
  [5, 6],
  [1, 2],
];

const COMPONENT_COLORS = [
  '#74f2c0',
  '#ffcf7a',
  '#8ab8ff',
  '#ff9a9a',
  '#c3a6ff',
  '#d7f77a',
];

function findPath(parent: number[], x: number): { root: number; path: number[] } {
  let root = x;
  const path: number[] = [x];
  while (parent[root] !== root) {
    root = parent[root];
    path.push(root);
  }
  return { root, path };
}

function findRoot(parent: number[], x: number): number {
  let current = x;
  while (parent[current] !== current) current = parent[current];
  return current;
}

function createState() {
  const parent = Array.from({ length: N }, (_, index) => index);
  const size = Array(N).fill(1);
  for (const [a, b] of INITIAL_UNIONS) {
    const ra = findRoot(parent, a);
    const rb = findRoot(parent, b);
    if (ra === rb) continue;
    if (size[ra] < size[rb]) {
      parent[ra] = rb;
      size[rb] += size[ra];
    } else {
      parent[rb] = ra;
      size[ra] += size[rb];
    }
  }
  return { parent, size };
}

export function UnionFindViz() {
  const [{ parent, size }, setState] = useState(createState);
  const [a, setA] = useState('7');
  const [b, setB] = useState('0');
  const [target, setTarget] = useState('4');
  const [message, setMessage] = useState(
    '8 个节点已经分成 3 个集合。相同颜色的节点属于同一个连通分量。',
  );
  const [activePath, setActivePath] = useState<number[]>([]);

  const roots = parent.map((_, index) => findRoot(parent, index));
  const uniqueRoots = [...new Set(roots)].sort((a, b) => a - b);
  const components = uniqueRoots.length;
  const colorFor = (node: number) => {
    const root = roots[node];
    const colorIndex = uniqueRoots.indexOf(root);
    return COMPONENT_COLORS[colorIndex % COMPONENT_COLORS.length];
  };

  const union = () => {
    const left = Number.parseInt(a, 10);
    const right = Number.parseInt(b, 10);
    if (!Number.isFinite(left) || !Number.isFinite(right)) return;
    const nextParent = [...parent];
    const nextSize = [...size];
    const resultA = findPath(nextParent, left);
    const resultB = findPath(nextParent, right);
    // 路径压缩
    for (const node of resultA.path) nextParent[node] = resultA.root;
    for (const node of resultB.path) nextParent[node] = resultB.root;

    if (resultA.root === resultB.root) {
      setActivePath([...resultA.path, ...resultB.path]);
      setMessage(
        `union(${left}, ${right}) → False：它们已经属于同一个集合（根都是 ${resultA.root}）。`,
      );
      setState({ parent: nextParent, size: nextSize });
      return;
    }

    let newRoot = resultA.root;
    let childRoot = resultB.root;
    if (nextSize[newRoot] < nextSize[childRoot]) {
      [newRoot, childRoot] = [childRoot, newRoot];
    }
    nextParent[childRoot] = newRoot;
    nextSize[newRoot] += nextSize[childRoot];
    setState({ parent: nextParent, size: nextSize });
    setActivePath([...resultA.path, ...resultB.path]);
    setMessage(
      `union(${left}, ${right})：根 ${resultA.root} 与 ${resultB.root} 不同，把较小的树挂到较大的树下，集合数量减一。`,
    );
  };

  const find = () => {
    const value = Number.parseInt(target, 10);
    if (!Number.isFinite(value)) return;
    const nextParent = [...parent];
    const result = findPath(nextParent, value);
    for (const node of result.path) nextParent[node] = result.root;
    setState({ parent: nextParent, size });
    setActivePath(result.path);
    setMessage(
      `find(${value})：沿父指针走到根 ${result.root}，路径 ${result.path.join(' → ')} 被压缩，之后查找更快。`,
    );
  };

  const reset = () => {
    setState(createState());
    setActivePath([]);
    setA('7');
    setB('0');
    setTarget('4');
    setMessage('已重置。试试 union(7, 5)，观察两个集合如何合并。');
  };

  const rootLabels = useMemo(
    () => Array.from({ length: N }, (_, node) => `${node}:${roots[node]}`),
    [roots],
  );

  return (
    <VizFrame
      title="父指针森林与路径压缩"
      hint="每个节点指向父节点；根的父节点就是它自己。"
      controls={
        <>
          <select
            className="viz-input !w-[46px]"
            value={a}
            onChange={(event) => setA(event.target.value)}
            aria-label="合并的第一个节点"
          >
            {Array.from({ length: N }, (_, i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          <select
            className="viz-input !w-[46px]"
            value={b}
            onChange={(event) => setB(event.target.value)}
            aria-label="合并的第二个节点"
          >
            {Array.from({ length: N }, (_, i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          <button type="button" className="viz-btn viz-btn-accent" onClick={union}>
            <GitMerge size={11} />
            union
          </button>
          <select
            className="viz-input !w-[46px]"
            value={target}
            onChange={(event) => setTarget(event.target.value)}
            aria-label="要查找的节点"
          >
            {Array.from({ length: N }, (_, i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          <button type="button" className="viz-btn" onClick={find}>
            <Search size={11} />
            find
          </button>
          <button type="button" className="viz-btn" onClick={reset} aria-label="重置演示">
            <RotateCcw size={11} />
          </button>
        </>
      }
      status={message}
    >
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: N }, (_, node) => {
          const color = colorFor(node);
          const active = activePath.includes(node);
          const isRoot = parent[node] === node;
          return (
            <div
              key={node}
              className="flex flex-col items-center gap-1 rounded-lg border px-1 py-2 transition-all"
              style={{
                borderColor: active ? 'var(--accent)' : `${color}40`,
                background: active
                  ? 'color-mix(in srgb, var(--accent) 12%, transparent)'
                  : `${color}0d`,
                boxShadow: active
                  ? '0 0 18px color-mix(in srgb, var(--accent) 18%, transparent)'
                  : 'none',
              }}
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[11px]"
                style={{
                  borderColor: color,
                  color,
                  background: `${color}12`,
                }}
              >
                {node}
              </span>
              <span className="font-mono text-[7.5px] text-mist-500">
                {isRoot ? 'root' : `→ ${parent[node]}`}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-1">
        {rootLabels.map((label) => {
          const [node, root] = label.split(':').map(Number);
          const active = activePath.includes(node);
          return (
            <span
              key={label}
              className="rounded border px-1.5 py-0.5 font-mono text-[8px] transition-colors"
              style={{
                borderColor: active ? 'var(--accent)' : 'rgba(255,255,255,0.08)',
                color: active ? 'var(--accent)' : '#8b98a7',
                background: active
                  ? 'color-mix(in srgb, var(--accent) 8%, transparent)'
                  : 'rgba(255,255,255,0.02)',
              }}
            >
              p[{node}]={root}
            </span>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between font-mono text-[8px] text-mist-600">
        <span>components {components}</span>
        <span>path compression + union by size</span>
      </div>
    </VizFrame>
  );
}
