import type { Chapter } from '../types';

const stackChapter: Chapter = {
  id: 'stack',
  number: '02',
  title: '栈',
  en: 'Stack',
  level: '基础',
  accent: 'amber',
  minutes: 20,
  tagline: '后进先出，把最近发生的事情放在手边。',
  summary:
    '用 LIFO 解决括号匹配、表达式求值和单调栈问题，理解「最近的、未完成的、可撤销的」为什么总想到栈。',
  definition: {
    lead: '栈只允许在一端进出：最后压入的元素最先弹出。它像一摞盘子，你只能从顶部拿取，也只在顶部放回。',
    blocks: [
      { type: 'h', text: '一句话模型' },
      {
        type: 'p',
        text: '栈是**后进先出（LIFO, Last In First Out）**的线性结构。所有操作都围绕栈顶进行，所以入栈、出栈、查看栈顶都是 O(1)。',
      },
      {
        type: 'table',
        headers: ['操作', '复杂度', 'Python 写法'],
        rows: [
          ['入栈 push', 'O(1)', 'stack.append(x)'],
          ['出栈 pop', 'O(1)', 'stack.pop()'],
          ['查看栈顶 peek', 'O(1)', 'stack[-1]'],
          ['判空 is_empty', 'O(1)', 'not stack'],
          ['查找元素', 'O(n)', 'x in stack'],
        ],
      },
      {
        type: 'p',
        text: 'Python 的 list 已经是一个完美栈：尾部就是栈顶。不要用 `insert(0, x)` 入栈、`pop(0)` 出栈，那会让每次操作退化成 O(n)。',
      },
      {
        type: 'code',
        caption: 'stack-basics.py',
        code: `stack = []

stack.append("A")     # 入栈
stack.append("B")
top = stack[-1]       # 查看栈顶 "B"
item = stack.pop()    # 出栈 "B"

print(top, item, stack)   # B B ['A']`,
      },
      {
        type: 'note',
        tone: 'key',
        text: '题目里出现「最近的、未匹配的、可以撤销的、嵌套的」，先想栈。栈保存的是「还没处理完的上下文」。',
      },
      { type: 'h', text: '单调栈：下一个更大元素' },
      {
        type: 'p',
        text: '当需要找「左边或右边第一个更大 / 更小的元素」时，维护一个从栈底到栈顶单调的栈。新元素到来时，不断弹出被它「解决」的元素并结算答案；每个元素最多入栈、出栈一次，所以整体是 O(n)。',
      },
      {
        type: 'steps',
        items: [
          { title: '遍历每个元素', text: '用下标或值作为栈中元素，按问题需要选择。' },
          {
            title: '维护单调性',
            text: '当新元素破坏单调性时，循环弹出栈顶，并在弹出时记录答案。',
          },
          { title: '当前元素入栈', text: '让当前元素成为后面元素的「候选答案」。' },
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        text: '对空栈执行 `pop()` 或访问 `stack[-1]` 会抛 IndexError。弹出前先判断 `if stack:`，这是栈题最常见的崩溃点。',
      },
    ],
  },
  applications: [
    {
      icon: 'workflow',
      title: '撤销与重做',
      text: '编辑器把每次操作压入撤销栈，按 Ctrl+Z 时弹出最近一次操作并反向执行。撤销栈与重做栈配合，就能实现完整的历史记录。',
      example: 'Ctrl+Z / Ctrl+Y',
    },
    {
      icon: 'braces',
      title: '括号匹配与语法解析',
      text: '编译器、JSON 解析器、模板引擎都需要检查嵌套结构是否闭合。遇到左符号入栈，遇到右符号与栈顶配对。',
      example: '{[()]} ✓   {[(])} ✗',
    },
    {
      icon: 'route',
      title: '函数调用栈',
      text: '每次函数调用都会压入一个栈帧，保存参数、局部变量和返回地址；函数返回时弹出。递归太深导致栈溢出，说的就是它。',
      example: 'RecursionError',
    },
  ],
  complexity: [
    { operation: '入栈 push', time: 'O(1)' },
    { operation: '出栈 pop', time: 'O(1)' },
    { operation: '查看栈顶', time: 'O(1)' },
    { operation: '查找元素', time: 'O(n)' },
    { operation: '空间', time: 'O(n)' },
  ],
  tools: [
    { name: 'list', desc: 'append / pop 即标准栈' },
    { name: 'collections.deque', desc: '两端 O(1)，也可当栈' },
    { name: '辅助栈', desc: '同步维护最小值、最大值等' },
    { name: '递归', desc: '由调用栈隐式实现' },
  ],
  pitfalls: [
    '空栈取栈顶或弹出前要检查，否则 IndexError。',
    '用 insert(0, x) + pop(0) 模拟栈是 O(n)，方向还反了。',
    '单调栈通常存下标而不是值，因为还要计算距离。',
  ],
  viz: 'stack',
  exercises: [
    {
      id: 'stack-1',
      title: '有效的括号',
      difficulty: 1,
      prompt:
        '给定一个只包含 `()[]{}` 的字符串，判断括号是否有效。有效意味着：每个左括号都有对应类型的右括号，并且嵌套顺序正确。',
      points: ['遇到左括号就入栈', '遇到右括号时，栈顶必须是同类型的左括号', '遍历结束后栈必须为空'],
      signature: 'def is_valid(s: str) -> bool:',
      examples: [
        { input: '"()[]{}"', output: 'True' },
        { input: '"(]"', output: 'False', explain: '类型不匹配' },
        { input: '"([{}])"', output: 'True', explain: '正确嵌套' },
        { input: '""', output: 'True', explain: '空字符串视为有效' },
      ],
      constraints: ['0 <= len(s) <= 10^4', 's 仅由括号字符组成'],
      starter: `def is_valid(s: str) -> bool:
    """判断括号字符串是否有效。"""
    # TODO: 左括号入栈，右括号匹配栈顶
    pass


if __name__ == "__main__":
    print(is_valid("([{}])"))`,
      tests: [
        {
          name: '基础有效组合',
          code: `_check(is_valid("()"), True)
_check(is_valid("()[]{}"), True)
_check(is_valid("([{}])"), True)`,
        },
        {
          name: '类型不匹配',
          code: `_check(is_valid("(]"), False)
_check(is_valid("([)]"), False)`,
        },
        {
          name: '多余或缺失的括号',
          code: `_check(is_valid("(("), False, "未闭合")
_check(is_valid("())"), False, "多余的右括号")
_check(is_valid("]"), False)`,
        },
        {
          name: '空字符串与单对',
          code: `_check(is_valid(""), True, "空字符串")
_check(is_valid("{}"), True)`,
        },
        {
          name: '深层嵌套',
          code: `_check(is_valid("{[()()]}"), True)
_check(is_valid("{[(()]}"), False)`,
        },
      ],
      hints: [
        '用一个字典把右括号映射到对应的左括号：{")": "(", "]": "[", "}": "{"}。',
        '遇到左括号就 append；遇到右括号时，如果栈为空或栈顶不匹配，立即返回 False。',
        '循环结束后返回 not stack，确保没有未闭合的左括号。',
      ],
      solution: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for char in s:
        if char in "([{":
            stack.append(char)
        else:
            if not stack or stack[-1] != pairs[char]:
                return False
            stack.pop()
    return not stack`,
      solutionNote: '每个字符进出栈一次，O(n) 时间、O(n) 空间。',
    },
    {
      id: 'stack-2',
      title: '逆波兰表达式求值',
      difficulty: 2,
      prompt:
        '给定一个逆波兰表达式（后缀表达式）的 token 列表，计算它的值。运算符包括 `+ - * /`，除法需要**向零截断**。',
      points: ['数字直接入栈', '遇到运算符时弹出两个数', '先弹出的是右操作数，后弹出的是左操作数'],
      signature: 'def eval_rpn(tokens: list[str]) -> int:',
      examples: [
        {
          input: '["2","1","+","3","*"]',
          output: '9',
          explain: '((2 + 1) * 3) = 9',
        },
        {
          input: '["4","13","5","/","+"]',
          output: '6',
          explain: '(4 + (13 / 5)) = 4 + 2 = 6',
        },
        { input: '["-7","2","/"]', output: '-3', explain: '向零截断，而不是向下取整' },
      ],
      constraints: ['1 <= len(tokens) <= 10^4', '表达式保证合法'],
      starter: `def eval_rpn(tokens: list[str]) -> int:
    """计算逆波兰表达式的值。"""
    # TODO: 数字入栈，运算符弹出两个数计算
    pass


if __name__ == "__main__":
    print(eval_rpn(["2", "1", "+", "3", "*"]))`,
      tests: [
        {
          name: '基础运算',
          code: `_check(eval_rpn(["2", "1", "+", "3", "*"]), 9)
_check(eval_rpn(["4", "13", "5", "/", "+"]), 6)`,
        },
        {
          name: '减法顺序',
          code: `_check(eval_rpn(["3", "4", "-"]), -1, "应是 3 - 4")
_check(eval_rpn(["10", "3", "-"]), 7)`,
        },
        {
          name: '除法向零截断',
          code: `_check(eval_rpn(["-7", "2", "/"]), -3)
_check(eval_rpn(["7", "-2", "/"]), -3)
_check(eval_rpn(["6", "3", "/"]), 2)`,
        },
        {
          name: '单个数字',
          code: `_check(eval_rpn(["42"]), 42)
_check(eval_rpn(["-8"]), -8)`,
        },
        {
          name: '复杂表达式',
          code: `_check(
    eval_rpn(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]),
    22,
)`,
        },
      ],
      hints: [
        '判断 token 是否属于 {"+", "-", "*", "/"}。',
        '遇到运算符时，先 b = stack.pop()，再 a = stack.pop()，结果按 a op b 计算。',
        '除法用 int(a / b) 实现向零截断；也可以根据符号用整数除法处理。',
      ],
      solution: `def eval_rpn(tokens: list[str]) -> int:
    stack = []
    for token in tokens:
        if token in {"+", "-", "*", "/"}:
            b = stack.pop()
            a = stack.pop()
            if token == "+":
                stack.append(a + b)
            elif token == "-":
                stack.append(a - b)
            elif token == "*":
                stack.append(a * b)
            else:
                stack.append(int(a / b))
        else:
            stack.append(int(token))
    return stack[0]`,
      solutionNote: '每个 token 处理一次，O(n) 时间、O(n) 空间。',
    },
    {
      id: 'stack-3',
      title: '每日温度',
      difficulty: 3,
      prompt:
        '给定每天的温度列表，返回一个列表：第 `i` 个位置表示「从第 i 天起，至少还要等几天才会出现更高的温度」。如果之后都不会更高，填 0。',
      points: ['用单调栈保存「还没有遇到更暖天气」的下标', '栈内温度从栈底到栈顶递减', '当前温度大于栈顶温度时，结算栈顶'],
      signature: 'def daily_temperatures(temperatures: list[int]) -> list[int]:',
      examples: [
        {
          input: '[73,74,75,71,69,72,76,73]',
          output: '[1,1,4,2,1,1,0,0]',
          explain: '75 要等 4 天到 76',
        },
        { input: '[30,40,50,60]', output: '[1,1,1,0]' },
        { input: '[30,30,30]', output: '[0,0,0]', explain: '相等不算更高' },
      ],
      constraints: ['1 <= len(temperatures) <= 10^5', '0 <= temperatures[i] <= 100'],
      starter: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    """返回每天等待更高温度的天数。"""
    # TODO: 单调递减栈，存下标
    pass


if __name__ == "__main__":
    print(daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]))`,
      tests: [
        {
          name: '经典用例',
          code: `_check(
    daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]),
    [1, 1, 4, 2, 1, 1, 0, 0],
)`,
        },
        {
          name: '持续升温',
          code: `_check(daily_temperatures([30, 40, 50, 60]), [1, 1, 1, 0])`,
        },
        {
          name: '持续降温',
          code: `_check(daily_temperatures([70, 60, 50, 40]), [0, 0, 0, 0])`,
        },
        {
          name: '相同温度',
          code: `_check(daily_temperatures([30, 30, 30]), [0, 0, 0])`,
        },
        {
          name: '单元素与波动',
          code: `_check(daily_temperatures([50]), [0])
_check(daily_temperatures([50, 45, 55, 40, 60]), [2, 1, 2, 1, 0])`,
        },
      ],
      hints: [
        '答案列表先全部初始化为 0，栈里保存下标。',
        '遍历当前温度时，只要栈非空且当前温度 > 栈顶温度，就弹出栈顶下标 j，答案 ans[j] = i - j。',
        '把当前下标 i 入栈。栈内温度保持递减，因此每个下标最多进出一次。',
      ],
      solution: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    answer = [0] * len(temperatures)
    stack = []
    for i, temp in enumerate(temperatures):
        while stack and temp > temperatures[stack[-1]]:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
    return answer`,
      solutionNote: '每个下标最多入栈、出栈一次，O(n) 时间、O(n) 空间。',
    },
    {
      id: 'stack-4',
      title: '最小栈',
      difficulty: 2,
      prompt:
        '设计一个栈，支持 `push`、`pop`、`top` 和 `get_min`，并且每个操作都必须是 O(1)。`get_min` 返回当前栈中的最小元素。',
      points: ['辅助栈与主栈同步增长', '辅助栈的栈顶始终是当前最小值', '重复最小值也要重复压入，保证弹出后仍然正确'],
      signature: `class MinStack:
    def push(self, val: int) -> None: ...
    def pop(self) -> None: ...
    def top(self) -> int: ...
    def get_min(self) -> int: ...`,
      examples: [
        {
          input: 'push(-2), push(0), push(-3), get_min()',
          output: '-3',
          explain: '当前最小值为 -3',
        },
        {
          input: 'pop(), top(), get_min()',
          output: '0, -2',
          explain: '弹出 -3 后，最小值回到 -2',
        },
      ],
      constraints: ['方法只会在栈非空时调用 pop / top / get_min'],
      starter: `class MinStack:
    def __init__(self):
        # TODO: 初始化主栈和辅助栈
        pass

    def push(self, val: int) -> None:
        pass

    def pop(self) -> None:
        pass

    def top(self) -> int:
        pass

    def get_min(self) -> int:
        pass


if __name__ == "__main__":
    s = MinStack()
    s.push(-2)
    s.push(0)
    s.push(-3)
    print(s.get_min())`,
      tests: [
        {
          name: '经典操作序列',
          code: `s = MinStack()
s.push(-2)
s.push(0)
s.push(-3)
_check(s.get_min(), -3)
s.pop()
_check(s.top(), 0)
_check(s.get_min(), -2)`,
        },
        {
          name: '重复最小值',
          code: `s = MinStack()
s.push(5)
s.push(5)
_check(s.get_min(), 5)
s.pop()
_check(s.get_min(), 5, "弹出一个 5 后最小值仍是 5")
s.pop()`,
        },
        {
          name: '最小值在底部',
          code: `s = MinStack()
s.push(1)
s.push(3)
s.push(2)
_check(s.get_min(), 1)
_check(s.top(), 2)
s.pop()
_check(s.top(), 3)`,
        },
        {
          name: '交替更新',
          code: `s = MinStack()
s.push(2)
s.push(1)
s.push(4)
_check(s.get_min(), 1)
s.pop()
s.pop()
_check(s.get_min(), 2)
_check(s.top(), 2)`,
        },
      ],
      hints: [
        '维护两个栈：items 保存所有元素，mins 保存「到当前为止的最小值」。',
        'push(x) 时，items.append(x)；mins 为空或 x <= mins[-1] 时，把 x 也压入 mins。',
        'pop() 时，如果弹出的值等于 mins[-1]，mins 也要弹出。这样 get_min 就是 mins[-1]。',
        '也可以用「存差值」的单栈技巧，但辅助栈更容易理解。',
      ],
      solution: `class MinStack:
    def __init__(self):
        self._items = []
        self._mins = []

    def push(self, val: int) -> None:
        self._items.append(val)
        if not self._mins or val <= self._mins[-1]:
            self._mins.append(val)

    def pop(self) -> None:
        value = self._items.pop()
        if value == self._mins[-1]:
            self._mins.pop()

    def top(self) -> int:
        return self._items[-1]

    def get_min(self) -> int:
        return self._mins[-1]`,
      solutionNote: '所有操作 O(1)，额外空间 O(n)。',
    },
  ],
};

export default stackChapter;
