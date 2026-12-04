import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { VizFrame } from './VizFrame';

interface Node {
  value: number;
  left: Node | null;
  right: Node | null;
}

type Traversal = 'in' | 'pre' | 'post' | 'level';

const INITIAL_VALUES = [50, 30, 70, 20, 40, 60, 80];

function build(values: number[]): Node | null {
  let root: Node | null = null;
  for (const value of values) root = insertNode(root, value);
  return root;
}

function insertNode(node: Node | null, value: number): Node {
  if (!node) return { value, left: null, right: null };
  if (value < node.value) return { ...node, left: insertNode(node.left, value) };
  if (value > node.value) return { ...node, right: insertNode(node.right, value) };
  return node;
}

function contains(node: Node | null, value: number): boolean {
  if (!node) return false;
  if (value === node.value) return true;
  return value < node.value ? contains(node.left, value) : contains(node.right, value);
}

function nodeCount(node: Node | null): number {
  if (!node) return 0;
  return 1 + nodeCount(node.left) + nodeCount(node.right);
}

function collect(node: Node | null, output: Node[] = []): Node[] {
  if (!node) return output;
  output.push(node);
  collect(node.left, output);
  collect(node.right, output);
  return output;
}

function inorder(node: Node | null, output: number[] = []): number[] {
  if (!node) return output;
  inorder(node.left, output);
  output.push(node.value);
  inorder(node.right, output);
  return output;
}

function preorder(node: Node | null, output: number[] = []): number[] {
  if (!node) return output;
  output.push(node.value);
  preorder(node.left, output);
  preorder(node.right, output);
  return output;
}

function postorder(node: Node | null, output: number[] = []): number[] {
  if (!node) return output;
  postorder(node.left, output);
  postorder(node.right, output);
  output.push(node.value);
  return output;
}

function levelorder(node: Node | null): number[] {
  if (!node) return [];
  const result: number[] = [];
  const queue: Node[] = [node];
  let head = 0;
  while (head < queue.length) {
    const current = queue[head++];
    result.push(current.value);
    if (current.left) queue.push(current.left);
    if (current.right) queue.push(current.right);
  }
  return result;
}

function layout(root: Node | null) {
  const positions = new Map<Node, { x: number; y: number }>();
  let nextX = 0;
  let maxDepth = 0;
  const spacing = 44;

  const walk = (node: Node | null, depth: number) => {
    if (!node) return;
    walk(node.left, depth + 1);
    positions.set(node, { x: 24 + nextX * spacing, y: 30 + depth * 58 });
    nextX += 1;
    maxDepth = Math.max(maxDepth, depth);
    walk(node.right, depth + 1);
  };
  walk(root, 0);

  return {
    positions,
    width: Math.max(294, nextX * spacing + 32),
    height: (maxDepth + 1) * 58 + 20,
  };
}

const TRAVERSAL_INFO: Record<Traversal, { label: string; order: string }> = {
  in: { label: '中序', order: '左 → 根 → 右' },
  pre: { label: '前序', order: '根 → 左 → 右' },
  post: { label: '后序', order: '左 → 右 → 根' },
  level: { label: '层序', order: '逐层从左到右' },
};

