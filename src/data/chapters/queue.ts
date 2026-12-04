import type { Chapter } from '../types';

const queueChapter: Chapter = {
  id: 'queue',
  number: '03',
  title: '队列',
  en: 'Queue',
  level: '基础',
  accent: 'sky',
  minutes: 22,
  tagline: '先进先出，让任务按到达顺序流动。',
  summary:
    '掌握 FIFO、循环队列与双端队列，理解 Python 为什么应该用 deque 而不是 list 来做队列。',
  definition: {
    lead: '队列在一端进、另一端出：最早到达的元素最先离开。它像排队买咖啡，先来的人先被服务，秩序就是它的价值。',
    blocks: [
      { type: 'h', text: '一句话模型' },
      {
        type: 'p',
        text: '队列是**先进先出（FIFO, First In First Out）**的线性结构。入队在队尾，出队在队头。它天然适合处理「按到达顺序、逐层展开」的问题。',
      },
      {
        type: 'table',
        headers: ['操作', '复杂度', 'Python 写法'],
        rows: [
          ['入队 enqueue', 'O(1)', 'q.append(x)'],
          ['出队 dequeue', 'O(1)', 'q.popleft()'],
          ['查看队头', 'O(1)', 'q[0]'],
          ['判空', 'O(1)', 'not q'],
          ['按值查找', 'O(n)', 'x in q'],
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        text: '用 list 实现队列时，`pop(0)` 是 O(n)，因为后面的所有元素都要前移。应该使用 `collections.deque`，它的两端操作都是 O(1)。',
      },
      {
        type: 'code',
        caption: 'deque-basics.py',
        code: `from collections import deque

q = deque()
q.append("A")       # 从队尾入队
q.append("B")
front = q[0]        # 查看队头
item = q.popleft()  # 从队头出队

print(front, item, list(q))   # A A ['B']`,
      },
      { type: 'h', text: '两个栈，如何拼成一个队列？' },
      {
        type: 'p',
        text: '准备一个入队栈和一个出队栈。入队只压入 in_stack；出队时，如果 out_stack 为空，就把 in_stack 的全部元素倒过去，再弹出 out_stack 的栈顶。每个元素最多被搬运一次，所以**均摊** O(1)。',
      },
      { type: 'h', text: '循环队列与滑动窗口' },
      {
        type: 'p',
        text: '固定容量的队列可以用数组实现成环形：尾指针走到末尾后回到 0，避免整体搬移。双端队列（deque）则允许两端进出，是滑动窗口最值、BFS 等场景的常用工具。',
      },
      {
        type: 'note',
        tone: 'key',
        text: 'BFS 的「逐层展开」依赖队列；一旦把队列换成栈，遍历顺序就会变成深度优先。',
      },
    ],
  },
  applications: [
    {
      icon: 'workflow',
      title: '任务调度与消息队列',
      text: '打印机、后台任务、消息中间件都用 FIFO 保证「先提交的先处理」。多个消费者可以共享同一个任务队列，实现削峰与解耦。',
      example: 'RabbitMQ / 打印队列',
    },
    {
      icon: 'network',
      title: '广度优先搜索',
      text: 'BFS 从起点开始逐层扩展，第一次到达某个节点时的距离就是无权图的最短距离。队列保证了「层序」。',
      example: '迷宫最短步数',
    },
    {
      icon: 'gauge',
      title: '滑动窗口与实时统计',
      text: '用双端队列维护窗口内的数据，淘汰过期元素，实时计算最大值、均值或请求数。',
      example: '最近 3 秒的请求数',
    },
  ],
  complexity: [
    { operation: '入队', time: 'O(1)' },
    { operation: '出队', time: 'O(1)' },
    { operation: '查看队头', time: 'O(1)' },
    { operation: '按值查找', time: 'O(n)' },
    { operation: '空间', time: 'O(n)' },
  ],
  tools: [
    { name: 'collections.deque', desc: '双端队列，队列首选' },
    { name: 'queue.Queue', desc: '线程安全队列' },
    { name: 'list', desc: '不推荐做队列，pop(0) 是 O(n)' },
    { name: '单调队列', desc: '维护滑动窗口最值' },
  ],
  pitfalls: [
    '用 list.pop(0) 出队会退化为 O(n)，请改用 deque.popleft()。',
    'BFS 要在入队时标记已访问，否则同一节点可能被重复入队。',
    '循环队列要区分「队空」和「队满」，用计数变量最简单。',
  ],
  viz: 'queue',
  exercises: [
    {
      id: 'queue-1',
      title: '用两个栈实现队列',
      difficulty: 2,
      prompt:
        '只使用两个栈实现一个队列，支持 `push`、`pop`、`peek` 和 `empty`。所有操作的**均摊**时间复杂度应为 O(1)。',
      points: ['in_stack 负责入队', 'out_stack 负责出队', '只有 out_stack 为空时，才把 in_stack 全部倒入'],
      signature: `class MyQueue:
    def push(self, x: int) -> None: ...
    def pop(self) -> int: ...
    def peek(self) -> int: ...
    def empty(self) -> bool: ...`,
      examples: [
        {
          input: 'push(1), push(2), peek(), pop(), empty()',
          output: '1, 1, False',
          explain: '队头是 1，弹出 1 后仍不空',
        },
      ],
      constraints: ['1 <= x <= 9', '所有操作均合法（不会从空队列弹出）'],
      starter: `class MyQueue:
    def __init__(self):
        # TODO: 两个栈
        pass

    def push(self, x: int) -> None:
        pass

    def pop(self) -> int:
        pass

    def peek(self) -> int:
        pass

    def empty(self) -> bool:
        pass


if __name__ == "__main__":
    q = MyQueue()
    q.push(1)
    q.push(2)
    print(q.peek(), q.pop(), q.empty())`,
      tests: [
        {
          name: '基础顺序',
          code: `q = MyQueue()
q.push(1)
q.push(2)
_check(q.peek(), 1, "队头")
_check(q.pop(), 1, "出队")
_check(q.empty(), False)
_check(q.pop(), 2)
_check(q.empty(), True)`,
        },
        {
          name: '连续入队后出队',
          code: `q = MyQueue()
for i in range(5):
    q.push(i)
values = [q.pop() for _ in range(5)]
_check(values, [0, 1, 2, 3, 4], "FIFO 顺序")`,
        },
        {
          name: '交替操作',
          code: `q = MyQueue()
q.push(1)
q.push(2)
_check(q.pop(), 1)
q.push(3)
_check(q.peek(), 2)
_check(q.pop(), 2)
_check(q.pop(), 3)
_check(q.empty(), True)`,
        },
        {
          name: '倒入后继续入队',
          code: `q = MyQueue()
q.push(1)
q.push(2)
q.push(3)
_check(q.pop(), 1)
q.push(4)
_check(q.pop(), 2)
_check(q.pop(), 3)
_check(q.pop(), 4)`,
        },
      ],
      hints: [
        'self._in = [] 用于 push，self._out = [] 用于 pop / peek。',
        'push 直接 append 到 _in。',
        'pop / peek 前，如果 _out 为空，就把 _in 的元素逐个 pop 到 _out。这样顺序反转两次，正好变成 FIFO。',
        'empty 返回 not self._in and not self._out。',
      ],
      solution: `class MyQueue:
    def __init__(self):
        self._in = []
        self._out = []

    def _move(self) -> None:
        if not self._out:
            while self._in:
                self._out.append(self._in.pop())

    def push(self, x: int) -> None:
        self._in.append(x)

    def pop(self) -> int:
        self._move()
        return self._out.pop()

    def peek(self) -> int:
        self._move()
        return self._out[-1]

    def empty(self) -> bool:
        return not self._in and not self._out`,
      solutionNote: '每个元素最多被搬运一次，均摊 O(1)。',
    },
    {
      id: 'queue-2',
      title: '设计循环队列',
      difficulty: 2,
      prompt:
        '设计一个容量为 `k` 的循环队列，支持入队、出队、查看队头 / 队尾和判空 / 判满。队列满了以后，新元素不能覆盖旧元素，入队应返回 False。',
      points: ['用固定长度数组和头指针表示队列', '尾位置可以由 (head + count) % k 算出', '空队列的 front / rear 返回 -1'],
      signature: `class MyCircularQueue:
    def __init__(self, k: int): ...
    def enqueue(self, value: int) -> bool: ...
    def dequeue(self) -> bool: ...
    def front(self) -> int: ...
    def rear(self) -> int: ...
    def is_empty(self) -> bool: ...
    def is_full(self) -> bool: ...`,
      examples: [
        {
          input: 'k=3, enqueue(1), enqueue(2), enqueue(3), enqueue(4)',
          output: 'True, True, True, False',
          explain: '容量已满，第 4 次入队失败',
        },
        {
          input: 'dequeue(), enqueue(4), rear()',
          output: 'True, True, 4',
          explain: '新元素从环形缺口写回',
        },
      ],
      constraints: ['1 <= k <= 1000', '0 <= value <= 1000'],
      starter: `class MyCircularQueue:
    def __init__(self, k: int):
        # TODO: 固定容量数组、head、count
        pass

    def enqueue(self, value: int) -> bool:
        pass

    def dequeue(self) -> bool:
        pass

    def front(self) -> int:
        pass

    def rear(self) -> int:
        pass

    def is_empty(self) -> bool:
        pass

    def is_full(self) -> bool:
        pass


if __name__ == "__main__":
    q = MyCircularQueue(3)
    print(q.enqueue(1), q.enqueue(2), q.enqueue(3), q.enqueue(4))`,
      tests: [
        {
          name: '基础入队与出队',
          code: `q = MyCircularQueue(3)
_check(q.enqueue(1), True)
_check(q.enqueue(2), True)
_check(q.front(), 1)
_check(q.rear(), 2)
_check(q.dequeue(), True)
_check(q.front(), 2)`,
        },
        {
          name: '队满与拒绝覆盖',
          code: `q = MyCircularQueue(2)
_check(q.enqueue(1), True)
_check(q.enqueue(2), True)
_check(q.is_full(), True)
_check(q.enqueue(3), False, "队满时不应覆盖")
_check(q.front(), 1, "旧元素保持")`,
        },
        {
          name: '环形回绕',
          code: `q = MyCircularQueue(3)
q.enqueue(1)
q.enqueue(2)
q.enqueue(3)
q.dequeue()
_check(q.enqueue(4), True, "空出的位置可以复用")
_check(q.rear(), 4)
_check(q.front(), 2)`,
        },
        {
          name: '空队列',
          code: `q = MyCircularQueue(2)
_check(q.is_empty(), True)
_check(q.front(), -1)
_check(q.rear(), -1)
_check(q.dequeue(), False)`,
        },
        {
          name: '反复回绕保持顺序',
          code: `q = MyCircularQueue(2)
q.enqueue(1)
q.enqueue(2)
_check(q.dequeue(), True)
q.enqueue(3)
_check(q.front(), 2)
_check(q.rear(), 3)
_check(q.dequeue(), True)
_check(q.dequeue(), True)
_check(q.is_empty(), True)`,
        },
      ],
      hints: [
        '维护 self._data = [0] * k、self._head = 0、self._count = 0。',
        '尾位置 = (head + count) % k；入队时写入该位置，然后 count += 1。',
        '出队时 head = (head + 1) % k，count -= 1。',
        '判满看 count == k，判空看 count == 0。',
      ],
      solution: `class MyCircularQueue:
    def __init__(self, k: int):
        self._data = [0] * k
        self._cap = k
        self._head = 0
        self._count = 0

    def enqueue(self, value: int) -> bool:
        if self.is_full():
            return False
        index = (self._head + self._count) % self._cap
        self._data[index] = value
        self._count += 1
        return True

    def dequeue(self) -> bool:
        if self.is_empty():
            return False
        self._head = (self._head + 1) % self._cap
        self._count -= 1
        return True

    def front(self) -> int:
        if self.is_empty():
            return -1
        return self._data[self._head]

    def rear(self) -> int:
        if self.is_empty():
            return -1
        index = (self._head + self._count - 1) % self._cap
        return self._data[index]

    def is_empty(self) -> bool:
        return self._count == 0

    def is_full(self) -> bool:
        return self._count == self._cap`,
      solutionNote: '所有操作 O(1)，空间 O(k)。',
    },
    {
      id: 'queue-3',
      title: '滑动窗口最大值',
      difficulty: 3,
      prompt:
        '给定整数列表和窗口大小 `k`，窗口从最左端滑到最右端，每次向右移动一位。返回每个窗口中的最大值。',
      points: ['朴素做法每个窗口扫一遍，是 O(nk)', '用双端队列保存「可能成为最大值」的下标', '队列中的值从队头到队尾递减'],
      signature: 'def sliding_window_max(nums: list[int], k: int) -> list[int]:',
      examples: [
        {
          input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3',
          output: '[3,3,5,5,6,7]',
        },
        {
          input: 'nums = [9,8,7,6], k = 2',
          output: '[9,8,7]',
        },
      ],
      constraints: ['1 <= len(nums) <= 10^5', '1 <= k <= len(nums)'],
      starter: `def sliding_window_max(nums: list[int], k: int) -> list[int]:
    """返回每个长度为 k 的窗口的最大值。"""
    # TODO: 单调队列，存下标
    pass


if __name__ == "__main__":
    print(sliding_window_max([1, 3, -1, -3, 5, 3, 6, 7], 3))`,
      tests: [
        {
          name: '经典用例',
          code: `_check(
    sliding_window_max([1, 3, -1, -3, 5, 3, 6, 7], 3),
    [3, 3, 5, 5, 6, 7],
)`,
        },
        {
          name: '递减序列',
          code: `_check(sliding_window_max([9, 8, 7, 6], 2), [9, 8, 7])`,
        },
        {
          name: '递增序列',
          code: `_check(sliding_window_max([1, 2, 3, 4], 2), [2, 3, 4])`,
        },
        {
          name: 'k 等于 1 或数组长度',
          code: `_check(sliding_window_max([4, 2, 7], 1), [4, 2, 7])
_check(sliding_window_max([4, 2, 7], 3), [7])`,
        },
        {
          name: '重复值',
          code: `_check(sliding_window_max([2, 2, 2, 1, 4], 3), [2, 2, 4])`,
        },
      ],
      hints: [
        '队列里保存下标，不保存值。',
        '新元素 nums[i] 到来时，从队尾弹出所有「值不大于它」的下标；它们不可能再成为最大值。',
        '把 i 放入队尾；如果队头下标已经滑出窗口（<= i - k），就从队头弹出。',
        '当 i >= k - 1 时，队头对应的值就是当前窗口最大值。',
      ],
      solution: `from collections import deque


def sliding_window_max(nums: list[int], k: int) -> list[int]:
    dq = deque()
    result = []
    for i, value in enumerate(nums):
        while dq and nums[dq[-1]] <= value:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result`,
      solutionNote: '每个下标最多入队、出队一次，O(n) 时间、O(k) 空间。',
    },
    {
      id: 'queue-4',
      title: '最近的请求次数',
      difficulty: 1,
      prompt:
        '实现 `RecentCounter` 类，记录最近 3000 毫秒内发生的请求数。`ping(t)` 会在时间 `t` 收到一个新请求，返回过去 3000 毫秒内（包含 `t - 3000`）的请求总数。时间严格递增。',
      points: ['队列保存请求时间戳', '每次 ping 先入队', '把早于 t - 3000 的请求从队头移除'],
      signature: `class RecentCounter:
    def __init__(self): ...
    def ping(self, t: int) -> int: ...`,
      examples: [
        {
          input: 'ping(1), ping(100), ping(3001), ping(3002)',
          output: '1, 2, 3, 3',
          explain: '3002 时，1 已经过期，剩下 100、3001、3002',
        },
      ],
      constraints: ['1 <= t <= 10^9', '每次 ping 的 t 严格递增', '最多调用 10^4 次'],
      starter: `class RecentCounter:
    def __init__(self):
        # TODO: 初始化队列
        pass

    def ping(self, t: int) -> int:
        pass


if __name__ == "__main__":
    c = RecentCounter()
    for t in [1, 100, 3001, 3002]:
        print(c.ping(t))`,
      tests: [
        {
          name: '经典序列',
          code: `c = RecentCounter()
_check(c.ping(1), 1)
_check(c.ping(100), 2)
_check(c.ping(3001), 3)
_check(c.ping(3002), 3)`,
        },
        {
          name: '边界包含',
          code: `c = RecentCounter()
c.ping(1)
_check(c.ping(3000), 2, "t-3000 的请求仍有效")
_check(c.ping(3001), 3, "3001 时 1 仍在窗口内")
_check(c.ping(3002), 3, "3002 时 1 才过期")`,
        },
        {
          name: '稀疏请求',
          code: `c = RecentCounter()
_check(c.ping(10), 1)
_check(c.ping(5000), 1, "之前的请求全部过期")`,
        },
        {
          name: '连续请求',
          code: `c = RecentCounter()
for i in range(1, 6):
    last = c.ping(i)
_check(last, 5)`,
        },
      ],
      hints: [
        '用 deque 保存时间戳。ping 时先 append(t)。',
        'while 队头 < t - 3000: popleft()，把过期请求移出。',
        '返回 len(self._q)。每个请求最多进出一次，均摊 O(1)。',
      ],
      solution: `from collections import deque


class RecentCounter:
    def __init__(self):
        self._q = deque()

    def ping(self, t: int) -> int:
        self._q.append(t)
        while self._q[0] < t - 3000:
            self._q.popleft()
        return len(self._q)`,
      solutionNote: '均摊 O(1)：每个请求最多入队、出队一次。',
    },
  ],
};

export default queueChapter;
