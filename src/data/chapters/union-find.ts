import type { Chapter } from '../types';

const unionFindChapter: Chapter = {
  id: 'union-find',
  number: '10',
  title: '并查集',
  en: 'Union-Find / DSU',
  level: '进阶',
  accent: 'mint',
  minutes: 22,
  tagline: '只回答一个问题：我们是不是一伙的？',
  summary:
    '用父指针森林维护动态连通性，掌握路径压缩与按大小合并，解决连通分量、冗余连接与 Kruskal。',
  definition: {
    lead: '并查集（Disjoint Set Union）维护一组不相交的集合，只支持两种操作：找到元素所属的集合（find），把两个集合合并（union）。它不关心集合内部长什么样，只关心谁和谁连通。',
    blocks: [
      { type: 'h', text: '一句话模型' },
      {
        type: 'p',
        text: '每个集合用一棵树表示，树的根就是集合的代表元。`find(x)` 沿父指针一路走到根；`union(a, b)` 把一棵树的根挂到另一棵树的根下面。判断两个元素是否连通，只需比较它们的根是否相同。',
      },
      {
        type: 'code',
        caption: 'union-find.py',
        code: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        return True`,
      },
      { type: 'h', text: '两个关键优化' },
      {
        type: 'steps',
        items: [
          { title: '路径压缩', text: 'find 时把路径上的节点直接指向根。下次查找几乎一步到位，树变得越来越扁。' },
          { title: '按大小 / 按秩合并', text: '总是把较小的树挂到较大的树下，避免退化成一条长链。' },
          { title: '组合效果', text: '两个优化一起使用，单次操作的均摊复杂度是 O(α(n))，α 是反阿克曼函数，实际可视为常数。' },
        ],
      },
      {
        type: 'note',
        tone: 'key',
        text: '并查集擅长「动态连通性」：边一条条加进来，随时回答两个点是否连通。它**不支持拆分集合**，也不擅长删除边。',
      },
      { type: 'h', text: '什么时候用并查集？' },
      {
        type: 'p',
        text: '无向图的连通分量、判断加入一条边是否成环、Kruskal 最小生成树、账户合并、网络节点连通性。只要问题里出现「合并」「是否属于同一组」「不断加边」，就可以考虑它。',
      },
      {
        type: 'note',
        tone: 'warn',
        text: '并查集只关心连通性，不保存路径或距离。如果题目要求最短路径、具体路径或边权最小路径，请用 BFS / Dijkstra。',
      },
    ],
  },
  applications: [
    {
      icon: 'network',
      title: '网络连通性',
      text: '不断有设备加入网络，需要快速判断两台设备是否互通。并查集可以在近乎 O(1) 的时间内回答。',
      example: '动态连通图',
    },
    {
      icon: 'mail',
      title: '账号与实体合并',
      text: '同一个人的多个邮箱、同一实体的多条记录，可以通过共同属性逐步合并。最终每个集合就是一个真实对象。',
      example: 'accounts merge',
    },
    {
      icon: 'git',
      title: 'Kruskal 最小生成树',
      text: '边按权重排序，依次尝试加入；用并查集判断这条边是否会成环。不会成环就加入，直到选够 n-1 条边。',
      example: 'MST / 网络布线',
    },
  ],
  complexity: [
    { operation: '初始化', time: 'O(n)' },
    { operation: 'find', time: 'O(α(n))', note: '路径压缩后' },
    { operation: 'union', time: 'O(α(n))', note: '按大小合并' },
    { operation: '判断连通', time: 'O(α(n))' },
    { operation: '空间', time: 'O(n)' },
  ],
  tools: [
    { name: 'parent 数组', desc: '每个节点的父指针' },
    { name: 'size / rank', desc: '决定谁挂到谁下面' },
    { name: '路径压缩', desc: 'find 时顺手把树压扁' },
    { name: '连通分量计数', desc: 'union 成功时减一' },
  ],
  pitfalls: [
    'union 前忘记先 find，直接比较 parent 数组。',
    '没有路径压缩，树可能退化成链表。',
    '节点编号从 0 还是 1 开始不统一，导致越界或错位。',
    '并查集不支持删除边或拆分集合，别用错场景。',
  ],
  viz: 'union-find',
  exercises: [
    {
      id: 'union-find-1',
      title: '实现并查集',
      difficulty: 2,
      prompt:
        '实现一个并查集，支持 `find(x)` 返回 x 所在集合的代表元，`union(a, b)` 合并两个集合并返回是否发生了合并，`connected(a, b)` 判断是否连通，`count()` 返回当前集合数量。',
      points: ['parent 数组初始化为自己', 'find 时做路径压缩', 'union 时按集合大小合并，成功合并则 count 减一'],
      signature: `class UnionFind:
    def find(self, x: int) -> int: ...
    def union(self, a: int, b: int) -> bool: ...
    def connected(self, a: int, b: int) -> bool: ...
    def count(self) -> int: ...`,
      examples: [
        {
          input: 'n = 5, union(0,1), connected(0,1), union(0,1)',
          output: 'True, True, False',
          explain: '第二次合并已经是同一集合，返回 False',
        },
        {
          input: 'count() after union(0,1), union(2,3)',
          output: '3',
        },
      ],
      constraints: ['1 <= n <= 10^4', '0 <= a, b < n'],
      starter: `class UnionFind:
    def __init__(self, n: int):
        # TODO: parent、size、集合数量
        pass

    def find(self, x: int) -> int:
        pass

    def union(self, a: int, b: int) -> bool:
        pass

    def connected(self, a: int, b: int) -> bool:
        pass

    def count(self) -> int:
        pass


if __name__ == "__main__":
    u = UnionFind(5)
    print(u.union(0, 1), u.connected(0, 1), u.count())`,
      tests: [
        {
          name: '基础合并',
          code: `u = UnionFind(5)
_check(u.count(), 5)
_check(u.union(0, 1), True)
_check(u.connected(0, 1), True)
_check(u.count(), 4)
_check(u.union(0, 1), False, "重复合并")
_check(u.count(), 4)`,
        },
        {
          name: '传递连通',
          code: `u = UnionFind(6)
u.union(0, 1)
u.union(1, 2)
u.union(3, 4)
_check(u.connected(0, 2), True)
_check(u.connected(2, 3), False)
_check(u.count(), 3)`,
        },
        {
          name: '合并后已有集合',
          code: `u = UnionFind(4)
u.union(0, 1)
u.union(2, 3)
_check(u.union(1, 3), True)
_check(u.connected(0, 2), True)
_check(u.count(), 1)`,
        },
        {
          name: '大量合并',
          code: `u = UnionFind(100)
for i in range(0, 99, 2):
    u.union(i, i + 1)
for i in range(1, 99, 2):
    u.union(i, i + 1)
_check(u.count(), 1)
_check(all(u.connected(0, i) for i in range(100)), True)`,
        },
        {
          name: '单元素集合',
          code: `u = UnionFind(1)
_check(u.count(), 1)
_check(u.connected(0, 0), True)
_check(u.find(0), 0)`,
        },
      ],
      hints: [
        'parent = list(range(n))，size = [1] * n，components = n。',
        'find(x)：如果 parent[x] != x，就递归或循环向上找根；顺手把路径上的节点指向根。',
        'union(a,b)：ra = find(a)，rb = find(b)；相同返回 False；否则把较小的树挂到较大的树下，components -= 1，返回 True。',
        'connected 直接比较 find(a) == find(b)；count 返回 components。',
      ],
      solution: `class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n
        self.components = n

    def find(self, x: int) -> int:
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != x:
            next_node = self.parent[x]
            self.parent[x] = root
            x = next_node
        return root

    def union(self, a: int, b: int) -> bool:
        ra = self.find(a)
        rb = self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.components -= 1
        return True

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)

    def count(self) -> int:
        return self.components`,
      solutionNote: '路径压缩 + 按大小合并，均摊 O(α(n))，可视为常数。',
    },
    {
      id: 'union-find-2',
      title: '省份数量',
      difficulty: 2,
      prompt:
        '有 `n` 个城市，`is_connected[i][j] = 1` 表示城市 i 和城市 j 直接相连。连通关系具有传递性。返回省份（连通分量）的数量。',
      points: ['邻接矩阵的每一行描述一个城市的连接', '遍历矩阵上三角，把相连的城市 union 起来', '最终并查集的集合数量就是答案'],
      signature: 'def find_circle_num(is_connected: list[list[int]]) -> int:',
      examples: [
        {
          input: '[[1,1,0],[1,1,0],[0,0,1]]',
          output: '2',
          explain: '{0,1} 和 {2}',
        },
        {
          input: '[[1,1,0],[1,1,1],[0,1,1]]',
          output: '1',
        },
      ],
      constraints: ['1 <= n <= 200', 'is_connected[i][j] 为 0 或 1', '矩阵对称，对角线为 1'],
      starter: `def find_circle_num(is_connected: list[list[int]]) -> int:
    """返回省份数量。"""
    # TODO: 并查集，把相连的城市合并
    pass


if __name__ == "__main__":
    print(find_circle_num([[1, 1, 0], [1, 1, 0], [0, 0, 1]]))`,
      tests: [
        {
          name: '两个省份',
          code: `_check(find_circle_num([[1, 1, 0], [1, 1, 0], [0, 0, 1]]), 2)`,
        },
        {
          name: '全部独立',
          code: `_check(find_circle_num([[1, 0, 0], [0, 1, 0], [0, 0, 1]]), 3)`,
        },
        {
          name: '全部连通',
          code: `_check(find_circle_num([[1, 1, 0], [1, 1, 1], [0, 1, 1]]), 1)
_check(find_circle_num([[1, 1, 1], [1, 1, 1], [1, 1, 1]]), 1)`,
        },
        {
          name: '单个城市',
          code: `_check(find_circle_num([[1]]), 1)`,
        },
        {
          name: '链式连接',
          code: `_check(
    find_circle_num([
        [1, 1, 0, 0],
        [1, 1, 0, 0],
        [0, 0, 1, 1],
        [0, 0, 1, 1],
    ]),
    2,
)`,
        },
      ],
      hints: [
        '用 parent = list(range(n)) 初始化并查集。',
        '遍历 i 从 0 到 n-1，j 从 i+1 到 n-1；如果 is_connected[i][j] == 1，就 union(i, j)。',
        '每成功合并一次，省份数量减一；或者最后统计不同根的数量。',
      ],
      solution: `def find_circle_num(is_connected: list[list[int]]) -> int:
    n = len(is_connected)
    parent = list(range(n))
    size = [1] * n
    components = n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a, b):
        nonlocal components
        ra, rb = find(a), find(b)
        if ra == rb:
            return
        if size[ra] < size[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        size[ra] += size[rb]
        components -= 1

    for i in range(n):
        for j in range(i + 1, n):
            if is_connected[i][j] == 1:
                union(i, j)
    return components`,
      solutionNote: 'O(n²) 时间（必须检查矩阵）、O(n) 空间。',
    },
    {
      id: 'union-find-3',
      title: '冗余连接',
      difficulty: 3,
      prompt:
        '给定一个包含 `n` 个节点（编号 1 到 n）的无向图，它由一棵树加上一条额外的边组成。找出那条多余的边：如果删除它，图仍然连通且无环。如果有多个答案，返回**输入中最后出现**的那条。',
      points: ['按输入顺序逐条尝试加边', '如果边的两个端点已经连通，这条边就会成环', '并查集判断连通最快'],
      signature: 'def find_redundant_connection(edges: list[list[int]]) -> list[int]:',
      examples: [
        {
          input: '[[1,2],[1,3],[2,3]]',
          output: '[2, 3]',
          explain: '加入 [2,3] 时已经连通',
        },
        {
          input: '[[1,2],[2,3],[3,4],[1,4],[1,5]]',
          output: '[1, 4]',
        },
      ],
      constraints: ['3 <= n <= 1000', 'edges.length == n', '没有重复边和自环'],
      starter: `def find_redundant_connection(edges: list[list[int]]) -> list[int]:
    """返回使图成环的那条边。"""
    # TODO: 并查集逐条加边
    pass


if __name__ == "__main__":
    print(find_redundant_connection([[1, 2], [1, 3], [2, 3]]))`,
      tests: [
        {
          name: '基础三角形',
          code: `_check(find_redundant_connection([[1, 2], [1, 3], [2, 3]]), [2, 3])`,
        },
        {
          name: '最后出现的环边',
          code: `_check(
    find_redundant_connection([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]),
    [1, 4],
)`,
        },
        {
          name: '长链闭环',
          code: `_check(
    find_redundant_connection([[1, 2], [2, 3], [3, 1]]),
    [3, 1],
)`,
        },
        {
          name: '无环部分在前',
          code: `_check(
    find_redundant_connection([[1, 2], [2, 3], [3, 4], [4, 2]]),
    [4, 2],
)`,
        },
      ],
      hints: [
        '节点编号是 1..n，注意 parent 数组大小和下标偏移。',
        '按顺序遍历 edges，对每条边 (u, v) 先判断 find(u) == find(v)。',
        '如果已经连通，说明这条边会形成环，直接返回 [u, v]。',
        '否则 union(u, v)，继续下一条。',
      ],
      solution: `def find_redundant_connection(edges: list[list[int]]) -> list[int]:
    n = len(edges)
    parent = list(range(n + 1))
    size = [1] * (n + 1)

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a, b):
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        if size[ra] < size[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        size[ra] += size[rb]
        return True

    for u, v in edges:
        if not union(u, v):
            return [u, v]
    return []`,
      solutionNote: '每条边 O(α(n))，总体 O(n α(n))。',
    },
    {
      id: 'union-find-4',
      title: '以图判树',
      difficulty: 2,
      prompt:
        '给定 `n` 个节点（编号 0 到 n-1）和无向边列表，判断这些边是否恰好构成一棵树。树必须连通且没有环。',
      points: ['一棵树恰好有 n - 1 条边', '边数正确后，用并查集检查是否所有节点连通', '任何一条边连接已连通的两个点，就说明有环'],
      signature: 'def valid_tree(n: int, edges: list[list[int]]) -> bool:',
      examples: [
        { input: 'n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]', output: 'True' },
        { input: 'n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]', output: 'False', explain: '有且仅有一条多余的边' },
        { input: 'n = 4, edges = [[0,1],[2,3]]', output: 'False', explain: '不连通' },
      ],
      constraints: ['1 <= n <= 2000', 'edges 中的节点编号在 0..n-1'],
      starter: `def valid_tree(n: int, edges: list[list[int]]) -> bool:
    """判断边集是否构成一棵树。"""
    # TODO: 边数检查 + 并查集
    pass


if __name__ == "__main__":
    print(valid_tree(5, [[0, 1], [0, 2], [0, 3], [1, 4]]))`,
      tests: [
        {
          name: '有效树',
          code: `_check(valid_tree(5, [[0, 1], [0, 2], [0, 3], [1, 4]]), True)`,
        },
        {
          name: '有环',
          code: `_check(
    valid_tree(5, [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]]),
    False,
)`,
        },
        {
          name: '不连通',
          code: `_check(valid_tree(4, [[0, 1], [2, 3]]), False)`,
        },
        {
          name: '单节点与两个节点',
          code: `_check(valid_tree(1, []), True, "单个节点也是树")
_check(valid_tree(2, [[0, 1]]), True)
_check(valid_tree(2, []), False)`,
        },
        {
          name: '边数不对',
          code: `_check(valid_tree(3, [[0, 1]]), False, "少一条边")
_check(valid_tree(3, [[0, 1], [1, 2]]), True)`,
        },
      ],
      hints: [
        '树的第一判据：edges 长度必须恰好是 n - 1。',
        '如果边数正确，再用并查集把每条边合并。',
        '如果某条边的两个端点已经连通，说明有环，返回 False。',
        '最后检查所有节点是否在同一个集合中（或合并次数是否等于 n - 1）。',
      ],
      solution: `def valid_tree(n: int, edges: list[list[int]]) -> bool:
    if len(edges) != n - 1:
        return False
    parent = list(range(n))
    size = [1] * n
    components = n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:
            return False
        if size[ru] < size[rv]:
            ru, rv = rv, ru
        parent[rv] = ru
        size[ru] += size[rv]
        components -= 1

    return components == 1`,
      solutionNote: 'O(n α(n)) 时间、O(n) 空间。边数检查让很多无效输入提前返回。',
    },
  ],
};

export default unionFindChapter;