export function BinaryTreeViz() {
  const [root, setRoot] = useState<Node | null>(() => build(INITIAL_VALUES));
  const [value, setValue] = useState('55');
  const [message, setMessage] = useState(
    '这是一棵二叉搜索树：左子树都更小，右子树都更大。点一个遍历方式，观察访问顺序。',
  );
  const [sequence, setSequence] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<Traversal | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (step >= sequence.length - 1) {
      setPlaying(false);
      setMessage(
        `${mode ? TRAVERSAL_INFO[mode].label : ''}遍历完成，共访问 ${sequence.length} 个节点。`,
      );
      return;
    }
    timer.current = window.setTimeout(() => setStep((current) => current + 1), 650);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [playing, step, sequence.length, mode]);

  const startTraversal = (kind: Traversal) => {
    let order: number[] = [];
    if (kind === 'in') order = inorder(root);
    if (kind === 'pre') order = preorder(root);
    if (kind === 'post') order = postorder(root);
    if (kind === 'level') order = levelorder(root);
    setMode(kind);
    setSequence(order);
    setStep(0);
    setPlaying(false);
    setMessage(
      `${TRAVERSAL_INFO[kind].label}遍历（${TRAVERSAL_INFO[kind].order}）开始，当前访问 ${order[0] ?? '空'}。`,
    );
    if (order.length <= 1) return;
    window.setTimeout(() => setPlaying(true), 60);
  };

  const add = () => {
    const next = Number.parseInt(value, 10);
    if (!Number.isFinite(next) || next < 1 || next > 99) {
      setMessage('请输入 1 到 99 之间的整数。');
      return;
    }
    if (contains(root, next)) {
      setMessage(`${next} 已经在树里了。BST 中不允许重复值，这里会选择忽略。`);
      return;
    }
    if (nodeCount(root) >= 11) {
      setMessage('演示最多 11 个节点，避免画布过于拥挤。');
      return;
    }
    setRoot(insertNode(root, next));
    setSequence([]);
    setMode(null);
    setPlaying(false);
    setStep(0);
    setMessage(`插入 ${next}：从根开始比较，小于往左走，大于往右走，找到空位挂上去。`);
  };

  const reset = () => {
    setRoot(build(INITIAL_VALUES));
    setSequence([]);
    setStep(0);
    setPlaying(false);
    setMode(null);
    setMessage('已重置。试试插入 55，它应该落在 50 的右子树的左侧。');
  };

  const { positions, width, height } = useMemo(() => layout(root), [root]);
  const nodes = useMemo(() => collect(root), [root]);
  const visited = new Set(sequence.slice(0, step + 1));
  const currentNode =
    sequence.length > 0 && step < sequence.length ? sequence[step] : null;

  return (
    <VizFrame
      title="二叉搜索树与遍历"
      hint="插入后仍保持有序；遍历会逐步高亮访问顺序。"
      controls={
        <>
          <input
            className="viz-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="值"
            aria-label="要插入的值"
          />
          <button type="button" className="viz-btn viz-btn-accent" onClick={add}>
            <Plus size={11} />
            插入
          </button>
          {(Object.keys(TRAVERSAL_INFO) as Traversal[]).map((kind) => (
            <button
              key={kind}
              type="button"
              className={`viz-btn ${mode === kind ? 'viz-btn-accent' : ''}`}
              onClick={() => startTraversal(kind)}
            >
              {TRAVERSAL_INFO[kind].label}
            </button>
          ))}
          <button type="button" className="viz-btn" onClick={reset} aria-label="重置演示">
            <RotateCcw size={11} />
          </button>
        </>
      }
      status={
        <span>
          {message}
          <span className="mt-2 flex flex-wrap items-center gap-1">
            {sequence.length === 0 ? (
              <span className="text-[9px] text-mist-600">遍历结果会显示在这里</span>
            ) : (
              sequence.map((item, index) => (
                <span
                  key={index}
                  className="rounded px-1.5 py-0.5 font-mono text-[8.5px] transition-colors"
                  style={{
                    background:
                      index <= step
                        ? 'color-mix(in srgb, var(--accent) 12%, transparent)'
                        : 'rgba(255,255,255,0.025)',
                    color:
                      index === step
                        ? 'var(--accent)'
                        : index < step
                          ? '#a4b1c1'
                          : '#55616f',
                    border: '1px solid rgba(255,255,255,0.055)',
                  }}
                >
                  {item}
                </span>
              ))
            )}
          </span>
        </span>
      }
    >
      <div className="min-h-[190px]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="mx-auto block w-full"
          style={{ maxHeight: 230 }}
          role="img"
          aria-label="二叉搜索树结构图"
        >
          {nodes.map((node) => {
            const position = positions.get(node);
            if (!position) return null;
            return (
              <g key={`edges-${node.value}`}>
                {node.left && positions.get(node.left) && (
                  <line
                    x1={position.x}
                    y1={position.y}
                    x2={positions.get(node.left)!.x}
                    y2={positions.get(node.left)!.y}
                    stroke={
                      visited.has(node.value) && visited.has(node.left.value)
                        ? 'color-mix(in srgb, var(--accent) 45%, transparent)'
                        : 'rgba(255,255,255,0.16)'
                    }
                    strokeWidth="1.2"
                  />
                )}
                {node.right && positions.get(node.right) && (
                  <line
                    x1={position.x}
                    y1={position.y}
                    x2={positions.get(node.right)!.x}
                    y2={positions.get(node.right)!.y}
                    stroke={
                      visited.has(node.value) && visited.has(node.right.value)
                        ? 'color-mix(in srgb, var(--accent) 45%, transparent)'
                        : 'rgba(255,255,255,0.16)'
                    }
                    strokeWidth="1.2"
                  />
                )}
              </g>
            );
          })}
          {nodes.map((node) => {
            const position = positions.get(node);
            if (!position) return null;
            const isCurrent = node.value === currentNode;
            const isVisited = visited.has(node.value);
            return (
              <g key={`node-${node.value}`}>
                {isCurrent && (
                  <circle
                    cx={position.x}
                    cy={position.y}
                    r="21"
                    fill="none"
                    stroke="var(--accent)"
                    strokeOpacity="0.25"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={position.x}
                  cy={position.y}
                  r="14"
                  fill={
                    isCurrent
                      ? 'var(--accent)'
                      : isVisited
                        ? 'color-mix(in srgb, var(--accent) 17%, #0d141d)'
                        : '#0d141d'
                  }
                  stroke={
                    isCurrent
                      ? 'var(--accent)'
                      : isVisited
                        ? 'color-mix(in srgb, var(--accent) 45%, transparent)'
                        : 'rgba(255,255,255,0.2)'
                  }
                  strokeWidth="1.2"
                />
                <text
                  x={position.x}
                  y={position.y + 3.5}
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono Variable', monospace"
                  fontSize="12.5"
                  fill={isCurrent ? '#06150e' : isVisited ? '#c9ffe9' : '#c6d2de'}
                >
                  {node.value}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {sequence.length > 0 && (
        <div className="mt-1 text-center font-mono text-[8px] uppercase tracking-[0.12em] text-mist-600">
          step {Math.min(step + 1, sequence.length)} / {sequence.length} ·{' '}
          {mode ? TRAVERSAL_INFO[mode].order : ''}
        </div>
      )}
    </VizFrame>
  );
}
