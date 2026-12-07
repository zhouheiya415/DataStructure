import type { ComplexitySpec } from './types';

/**
 * 每个练习的复杂度检查。
 *
 * 这些用例在正确性测试之后执行，并且只测试函数本身的耗时：
 * `_bench` 由 runner 注入，MAX_MS 是当前检查的时间预算。
 * 检查采用工程上的耗时判断，不是形式化的复杂度证明。
 */
export const complexityByExercise: Record<string, ComplexitySpec> = {
  'array-1': {
    label: 'O(n) 时间，O(1) 额外空间',
    checks: [
      {
        name: 'n = 5000 原地反转',
        maxMs: 250,
        code: `data = list(range(5000))
expected = list(range(4999, -1, -1))
result = _bench(lambda: reverse_in_place(data), MAX_MS, "n=5000")
assert result == expected, "大输入反转结果不正确"
assert result is data, "应返回同一个列表"`,
      },
    ],
  },
  'array-2': {
    label: 'O(n) 时间，O(1) 额外空间',
    checks: [
      {
        name: 'n = 5000 轮转',
        maxMs: 250,
        code: `data = list(range(5000))
expected = data[-1234:] + data[:-1234]
result = _bench(lambda: rotate(data, 1234), MAX_MS, "n=5000")
assert result == expected, "大输入轮转结果不正确"
assert result is data, "应返回同一个列表"`,
      },
    ],
  },
  'array-3': {
    label: 'O(n) 时间，O(1) 额外空间',
    checks: [
      {
        name: 'n = 5000 原地去重',
        maxMs: 250,
        code: `data = []
for i in range(2500):
    data.extend([i, i])
k = _bench(lambda: remove_duplicates(data), MAX_MS, "n=5000")
assert k == 2500, "大输入去重长度不正确"
assert data[:k] == list(range(2500)), "大输入去重结果不正确"`,
      },
    ],
  },
  'array-4': {
    label: 'O(n) 时间',
    checks: [
      {
        name: 'n = 5000 最大子数组和',
        maxMs: 250,
        code: `data = [1] * 5000
result = _bench(lambda: max_subarray_sum(data), MAX_MS, "n=5000")
_check(result, 5000, "大输入最大子数组和")`,
      },
    ],
  },

  'stack-1': {
    label: 'O(n) 时间',
    checks: [
      {
        name: '长度 6000 的括号串',
        maxMs: 200,
        code: `s = "()" * 3000
_check(_bench(lambda: is_valid(s), MAX_MS, "长度 6000"), True, "大输入括号")`,
      },
    ],
  },
  'stack-2': {
    label: 'O(n) 时间',
    checks: [
      {
        name: '2501 个数字的表达式',
        maxMs: 250,
        code: `tokens = ["1"]
for _ in range(2500):
    tokens.extend(["1", "+"])
result = _bench(lambda: eval_rpn(tokens), MAX_MS, "2501 个数字")
_check(result, 2501, "大输入表达式")`,
      },
    ],
  },
  'stack-3': {
    label: 'O(n) 时间',
    checks: [
      {
        name: 'n = 6000 每日温度',
        maxMs: 300,
        code: `temps = [30 + (i % 60) for i in range(6000)]
result = _bench(lambda: daily_temperatures(temps), MAX_MS, "n=6000")
_check(len(result), 6000, "结果长度")
_check(result[-1], 0, "最后一天")`,
      },
    ],
  },
  'stack-4': {
    label: '每次操作 O(1)',
    checks: [
      {
        name: '12000 次栈操作',
        maxMs: 600,
        code: `def _run():
    s = MinStack()
    for i in range(6000):
        s.push(i)
        s.get_min()
    for _ in range(6000):
        s.pop()
_bench(_run, MAX_MS, "12000 次操作")`,
      },
    ],
  },

  'queue-1': {
    label: '均摊 O(1) 每次操作',
    checks: [
      {
        name: '12000 次队列操作',
        maxMs: 600,
        code: `def _run():
    q = MyQueue()
    for i in range(6000):
        q.push(i)
    for i in range(6000):
        _check(q.pop(), i, "出队顺序")
_bench(_run, MAX_MS, "12000 次操作")`,
      },
    ],
  },
  'queue-2': {
    label: '每次操作 O(1)',
    checks: [
      {
        name: '8000 次环形队列入队',
        maxMs: 400,
        code: `def _run():
    q = MyCircularQueue(128)
    for i in range(8000):
        q.enqueue(i)
        if i >= 64:
            q.dequeue()
    while not q.is_empty():
        q.dequeue()
_bench(_run, MAX_MS, "8000 次入队")`,
      },
    ],
  },
  'queue-3': {
    label: 'O(n) 时间',
    checks: [
      {
        name: 'n = 5000，k = 1500',
        maxMs: 600,
        code: `data = [(i * 37) % 1000 for i in range(5000)]
result = _bench(lambda: sliding_window_max(data, 1500), MAX_MS, "n=5000, k=1500")
_check(len(result), 3501, "窗口数量")`,
      },
    ],
  },
  'queue-4': {
    label: '均摊 O(1) 每次 ping',
    checks: [
      {
        name: '8000 次 ping',
        maxMs: 500,
        code: `c = RecentCounter()
def _run():
    for i in range(8000):
        c.ping(i * 10)
_bench(_run, MAX_MS, "8000 次 ping")
_check(c.ping(80000), 301, "窗口内数量")`,
      },
    ],
  },

  'linked-list-1': {
    label: 'O(n) 时间，O(1) 额外空间',
    checks: [
      {
        name: '800 个节点反转',
        maxMs: 150,
        code: `head = _build(range(800))
expected = list(range(799, -1, -1))
result = _bench(lambda: reverse_list(head), MAX_MS, "800 个节点")
assert _to_list(result) == expected, "大输入反转结果不正确"`,
      },
    ],
  },
  'linked-list-2': {
    label: 'O(n) 时间，O(n) 或 O(1) 空间',
    checks: [
      {
        name: '5000 个节点的环',
        maxMs: 300,
        code: `head = _build(range(5000))
tail = head
while tail.next:
    tail = tail.next
tail.next = head
_check(_bench(lambda: has_cycle(head), MAX_MS, "5000 个节点"), True)`,
      },
    ],
  },
  'linked-list-3': {
    label: 'O(m + n) 时间',
    checks: [
      {
        name: '800 个节点合并',
        maxMs: 200,
        code: `a = _build(range(0, 800, 2))
b = _build(range(1, 800, 2))
result = _bench(lambda: merge_two_lists(a, b), MAX_MS, "800 个节点")
assert _to_list(result) == list(range(800)), "大输入合并结果不正确"`,
      },
    ],
  },
  'linked-list-4': {
    label: 'O(n) 时间',
    checks: [
      {
        name: '1500 个节点删除倒数第 750 个',
        maxMs: 150,
        code: `head = _build(range(1500))
result = _bench(lambda: remove_nth_from_end(head, 750), MAX_MS, "1500 个节点")
values = _to_list(result)
_check(len(values), 1499, "节点数")
_check(values[:3], [0, 1, 2], "头部")
_check(values[-1], 1499, "尾部")`,
      },
    ],
  },

  'hash-table-1': {
    label: 'O(n) 时间',
    checks: [
      {
        name: 'n = 5000 两数之和',
        maxMs: 250,
        code: `nums = list(range(5000))
result = _bench(lambda: two_sum(nums, 4999), MAX_MS, "n=5000")
_check(result, [2499, 2500], "大输入两数之和")`,
      },
    ],
  },
  'hash-table-2': {
    label: '平均 O(1) 每次操作',
    checks: [
      {
        name: '6000 个键的 put/get',
        maxMs: 700,
        code: `m = MyHashMap()
def _run():
    for i in range(6000):
        m.put(i, i * 2)
    for i in range(6000):
        _check(m.get(i), i * 2, "读取")
    for i in range(0, 6000, 2):
        m.remove(i)
_bench(_run, MAX_MS, "6000 个键")`,
      },
    ],
  },
  'hash-table-3': {
    label: 'O(n · m log m)',
    checks: [
      {
        name: '3000 个单词分组',
        maxMs: 400,
        code: `words = ["word" + str(i) for i in range(3000)]
result = _bench(lambda: group_anagrams(words), MAX_MS, "3000 个单词")
_check(sum(len(group) for group in result), 3000, "单词总数")`,
      },
    ],
  },
  'hash-table-4': {
    label: 'O(n) 时间',
    checks: [
      {
        name: 'n = 5000 最长连续序列',
        maxMs: 250,
        code: `nums = list(range(5000))
result = _bench(lambda: longest_consecutive(nums), MAX_MS, "n=5000")
_check(result, 5000)`,
      },
    ],
  },

  'binary-tree-1': {
    label: 'O(n) 时间',
    checks: [
      {
        name: 'n = 3000 中序遍历',
        maxMs: 300,
        code: `root = _build(range(3000))
result = _bench(lambda: inorder_traversal(root), MAX_MS, "n=3000")
_check(len(result), 3000, "节点数")`,
      },
    ],
  },
  'binary-tree-2': {
    label: 'O(n) 时间',
    checks: [
      {
        name: 'n = 3000 最大深度',
        maxMs: 300,
        code: `root = _build(range(3000))
result = _bench(lambda: max_depth(root), MAX_MS, "n=3000")
_check(result, 12, "完全二叉树深度")`,
      },
    ],
  },
  'binary-tree-3': {
    label: 'O(n) 时间',
    checks: [
      {
        name: 'n = 3000 验证 BST',
        maxMs: 300,
        code: `def _make(lo, hi):
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    return _Node(mid, _make(lo, mid - 1), _make(mid + 1, hi))
root = _make(0, 2999)
_check(_bench(lambda: is_valid_bst(root), MAX_MS, "n=3000"), True)`,
      },
    ],
  },
  'binary-tree-4': {
    label: 'O(n) 时间',
    checks: [
      {
        name: 'n = 3000 层序遍历',
        maxMs: 300,
        code: `root = _build(range(3000))
result = _bench(lambda: level_order(root), MAX_MS, "n=3000")
_check(sum(len(level) for level in result), 3000, "节点数")`,
      },
    ],
  },

  'heap-1': {
    label: '每次操作 O(log n)',
    checks: [
      {
        name: '5000 次 push + pop',
        maxMs: 600,
        code: `values = [(i * 37) % 1000 for i in range(5000)]
h = MinHeap()
def _run():
    for value in values:
        h.push(value)
    return [h.pop() for _ in range(len(values))]
result = _bench(_run, MAX_MS, "5000 次 push + pop")
assert result == sorted(values), "大输入堆排序结果不正确"`,
      },
    ],
  },
  'heap-2': {
    label: 'O(n log k)',
    checks: [
      {
        name: 'n = 8000，k = 50',
        maxMs: 250,
        code: `nums = [(i * 37) % 10000 for i in range(8000)]
expected = sorted(nums)[-50]
result = _bench(lambda: kth_largest(nums, 50), MAX_MS, "n=8000, k=50")
_check(result, expected)`,
      },
    ],
  },
  'heap-3': {
    label: 'O(n log d) / O(d log d)',
    checks: [
      {
        name: 'n = 10000 高频元素',
        maxMs: 350,
        code: `nums = [i % 1000 for i in range(10000)]
result = _bench(lambda: top_k_frequent(nums, 10), MAX_MS, "n=10000")
_check(len(result), 10, "结果数量")`,
      },
    ],
  },
  'heap-4': {
    label: 'O(N log k)',
    checks: [
      {
        name: '20 个数组，共 10000 个元素',
        maxMs: 400,
        code: `lists = [[i * 500 + j for j in range(500)] for i in range(20)]
result = _bench(lambda: merge_k_sorted(lists), MAX_MS, "20 × 500")
_check(len(result), 10000, "元素总数")
_check(result[0], 0, "最小值")
_check(result[-1], 19 * 500 + 499, "最大值")`,
      },
    ],
  },

  'graph-1': {
    label: 'O(V + E)',
    checks: [
      {
        name: '5001 个节点的 BFS',
        maxMs: 400,
        code: `graph = {"0": [str(i) for i in range(1, 5001)]}
for i in range(1, 5001):
    graph[str(i)] = []
result = _bench(lambda: bfs_order(graph, "0"), MAX_MS, "5001 个节点")
_check(len(result), 5001, "访问节点数")`,
      },
    ],
  },
  'graph-2': {
    label: 'O(V + E)',
    checks: [
      {
        name: '5001 个节点的最短路径',
        maxMs: 400,
        code: `graph = {"0": [str(i) for i in range(1, 5001)]}
for i in range(1, 5001):
    graph[str(i)] = []
result = _bench(lambda: shortest_path(graph, "0", "5000"), MAX_MS, "5001 个节点")
_check(result, 1, "最短距离")`,
      },
    ],
  },
  'graph-3': {
    label: 'O(V + E)',
    checks: [
      {
        name: '5000 个节点的连通分量',
        maxMs: 400,
        code: `n = 5000
edges = [(i, i + 1) for i in range(0, n, 2)]
result = _bench(lambda: count_components(n, edges), MAX_MS, "5000 个节点")
_check(result, 2500)`,
      },
    ],
  },
  'graph-4': {
    label: 'O(V + E)',
    checks: [
      {
        name: '5000 门课程的拓扑排序',
        maxMs: 500,
        code: `n = 5000
prerequisites = [[i, 0] for i in range(1, n)]
result = _bench(lambda: can_finish(n, prerequisites), MAX_MS, "5000 门课程")
_check(result, True)`,
      },
    ],
  },

  'trie-1': {
    label: '每次操作 O(m)',
    checks: [
      {
        name: '5000 个单词的插入与查找',
        maxMs: 600,
        code: `words = ["word" + str(i).zfill(4) for i in range(5000)]
t = Trie()
def _run():
    for word in words:
        t.insert(word)
    for word in words:
        assert t.search(word)
_bench(_run, MAX_MS, "5000 个单词")`,
      },
    ],
  },
  'trie-2': {
    label: 'O(n · m)',
    checks: [
      {
        name: '5000 个单词的最长公共前缀',
        maxMs: 250,
        code: `words = ["prefix" + str(i).zfill(4) for i in range(5000)]
result = _bench(lambda: longest_common_prefix(words), MAX_MS, "5000 个单词")
_check(result, "prefix")`,
      },
    ],
  },
  'trie-3': {
    label: 'O(m + 结果数)',
    checks: [
      {
        name: '2000 个单词的前缀查询',
        maxMs: 600,
        code: `words = ["word" + str(i).zfill(4) for i in range(2000)]
result = _bench(lambda: autocomplete(words, "word1"), MAX_MS, "2000 个单词")
_check(len(result), 1000, "匹配数量")`,
      },
    ],
  },
  'trie-4': {
    label: 'O(n²) 最坏',
    checks: [
      {
        name: '长度 600 的单词拆分',
        maxMs: 1000,
        code: `s = "a" * 600
words = ["a", "aa"]
result = _bench(lambda: word_break(s, words), MAX_MS, "长度 600")
_check(result, True)`,
      },
    ],
  },

  'union-find-1': {
    label: '均摊 O(α(n))',
    checks: [
      {
        name: '5000 个节点的合并与查找',
        maxMs: 600,
        code: `u = UnionFind(5000)
def _run():
    for i in range(0, 5000, 2):
        u.union(i, i + 1)
    for i in range(5000):
        u.find(i)
    for i in range(1, 5000, 2):
        u.union(i, (i + 1) % 5000)
_bench(_run, MAX_MS, "5000 个节点")
_check(u.count(), 1, "最终集合数")`,
      },
    ],
  },
  'union-find-2': {
    label: 'O(n²)（矩阵输入）',
    checks: [
      {
        name: '400 × 400 的省份矩阵',
        maxMs: 800,
        code: `n = 400
matrix = [[0] * n for _ in range(n)]
for i in range(n):
    matrix[i][i] = 1
for i in range(0, n, 2):
    matrix[i][i + 1] = 1
    matrix[i + 1][i] = 1
result = _bench(lambda: find_circle_num(matrix), MAX_MS, "400 x 400")
_check(result, 200)`,
      },
    ],
  },
  'union-find-3': {
    label: 'O(n α(n))',
    checks: [
      {
        name: '5000 条边的冗余连接',
        maxMs: 400,
        code: `n = 5000
edges = [[i, i + 1] for i in range(1, n)]
edges.append([1, n])
result = _bench(lambda: find_redundant_connection(edges), MAX_MS, "5000 条边")
_check(result, [1, n])`,
      },
    ],
  },
  'union-find-4': {
    label: 'O(n α(n))',
    checks: [
      {
        name: '5000 个节点的树判断',
        maxMs: 400,
        code: `n = 5000
edges = [[i, i + 1] for i in range(n - 1)]
result = _bench(lambda: valid_tree(n, edges), MAX_MS, "5000 个节点")
_check(result, True)`,
      },
    ],
  },
};
