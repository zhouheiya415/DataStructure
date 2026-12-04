import type { Chapter } from '../types';

const hashChapter: Chapter = {
  id: 'hash-table',
  number: '05',
  title: '哈希表',
  en: 'Hash Table',
  level: '核心',
  accent: 'rose',
  minutes: 25,
  tagline: '用哈希函数，把查找变成一次跳转。',
  summary:
    '从哈希函数、冲突处理到 Python dict / set，理解平均 O(1) 从何而来，以及它最坏什么时候退化。',
  definition: {
    lead: '哈希表先用哈希函数把 key 变成一个桶的下标，再把 value 放进去。理想情况下，查找不需要遍历，直接跳到对应的桶。',
    blocks: [
      { type: 'h', text: '一句话模型' },
      {
        type: 'p',
        text: '哈希表的核心是映射：`key → 哈希值 → 桶下标`。两个不同的 key 可能落到同一个桶，这叫**哈希冲突**。冲突无法完全避免，工程上用链地址法或开放寻址法处理。',
      },
      {
        type: 'code',
        caption: 'hash-basics.py',
        code: `scores = {"Ada": 98, "Linus": 95}

scores["Grace"] = 100     # 插入 / 更新
ada = scores["Ada"]       # 按 key 查找
scores.pop("Linus")       # 删除
exists = "Grace" in scores

print(ada, exists, len(scores))`,
      },
      { type: 'h', text: '冲突处理：链地址法' },
      {
        type: 'p',
        text: '每个桶保存一个链表（或列表）。多个 key 哈希到同一个位置时，就依次挂在桶后面。查找时先定位桶，再在桶内比较 key。只要哈希分布均匀、桶内元素少，平均查找仍是 O(1)。',
      },
      {
        type: 'steps',
        items: [
          { title: '计算哈希值', text: '用哈希函数把任意 key 转换成一个整数。' },
          { title: '映射到桶', text: '对桶的数量取模，得到数组下标。' },
          { title: '桶内比较', text: '遍历桶中的键值对，用 == 判断 key 是否相等。' },
          { title: '扩容与再哈希', text: '元素变多、负载因子过高时，扩大桶数组并重新分布元素，维持 O(1) 均摊。' },
        ],
      },
      { type: 'h', text: 'Python 的 dict 与 set' },
      {
        type: 'p',
        text: '`dict` 是哈希表的工程实现：插入顺序被保留（3.7+），平均查找 O(1)，最坏 O(n)。`set` 是只有 key、没有 value 的哈希表。作为 key 的对象必须可哈希，因此 list 不能当 key，tuple 可以。',
      },
      {
        type: 'note',
        tone: 'warn',
        text: '哈希表的 O(1) 是**平均**复杂度。极端冲突时（例如所有 key 都落到同一个桶）会退化为 O(n)。Python 的字符串哈希带随机盐，同一个字符串在不同进程里的哈希值通常不同。',
      },
      {
        type: 'note',
        tone: 'key',
        text: '「判断是否出现过」「统计次数」「两数之和」「分组」——看到这些信号，先想 dict / set。',
      },
    ],
  },
  applications: [
    {
      icon: 'database',
      title: '缓存与索引',
      text: '缓存用 key 快速找到已计算的结果；数据库的哈希索引用哈希表定位记录。O(1) 的查找是这些系统的性能基础。',
      example: 'Redis SET / GET',
    },
    {
      icon: 'scan',
      title: '去重与计数',
      text: 'set 天然去重；Counter 统计词频、访问次数、投票结果。两行代码就能完成过去需要双重循环的统计。',
      example: 'set(words) / Counter(words)',
    },
    {
      icon: 'globe',
      title: '路由、会话与符号表',
      text: 'Web 路由把路径映射到处理函数；会话表用 session id 找用户；编译器用符号表把变量名映射到类型和地址。',
      example: '/users/:id → handler',
    },
  ],
  complexity: [
    { operation: '查找', time: 'O(1)', note: '平均；最坏 O(n)' },
    { operation: '插入', time: 'O(1)', note: '均摊' },
    { operation: '删除', time: 'O(1)', note: '平均' },
    { operation: '遍历', time: 'O(n)' },
    { operation: '空间', time: 'O(n)', note: '通常有负载因子' },
  ],
  tools: [
    { name: 'dict', desc: '键值映射，保留插入顺序' },
    { name: 'set', desc: '去重与成员判断' },
    { name: 'collections.Counter', desc: '计数器，统计频次' },
    { name: 'collections.defaultdict', desc: '自动初始化缺失的 key' },
  ],
  pitfalls: [
    '遍历 dict 时修改它，会抛 RuntimeError；先 list(d.items()) 或改完再遍历。',
    'list 不可哈希，不能作为 dict 的 key；需要时转成 tuple。',
    '哈希值可能随进程变化，不要把它持久化或用于跨进程比较。',
  ],
  viz: 'hash-table',
  exercises: [
    {
      id: 'hash-table-1',
      title: '两数之和',
      difficulty: 1,
      prompt:
        '给定整数列表 `nums` 和目标值 `target`，找出两个不同的下标，使它们对应的元素之和等于 target。返回这两个下标，并且**按升序排列**。保证恰好存在一组答案。',
      points: ['用字典记录「已经见过的值 → 下标」', '对每个数，先查 target - x 是否见过', '返回前排序，保证结果稳定'],
      signature: 'def two_sum(nums: list[int], target: int) -> list[int]:',
      examples: [
        { input: 'nums = [2,7,11,15], target = 9', output: '[0, 1]' },
        { input: 'nums = [3,2,4], target = 6', output: '[1, 2]' },
        { input: 'nums = [3,3], target = 6', output: '[0, 1]' },
      ],
      constraints: ['2 <= len(nums) <= 10^4', '只有一个有效答案', '不能重复使用同一个下标'],
      starter: `def two_sum(nums: list[int], target: int) -> list[int]:
    """返回和为 target 的两个下标（升序）。"""
    # TODO: 哈希表记录已访问的值
    pass


if __name__ == "__main__":
    print(two_sum([2, 7, 11, 15], 9))`,
      tests: [
        {
          name: '基础用例',
          code: `_check(two_sum([2, 7, 11, 15], 9), [0, 1])`,
        },
        {
          name: '答案不在开头',
          code: `_check(two_sum([3, 2, 4], 6), [1, 2])
_check(two_sum([-3, 4, 3, 90], 0), [0, 2])`,
        },
        {
          name: '相同值不同下标',
          code: `_check(two_sum([3, 3], 6), [0, 1], "同一个值可以使用两次，但下标不同")`,
        },
        {
          name: '负数与零',
          code: `_check(two_sum([-1, -2, -3, -4, -5], -8), [2, 4])
_check(two_sum([0, 4, 3, 0], 0), [0, 3])`,
        },
        {
          name: '长列表',
          code: `nums = list(range(1000)) + [5000]
_check(two_sum(nums, 5000 + 999), [999, 1000])`,
        },
      ],
      hints: [
        '创建一个空字典 seen，key 是数字，value 是下标。',
        '遍历 nums，对于每个 x，先检查 target - x 是否在 seen 中。',
        '如果存在，返回排序后的两个下标；否则把 x 和当前下标存入 seen。',
      ],
      solution: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, value in enumerate(nums):
        need = target - value
        if need in seen:
            return sorted([seen[need], i])
        seen[value] = i
    return []`,
      solutionNote: '一次遍历，O(n) 时间、O(n) 空间。',
    },
    {
      id: 'hash-table-2',
      title: '设计哈希映射',
      difficulty: 2,
      prompt:
        '不使用 Python 内置的 dict，设计一个哈希映射，支持 `put(key, value)`、`get(key)` 和 `remove(key)`。`get` 在 key 不存在时返回 -1。请使用**链地址法**处理冲突。',
      points: ['桶数组 + 每个桶一个列表', '桶下标可以用 key % 桶数量', 'put 已存在的 key 是更新，不是重复插入'],
      signature: `class MyHashMap:
    def put(self, key: int, value: int) -> None: ...
    def get(self, key: int) -> int: ...
    def remove(self, key: int) -> None: ...`,
      examples: [
        { input: 'put(1, 1), put(2, 2), get(1), get(3)', output: 'None, None, 1, -1' },
        { input: 'put(2, 1), get(2), remove(2), get(2)', output: 'None, 1, None, -1' },
      ],
      constraints: ['0 <= key, value <= 10^6', '最多调用 10^4 次', '不要直接使用 dict 作为底层存储'],
      starter: `class MyHashMap:
    def __init__(self):
        # TODO: 创建固定数量的桶
        pass

    def put(self, key: int, value: int) -> None:
        pass

    def get(self, key: int) -> int:
        pass

    def remove(self, key: int) -> None:
        pass


if __name__ == "__main__":
    m = MyHashMap()
    m.put(1, 1)
    m.put(2, 2)
    print(m.get(1), m.get(3))`,
      tests: [
        {
          name: '基础增查改',
          code: `m = MyHashMap()
m.put(1, 1)
m.put(2, 2)
_check(m.get(1), 1)
_check(m.get(2), 2)
_check(m.get(3), -1, "不存在的 key")
m.put(2, 20)
_check(m.get(2), 20, "更新已有 key")`,
        },
        {
          name: '删除',
          code: `m = MyHashMap()
m.put(5, 50)
m.remove(5)
_check(m.get(5), -1)
m.remove(5)
_check(m.get(5), -1, "重复删除不应报错")`,
        },
        {
          name: '冲突桶',
          code: `m = MyHashMap()
m.put(1, 10)
m.put(770, 20)   # 1 和 770 在 769 个桶时同余
m.put(1539, 30)
_check(m.get(1), 10)
_check(m.get(770), 20)
_check(m.get(1539), 30)
m.remove(770)
_check(m.get(1), 10, "删除冲突项不应影响同桶其他 key")`,
        },
        {
          name: '负数与零',
          code: `m = MyHashMap()
m.put(0, 7)
m.put(-5, 9)
_check(m.get(0), 7)
_check(m.get(-5), 9)
m.remove(-5)
_check(m.get(-5), -1)`,
        },
        {
          name: '大量键值',
          code: `m = MyHashMap()
for i in range(200):
    m.put(i * 7, i)
for i in range(200):
    _check(m.get(i * 7), i)
for i in range(0, 200, 2):
    m.remove(i * 7)
for i in range(200):
    expected = -1 if i % 2 == 0 else i
    _check(m.get(i * 7), expected)`,
        },
      ],
      hints: [
        '在 __init__ 中创建 self._buckets = [[] for _ in range(769)]。',
        '用一个辅助方法 _index(key) 返回 key % len(self._buckets)。',
        'put：遍历桶，如果找到相同 key 就更新 value；否则 append([key, value])。',
        'get / remove：遍历桶，用 enumerate 找到位置；remove 时 pop。',
      ],
      solution: `class MyHashMap:
    def __init__(self):
        self._size = 769
        self._buckets = [[] for _ in range(self._size)]

    def _index(self, key: int) -> int:
        return key % self._size

    def put(self, key: int, value: int) -> None:
        bucket = self._buckets[self._index(key)]
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value
                return
        bucket.append([key, value])

    def get(self, key: int) -> int:
        bucket = self._buckets[self._index(key)]
        for k, v in bucket:
            if k == key:
                return v
        return -1

    def remove(self, key: int) -> None:
        bucket = self._buckets[self._index(key)]
        for i, (k, _value) in enumerate(bucket):
            if k == key:
                bucket.pop(i)
                return`,
      solutionNote: '固定 769 个桶只是教学简化；真实实现会根据负载因子动态扩容。',
    },
    {
      id: 'hash-table-3',
      title: '字母异位词分组',
      difficulty: 2,
      prompt:
        '给定一个字符串列表，把互为字母异位词的字符串分到同一组。字母异位词由相同字母重新排列而成。返回分组列表，**组内和组间顺序都不限**。',
      points: ['异位词排序后得到相同的字符串', '用排序后的字符串作为哈希表的 key', '也可以统计 26 个字母的出现次数作为 key'],
      signature: 'def group_anagrams(words: list[str]) -> list[list[str]]:',
      examples: [
        {
          input: '["eat","tea","tan","ate","nat","bat"]',
          output: '[["eat","tea","ate"], ["tan","nat"], ["bat"]]（顺序不限）',
        },
        { input: '[""]', output: '[[""]]' },
        { input: '["a"]', output: '[["a"]]' },
      ],
      constraints: ['0 <= len(words) <= 10^4', 'words[i] 只包含小写英文字母'],
      starter: `def group_anagrams(words: list[str]) -> list[list[str]]:
    """把字母异位词分组。"""
    # TODO: 用排序后的字符串做 key
    pass


if __name__ == "__main__":
    print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))`,
      tests: [
        {
          name: '经典用例',
          code: `result = group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
_normalized = sorted([sorted(group) for group in result])
_expected = sorted(
    [sorted(group) for group in [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]]
)
_check(_normalized, _expected)`,
        },
        {
          name: '空字符串',
          code: `_check(group_anagrams([""]), [[""]])`,
        },
        {
          name: '没有异位词',
          code: `result = group_anagrams(["abc", "def"])
_check(sorted([sorted(g) for g in result]), sorted([["abc"], ["def"]]))`,
        },
        {
          name: '多个同组',
          code: `result = group_anagrams(["aab", "aba", "baa", "abb"])
_check(sorted([sorted(g) for g in result]), [["aab", "aba", "baa"], ["abb"]])`,
        },
        {
          name: '空列表',
          code: `_check(group_anagrams([]), [])`,
        },
      ],
      hints: [
        '两个词是异位词，当且仅当它们排序后的字符串相同。',
        '用字典 groups：key 是 "".join(sorted(word))，value 是这一组的单词列表。',
        '遍历结束后返回 list(groups.values())。',
      ],
      solution: `def group_anagrams(words: list[str]) -> list[list[str]]:
    groups = {}
    for word in words:
        key = "".join(sorted(word))
        groups.setdefault(key, []).append(word)
    return list(groups.values())`,
      solutionNote: '每个单词排序 O(m log m)，总体 O(n · m log m)。若用 26 位计数当 key，可降到 O(n · m)。',
    },
    {
      id: 'hash-table-4',
      title: '最长连续序列',
      difficulty: 3,
      prompt:
        '给定一个未排序的整数列表，找出最长的连续数字序列的长度。元素在序列中不必相邻，例如 `[100, 4, 200, 1, 3, 2]` 的最长连续序列是 `[1, 2, 3, 4]`，长度为 4。要求 O(n) 时间复杂度。',
      points: ['先把所有数字放进 set，实现 O(1) 查询', '只从序列的起点开始扩展：x - 1 不在 set 中', '每个数字最多被访问常数次'],
      signature: 'def longest_consecutive(nums: list[int]) -> int:',
      examples: [
        { input: '[100, 4, 200, 1, 3, 2]', output: '4' },
        {
          input: '[0,3,7,2,5,8,4,6,0,1]',
          output: '9',
          explain: '0..8 连续',
        },
        { input: '[]', output: '0' },
      ],
      constraints: ['0 <= len(nums) <= 10^5', '-10^9 <= nums[i] <= 10^9'],
      starter: `def longest_consecutive(nums: list[int]) -> int:
    """返回最长连续序列的长度。"""
    # TODO: set + 只从序列起点扩展
    pass


if __name__ == "__main__":
    print(longest_consecutive([100, 4, 200, 1, 3, 2]))`,
      tests: [
        {
          name: '基础用例',
          code: `_check(longest_consecutive([100, 4, 200, 1, 3, 2]), 4)`,
        },
        {
          name: '包含重复值',
          code: `_check(longest_consecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9)`,
        },
        {
          name: '空列表与单元素',
          code: `_check(longest_consecutive([]), 0)
_check(longest_consecutive([10]), 1)`,
        },
        {
          name: '负数序列',
          code: `_check(longest_consecutive([-3, -2, -1, 5, 6]), 3)
_check(longest_consecutive([-3, -2, -1, 0, 1]), 5)`,
        },
        {
          name: '无相邻元素',
          code: `_check(longest_consecutive([1, 3, 5, 7]), 1)
_check(longest_consecutive([2, 4, 6, 8, 10]), 1)`,
        },
      ],
      hints: [
        '用 values = set(nums)，既去重又获得 O(1) 查询。',
        '只对「序列起点」x 启动扩展：如果 x - 1 不在 values 中。',
        '从 x 开始不断检查 x + 1、x + 2……直到断掉，记录长度。',
        '每个数字只会作为某个序列的成员被访问一次，整体 O(n)。',
      ],
      solution: `def longest_consecutive(nums: list[int]) -> int:
    values = set(nums)
    best = 0
    for value in values:
        if value - 1 not in values:
            current = value
            length = 1
            while current + 1 in values:
                current += 1
                length += 1
            best = max(best, length)
    return best`,
      solutionNote: 'O(n) 时间、O(n) 空间。外层循环只从起点扩展，所以每个元素最多被访问两次。',
    },
  ],
};

export default hashChapter;
