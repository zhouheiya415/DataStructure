import type { Chapter } from '../types';

const listTestSetup = `class _Node:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def _build(values):
    dummy = _Node()
    tail = dummy
    for value in values:
        tail.next = _Node(value)
        tail = tail.next
    return dummy.next


def _to_list(head):
    values = []
    while head is not None:
        values.append(head.val)
        head = head.next
    return values
`;

const linkedListChapter: Chapter = {
  id: 'linked-list',
  number: '04',
  title: '链表',
  en: 'Linked List',
  level: '核心',
  accent: 'violet',
  minutes: 25,
  tagline: '用指针把分散的节点串成一条链。',
  summary:
    '理解节点、指针与哨兵，掌握反转、快慢指针、合并与删除，写出不丢链的链表代码。',
  definition: {
    lead: '链表由一个个节点组成，每个节点保存值和指向下一个节点的指针。节点在内存里不必相邻，靠指针串成一条链。',
    blocks: [
      { type: 'h', text: '一句话模型' },
      {
        type: 'p',
        text: '数组的代价是「插入要搬移」，链表的代价是「访问要走路」。已知前驱节点时，链表插入 / 删除只需改几条指针，是 O(1)；但想拿到第 k 个节点，必须从头走 k 步。',
      },
      {
        type: 'table',
        headers: ['操作', '数组', '链表'],
        rows: [
          ['访问第 k 个', 'O(1)', 'O(n)'],
          ['头部插入', 'O(n)', 'O(1)'],
          ['已知节点后插入', 'O(n)', 'O(1)'],
          ['删除已知前驱后的节点', 'O(n)', 'O(1)'],
          ['按值查找', 'O(n)', 'O(n)'],
          ['额外空间', '低（连续）', '高（每节点存指针）'],
        ],
      },
      {
        type: 'code',
        caption: 'linked-list-basics.py',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


a = ListNode(1)
b = ListNode(2)
c = ListNode(3)
a.next = b
b.next = c

current = a
while current:
    print(current.val)
    current = current.next`,
      },
      { type: 'h', text: '哨兵节点：让头节点不再特殊' },
      {
        type: 'p',
        text: '当头节点可能被删除或替换时，代码里会出现大量 `if head is None` 分支。加一个不存业务数据的 `dummy` 节点指向 head，最后返回 `dummy.next`，就能统一处理所有位置。',
      },
      { type: 'h', text: '快慢指针' },
      {
        type: 'p',
        text: '两个指针以不同速度前进：快指针一次两步，慢指针一次一步。它们能判断环、找中点、找倒数第 k 个节点，而且不需要知道链表长度。',
      },
      {
        type: 'note',
        tone: 'warn',
        text: '改指针前先保存 `next`。如果先执行 `curr.next = prev`，又没有提前存下原来的下一个节点，后半条链就永久丢失了。',
      },
    ],
  },
  applications: [
    {
      icon: 'zap',
      title: 'LRU 缓存',
      text: '哈希表负责 O(1) 定位，双向链表负责 O(1) 调整顺序。访问一个键就把它移到链表头部，容量满时删除尾部。',
      example: 'dict + 双向链表',
    },
    {
      icon: 'list',
      title: '历史记录与播放列表',
      text: '浏览器历史、音乐播放队列需要在任意位置插入、删除和移动节点，链表不需要搬移其他元素。',
      example: '上一条 / 下一条',
    },
    {
      icon: 'boxes',
      title: '内存分配与文件系统',
      text: '操作系统用空闲块链表管理不连续的内存；文件系统用链式结构把分散的磁盘块串起来。',
      example: 'free list / inode',
    },
  ],
  complexity: [
    { operation: '访问第 k 个', time: 'O(n)', note: '从头走' },
    { operation: '头部插入', time: 'O(1)' },
    { operation: '已知节点后插入', time: 'O(1)' },
    { operation: '删除（已知前驱）', time: 'O(1)' },
    { operation: '查找', time: 'O(n)' },
  ],
  tools: [
    { name: 'ListNode', desc: '手写节点类，val + next' },
    { name: 'dummy 哨兵', desc: '统一处理头部边界' },
    { name: '快慢指针', desc: '环检测、找中点' },
    { name: 'OrderedDict', desc: '内部是哈希表 + 双向链表' },
  ],
  pitfalls: [
    '改指针前不保存 next，导致断链。',
    '删除节点时忘记找前驱；单链表无法直接回头。',
    '遍历时没有判断 None，访问 .next 触发 AttributeError。',
  ],
  viz: 'linked-list',
  exercises: [
    {
      id: 'linked-list-1',
      title: '反转链表',
      difficulty: 1,
      prompt:
        '给定单链表的头节点 `head`，反转整条链表，并返回新的头节点。要求原地修改指针，不要创建新的节点。',
      points: ['维护 prev、curr 两个指针', '每次先用 next_node 保存 curr.next', '遍历结束后 prev 就是新的头节点'],
      signature: 'def reverse_list(head: ListNode | None) -> ListNode | None:',
      examples: [
        { input: '1 → 2 → 3 → 4 → 5', output: '5 → 4 → 3 → 2 → 1' },
        { input: 'None', output: 'None' },
        { input: '1', output: '1' },
      ],
      constraints: ['0 <= 节点数 <= 5000'],
      starter: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reverse_list(head: ListNode | None) -> ListNode | None:
    # TODO: 迭代反转指针
    pass


if __name__ == "__main__":
    # 构造 1 -> 2 -> 3
    head = ListNode(1, ListNode(2, ListNode(3)))
    result = reverse_list(head)
    while result:
        print(result.val, end=" ")
        result = result.next`,
      testSetup: listTestSetup,
      tests: [
        {
          name: '五个节点',
          code: `_check(_to_list(reverse_list(_build([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1])`,
        },
        {
          name: '空链表与单节点',
          code: `_check(_to_list(reverse_list(None)), [])
_check(_to_list(reverse_list(_build([7]))), [7])`,
        },
        {
          name: '两个节点',
          code: `_check(_to_list(reverse_list(_build([1, 2]))), [2, 1])`,
        },
        {
          name: '重复值',
          code: `_check(_to_list(reverse_list(_build([1, 1, 2, 1]))), [1, 2, 1, 1])`,
        },
      ],
      hints: [
        '初始化 prev = None，curr = head。',
        '循环条件为 while curr: 先保存 next_node = curr.next。',
        '执行 curr.next = prev，然后 prev = curr、curr = next_node。',
        '循环结束后返回 prev。',
      ],
      solution: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reverse_list(head: ListNode | None) -> ListNode | None:
    prev = None
    curr = head
    while curr:
        next_node = curr.next
        curr.next = prev
        prev = curr
        curr = next_node
    return prev`,
      solutionNote: '一次遍历，O(n) 时间、O(1) 空间。',
    },
    {
      id: 'linked-list-2',
      title: '环形链表',
      difficulty: 2,
      prompt:
        '给定一个链表的头节点，判断链表中是否有环。如果有某个节点可以通过连续跟随 `next` 再次到达，就说明有环。',
      points: ['使用 Floyd 快慢指针', '快指针每次走两步，慢指针每次走一步', '如果快指针遇到 None，说明没有环'],
      signature: 'def has_cycle(head: ListNode | None) -> bool:',
      examples: [
        { input: '3 → 2 → 0 → -4，尾部指回 2', output: 'True' },
        { input: '1 → 2，无环', output: 'False' },
        { input: '1，指向自己', output: 'True' },
      ],
      constraints: ['0 <= 节点数 <= 10^4'],
      starter: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def has_cycle(head: ListNode | None) -> bool:
    # TODO: 快慢指针
    pass


if __name__ == "__main__":
    # 构造一个环
    a = ListNode(1)
    b = ListNode(2)
    a.next = b
    b.next = a
    print(has_cycle(a))`,
      testSetup: listTestSetup,
      tests: [
        {
          name: '有环',
          code: `head = _build([3, 2, 0, -4])
tail = head.next.next.next
tail.next = head.next
_check(has_cycle(head), True)`,
        },
        {
          name: '无环',
          code: `_check(has_cycle(_build([1, 2, 3])), False)
_check(has_cycle(_build([1, 2])), False)`,
        },
        {
          name: '自环',
          code: `head = _build([1])
head.next = head
_check(has_cycle(head), True)`,
        },
        {
          name: '空链表与单节点无环',
          code: `_check(has_cycle(None), False)
_check(has_cycle(_build([5])), False)`,
        },
        {
          name: '长链表成环',
          code: `head = _build(list(range(20)))
tail = head
while tail.next:
    tail = tail.next
tail.next = head.next.next.next
_check(has_cycle(head), True)`,
        },
      ],
      hints: [
        '慢指针 slow 每次走 1 步，快指针 fast 每次走 2 步。',
        '如果链表无环，fast 或 fast.next 会先变成 None，此时返回 False。',
        '如果有环，fast 一定会在环内追上 slow，此时返回 True。',
      ],
      solution: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def has_cycle(head: ListNode | None) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
      solutionNote: 'O(n) 时间、O(1) 空间，不需要额外的 visited 集合。',
    },
    {
      id: 'linked-list-3',
      title: '合并两个有序链表',
      difficulty: 2,
      prompt:
        '给定两个升序单链表，把它们合并成一个新的升序链表，并返回新链表的头节点。新链表应由原来的节点拼接而成。',
      points: ['用 dummy 哨兵简化头节点处理', '每次选择较小的节点接到结果尾部', '其中一个链表走完后，直接接上另一个'],
      signature: 'def merge_two_lists(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:',
      examples: [
        {
          input: '1 → 2 → 4，1 → 3 → 4',
          output: '1 → 1 → 2 → 3 → 4 → 4',
        },
        { input: 'None，0', output: '0' },
        { input: 'None，None', output: 'None' },
      ],
      constraints: ['0 <= 每个链表节点数 <= 50', '节点值按非递减顺序排列'],
      starter: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def merge_two_lists(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:
    # TODO: dummy 节点 + 双指针
    pass


if __name__ == "__main__":
    a = ListNode(1, ListNode(2, ListNode(4)))
    b = ListNode(1, ListNode(3, ListNode(4)))
    result = merge_two_lists(a, b)
    while result:
        print(result.val, end=" ")
        result = result.next`,
      testSetup: listTestSetup,
      tests: [
        {
          name: '交错合并',
          code: `result = merge_two_lists(_build([1, 2, 4]), _build([1, 3, 4]))
_check(_to_list(result), [1, 1, 2, 3, 4, 4])`,
        },
        {
          name: '一边为空',
          code: `_check(_to_list(merge_two_lists(None, _build([0]))), [0])
_check(_to_list(merge_two_lists(_build([1, 2]), None)), [1, 2])`,
        },
        {
          name: '两边都为空',
          code: `_check(_to_list(merge_two_lists(None, None)), [])`,
        },
        {
          name: '一边整体更小',
          code: `_check(
    _to_list(merge_two_lists(_build([1, 2, 3]), _build([4, 5, 6]))),
    [1, 2, 3, 4, 5, 6],
)`,
        },
        {
          name: '大量重复值',
          code: `_check(
    _to_list(merge_two_lists(_build([1, 1, 1]), _build([2, 2]))),
    [1, 1, 1, 2, 2],
)`,
        },
      ],
      hints: [
        '创建 dummy = ListNode()，用 tail 指向结果链表的末尾。',
        '当 l1 和 l2 都非空时，比较值，把较小的节点接到 tail.next，并移动对应指针。',
        '循环结束后，把未走完的链表直接接到 tail.next。',
        '返回 dummy.next。',
      ],
      solution: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def merge_two_lists(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:
    dummy = ListNode()
    tail = dummy
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next
    tail.next = l1 if l1 else l2
    return dummy.next`,
      solutionNote: '每个节点只访问一次，O(m + n) 时间、O(1) 额外空间（忽略返回链表本身）。',
    },
    {
      id: 'linked-list-4',
      title: '删除倒数第 N 个节点',
      difficulty: 3,
      prompt:
        '给定链表头节点和整数 `n`，删除链表的倒数第 `n` 个节点，并返回头节点。`n` 一定在 1 到链表长度之间。',
      points: ['使用 dummy 处理删除头节点的情况', '快指针先走 n + 1 步', '快指针到末尾时，慢指针正好在待删除节点的前一个'],
      signature: 'def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:',
      examples: [
        {
          input: '1 → 2 → 3 → 4 → 5，n = 2',
          output: '1 → 2 → 3 → 5',
        },
        { input: '1，n = 1', output: 'None' },
        { input: '1 → 2，n = 1', output: '1' },
      ],
      constraints: ['1 <= 链表长度 <= 30', '1 <= n <= 链表长度'],
      starter: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:
    # TODO: dummy + 快慢指针
    pass


if __name__ == "__main__":
    head = ListNode(1, ListNode(2, ListNode(3, ListNode(4, ListNode(5)))))
    result = remove_nth_from_end(head, 2)
    while result:
        print(result.val, end=" ")
        result = result.next`,
      testSetup: listTestSetup,
      tests: [
        {
          name: '删除中间节点',
          code: `_check(_to_list(remove_nth_from_end(_build([1, 2, 3, 4, 5]), 2)), [1, 2, 3, 5])`,
        },
        {
          name: '删除头节点',
          code: `_check(_to_list(remove_nth_from_end(_build([1, 2, 3, 4, 5]), 5)), [2, 3, 4, 5])`,
        },
        {
          name: '删除尾节点',
          code: `_check(_to_list(remove_nth_from_end(_build([1, 2, 3, 4, 5]), 1)), [1, 2, 3, 4])`,
        },
        {
          name: '单节点链表',
          code: `_check(_to_list(remove_nth_from_end(_build([7]), 1)), [])`,
        },
        {
          name: '两个节点',
          code: `_check(_to_list(remove_nth_from_end(_build([1, 2]), 1)), [1])
_check(_to_list(remove_nth_from_end(_build([1, 2]), 2)), [2])`,
        },
      ],
      hints: [
        'dummy.next = head，快慢指针都从 dummy 出发。',
        '让 fast 先走 n + 1 步，这样 fast 到 None 时，slow 正好停在待删除节点的前一个。',
        '执行 slow.next = slow.next.next 完成删除。',
        '返回 dummy.next，即使删除的是原头节点也正确。',
      ],
      solution: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n + 1):
        fast = fast.next
    while fast:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next`,
      solutionNote: '一次遍历，O(n) 时间、O(1) 空间。',
    },
  ],
};

export default linkedListChapter;
