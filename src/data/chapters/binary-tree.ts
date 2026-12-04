import type { Chapter } from '../types';

const treeTestSetup = `class _Node:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def _build(values):
    if not values or values[0] is None:
        return None
    root = _Node(values[0])
    queue = [root]
    head = 0
    i = 1
    while head < len(queue) and i < len(values):
        node = queue[head]
        head += 1
        if i < len(values) and values[i] is not None:
            node.left = _Node(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = _Node(values[i])
            queue.append(node.right)
        i += 1
    return root
`;

const binaryTreeChapter: Chapter = {
  id: 'binary-tree',
  number: '06',
  title: '二叉树',
  en: 'Binary Tree',
  level: '核心',
  accent: 'lime',
  minutes: 28,
  tagline: '一对左右分叉，把层级关系写进结构。',
  summary:
    '掌握四种遍历、递归思维与 BST 的有序性，学会用边界而不是父子关系验证二叉搜索树。',
  definition: {
    lead: '二叉树是每个节点最多有两个孩子的树。它用「左 / 右」两个指针表达层级关系，是文件系统、数据库索引、表达式解析的共同骨架。',
    blocks: [
      { type: 'h', text: '一句话模型' },
      {
        type: 'p',
        text: '树是递归定义的：一个节点，加上左子树和右子树，而子树本身也是树。绝大多数树题都可以写成「处理当前节点 + 递归处理左右子树」。',
      },
      {
        type: 'code',
        caption: 'tree-basics.py',
        code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


root = TreeNode(2,
    TreeNode(1),
    TreeNode(3),
)

print(root.val)          # 2
print(root.left.val)     # 1
print(root.right.val)    # 3`,
      },
      { type: 'h', text: '四种遍历' },
      {
        type: 'table',
        headers: ['遍历', '顺序', '典型用途'],
        rows: [
          ['前序 preorder', '根 → 左 → 右', '复制树、序列化、前缀表达式'],
          ['中序 inorder', '左 → 根 → 右', 'BST 得到升序序列'],
          ['后序 postorder', '左 → 右 → 根', '释放内存、计算子树结果'],
          ['层序 level-order', '按层从左到右', '按层处理、最短路、打印树'],
        ],
      },
      {
        type: 'p',
        text: '前序、中序、后序本质是 DFS，可以用递归或显式栈；层序是 BFS，需要队列。遍历所有节点的时间都是 O(n)，递归空间是 O(h)，h 为树高。',
      },
      { type: 'h', text: '二叉搜索树（BST）' },
      {
        type: 'p',
        text: 'BST 规定：左子树所有节点都小于根，右子树所有节点都大于根。于是查找时可以每次排除一半子树，平均 O(log n)。**注意是对整棵子树约束，而不只是父子节点比较。**',
      },
      {
        type: 'note',
        tone: 'warn',
        text: '验证 BST 时，只检查 `左孩子 < 根 < 右孩子` 是不够的。必须把允许的上下界一路传下去，或者利用「中序遍历必须严格递增」。',
      },
      {
        type: 'note',
        tone: 'key',
        text: '写递归先定义清楚函数含义：它接收什么、返回什么、对左右子树做了什么。把这三件事写清楚，代码通常只要几行。',
      },
    ],
  },
  applications: [
    {
      icon: 'folders',
      title: '文件系统与组织架构',
      text: '目录树、DOM 树、公司组织架构都是层级结构。遍历、查找、统计子树大小，本质都是树上的递归。',
      example: '/home/user/project',
    },
    {
      icon: 'database',
      title: '数据库索引',
      text: 'B 树 / B+ 树是二叉搜索树的多路变体，用有序性把磁盘查找从全表扫描降到对数级。',
      example: 'MySQL InnoDB 索引',
    },
    {
      icon: 'git',
      title: '表达式树与决策树',
      text: '编译器把 `a + b * c` 解析成表达式树；机器学习用决策树按条件分叉；游戏 AI 用行为树组织决策。',
      example: 'AST / decision tree',
    },
  ],
  complexity: [
    { operation: '遍历所有节点', time: 'O(n)' },
    { operation: 'BST 查找', time: 'O(log n)*', note: '平均；最坏 O(n)' },
    { operation: 'BST 插入 / 删除', time: 'O(log n)*', note: '平均' },
    { operation: '递归空间', time: 'O(h)', note: 'h 为树高' },
    { operation: '层序遍历空间', time: 'O(w)', note: 'w 为最大宽度' },
  ],
  tools: [
    { name: 'TreeNode', desc: '手写节点：val + left + right' },
    { name: '递归', desc: '最自然的树遍历方式' },
    { name: 'deque', desc: '层序遍历的队列' },
    { name: '上下界', desc: '验证 BST 的关键技巧' },
  ],
  pitfalls: [
    '验证 BST 只比较父子节点，忽略祖先约束。',
    '递归没有处理空节点，或空树返回了错误的基础值。',
    '深度很大时递归可能超过 Python 默认递归限制。',
  ],
  viz: 'binary-tree',
  exercises: [
    {
      id: 'binary-tree-1',
      title: '二叉树的中序遍历',
      difficulty: 1,
      prompt:
        '给定二叉树的根节点，返回它的中序遍历结果：先遍历左子树，再访问根，最后遍历右子树。',
      points: ['递归顺序是 左 → 根 → 右', '空节点返回空列表', '也可以使用显式栈做迭代'],
      signature: 'def inorder_traversal(root: TreeNode | None) -> list[int]:',
      examples: [
        { input: '[1, null, 2, 3]', output: '[1, 3, 2]' },
        { input: '[1, 2, 3, 4, 5]', output: '[4, 2, 5, 1, 3]' },
        { input: '[]', output: '[]' },
      ],
      constraints: ['0 <= 节点数 <= 100'],
      starter: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def inorder_traversal(root: TreeNode | None) -> list[int]:
    # TODO: 左 -> 根 -> 右
    pass


if __name__ == "__main__":
    # 手动构造一棵小树
    root = TreeNode(2, TreeNode(1), TreeNode(3))
    print(inorder_traversal(root))`,
      testSetup: treeTestSetup,
      tests: [
        {
          name: '右子树带左孩子',
          code: `_check(inorder_traversal(_build([1, None, 2, 3])), [1, 3, 2])`,
        },
        {
          name: '普通二叉树',
          code: `_check(inorder_traversal(_build([1, 2, 3, 4, 5])), [4, 2, 5, 1, 3])`,
        },
        {
          name: '空树与单节点',
          code: `_check(inorder_traversal(_build([])), [])
_check(inorder_traversal(_build([1])), [1])`,
        },
        {
          name: 'BST 得到升序',
          code: `_check(inorder_traversal(_build([4, 2, 6, 1, 3, 5, 7])), [1, 2, 3, 4, 5, 6, 7])`,
        },
      ],
      hints: [
        '递归函数接收节点，返回这个子树的中序列表。',
        '空节点返回 []。',
        '返回 inorder(root.left) + [root.val] + inorder(root.right)。',
      ],
      solution: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def inorder_traversal(root: TreeNode | None) -> list[int]:
    if root is None:
        return []
    return inorder_traversal(root.left) + [root.val] + inorder_traversal(root.right)`,
      solutionNote: 'O(n) 时间。列表拼接会产生额外复制，数据量大时可改用结果列表 + 递归填充。',
    },
    {
      id: 'binary-tree-2',
      title: '二叉树的最大深度',
      difficulty: 1,
      prompt: '给定二叉树的根节点，返回它的最大深度。深度是根节点到最远叶子节点的节点数。',
      points: ['空树的深度是 0', '当前节点的深度 = 1 + 左右子树深度的较大值', '这是后序思路的典型应用'],
      signature: 'def max_depth(root: TreeNode | None) -> int:',
      examples: [
        { input: '[3, 9, 20, null, null, 15, 7]', output: '3' },
        { input: '[1, null, 2]', output: '2' },
        { input: '[]', output: '0' },
      ],
      constraints: ['0 <= 节点数 <= 10^4'],
      starter: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def max_depth(root: TreeNode | None) -> int:
    # TODO: 1 + max(左, 右)
    pass


if __name__ == "__main__":
    root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
    print(max_depth(root))`,
      testSetup: treeTestSetup,
      tests: [
        {
          name: '标准用例',
          code: `_check(max_depth(_build([3, 9, 20, None, None, 15, 7])), 3)`,
        },
        {
          name: '空树与单节点',
          code: `_check(max_depth(_build([])), 0)
_check(max_depth(_build([1])), 1)`,
        },
        {
          name: '单链树',
          code: `_check(max_depth(_build([1, 2, None, 3, None, 4])), 4)`,
        },
        {
          name: '左右不平衡',
          code: `_check(max_depth(_build([1, 2, 3, 4, None, None, 5, 6])), 4)`,
        },
      ],
      hints: [
        '如果 root 是 None，返回 0。',
        '分别求 max_depth(root.left) 和 max_depth(root.right)。',
        '返回 1 + max(左深度, 右深度)。',
      ],
      solution: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def max_depth(root: TreeNode | None) -> int:
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
      solutionNote: 'O(n) 时间、O(h) 递归空间。',
    },
    {
      id: 'binary-tree-3',
      title: '验证二叉搜索树',
      difficulty: 2,
      prompt:
        '给定二叉树的根节点，判断它是否是有效的二叉搜索树：任意节点的左子树都只包含小于它的值，右子树都只包含大于它的值。**不允许重复值。**',
      points: ['不能只比较父子，要传递上下界', '左子树的上界是当前值，右子树的下界是当前值', '也可以检查中序遍历是否严格递增'],
      signature: 'def is_valid_bst(root: TreeNode | None) -> bool:',
      examples: [
        { input: '[2, 1, 3]', output: 'True' },
        { input: '[5, 1, 4, null, null, 3, 6]', output: 'False', explain: '3 在 5 的右子树中，却小于 5' },
        { input: '[1, 1]', output: 'False', explain: '不允许相等' },
      ],
      constraints: ['0 <= 节点数 <= 10^4'],
      starter: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def is_valid_bst(root: TreeNode | None) -> bool:
    # TODO: 带上下界的递归，或中序遍历
    pass


if __name__ == "__main__":
    root = TreeNode(2, TreeNode(1), TreeNode(3))
    print(is_valid_bst(root))`,
      testSetup: treeTestSetup,
      tests: [
        {
          name: '有效 BST',
          code: `_check(is_valid_bst(_build([2, 1, 3])), True)
_check(is_valid_bst(_build([5, 3, 8, 1, 4, 7, 9])), True)`,
        },
        {
          name: '深层节点违反祖先约束',
          code: `_check(is_valid_bst(_build([5, 1, 4, None, None, 3, 6])), False)
_check(is_valid_bst(_build([5, 4, 6, None, None, 3, 7])), False)`,
        },
        {
          name: '重复值',
          code: `_check(is_valid_bst(_build([1, 1])), False)
_check(is_valid_bst(_build([2, 2, 2])), False)`,
        },
        {
          name: '空树与单节点',
          code: `_check(is_valid_bst(_build([])), True)
_check(is_valid_bst(_build([7])), True)`,
        },
        {
          name: '只有一侧的树',
          code: `_check(is_valid_bst(_build([3, 2, None, 1])), True)
_check(is_valid_bst(_build([3, None, 2, None, 1])), False)`,
        },
      ],
      hints: [
        '定义 helper(node, low, high)：节点值必须严格大于 low 且严格小于 high。',
        '向左递归时上界变成 node.val，向右递归时下界变成 node.val。',
        '初始上下界用 float("-inf") 和 float("inf")。',
        '也可以用中序遍历，检查序列是否严格递增。',
      ],
      solution: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def is_valid_bst(root: TreeNode | None) -> bool:
    def valid(node, low, high):
        if node is None:
            return True
        if not (low < node.val < high):
            return False
        return valid(node.left, low, node.val) and valid(
            node.right, node.val, high
        )

    return valid(root, float("-inf"), float("inf"))`,
      solutionNote: '每个节点访问一次，O(n) 时间、O(h) 空间。',
    },
    {
      id: 'binary-tree-4',
      title: '二叉树的层序遍历',
      difficulty: 2,
      prompt:
        '给定二叉树的根节点，返回它的层序遍历结果：每一层作为一个子列表，从左到右排列。',
      points: ['使用队列逐层处理', '每一轮先记录当前队列长度', '当前层出队的同时，把下一层节点入队'],
      signature: 'def level_order(root: TreeNode | None) -> list[list[int]]:',
      examples: [
        { input: '[3, 9, 20, null, null, 15, 7]', output: '[[3], [9, 20], [15, 7]]' },
        { input: '[]', output: '[]' },
        { input: '[1]', output: '[[1]]' },
      ],
      constraints: ['0 <= 节点数 <= 2000'],
      starter: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def level_order(root: TreeNode | None) -> list[list[int]]:
    # TODO: 队列 + 每层计数
    pass


if __name__ == "__main__":
    root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
    print(level_order(root))`,
      testSetup: treeTestSetup,
      tests: [
        {
          name: '标准用例',
          code: `_check(level_order(_build([3, 9, 20, None, None, 15, 7])), [[3], [9, 20], [15, 7]])`,
        },
        {
          name: '空树与单节点',
          code: `_check(level_order(_build([])), [])
_check(level_order(_build([1])), [[1]])`,
        },
        {
          name: '不平衡树',
          code: `_check(level_order(_build([1, 2, 3, 4, 5, None, 6])), [[1], [2, 3], [4, 5, 6]])`,
        },
        {
          name: '只有左链',
          code: `_check(level_order(_build([1, 2, None, 3])), [[1], [2], [3]])`,
        },
      ],
      hints: [
        '用 deque 保存节点，先把 root 放进去（如果非空）。',
        '每一轮开始记录 size = len(queue)，循环 size 次，正好处理完当前一层。',
        '节点出队时把值加入当前层列表，并把非空左右孩子入队。',
        '每层结束后把当前层列表加入结果。',
      ],
      solution: `from collections import deque


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def level_order(root: TreeNode | None) -> list[list[int]]:
    if root is None:
        return []
    result = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)
    return result`,
      solutionNote: '每个节点入队、出队一次，O(n) 时间、O(w) 空间（w 为最大宽度）。',
    },
  ],
};

export default binaryTreeChapter;
