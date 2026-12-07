export type Accent = 'mint' | 'amber' | 'sky' | 'rose' | 'violet' | 'lime';
export type Level = '基础' | '核心' | '进阶';
export type Difficulty = 1 | 2 | 3;

export type AppIcon =
  | 'database'
  | 'search'
  | 'layers'
  | 'route'
  | 'globe'
  | 'cpu'
  | 'network'
  | 'shield'
  | 'zap'
  | 'list'
  | 'tree'
  | 'git'
  | 'box'
  | 'braces'
  | 'compass'
  | 'workflow'
  | 'message'
  | 'map'
  | 'table'
  | 'clock'
  | 'hash'
  | 'link'
  | 'gauge'
  | 'scan'
  | 'dot'
  | 'boxes'
  | 'folders'
  | 'tag'
  | 'mail'
  | 'users'
  | 'waypoints';

export type Block =
  | { type: 'h'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'code'; code: string; caption?: string }
  | { type: 'note'; tone: 'key' | 'tip' | 'warn'; title?: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'steps'; items: { title: string; text: string }[] };

export interface Application {
  icon: AppIcon;
  title: string;
  text: string;
  example: string;
}

export interface ExerciseTest {
  name: string;
  code: string;
}

export interface ComplexityCheck {
  name: string;
  maxMs: number;
  code: string;
}

export interface ComplexitySpec {
  label: string;
  note?: string;
  checks: ComplexityCheck[];
}

export interface Exercise {
  id: string;
  title: string;
  difficulty: Difficulty;
  prompt: string;
  points?: string[];
  signature: string;
  examples: { input: string; output: string; explain?: string }[];
  constraints?: string[];
  starter: string;
  testSetup?: string;
  tests: ExerciseTest[];
  complexity?: ComplexitySpec;
  hints: string[];
  solution: string;
  solutionNote?: string;
}

export type VizKey =
  | 'array'
  | 'stack'
  | 'queue'
  | 'linked-list'
  | 'hash-table'
  | 'binary-tree'
  | 'heap'
  | 'graph'
  | 'trie'
  | 'union-find';

export interface Chapter {
  id: string;
  number: string;
  title: string;
  en: string;
  level: Level;
  accent: Accent;
  minutes: number;
  tagline: string;
  summary: string;
  definition: {
    lead: string;
    blocks: Block[];
  };
  applications: Application[];
  complexity: { operation: string; time: string; note?: string }[];
  tools: { name: string; desc: string }[];
  pitfalls: string[];
  exercises: Exercise[];
  viz: VizKey;
}

export interface TestResult {
  name: string;
  passed: boolean;
  message?: string;
  durationMs?: number;
  budgetMs?: number;
}

export interface RunResult {
  ok: boolean;
  stdout: string;
  error: {
    type: string;
    message: string;
    line?: number | null;
    stage?: 'setup' | 'user' | 'test';
  } | null;
  tests: TestResult[];
  complexity: TestResult[];
  complexityOk: boolean;
  durationMs: number;
}

export interface AttemptRecord {
  id: string;
  exerciseId: string;
  chapterId: string;
  passed: boolean;
  passedCount: number;
  totalCount: number;
  createdAt: string;
  durationMs: number;
  complexityPassed?: boolean;
  complexityPassedCount?: number;
  complexityTotalCount?: number;
}
