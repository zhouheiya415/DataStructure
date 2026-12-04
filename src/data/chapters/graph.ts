import type { Chapter } from '../types';

const graphChapter: Chapter = {
  id: 'graph',
  number: '08',
  title: '图',
  en: 'Graph',
  level: '进阶',
  accent: 'sky',
  minutes: 30,
  tagline: '用节点和边，描述万物之间的连接。',
  summary:
    '掌握邻接表、BFS / DFS、连通性与拓扑排序，建立「把关系建模成图」的直觉。',
  definition: {
    lead: '图由顶点（vertex）和边（edge）组成，用来描述对象之间的关系：谁认识谁、哪座城市通向哪座城市、哪个任务依赖哪个任务。',
    blocks: [
      { type: 'h', text: '先分清图的类型' },
      {
        type: 'table',
        headers: ['类型', '特点', '例子'],
        rows: [
          ['无向图', '边没有方向，A-B 等价于 B-A', '好友关系、道路'],
          ['有向图', '边有方向，A→B 不代表 B→A', '关注、网页链接、依赖'],
          ['带权图', '边上带有成本 / 距离', '导航、网络延迟'],
          ['有环 / 无环', '能否沿边回到自己', '任务依赖必须是 DAG'],
        ],
      },
      { type: 'h', text: '怎么存一张图？' },
      {
        type: 'p',
        text: '最常用的是**邻接表**：每个顶点对应一个列表，保存它能到达的邻居。它只存实际存在的边，空间是 O(V + E)，遍历邻居也很快。',
      },
      {
        type: 'code',
        caption: 'adjacency-list.py',
        code: `from collections import defaultdict

graph = defaultdict(list)
edges = [(0, 1), (0, 2), (1, 3), (2, 3)]

for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)   # 无向图要双向添加

print(dict(graph))`,
      },
      {
        type: 'p',
        text: '另一种是**邻接矩阵**：`matrix[i][j]` 表示 i 到 j 是否有边。它查询一条边是 O(1)，但空间是 O(V²)，适合稠密图。',
      },
      { type: 'h', text: 'BFS 与 DFS' },
      {
        type: 'p',
        text: 'BFS 用队列，按层扩展，第一次到达某个节点时的步数就是无权图的最短距离。DFS 用栈（或递归），一路走到底再回溯，适合连通性、环检测和拓扑排序。',
      },
      {
        type: 'steps',
        items: [
          { title: 'BFS 初始化', text: '起点入队并标记已访问；队列非空时循环。' },
          { title: '逐层扩展', text: '出队一个节点，把它未访问的邻居入队并标记。' },
          { title: '记录距离', text: '邻居的距离 = 当前节点距离 + 1，第一次到达即最短。' },
          { title: '处理不连通', text: '图可能分成多个连通块；外层循环要覆盖所有未访问的起点。' },
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        text: '访问标记要在**入队时**做。如果等出队才标记，同一个节点可能被多个邻居重复入队，复杂度会变差。',
      },
      { type: 'h', text: '拓扑排序：给依赖排个先后' },
      {
        type: 'p',
        text: '对有向无环图（DAG），拓扑排序给出一个线性顺序，使每条边都从前指向后。Kahn 算法：统计入度，把入度为 0 的节点入队；每次取出一个节点，把它的邻居入度减 1，减到 0 就入队。如果最终输出的节点数少于总数，说明图中有环。',
      },
      {
        type: 'note',
        tone: 'key',
        text: '拿到题先问三件事：有向还是无向？有没有环？边有没有权重？答案会直接决定该用 BFS、DFS、拓扑排序还是 Dijkstra。',
      },
    ],
  },
  applications: [
    {
      icon: 'users',
      title: '社交网络与推荐',
      text: '用户是节点，关注 / 好友是边。共同好友、二度人脉、社区发现，本质都是图上的遍历与聚类。',
      example: '你可能认识的人',
    },
    {
      icon: 'map',
      title: '地图导航',
      text: '路口是节点，道路是带权边。BFS 解决无权最少步数，Dijkstra / A* 解决带权最短路径。',
      example: '最短路线规划',
    },
    {
      icon: 'workflow',
      title: '依赖调度与构建',
      text: '课程先修关系、软件包依赖、构建任务都是 DAG。拓扑排序给出可执行顺序，并能检测循环依赖。',
      example: 'npm / make / 课程表',
    },
  ],
  complexity: [
    { operation: '邻接表空间', time: 'O(V + E)' },
    { operation: '邻接矩阵空间', time: 'O(V²)' },
    { operation: 'BFS / DFS', time: 'O(V + E)' },
    { operation: '拓扑排序', time: 'O(V + E)' },
    { operation: '判断一条边', time: 'O(1) / O(deg)', note: '矩阵 / 邻接表' },
  ],
  tools: [
    { name: 'dict[str, list]', desc: '最常用的邻接表' },
    { name: 'defaultdict(list)', desc: '自动初始化邻居列表' },
    { name: 'deque', desc: 'BFS 的队列' },
    { name: '入度数组', desc: 'Kahn 拓扑排序的核心' },
  ],
  pitfalls: [
    '无向图只加了一条边，遍历时只能走单向。',
    '忘记 visited，环上无限循环。',
    '图可能不连通，只从一个起点遍历会漏掉其他连通块。',
    '拓扑排序输出节点数少于 n 时，图中存在环。',
  ],
  viz: 'graph',
  exercises: [
    {
      id: 'graph-1',
      title: '广度优先遍历',
      difficulty: 1,
      prompt:
        '给定邻接表形式的图和起点，返回从起点开始的 BFS 访问顺序。邻居按它们在列表中的顺序访问。图可能不连通，只遍历起点能到达的部分。',
      points: ['用队列保存待访问节点', '入队时立即标记 visited', '起点不存在时返回空列表'],
      signature: 'def bfs_order(graph: dict[str, list[str]], start: str) -> list[str]:',
      examples: [
        {
          input: 'graph = {"A":["B","C"],"B":["D"],"C":["D"],"D":[]}, start = "A"',
          output: '["A", "B", "C", "D"]',
        },
        { input: 'graph = {}, start = "A"', output: '[]' },
      ],
      constraints: ['0 <= 节点数 <= 10^4', '图中可能有环'],
      starter: `from collections import deque


def bfs_order(graph: dict[str, list[str]], start: str) -> list[str]:
    """返回从 start 出发的 BFS 访问顺序。"""
    # TODO: 队列 + visited
    pass


if __name__ == "__main__":
    g = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}
    print(bfs_order(g, "A"))`,
      tests: [
        {
          name: '基础图',
          code: `g = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}
_check(bfs_order(g, "A"), ["A", "B", "C", "D"])`,
        },
        {
          name: '逐层顺序',
          code: `g = {
    "A": ["B", "C"],
    "B": ["D", "E"],
    "C": ["F"],
    "D": [],
    "E": [],
    "F": [],
}
_check(bfs_order(g, "A"), ["A", "B", "C", "D", "E", "F"])`,
        },
        {
          name: '有环图',
          code: `g = {"A": ["B"], "B": ["C"], "C": ["A"]}
_check(bfs_order(g, "A"), ["A", "B", "C"], "不能无限循环")`,
        },
        {
          name: '起点不存在',
          code: `_check(bfs_order({"A": []}, "Z"), [])`,
        },
        {
          name: '只访问连通部分',
          code: `g = {"A": ["B"], "B": [], "C": ["D"], "D": []}
_check(bfs_order(g, "C"), ["C", "D"])`,
        },
      ],
      hints: [
        '如果 start 不在 graph 中，返回 []。',
        'queue = deque([start])，visited = {start}，order = []。',
        '循环中 popleft 一个节点，加入 order；遍历它的邻居，未访问的加入 visited 和队列。',
      ],
      solution: `from collections import deque


def bfs_order(graph: dict[str, list[str]], start: str) -> list[str]:
    if start not in graph:
        return []
    queue = deque([start])
    visited = {start}
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order`,
      solutionNote: '每个节点和每条边各访问一次，O(V + E)。',
    },
    {
      id: 'graph-2',
      title: '无权图最短路径',
      difficulty: 2,
      prompt:
        '给定邻接表和起点、终点，返回从起点到终点的最少边数。如果不可达，返回 -1。起点等于终点时返回 0。',
      points: ['BFS 第一次到达终点时的距离就是最短距离', '用 distance 字典记录距离', '不可达时返回 -1'],
      signature: 'def shortest_path(graph: dict[str, list[str]], start: str, target: str) -> int:',
      examples: [
        {
          input: 'A→B→D→F，求 A 到 F',
          output: '3',
        },
        { input: 'start = "A", target = "A"', output: '0' },
        { input: '两个不连通的分量', output: '-1' },
      ],
      constraints: ['0 <= 节点数 <= 10^4', '图是无向、无权图'],
      starter: `from collections import deque


def shortest_path(graph: dict[str, list[str]], start: str, target: str) -> int:
    """返回 start 到 target 的最少边数，不可达返回 -1。"""
    # TODO: BFS + distance
    pass


if __name__ == "__main__":
    g = {"A": ["B"], "B": ["C"], "C": []}
    print(shortest_path(g, "A", "C"))`,
      tests: [
        {
          name: '基础最短路径',
          code: `g = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["D", "E"],
    "D": ["F"],
    "E": ["F"],
    "F": [],
}
_check(shortest_path(g, "A", "F"), 3)`,
        },
        {
          name: '起点等于终点',
          code: `_check(shortest_path({"A": ["B"], "B": []}, "A", "A"), 0)`,
        },
        {
          name: '不可达',
          code: `g = {"A": ["B"], "B": [], "C": ["D"], "D": []}
_check(shortest_path(g, "A", "D"), -1)`,
        },
        {
          name: '有环图',
          code: `g = {"A": ["B", "C"], "B": ["D"], "C": ["A"], "D": ["E"], "E": []}
_check(shortest_path(g, "A", "E"), 3)`,
        },
        {
          name: '起点不存在',
          code: `_check(shortest_path({"A": []}, "Z", "A"), -1)`,
        },
      ],
      hints: [
        '如果 start == target，直接返回 0。',
        'BFS 队列存节点，distance 存起点到节点的距离。',
        '当从当前节点走到邻居时，distance[neighbor] = distance[node] + 1。',
        '第一次弹出 target 时返回距离；队列耗尽仍未到达则返回 -1。',
      ],
      solution: `from collections import deque


def shortest_path(graph: dict[str, list[str]], start: str, target: str) -> int:
    if start == target:
        return 0
    if start not in graph:
        return -1

    queue = deque([start])
    distance = {start: 0}
    while queue:
        node = queue.popleft()
        for neighbor in graph.get(node, []):
            if neighbor in distance:
                continue
            distance[neighbor] = distance[node] + 1
            if neighbor == target:
                return distance[neighbor]
            queue.append(neighbor)
    return -1`,
      solutionNote: 'BFS 每个节点最多入队一次，O(V + E)。',
    },
    {
      id: 'graph-3',
      title: '连通分量个数',
      difficulty: 2,
      prompt:
        '给定 `n` 个节点（编号 0 到 n-1）和无向边列表，返回图中连通分量的个数。没有边的孤立节点也算一个分量。',
      points: ['构建邻接表', '用一个 visited 集合记录已访问节点', '外层循环遍历所有节点，遇到未访问的就启动一次遍历'],
      signature: 'def count_components(n: int, edges: list[tuple[int, int]]) -> int:',
      examples: [
        { input: 'n = 5, edges = [(0,1),(1,2),(3,4)]', output: '2' },
        { input: 'n = 4, edges = []', output: '4' },
        { input: 'n = 3, edges = [(0,1),(1,2),(2,0)]', output: '1' },
      ],
      constraints: ['1 <= n <= 2000', '0 <= len(edges) <= 5000', '没有重复边和自环'],
      starter: `def count_components(n: int, edges: list[tuple[int, int]]) -> int:
    """返回无向图的连通分量个数。"""
    # TODO: 邻接表 + DFS / BFS
    pass


if __name__ == "__main__":
    print(count_components(5, [(0, 1), (1, 2), (3, 4)]))`,
      tests: [
        {
          name: '两个分量',
          code: `_check(count_components(5, [(0, 1), (1, 2), (3, 4)]), 2)`,
        },
        {
          name: '没有边',
          code: `_check(count_components(4, []), 4)`,
        },
        {
          name: '单个连通环',
          code: `_check(count_components(3, [(0, 1), (1, 2), (2, 0)]), 1)`,
        },
        {
          name: '单节点',
          code: `_check(count_components(1, []), 1)`,
        },
        {
          name: '链式连接',
          code: `_check(count_components(6, [(0, 1), (1, 2), (2, 3), (4, 5)]), 2)
_check(count_components(5, [(0, 1), (1, 2), (2, 3), (3, 4)]), 1)`,
        },
      ],
      hints: [
        '用 defaultdict(list) 构建邻接表，每条无向边要添加两次。',
        'visited = set()，components = 0。',
        'for node in range(n): 如果未访问，components += 1，然后用栈或队列遍历整个分量。',
      ],
      solution: `from collections import defaultdict


def count_components(n: int, edges: list[tuple[int, int]]) -> int:
    graph = defaultdict(list)
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)

    visited = set()
    components = 0

    def visit(start):
        stack = [start]
        visited.add(start)
        while stack:
            node = stack.pop()
            for neighbor in graph[node]:
                if neighbor not in visited:
                    visited.add(neighbor)
                    stack.append(neighbor)

    for node in range(n):
        if node not in visited:
            components += 1
            visit(node)
    return components`,
      solutionNote: '每个节点和边访问一次，O(V + E) 时间、O(V + E) 空间。',
    },
    {
      id: 'graph-4',
      title: '课程表',
      difficulty: 3,
      prompt:
        '你需要修完 `num_courses` 门课。先修关系用 `prerequisites` 表示，其中 `[a, b]` 表示修课程 `a` 之前必须先修课程 `b`。判断是否可以完成所有课程。',
      points: ['把先修关系转成有向图 b → a', '统计每门课的入度', 'Kahn 拓扑排序：能处理完所有课程就没有环'],
      signature: 'def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:',
      examples: [
        { input: 'num_courses = 2, prerequisites = [[1,0]]', output: 'True' },
        { input: 'num_courses = 2, prerequisites = [[1,0],[0,1]]', output: 'False', explain: '互相依赖形成环' },
        { input: 'num_courses = 3, prerequisites = [[1,0],[2,1]]', output: 'True' },
      ],
      constraints: ['1 <= num_courses <= 2000', '0 <= len(prerequisites) <= 5000'],
      starter: `from collections import deque


def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    """判断课程依赖是否无环。"""
    # TODO: 邻接表 + 入度 + Kahn
    pass


if __name__ == "__main__":
    print(can_finish(2, [[1, 0]]))
    print(can_finish(2, [[1, 0], [0, 1]]))`,
      tests: [
        {
          name: '简单依赖',
          code: `_check(can_finish(2, [[1, 0]]), True)
_check(can_finish(3, [[1, 0], [2, 1]]), True)`,
        },
        {
          name: '两门课互相依赖',
          code: `_check(can_finish(2, [[1, 0], [0, 1]]), False)`,
        },
        {
          name: '没有先修要求',
          code: `_check(can_finish(4, []), True)`,
        },
        {
          name: '三节点环',
          code: `_check(can_finish(3, [[1, 0], [2, 1], [0, 2]]), False)`,
        },
        {
          name: '部分有环',
          code: `_check(can_finish(4, [[1, 0], [2, 1], [3, 2], [1, 3]]), False)
_check(can_finish(5, [[1, 0], [2, 0], [3, 1], [4, 3]]), True)`,
        },
      ],
      hints: [
        '对于 [a, b]，建立 graph[b].append(a)，并让 indegree[a] += 1。',
        '把所有入度为 0 的课程放入队列。',
        '每次出队一门课，计数加一，把它指向的课程入度减一；减到 0 时入队。',
        '最后比较计数与 num_courses，相等说明无环。',
      ],
      solution: `from collections import deque


def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    graph = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for course, prereq in prerequisites:
        graph[prereq].append(course)
        indegree[course] += 1

    queue = deque(i for i in range(num_courses) if indegree[i] == 0)
    finished = 0
    while queue:
        course = queue.popleft()
        finished += 1
        for nxt in graph[course]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return finished == num_courses`,
      solutionNote: 'Kahn 拓扑排序，O(V + E) 时间与空间。',
    },
  ],
};

export default graphChapter;
