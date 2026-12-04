import type { Chapter } from '../types';

const heapChapter: Chapter = {
  id: 'heap',
  number: '07',
  title: '堆',
  en: 'Heap / Priority Queue',
  level: '核心',
  accent: 'amber',
  minutes: 24,
  tagline: '永远把最小（或最大）的那个放在最上面。',
  summary:
    '用完全二叉树与数组实现优先队列，掌握上浮、下沉、heapq 与 Top-K 问题的标准解法。',
  definition: {
    lead: '堆是一棵「完全二叉树 + 偏序」的结构：每个父节点都不大于（小顶堆）或不小于（大顶堆）它的孩子。它不保证整体有序，只保证堆顶是极值。',
    blocks: [
      { type: 'h', text: '一句话模型' },
      {
        type: 'p',
        text: '堆不追求「全部排好」，只维护一条局部规则：父节点 ≤ 子节点（小顶堆）。这条规则足够让最小值稳定地待在根上，也足够让插入和弹出在 O(log n) 内完成。',
      },
      { type: 'h', text: '完全二叉树可以塞进数组' },
      {
        type: 'p',
        text: '完全二叉树只有最后一层可能不满，而且节点靠左排列，所以它能直接映射到列表，不需要存左右指针。',
      },
      {
        type: 'code',
        caption: 'heap-index.py',
        code: `# 下标 i 的节点：
left = 2 * i + 1
right = 2 * i + 2
parent = (i - 1) // 2

# 小顶堆
heap = [1, 3, 2, 7, 4, 5]`,
      },
      { type: 'h', text: '上浮与下沉' },
      {
        type: 'steps',
        items: [
          { title: 'push：放到末尾，然后上浮', text: '新元素与父节点比较，比父节点小就交换，直到满足堆性质。O(log n)。' },
          { title: 'pop：取出堆顶，把末尾放上来', text: '用最后一个元素填补根，然后不断与较小的孩子交换，直到沉到正确位置。O(log n)。' },
          { title: 'heapify：自底向上建堆', text: '从最后一个非叶节点开始依次下沉，整体 O(n)，比逐个 push 的 O(n log n) 更快。' },
        ],
      },
      {
        type: 'code',
        caption: 'heapq-basics.py',
        code: `import heapq

heap = []
heapq.heappush(heap, 5)
heapq.heappush(heap, 1)
heapq.heappush(heap, 3)

print(heapq.heappop(heap))   # 1
print(heap[0])               # 3，查看堆顶

# Python 的 heapq 是最小堆；最大堆可以存负数
max_heap = []
for value in [5, 1, 3]:
    heapq.heappush(max_heap, -value)
print(-heapq.heappop(max_heap))   # 5`,
      },
      {
        type: 'note',
        tone: 'key',
        text: '需要「反复取当前最优 / 最小 / 最大」时，用堆。Top-K 问题通常维护一个大小为 k 的反向堆，把复杂度从 O(n log n) 降到 O(n log k)。',
      },
      {
        type: 'note',
        tone: 'warn',
        text: '堆不是排序结构。遍历整个堆数组得到的不是有序序列；只有连续 pop 才能得到有序结果。',
      },
    ],
  },
  applications: [
    {
      icon: 'clock',
      title: '优先队列与任务调度',
      text: '操作系统按优先级调度进程；事件模拟按时间顺序处理事件。每次只需要取出当前最紧急的任务，堆正好合适。',
      example: 'PriorityQueue',
    },
    {
      icon: 'gauge',
      title: 'Top-K 与实时排行',
      text: '从海量数据中找最大 / 最小的 k 个，维护一个大小为 k 的堆即可，不必把所有数据排序。',
      example: '热搜榜 / 推荐候选',
    },
    {
      icon: 'route',
      title: '最短路径与贪心',
      text: 'Dijkstra 每次从堆中取出距离最小的节点；Prim 最小生成树也依赖优先队列。',
      example: 'Dijkstra / Prim',
    },
  ],
  complexity: [
    { operation: '查看堆顶', time: 'O(1)' },
    { operation: '插入 push', time: 'O(log n)' },
    { operation: '弹出 pop', time: 'O(log n)' },
    { operation: '建堆 heapify', time: 'O(n)' },
    { operation: '查找任意元素', time: 'O(n)', note: '堆不支持快速查找' },
  ],
  tools: [
    { name: 'heapq', desc: '最小堆的标准实现' },
    { name: 'queue.PriorityQueue', desc: '线程安全的优先队列' },
    { name: '负值技巧', desc: '用 -x 模拟最大堆' },
    { name: 'heapq.nlargest', desc: '取最大的 k 个元素' },
  ],
  pitfalls: [
    'heapq.heapify 原地修改列表，不会返回新列表。',
    '堆中存元组时，第一个元素相同会继续比较第二个；第二个不可比较会报错，可加计数器。',
    '把堆数组直接遍历当成有序是错误的。',
  ],
  viz: 'heap',
  exercises: [
    {
      id: 'heap-1',
      title: '实现最小堆',
      difficulty: 2,
      prompt:
        '用数组实现一个最小堆，支持 `push(val)`、`pop()` 返回最小值、`peek()` 查看最小值。所有操作必须保持在 O(log n) 或更好。',
      points: ['用列表保存完全二叉树', 'push 后上浮，pop 后下沉', '下标 i 的孩子是 2i+1 和 2i+2，父节点是 (i-1)//2'],
      signature: `class MinHeap:
    def push(self, val: int) -> None: ...
    def pop(self) -> int: ...
    def peek(self) -> int: ...`,
      examples: [
        {
          input: 'push(5), push(3), push(8), push(1), peek()',
          output: '1',
          explain: '最小值始终在堆顶',
        },
        {
          input: 'pop(), pop(), pop()',
          output: '1, 3, 5',
          explain: '连续弹出得到升序',
        },
      ],
      constraints: ['最多 10^4 次操作', 'pop / peek 只在堆非空时调用'],
      starter: `class MinHeap:
    def __init__(self):
        self._data = []

    def push(self, val: int) -> None:
        # TODO: 追加后上浮
        pass

    def pop(self) -> int:
        # TODO: 取出堆顶，末尾补位后下沉
        pass

    def peek(self) -> int:
        pass


if __name__ == "__main__":
    h = MinHeap()
    for x in [5, 3, 8, 1]:
        h.push(x)
    print(h.peek(), h.pop())`,
      tests: [
        {
          name: '基本顺序',
          code: `h = MinHeap()
for x in [5, 3, 8, 1, 9, 2]:
    h.push(x)
_check(h.peek(), 1, "堆顶")
values = [h.pop() for _ in range(6)]
_check(values, [1, 2, 3, 5, 8, 9], "连续弹出应为升序")`,
        },
        {
          name: '随机顺序',
          code: `import random
values = [random.randint(-100, 100) for _ in range(50)]
h = MinHeap()
for x in values:
    h.push(x)
popped = [h.pop() for _ in range(len(values))]
_check(popped, sorted(values), "任意顺序入堆后应有序弹出")`,
        },
        {
          name: '重复值',
          code: `h = MinHeap()
for x in [4, 4, 2, 2, 7]:
    h.push(x)
_check([h.pop() for _ in range(5)], [2, 2, 4, 4, 7])`,
        },
        {
          name: '插入与弹出交替',
          code: `h = MinHeap()
h.push(10)
h.push(1)
_check(h.pop(), 1)
h.push(0)
_check(h.peek(), 0)
h.push(5)
_check(h.pop(), 0)
_check(h.pop(), 5)
_check(h.pop(), 10)`,
        },
        {
          name: '单元素',
          code: `h = MinHeap()
h.push(-7)
_check(h.peek(), -7)
_check(h.pop(), -7)`,
        },
      ],
      hints: [
        '写两个辅助方法：_sift_up(i) 和 _sift_down(i)。',
        'push：把值追加到末尾，然后和父节点 (i-1)//2 比较，直到父节点更小。',
        'pop：保存根值，把末尾元素移到根，删除末尾，然后不断与较小的孩子交换。',
        'peek 返回 self._data[0]。',
      ],
      solution: `class MinHeap:
    def __init__(self):
        self._data = []

    def _sift_up(self, index: int) -> None:
        while index > 0:
            parent = (index - 1) // 2
            if self._data[parent] <= self._data[index]:
                break
            self._data[parent], self._data[index] = (
                self._data[index],
                self._data[parent],
            )
            index = parent

    def _sift_down(self, index: int) -> None:
        size = len(self._data)
        while True:
            smallest = index
            left = 2 * index + 1
            right = 2 * index + 2
            if left < size and self._data[left] < self._data[smallest]:
                smallest = left
            if right < size and self._data[right] < self._data[smallest]:
                smallest = right
            if smallest == index:
                break
            self._data[index], self._data[smallest] = (
                self._data[smallest],
                self._data[index],
            )
            index = smallest

    def push(self, val: int) -> None:
        self._data.append(val)
        self._sift_up(len(self._data) - 1)

    def pop(self) -> int:
        if not self._data:
            raise IndexError("空堆")
        root = self._data[0]
        last = self._data.pop()
        if self._data:
            self._data[0] = last
            self._sift_down(0)
        return root

    def peek(self) -> int:
        if not self._data:
            raise IndexError("空堆")
        return self._data[0]`,
      solutionNote: 'push / pop 都是 O(log n)，peek O(1)。',
    },
    {
      id: 'heap-2',
      title: '数组中的第 K 个最大元素',
      difficulty: 2,
      prompt:
        '给定整数列表和整数 `k`，返回数组中第 `k` 大的元素。请注意是排序后的第 k 个，不是第 k 个不同的元素。',
      points: ['维护一个大小为 k 的小顶堆', '堆顶就是当前 k 个最大元素中最小的那个', '最终堆顶就是第 k 大'],
      signature: 'def kth_largest(nums: list[int], k: int) -> int:',
      examples: [
        { input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' },
        { input: 'nums = [3,2,3,1,2,4,5,5,6], k = 4', output: '4' },
        { input: 'nums = [1], k = 1', output: '1' },
      ],
      constraints: ['1 <= k <= len(nums) <= 10^5'],
      starter: `import heapq


def kth_largest(nums: list[int], k: int) -> int:
    """返回第 k 大的元素。"""
    # TODO: 大小为 k 的小顶堆
    pass


if __name__ == "__main__":
    print(kth_largest([3, 2, 1, 5, 6, 4], 2))`,
      tests: [
        {
          name: '基础用例',
          code: `_check(kth_largest([3, 2, 1, 5, 6, 4], 2), 5)
_check(kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4)`,
        },
        {
          name: 'k 为 1 或长度',
          code: `_check(kth_largest([7, 1, 9, 3], 1), 9, "最大值")
_check(kth_largest([7, 1, 9, 3], 4), 1, "最小值")`,
        },
        {
          name: '重复值',
          code: `_check(kth_largest([2, 2, 2, 2], 2), 2)
_check(kth_largest([5, 5, 4, 4, 3], 3), 4)`,
        },
        {
          name: '负数',
          code: `_check(kth_largest([-1, -2, -3, -4], 2), -2)
_check(kth_largest([0, -1, 1], 3), -1)`,
        },
      ],
      hints: [
        '遍历 nums，把元素压入小顶堆。',
        '当堆的大小超过 k 时，弹出堆顶（当前 k 个最大元素里最小的）。',
        '遍历结束后，堆顶就是第 k 大。',
        '也可以直接用 heapq.nlargest(k, nums)[-1]，但面试中常要求手写堆思路。',
      ],
      solution: `import heapq


def kth_largest(nums: list[int], k: int) -> int:
    heap = []
    for value in nums:
        heapq.heappush(heap, value)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,
      solutionNote: 'O(n log k) 时间、O(k) 空间。',
    },
    {
      id: 'heap-3',
      title: '前 K 个高频元素',
      difficulty: 2,
      prompt:
        '给定整数列表和整数 `k`，返回出现频率最高的 `k` 个元素。请按**频率从高到低**排序；频率相同时，按**数值从小到大**排序，以保证结果唯一。',
      points: ['先用哈希表统计频率', '再按 (-频率, 数值) 排序，或使用大小为 k 的堆', '返回的是元素本身，不是频率'],
      signature: 'def top_k_frequent(nums: list[int], k: int) -> list[int]:',
      examples: [
        { input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1, 2]' },
        { input: 'nums = [1], k = 1', output: '[1]' },
        { input: 'nums = [4,4,5,5,6,6], k = 3', output: '[4, 5, 6]', explain: '频率相同，按数值升序' },
      ],
      constraints: ['1 <= len(nums) <= 10^5', '1 <= k <= 不同元素的个数'],
      starter: `from collections import Counter


def top_k_frequent(nums: list[int], k: int) -> list[int]:
    """返回频率最高的 k 个元素（按频率降序，频率相同按值升序）。"""
    # TODO: 统计频率后排序或使用堆
    pass


if __name__ == "__main__":
    print(top_k_frequent([1, 1, 1, 2, 2, 3], 2))`,
      tests: [
        {
          name: '基础用例',
          code: `_check(top_k_frequent([1, 1, 1, 2, 2, 3], 2), [1, 2])`,
        },
        {
          name: '频率相同按值升序',
          code: `_check(top_k_frequent([4, 4, 5, 5, 6, 6], 3), [4, 5, 6])
_check(top_k_frequent([3, 3, 2, 2, 1, 1], 2), [1, 2])`,
        },
        {
          name: 'k 等于不同元素个数',
          code: `_check(top_k_frequent([1, 2, 2, 3, 3, 3], 3), [3, 2, 1])`,
        },
        {
          name: '负数',
          code: `_check(top_k_frequent([-1, -1, -2, -3, -3, -3], 2), [-3, -1])`,
        },
        {
          name: '单元素',
          code: `_check(top_k_frequent([9], 1), [9])`,
        },
      ],
      hints: [
        'counts = Counter(nums) 得到每个元素的频率。',
        '把 counts.items() 按 key=lambda item: (-item[1], item[0]) 排序。',
        '取前 k 个的 key。',
        '如果数据量很大，可以用大小为 k 的小顶堆维护候选，复杂度 O(n log k)。',
      ],
      solution: `from collections import Counter


def top_k_frequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return [value for value, _count in ordered[:k]]`,
      solutionNote: '计数 O(n)，排序 O(d log d)，d 为不同元素个数。',
    },
    {
      id: 'heap-4',
      title: '合并 K 个有序数组',
      difficulty: 3,
      prompt:
        '给定 `k` 个升序整数数组，把它们合并成一个升序数组并返回。要求利用每个数组已经有序的特点，不要把所有元素直接拼起来再排序。',
      points: ['堆中保存每个数组当前最小的元素', '堆元素需要包含数组下标，才能继续推进', '某个数组耗尽后不再入堆'],
      signature: 'def merge_k_sorted(lists: list[list[int]]) -> list[int]:',
      examples: [
        {
          input: '[[1,4,7], [2,5,8], [3,6,9]]',
          output: '[1,2,3,4,5,6,7,8,9]',
        },
        { input: '[[], [1, 3], []]', output: '[1, 3]' },
        { input: '[]', output: '[]' },
      ],
      constraints: ['0 <= k <= 10^4', '每个数组长度不超过 500', '所有数组元素总数不超过 10^4'],
      starter: `import heapq


def merge_k_sorted(lists: list[list[int]]) -> list[int]:
    """合并 k 个升序数组。"""
    # TODO: 堆中保存 (值, 数组下标, 元素下标)
    pass


if __name__ == "__main__":
    print(merge_k_sorted([[1, 4, 7], [2, 5, 8], [3, 6, 9]]))`,
      tests: [
        {
          name: '交错合并',
          code: `_check(
    merge_k_sorted([[1, 4, 7], [2, 5, 8], [3, 6, 9]]),
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
)`,
        },
        {
          name: '包含空数组',
          code: `_check(merge_k_sorted([[], [1, 3], []]), [1, 3])
_check(merge_k_sorted([]), [])`,
        },
        {
          name: '只有一个数组',
          code: `_check(merge_k_sorted([[2, 4, 6]]), [2, 4, 6])`,
        },
        {
          name: '重复值与负数',
          code: `_check(
    merge_k_sorted([[-5, 1, 1], [-3, 1], [-5, 9]]),
    [-5, -5, -3, 1, 1, 1, 9],
)`,
        },
        {
          name: '长度差异很大',
          code: `_check(
    merge_k_sorted([[1, 100, 1000, 10000], [2], [3, 4, 5, 6, 7]]),
    [1, 2, 3, 4, 5, 6, 7, 100, 1000, 10000],
)`,
        },
      ],
      hints: [
        '堆的每个元素存 (当前值, 数组下标, 元素下标)。',
        '初始化时，把每个非空数组的第一个元素入堆。',
        '每次 pop 出最小值，加入结果；如果它所在的数组还有下一个元素，就把下一个入堆。',
        '堆的大小最多为 k，整体 O(N log k)，N 为总元素数。',
      ],
      solution: `import heapq


def merge_k_sorted(lists: list[list[int]]) -> list[int]:
    heap = []
    for list_index, values in enumerate(lists):
        if values:
            heapq.heappush(heap, (values[0], list_index, 0))

    result = []
    while heap:
        value, list_index, element_index = heapq.heappop(heap)
        result.append(value)
        next_index = element_index + 1
        if next_index < len(lists[list_index]):
            heapq.heappush(
                heap,
                (lists[list_index][next_index], list_index, next_index),
            )
    return result`,
      solutionNote: 'O(N log k) 时间、O(k) 堆空间，N 为元素总数。',
    },
  ],
};

export default heapChapter;
