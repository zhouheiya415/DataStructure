const KEYWORDS = new Set([
  'False',
  'None',
  'True',
  'and',
  'as',
  'assert',
  'async',
  'await',
  'break',
  'class',
  'continue',
  'def',
  'del',
  'elif',
  'else',
  'except',
  'finally',
  'for',
  'from',
  'global',
  'if',
  'import',
  'in',
  'is',
  'lambda',
  'match',
  'case',
  'nonlocal',
  'not',
  'or',
  'pass',
  'raise',
  'return',
  'try',
  'while',
  'with',
  'yield',
]);

const BUILTINS = new Set([
  'print',
  'len',
  'range',
  'list',
  'dict',
  'set',
  'tuple',
  'int',
  'str',
  'float',
  'bool',
  'sum',
  'min',
  'max',
  'abs',
  'sorted',
  'enumerate',
  'zip',
  'reversed',
  'any',
  'all',
  'isinstance',
  'super',
  'type',
  'map',
  'filter',
  'iter',
  'next',
  'open',
  'input',
  'hasattr',
  'getattr',
  'setattr',
  'deque',
  'heapq',
  'Counter',
  'defaultdict',
]);

export interface Token {
  text: string;
  cls?: string;
}

const TOKEN_RE =
  /#[^\n]*|(?:[rRbBfFuU]{0,2})(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|@[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/g;

export function tokenizePython(code: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN_RE)) {
    const value = match[0];
    const index = match.index ?? 0;
    if (index > last) tokens.push({ text: code.slice(last, index) });
    let cls: string | undefined;
    if (value.startsWith('#')) cls = 'tok-comment';
    else if (value.startsWith('@')) cls = 'tok-decorator';
    else if (/^(?:[rRbBfFuU]{0,2})(?:"""|'''|"|')/.test(value)) cls = 'tok-string';
    else if (KEYWORDS.has(value)) cls = 'tok-keyword';
    else if (value === 'self' || value === 'cls') cls = 'tok-self';
    else if (BUILTINS.has(value)) cls = 'tok-builtin';
    else if (/^\d/.test(value)) cls = 'tok-number';
    else if (/^[A-Z]/.test(value)) cls = 'tok-class';
    if (cls) tokens.push({ text: value, cls });
    else tokens.push({ text: value });
    last = index + value.length;
  }
  if (last < code.length) tokens.push({ text: code.slice(last) });
  return tokens;
}
