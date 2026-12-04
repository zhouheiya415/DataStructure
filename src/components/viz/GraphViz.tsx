import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { VizFrame } from './VizFrame';

type Mode = 'bfs' | 'dfs';

interface Step {
  current: number;
  order: number[];
  frontier: number[];
  visited: number[];
}

const NODE_POSITIONS = [
  { x: 64, y: 112 },
  { x: 174, y: 48 },
  { x: 174, y: 176 },
  { x: 304, y: 48 },
  { x: 304, y: 176 },
  { x: 414, y: 112 },
];

const ADJ: Record<number, number[]> = {
  0: [1, 2],
  1: [0, 3],
  2: [0, 4],
  3: [1, 5],
  4: [2, 5],
  5: [3, 4],
};

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [3, 5],
  [4, 5],
];

function bfsSteps(start: number): Step[] {
  const visited = new Set<number>([start]);
  const queue = [start];
  const order: number[] = [];
  const steps: Step[] = [];
  while (queue.length > 0) {
    const node = queue.shift() as number;
    order.push(node);
    steps.push({
      current: node,
      order: [...order],
      frontier: [...queue],
      visited: [...visited],
    });
    for (const neighbor of ADJ[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return steps;
}

function dfsSteps(start: number): Step[] {
  const visited = new Set<number>();
  const stack = [start];
  const order: number[] = [];
  const steps: Step[] = [];
  while (stack.length > 0) {
    const node = stack.pop() as number;
    if (visited.has(node)) continue;
    visited.add(node);
    order.push(node);
    steps.push({
      current: node,
      order: [...order],
      frontier: [...stack],
      visited: [...visited],
    });
    const neighbors = ADJ[node];
    for (let i = neighbors.length - 1; i >= 0; i -= 1) {
      if (!visited.has(neighbors[i])) stack.push(neighbors[i]);
    }
  }
  return steps;
}

const MODE_LABEL: Record<Mode, string> = {
  bfs: 'BFS · 队列',
  dfs: 'DFS · 栈',
};

export function GraphViz() {
  const [mode, setMode] = useState<Mode | null>(null);
  const [steps, setSteps] = useState<Step[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [start, setStart] = useState(0);
  const [message, setMessage] = useState(
    '点击节点可以换起点，然后选择 BFS 或 DFS。观察队列 / 栈里发生了什么。',
  );
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!playing || steps.length === 0) return;
    if (stepIndex >= steps.length - 1) {
      setPlaying(false);
      setMessage(
        `${mode ? MODE_LABEL[mode] : ''} 遍历完成，访问顺序 ${steps[steps.length - 1].order.join(' → ')}。`,
      );
      return;
    }
    timer.current = window.setTimeout(() => setStepIndex((index) => index + 1), 720);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [playing, stepIndex, steps, mode]);

  const run = (nextMode: Mode, from = start) => {
    const nextSteps = nextMode === 'bfs' ? bfsSteps(from) : dfsSteps(from);
    setMode(nextMode);
    setSteps(nextSteps);
    setStepIndex(0);
    setMessage(
      `${MODE_LABEL[nextMode]}：从节点 ${from} 出发，${
        nextMode === 'bfs' ? '按层扩展' : '沿一条路走到底再回溯'
      }。`,
    );
    setPlaying(nextSteps.length > 1);
  };

  const chooseStart = (node: number) => {
    setStart(node);
    setMode(null);
    setSteps([]);
    setStepIndex(0);
    setPlaying(false);
    setMessage(`已把起点设为节点 ${node}。选择 BFS 或 DFS 开始。`);
  };

  const reset = () => {
    setMode(null);
    setSteps([]);
    setStepIndex(0);
    setPlaying(false);
    setStart(0);
    setMessage('已重置。点击任意节点可以更换 BFS / DFS 的起点。');
  };

  const currentStep = steps[stepIndex];
  const visited = new Set(currentStep?.visited ?? []);
  const frontier = new Set(currentStep?.frontier ?? []);

  return (
    <VizFrame
      title="BFS 与 DFS 的扩散方式"
      hint="点击任意节点换起点；橙色虚线是队列 / 栈中的候选。"
      controls={
        <>
          <button type="button" className="viz-btn viz-btn-accent" onClick={() => run('bfs')}>
            <Play size={10} />
            BFS
          </button>
          <button type="button" className="viz-btn" onClick={() => run('dfs')}>
            <Play size={10} />
            DFS
          </button>
          <span className="flex items-center gap-1.5 rounded-md border border-white/[0.08] px-2 py-1 font-mono text-[9px] text-mist-500">
            start
            <span className="text-sky">{start}</span>
          </span>
          <button type="button" className="viz-btn" onClick={reset} aria-label="重置演示">
            <RotateCcw size={11} />
          </button>
        </>
      }
      status={
        <span>
          {message}
          {mode && currentStep && (
            <span className="mt-1.5 flex flex-wrap items-center gap-1">
              <span className="mr-1 font-mono text-[8px] uppercase tracking-[0.12em] text-mist-600">
                {mode === 'bfs' ? 'queue' : 'stack'}
              </span>
              {currentStep.frontier.length === 0 ? (
                <span className="font-mono text-[8px] text-mist-600">empty</span>
              ) : (
                currentStep.frontier.map((node) => (
                  <span
                    key={node}
                    className="rounded border border-amber/25 bg-amber/[0.06] px-1.5 py-0.5 font-mono text-[8.5px] text-amber/80"
                  >
                    {node}
                  </span>
                ))
              )}
              <span className="ml-auto font-mono text-[8px] text-mist-600">
                step {stepIndex + 1}/{steps.length}
              </span>
            </span>
          )}
        </span>
      }
    >
      <div className="min-h-[180px]">
        <svg
          viewBox="40 20 400 190"
          className="mx-auto block w-full"
          style={{ maxHeight: 210 }}
          role="img"
          aria-label="图的 BFS 与 DFS 可视化"
        >
          {EDGES.map(([a, b]) => {
            const from = NODE_POSITIONS[a];
            const to = NODE_POSITIONS[b];
            const bothVisited = visited.has(a) && visited.has(b);
            return (
              <line
                key={`${a}-${b}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={bothVisited ? 'color-mix(in srgb, var(--accent) 28%, transparent)' : 'rgba(255,255,255,0.14)'}
                strokeWidth="1.3"
              />
            );
          })}
          {NODE_POSITIONS.map((position, node) => {
            const isCurrent = currentStep?.current === node;
            const isVisited = visited.has(node);
            const isFrontier = frontier.has(node);
            return (
              <g
                key={node}
                onClick={() => chooseStart(node)}
                style={{ cursor: 'pointer' }}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') chooseStart(node);
                }}
                aria-label={`选择节点 ${node} 作为起点`}
              >
                <circle
                  cx={position.x}
                  cy={position.y}
                  r="25"
                  fill="transparent"
                />
                {isCurrent && (
                  <circle
                    cx={position.x}
                    cy={position.y}
                    r="24"
                    fill="none"
                    stroke="var(--accent)"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={position.x}
                  cy={position.y}
                  r="18"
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
                      : isFrontier
                        ? 'rgba(255,207,122,0.8)'
                        : isVisited
                          ? 'color-mix(in srgb, var(--accent) 45%, transparent)'
                          : 'rgba(255,255,255,0.2)'
                  }
                  strokeWidth={isFrontier && !isCurrent ? 1.6 : 1.2}
                  strokeDasharray={isFrontier && !isCurrent ? '3 3' : undefined}
                />
                <text
                  x={position.x}
                  y={position.y + 3.6}
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono Variable', monospace"
                  fontSize="12.5"
                  fill={isCurrent ? '#06150e' : '#d1dde9'}
                >
                  {node}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {currentStep && (
        <div className="mt-2 flex flex-wrap items-center gap-1">
          <span className="mr-1 font-mono text-[8px] uppercase tracking-[0.12em] text-mist-600">
            visited
          </span>
          {currentStep.order.map((node, index) => (
            <span key={`${node}-${index}`} className="flex items-center gap-1">
              {index > 0 && <span className="font-mono text-[8px] text-mist-600">→</span>}
              <span
                className="rounded border px-1.5 py-0.5 font-mono text-[8.5px]"
                style={{
                  borderColor:
                    node === currentStep.current
                      ? 'var(--accent)'
                      : 'rgba(255,255,255,0.08)',
                  color:
                    node === currentStep.current ? 'var(--accent)' : '#a4b1c1',
                  background:
                    node === currentStep.current
                      ? 'color-mix(in srgb, var(--accent) 12%, transparent)'
                      : 'rgba(255,255,255,0.02)',
                }}
              >
                {node}
              </span>
            </span>
          ))}
        </div>
      )}
    </VizFrame>
  );
}
