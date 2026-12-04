import type { Chapter } from '../types';

const arrayChapter: Chapter = {
  id: 'array',
  number: '01',
  title: '数组与列表',
  en: 'Array & List',
  level: '基础',
  accent: 'mint',
  minutes: 22,
  tagline: '连续、可索引、能扩容的线性容器。',
  summary:
    '从内存里的连续格子出发，理解索引、扩容与 O(n) 搬移，掌握 Python list 的高频操作与双指针套路。',
  definition: {
    lead: '数组是一段连续的内存，元素按顺序排排坐。Python 的 list 是「动态数组」：对外看起来能随意变长，背后仍是连续存储，只是偶尔需要整体搬家。',
    blocks: [
      { type: 'h', text: '一句话模型' },
      {
        type: 'p',
        text: '数组把第 `i` 个元素放在 `起始地址 + i × 元素大小` 的位置，所以按下标访问是 O(1)。代价是：在中间插入或删除时，后面的元素必须整体挪位。',
      },
      {
        type: 'table',
        headers: ['操作', '平均复杂度', '原因'],
        rows: [
          ['按下标访问 nums[i]', 'O(1)', '地址可以直接算出来'],
          ['尾部追加 append', 'O(1) 均摊', '偶尔扩容，但长期平均很便宜'],
          ['中间插入 / 删除', 'O(n)', '后面的元素要腾位置或补位'],
          ['按值查找 x in nums', 'O(n)', '只能从头扫一遍'],
          ['切片 nums[a:b]', 'O(k)', '复制 k 个元素到新列表'],
        ],
      },
      { type: 'h', text: 'Python 的 list 是怎么变长的？' },
      {
        type: 'p',
        text: '当容量不够时，解释器会申请一块更大的连续空间，把旧元素复制过去。容量通常按比例增长，而不是每次只加一个位置，因此连续 append 的**均摊**复杂度是 O(1)。也正因为要扩容并复制，list 无法做到真正的「原地无限增长」。',
      },
      {
        type: 'code',
        caption: 'list-basics.py',
        code: `nums = [3, 1, 4, 1, 5]

nums.append(9)        # 尾部追加
nums.insert(2, 7)     # 在下标 2 前插入，后面元素右移
last = nums.pop()     # 删除并返回末尾元素
first = nums[0]       # O(1) 随机访问
window = nums[1:4]    # 切片：创建一个新列表

print(nums, last, first, window)`,
      },
      {
        type: 'note',
        tone: 'key',
        text: '复杂度看「搬了多少元素」。尾部操作几乎不搬，中间操作平均要搬半个数组，所以是 O(n)。',
      },
      { type: 'h', text: '双指针：数组题的第一把钥匙' },
      {
        type: 'p',
        text: '很多数组题不需要额外空间：用左右两个指针从两端向中间收缩，或用快慢指针把「保留区」和「扫描区」分开，就能把 O(n²) 的暴力枚举压成 O(n)。',
      },
      {
        type: 'steps',
        items: [
          {
            title: '左右指针',
            text: '有序数组求和、反转、判断回文。每次移动一个指针，搜索空间减半或缩小。',
          },
          {
            title: '快慢指针',
            text: '原地删除、去重。慢指针指向最后一个保留位置，快指针负责扫描。',
          },
          {
            title: '滑动窗口',
            text: '连续子数组 / 子串。用一个窗口维护当前区间，按条件扩张或收缩。',
          },
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        text: '`list.remove(x)` 只删除第一个匹配项，并且是 O(n)；`x in nums` 也是 O(n)。需要频繁判断存在性时，换成 set 或 dict。',
      },
    ],
  },
  applications: [
    {
      icon: 'table',
      title: '图像与音频缓冲区',
      text: '图像在内存里是一块按行列排列的像素数组；音频是随时间排列的采样数组。按下标访问正是它们需要的能力。',
      example: 'image[row][col] → RGB',
    },
    {
      icon: 'gauge',
      title: '滑动窗口统计',
      text: '监控系统只关心「最近一段时间」的数据，用数组或环形缓冲区保存窗口内的样本，就能计算均值、峰值和限流额度。',
      example: '最近 60 秒的请求数',
    },
    {
      icon: 'boxes',
      title: '表格与批量计算',
      text: 'NumPy、Pandas 在底层用连续内存组织同类型数据，把循环交给向量化指令，比 Python 逐个元素遍历快几个数量级。',
      example: 'ndarray + 广播运算',
    },
  ],
  complexity: [
    { operation: '按下标访问', time: 'O(1)', note: '连续内存' },
    { operation: '尾部追加', time: 'O(1)*', note: '均摊' },
    { operation: '中间插入 / 删除', time: 'O(n)', note: '需要搬移' },
    { operation: '按值查找', time: 'O(n)', note: '线性扫描' },
    { operation: '切片', time: 'O(k)', note: 'k 为长度' },
  ],
  tools: [
    { name: 'list', desc: '动态数组，日常首选容器' },
    { name: 'array.array', desc: '紧凑存储同类型数字' },
    { name: 'numpy.ndarray', desc: '向量化数值计算' },
    { name: 'collections.deque', desc: '两端操作 O(1)，队列章节见' },
  ],
  pitfalls: [
    '切片是浅拷贝：b = a[:] 只复制第一层，嵌套对象仍会互相影响。',
    '遍历列表的同时删除元素会跳过元素；应从后往前遍历，或构造新列表。',
    'list 的 in 和 remove 都是 O(n)，高频查询请换 set / dict。',
  ],
  viz: 'array',
  exercises: [
    {
      id: 'array-1',
      title: '原地反转数组',
      difficulty: 1,
      prompt:
        '给定一个列表，把元素**原地**反转，并返回同一个列表对象。不要创建新的列表，也不要把结果赋给 nums 以外的对象。',
      points: ['使用左右两个指针，向中间靠拢', '每次交换两个元素', '返回 nums 本身，而不是它的副本'],
      signature: 'def reverse_in_place(nums: list[int]) -> list[int]:',
      examples: [
        { input: '[1, 2, 3, 4, 5]', output: '[5, 4, 3, 2, 1]', explain: '首尾交换，再做 2 次' },
        { input: '[]', output: '[]', explain: '空列表直接返回' },
        { input: '[7, 7, 1]', output: '[1, 7, 7]' },
      ],
      constraints: ['0 <= len(nums) <= 10^5', '只允许使用下标交换，不要调用 nums.reverse() 或切片反转'],
      starter: `def reverse_in_place(nums: list[int]) -> list[int]:
    """原地反转 nums，并返回它。"""
    # TODO: 用左右指针交换元素
    pass


if __name__ == "__main__":
    print(reverse_in_place([1, 2, 3, 4, 5]))`,
      tests: [
        {
          name: '奇数长度',
          code: `a = [1, 2, 3, 4, 5]
r = reverse_in_place(a)
_check(r, [5, 4, 3, 2, 1], "反转结果")
assert r is a, "必须原地修改并返回同一个列表"`,
        },
        {
          name: '偶数长度',
          code: `a = [10, 20, 30, 40]
r = reverse_in_place(a)
_check(r, [40, 30, 20, 10], "反转结果")
assert r is a, "必须原地修改并返回同一个列表"`,
        },
        {
          name: '空列表与单元素',
          code: `a = []
_check(reverse_in_place(a), [], "空列表")
b = [9]
_check(reverse_in_place(b), [9], "单元素")`,
        },
        {
          name: '重复元素',
          code: `_check(reverse_in_place([7, 7, 1, 7]), [7, 1, 7, 7], "重复元素")`,
        },
      ],
      hints: [
        '设 left = 0，right = len(nums) - 1。',
        '交换 nums[left] 与 nums[right]，然后 left += 1、right -= 1，直到 left >= right。',
        '循环结束时返回 nums。',
      ],
      solution: `def reverse_in_place(nums: list[int]) -> list[int]:
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
    return nums`,
      solutionNote: '只用了常数空间，时间 O(n)。',
    },
    {
      id: 'array-2',
      title: '轮转数组',
      difficulty: 2,
      prompt:
        '把列表向右轮转 `k` 个位置，原地修改并返回同一个列表。`k` 可能大于数组长度。要求使用 O(1) 额外空间。',
      points: ['先对 k 取模，避免无效轮转', '三次反转是经典 O(1) 空间做法', '注意空数组和 k = 0 的边界'],
      signature: 'def rotate(nums: list[int], k: int) -> list[int]:',
      examples: [
        {
          input: 'nums = [1,2,3,4,5,6,7], k = 3',
          output: '[5,6,7,1,2,3,4]',
          explain: '每个元素向右移动 3 位',
        },
        {
          input: 'nums = [-1,-100,3,99], k = 2',
          output: '[3,99,-1,-100]',
        },
      ],
      constraints: ['0 <= len(nums) <= 10^5', '0 <= k <= 10^9'],
      starter: `def rotate(nums: list[int], k: int) -> list[int]:
    """原地向右轮转 k 位，并返回 nums。"""
    # TODO: 三次反转，或使用环形替换
    pass


if __name__ == "__main__":
    print(rotate([1, 2, 3, 4, 5, 6, 7], 3))`,
      tests: [
        {
          name: '基础轮转',
          code: `a = [1, 2, 3, 4, 5, 6, 7]
r = rotate(a, 3)
_check(r, [5, 6, 7, 1, 2, 3, 4], "轮转结果")
assert r is a, "应原地修改并返回同一个列表"`,
        },
        {
          name: 'k 大于数组长度',
          code: `a = [1, 2]
_check(rotate(a, 5), [2, 1], "k 取模后等价于轮转 1 位")`,
        },
        {
          name: 'k 为 0',
          code: `_check(rotate([1, 2, 3], 0), [1, 2, 3], "k=0")`,
        },
        {
          name: '空数组与单元素',
          code: `_check(rotate([], 4), [], "空数组")
_check(rotate([8], 100), [8], "单元素")`,
        },
        {
          name: '负数',
          code: `_check(rotate([-1, -100, 3, 99], 2), [3, 99, -1, -100], "含负数")`,
        },
      ],
      hints: [
        'k 先对 len(nums) 取模；n = 0 时直接返回。',
        '整体反转一次：整个数组倒序。',
        '反转前 k 个，再反转后 n-k 个，就能得到右轮转的结果。',
      ],
      solution: `def rotate(nums: list[int], k: int) -> list[int]:
    n = len(nums)
    if n == 0:
        return nums
    k %= n

    def reverse(left: int, right: int) -> None:
        while left < right:
            nums[left], nums[right] = nums[right], nums[left]
            left += 1
            right -= 1

    reverse(0, n - 1)
    reverse(0, k - 1)
    reverse(k, n - 1)
    return nums`,
      solutionNote: '三次反转各 O(n)，总计 O(n) 时间、O(1) 空间。',
    },
    {
      id: 'array-3',
      title: '删除有序数组中的重复项',
      difficulty: 2,
      prompt:
        '给定一个**升序**列表，原地删除重复元素，使每个元素只出现一次，并返回新的长度 `k`。列表的前 `k` 个位置应保存去重后的结果，后面的内容无关紧要。不要使用额外数组。',
      points: ['快慢指针：慢指针指向最后一个保留位置', '遇到新值才移动慢指针并覆盖', '返回的是长度，不是去重后的列表'],
      signature: 'def remove_duplicates(nums: list[int]) -> int:',
      examples: [
        {
          input: '[1, 1, 2]',
          output: '2, nums[:2] = [1, 2]',
          explain: '前两个位置有效',
        },
        {
          input: '[0,0,1,1,1,2,2,3,3,4]',
          output: '5, nums[:5] = [0,1,2,3,4]',
        },
      ],
      constraints: ['0 <= len(nums) <= 10^5', 'nums 已按非递减顺序排列'],
      starter: `def remove_duplicates(nums: list[int]) -> int:
    """原地去重，返回新长度 k。"""
    # TODO: 快慢指针
    pass


if __name__ == "__main__":
    a = [1, 1, 2]
    k = remove_duplicates(a)
    print(k, a[:k])`,
      tests: [
        {
          name: '基础去重',
          code: `a = [1, 1, 2]
k = remove_duplicates(a)
_check(k, 2, "新长度")
_check(a[:k], [1, 2], "前 k 个元素")`,
        },
        {
          name: '多组重复',
          code: `a = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
k = remove_duplicates(a)
_check(k, 5, "新长度")
_check(a[:k], [0, 1, 2, 3, 4], "前 k 个元素")`,
        },
        {
          name: '没有重复',
          code: `a = [1, 2, 3]
k = remove_duplicates(a)
_check(k, 3)
_check(a[:k], [1, 2, 3])`,
        },
        {
          name: '空列表与单元素',
          code: `_check(remove_duplicates([]), 0, "空列表")
a = [5]
k = remove_duplicates(a)
_check(k, 1)
_check(a[:k], [5])`,
        },
        {
          name: '全部相同',
          code: `a = [-2, -2, -2, -2]
k = remove_duplicates(a)
_check(k, 1)
_check(a[:k], [-2])`,
        },
      ],
      hints: [
        '如果列表为空，直接返回 0。',
        'slow 指向最后一个已保留元素，初始为 0；fast 从 1 开始扫描。',
        '当 nums[fast] != nums[slow] 时，先 slow += 1，再赋值 nums[slow] = nums[fast]。',
        '最后返回 slow + 1。',
      ],
      solution: `def remove_duplicates(nums: list[int]) -> int:
    if not nums:
        return 0

    slow = 0
    for fast in range(1, len(nums)):
        if nums[fast] != nums[slow]:
            slow += 1
            nums[slow] = nums[fast]
    return slow + 1`,
      solutionNote: '每个元素只扫描一次，O(n) 时间、O(1) 空间。',
    },
    {
      id: 'array-4',
      title: '最大子数组和',
      difficulty: 3,
      prompt:
        '给定一个整数列表，找出一个**连续子数组**，使其元素之和最大，并返回这个最大和。子数组至少包含一个元素。',
      points: ['用 Kadane 算法，遍历一次即可', '思考「以当前元素结尾的最大和」如何递推', '全负数时也要返回最大的那个负数'],
      signature: 'def max_subarray_sum(nums: list[int]) -> int:',
      examples: [
        {
          input: '[-2,1,-3,4,-1,2,1,-5,4]',
          output: '6',
          explain: '[4, -1, 2, 1] 的和最大',
        },
        { input: '[1]', output: '1' },
        { input: '[-3,-1,-2]', output: '-1', explain: '不能选择空数组' },
      ],
      constraints: ['1 <= len(nums) <= 10^5', '-10^4 <= nums[i] <= 10^4'],
      starter: `def max_subarray_sum(nums: list[int]) -> int:
    """返回连续子数组的最大和。"""
    # TODO: Kadane 算法
    pass


if __name__ == "__main__":
    print(max_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`,
      tests: [
        {
          name: '经典用例',
          code: `_check(max_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6)`,
        },
        {
          name: '单个元素',
          code: `_check(max_subarray_sum([1]), 1)
_check(max_subarray_sum([-7]), -7)`,
        },
        {
          name: '全部为负数',
          code: `_check(max_subarray_sum([-3, -1, -2]), -1, "应返回最大的负数")
_check(max_subarray_sum([-5, -4, -3, -2]), -2)`,
        },
        {
          name: '全部为正数',
          code: `_check(max_subarray_sum([1, 2, 3, 4]), 10, "整段相加")`,
        },
        {
          name: '跨越零点的组合',
          code: `_check(max_subarray_sum([5, -3, 5]), 7, "应舍去中间的 -3")
_check(max_subarray_sum([-2, 1]), 1)`,
        },
      ],
      hints: [
        '令 current 表示「以当前位置结尾」的最大子数组和。',
        'current = max(nums[i], current + nums[i])。如果之前的和是负的，不如从当前元素重新开始。',
        '用 best 记录遍历过程中出现过的最大 current。',
      ],
      solution: `def max_subarray_sum(nums: list[int]) -> int:
    current = best = nums[0]
    for value in nums[1:]:
        current = max(value, current + value)
        best = max(best, current)
    return best`,
      solutionNote: '一次遍历，O(n) 时间、O(1) 空间。',
    },
  ],
};

export default arrayChapter;
