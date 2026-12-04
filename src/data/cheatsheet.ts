import type { AppIcon } from './types';

export interface CheatRow {
  id: string;
  structure: string;
  en: string;
  python: string;
  access: string;
  search: string;
  insert: string;
  remove: string;
  scene: string;
}

export const cheatRows: CheatRow[] = [
  {
    id: 'array',
    structure: '数组 / 列表',
    en: 'Array',
    python: 'list',
    access: 'O(1)',
    search: 'O(n)',
    insert: 'O(n)',
    remove: 'O(n)',
    scene: '按索引访问、滑动窗口',
  },
  {
    id: 'stack',
    structure: '栈',
    en: 'Stack',
    python: 'list',
    access: 'O(1) 栈顶',
    search: 'O(n)',
    insert: 'O(1)',
    remove: 'O(1)',
    scene: '括号匹配、撤销、单调栈',
  },
  {
    id: 'queue',
    structure: '队列',
    en: 'Queue',
    python: 'collections.deque',
    access: 'O(1) 队头',
    search: 'O(n)',
    insert: 'O(1)',
    remove: 'O(1)',
    scene: 'BFS、任务调度、滑动窗口',
  },
  {
    id: 'linked-list',
    structure: '链表',
    en: 'Linked List',
    python: 'ListNode',
    access: 'O(n)',
    search: 'O(n)',
    insert: 'O(1)*',
    remove: 'O(1)*',
    scene: 'LRU、历史记录、频繁增删',
  },
  {
    id: 'hash-table',
    structure: '哈希表',
    en: 'Hash Table',
    python: 'dict / set',
    access: '—',
    search: 'O(1)',
    insert: 'O(1)',
    remove: 'O(1)',
    scene: '去重、计数、两数之和、缓存',
  },
  {
    id: 'binary-tree',
    structure: '二叉树 / BST',
    en: 'Binary Tree',
    python: 'TreeNode',
    access: 'O(n)',
    search: 'O(log n)*',
    insert: 'O(log n)*',
    remove: 'O(log n)*',
    scene: '层级数据、索引、表达式树',
  },
  {
    id: 'heap',
    structure: '堆',
    en: 'Heap',
    python: 'heapq',
    access: 'O(1) 堆顶',
    search: 'O(n)',
    insert: 'O(log n)',
    remove: 'O(log n)',
    scene: 'Top-K、优先队列、Dijkstra',
  },
  {
    id: 'graph',
    structure: '图',
    en: 'Graph',
    python: 'dict[list]',
    access: '—',
    search: 'O(V+E)',
    insert: 'O(1)',
    remove: 'O(deg)',
    scene: '关系网络、路径、依赖调度',
  },
  {
    id: 'trie',
    structure: '前缀树',
    en: 'Trie',
    python: '嵌套 dict',
    access: 'O(m)',
    search: 'O(m)',
    insert: 'O(m)',
    remove: 'O(m)',
    scene: '自动补全、敏感词、IP 路由',
  },
  {
    id: 'union-find',
    structure: '并查集',
    en: 'Union-Find',
    python: 'parent 数组',
    access: '—',
    search: 'O(α(n))',
    insert: 'O(α(n))',
    remove: '不支持',
    scene: '动态连通性、Kruskal、账户合并',
  },
];

export interface GuideItem {
  icon: AppIcon;
  question: string;
  answer: string;
  chapterId: string;
  chapterTitle: string;
}

export const selectionGuide: GuideItem[] = [
  {
    icon: 'table',
    question: '需要按下标快速访问？',
    answer: '数组 / list。连续内存让索引计算直接完成。',
    chapterId: 'array',
    chapterTitle: '数组与列表',
  },
  {
    icon: 'layers',
    question: '只关心最近发生的事？',
    answer: '栈。撤销、括号匹配、单调栈都是 LIFO。',
    chapterId: 'stack',
    chapterTitle: '栈',
  },
  {
    icon: 'clock',
    question: '要按到达顺序处理？',
    answer: '队列 / deque。BFS 和任务调度都靠它保序。',
    chapterId: 'queue',
    chapterTitle: '队列',
  },
  {
    icon: 'search',
    question: '要快速判断「出现过吗」？',
    answer: '哈希表。dict / set 把查找变成一次跳转。',
    chapterId: 'hash-table',
    chapterTitle: '哈希表',
  },
  {
    icon: 'gauge',
    question: '要反复取最大 / 最小？',
    answer: '堆。只维护极值，不必把所有元素排好。',
    chapterId: 'heap',
    chapterTitle: '堆',
  },
  {
    icon: 'network',
    question: '要处理对象之间的关系？',
    answer: '图。先想清楚有向 / 无向、有没有环。',
    chapterId: 'graph',
    chapterTitle: '图',
  },
  {
    icon: 'tag',
    question: '要按前缀找单词？',
    answer: 'Trie。共享前缀，查询长度只与单词有关。',
    chapterId: 'trie',
    chapterTitle: '前缀树',
  },
  {
    icon: 'waypoints',
    question: '要动态合并集合？',
    answer: '并查集。只回答连通性，几乎 O(1)。',
    chapterId: 'union-find',
    chapterTitle: '并查集',
  },
];
