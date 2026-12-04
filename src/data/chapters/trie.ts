import type { Chapter } from '../types';

const trieChapter: Chapter = {
  id: 'trie',
  number: '09',
  title: '前缀树',
  en: 'Trie',
  level: '进阶',
  accent: 'violet',
  minutes: 25,
  tagline: '把字符串拆成字符路径，共享前缀，共享空间。',
  summary:
    '用树的分叉表示字符，实现 O(m) 的插入、查找与前缀匹配，理解自动补全和敏感词过滤的底层结构。',
  definition: {
    lead: 'Trie（前缀树 / 字典树）把字符串按字符逐层挂到树上。根节点不代表字符，从根到某个节点的路径就是一个前缀；共享前缀的单词会共享同一段路径。',
    blocks: [
      { type: 'h', text: '一句话模型' },
      {
        type: 'p',
        text: '每个节点保存一个「字符 → 子节点」的映射，以及一个布尔标记 `is_end`，表示从根走到这里是否构成一个完整单词。插入和查找都只需要沿着字符走，时间只与字符串长度有关，与词库大小无关。',
      },
      {
        type: 'code',
        caption: 'trie-structure.py',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


# 插入 "cat" 和 "car"
# root -> c -> a -> t (结束)
#                -> r (结束)
#
# 两条路径共享 c -> a 两个节点`,
      },
      { type: 'h', text: '三个核心操作' },
      {
        type: 'table',
        headers: ['操作', '过程', '复杂度'],
        rows: [
          ['insert(word)', '沿字符走，缺失就建节点，末尾标记 is_end', 'O(m)'],
          ['search(word)', '沿字符走到底，检查 is_end', 'O(m)'],
          ['starts_with(prefix)', '沿字符走到底，不要求 is_end', 'O(m)'],
          ['列出前缀候选', '找到前缀节点后 DFS 收集所有 is_end', 'O(m + 结果)'],
        ],
      },
      {
        type: 'code',
        caption: 'trie-operations.py',
        code: `class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word: str) -> None:
        node = self.root
        for char in word:
            node = node.setdefault(char, {})
        node["#"] = True   # 用 "#" 标记单词结束

    def search(self, word: str) -> bool:
        node = self.root
        for char in word:
            if char not in node:
                return False
            node = node[char]
        return node.get("#", False)`,
      },
      {
        type: 'note',
        tone: 'key',
        text: 'Trie 的核心优势是**前缀共享**：查询 "app" 不需要扫描整个词典，只需要走 3 步。代价是空间，每个字符都可能对应一个节点。',
      },
      {
        type: 'note',
        tone: 'warn',
        text: '`search("app")` 为 False 不代表 `starts_with("app")` 为 False。"app" 可能只是 "apple" 的前缀，而不是一个完整单词。一定要用 `is_end` 区分。',
      },
      {
        type: 'p',
        text: '工程上还会使用压缩前缀树（radix tree / Patricia trie），把只有一个孩子的链合并成一个边，减少节点数量。',
      },
    ],
  },
  applications: [
    {
      icon: 'search',
      title: '搜索自动补全',
      text: '输入框每输入一个字符，就沿 Trie 走到前缀节点，再收集下面的候选词。搜索引擎、IDE 补全、输入法都会用到类似结构。',
      example: '输入 "py" → python, pytest',
    },
    {
      icon: 'shield',
      title: '敏感词过滤与词法分析',
      text: '把敏感词库建成 Trie，扫描文本时沿树匹配，可以高效发现所有命中的词；编译器也用 Trie 组织关键字。',
      example: 'AC 自动机的基础',
    },
    {
      icon: 'globe',
      title: 'IP 路由与域名匹配',
      text: '路由表把 IP 前缀组织成 Trie，按最长前缀匹配决定下一跳；域名系统也需要前缀 / 后缀匹配。',
      example: '最长前缀匹配',
    },
  ],
  complexity: [
    { operation: '插入', time: 'O(m)', note: 'm 为单词长度' },
    { operation: '精确查找', time: 'O(m)' },
    { operation: '前缀判断', time: 'O(m)' },
    { operation: '前缀枚举', time: 'O(m + 输出)' },
    { operation: '空间', time: 'O(总字符数)', note: '共享前缀可节省' },
  ],
  tools: [
    { name: '嵌套 dict', desc: '最轻量的 Trie 节点' },
    { name: 'TrieNode 类', desc: 'children + is_end' },
    { name: 'defaultdict', desc: '简化子节点创建' },
    { name: '压缩前缀树', desc: '合并单链，减少节点' },
  ],
  pitfalls: [
    '忘记 is_end，把前缀误判为完整单词。',
    '删除单词后不清理节点，导致空间只增不减（可选优化）。',
    '大小写、全角半角、Unicode 规范化不统一，导致查不到。',
  ],
  viz: 'trie',
  exercises: [
    {
      id: 'trie-1',
      title: '实现 Trie',
      difficulty: 2,
      prompt:
        '实现一个前缀树，支持 `insert(word)`、`search(word)` 和 `starts_with(prefix)`。`search` 判断完整单词是否存在，`starts_with` 判断是否存在以该前缀开头的单词。',
      points: ['节点保存 children 字典和 is_end 标记', '插入时缺失的字符要创建节点', 'search 和 starts_with 的区别只在最后是否检查 is_end'],
      signature: `class Trie:
    def insert(self, word: str) -> None: ...
    def search(self, word: str) -> bool: ...
    def starts_with(self, prefix: str) -> bool: ...`,
      examples: [
        {
          input: 'insert("apple"), search("apple"), search("app"), starts_with("app")',
          output: 'None, True, False, True',
        },
        {
          input: 'insert("app"), search("app")',
          output: 'None, True',
          explain: '插入 app 后，它成为完整单词',
        },
      ],
      constraints: ['1 <= len(word) <= 2000', '单词只包含小写英文字母', '最多调用 3 × 10^4 次'],
      starter: `class Trie:
    def __init__(self):
        # TODO: 初始化根节点
        pass

    def insert(self, word: str) -> None:
        pass

    def search(self, word: str) -> bool:
        pass

    def starts_with(self, prefix: str) -> bool:
        pass


if __name__ == "__main__":
    t = Trie()
    t.insert("apple")
    print(t.search("apple"), t.search("app"), t.starts_with("app"))`,
      tests: [
        {
          name: '基础插入与查找',
          code: `t = Trie()
t.insert("apple")
_check(t.search("apple"), True)
_check(t.search("app"), False, "app 只是前缀")
_check(t.starts_with("app"), True)
_check(t.search("banana"), False)`,
        },
        {
          name: '插入前缀本身',
          code: `t = Trie()
t.insert("apple")
t.insert("app")
_check(t.search("app"), True, "app 现在是完整单词")
_check(t.starts_with("app"), True)`,
        },
        {
          name: '共享前缀',
          code: `t = Trie()
for word in ["car", "card", "care", "cat"]:
    t.insert(word)
_check(t.search("car"), True)
_check(t.search("ca"), False)
_check(t.starts_with("ca"), True)
_check(t.starts_with("car"), True)
_check(t.search("cards"), False)`,
        },
        {
          name: '单字符与不存在的前缀',
          code: `t = Trie()
t.insert("a")
_check(t.search("a"), True)
_check(t.starts_with("a"), True)
_check(t.starts_with("b"), False)
_check(t.search("ab"), False)`,
        },
      ],
      hints: [
        '定义内部节点：children = {}，is_end = False。self.root 是一个空节点。',
        'insert：从 root 开始，对每个字符 node = node.children.setdefault(char, TrieNode())，最后 node.is_end = True。',
        'search：沿字符走，走不通返回 False；走完后返回 node.is_end。',
        'starts_with：沿字符走，走不通返回 False；走完直接返回 True。',
      ],
      solution: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True

    def search(self, word: str) -> bool:
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_end

    def starts_with(self, prefix: str) -> bool:
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True`,
      solutionNote: '每个操作只走 m 步，O(m) 时间；空间与插入的字符总数成正比。',
    },
    {
      id: 'trie-2',
      title: '最长公共前缀',
      difficulty: 1,
      prompt:
        '给定一个字符串列表，找出它们的最长公共前缀。如果没有公共前缀，返回空字符串。',
      points: ['把所有字符串逐列比较', '或者先排序，只需比较第一个和最后一个', '注意空列表和空字符串'],
      signature: 'def longest_common_prefix(words: list[str]) -> str:',
      examples: [
        { input: '["flower","flow","flight"]', output: '"fl"' },
        { input: '["dog","racecar","car"]', output: '""' },
        { input: '["abc"]', output: '"abc"' },
      ],
      constraints: ['0 <= len(words) <= 10^4', '0 <= len(words[i]) <= 200'],
      starter: `def longest_common_prefix(words: list[str]) -> str:
    """返回所有字符串的最长公共前缀。"""
    # TODO: 逐列比较，或排序后比较首尾
    pass


if __name__ == "__main__":
    print(longest_common_prefix(["flower", "flow", "flight"]))`,
      tests: [
        {
          name: '有公共前缀',
          code: `_check(longest_common_prefix(["flower", "flow", "flight"]), "fl")
_check(longest_common_prefix(["interview", "internet", "internal"]), "inter")`,
        },
        {
          name: '没有公共前缀',
          code: `_check(longest_common_prefix(["dog", "racecar", "car"]), "")
_check(longest_common_prefix(["a", "b"]), "")`,
        },
        {
          name: '单个与完全相同的词',
          code: `_check(longest_common_prefix(["abc"]), "abc")
_check(longest_common_prefix(["same", "same", "same"]), "same")`,
        },
        {
          name: '包含空字符串',
          code: `_check(longest_common_prefix([""]), "")
_check(longest_common_prefix(["", "abc"]), "")
_check(longest_common_prefix([]), "")`,
        },
        {
          name: '前缀就是某个单词',
          code: `_check(longest_common_prefix(["ab", "abc", "abcd"]), "ab")`,
        },
      ],
      hints: [
        '如果列表为空，返回 ""。',
        '逐列扫描：取第一个单词的第 i 个字符，检查所有单词是否也有这个字符。',
        '一旦某个单词长度不足或字符不同，返回第一个单词的 [0:i]。',
        '另一种写法：排序后只比较第一个和最后一个单词。',
      ],
      solution: `def longest_common_prefix(words: list[str]) -> str:
    if not words:
        return ""
    first = words[0]
    for i, char in enumerate(first):
        for word in words[1:]:
            if i >= len(word) or word[i] != char:
                return first[:i]
    return first`,
      solutionNote: '最坏 O(n · m)，n 为单词数，m 为最短单词长度。',
    },
    {
      id: 'trie-3',
      title: '自动补全',
      difficulty: 2,
      prompt:
        '给定词表和一个前缀，返回所有以该前缀开头的单词，按字典序升序排列，并**去重**。如果没有任何候选，返回空列表。',
      points: ['先把词表插入 Trie', '沿前缀走到对应节点', '从该节点开始 DFS 收集完整单词'],
      signature: 'def autocomplete(words: list[str], prefix: str) -> list[str]:',
      examples: [
        {
          input: 'words = ["car","card","care","cat","dog"], prefix = "car"',
          output: '["car", "card", "care"]',
        },
        {
          input: 'words = ["car","card"], prefix = "do"',
          output: '[]',
        },
        {
          input: 'words = ["b","a","c"], prefix = ""',
          output: '["a", "b", "c"]',
        },
      ],
      constraints: ['0 <= len(words) <= 2000', '0 <= len(prefix) <= 100'],
      starter: `def autocomplete(words: list[str], prefix: str) -> list[str]:
    """返回以 prefix 开头的所有单词，按字典序排列。"""
    # TODO: 构建 Trie，在前缀节点上 DFS
    pass


if __name__ == "__main__":
    print(autocomplete(["car", "card", "care", "cat", "dog"], "car"))`,
      tests: [
        {
          name: '基础前缀',
          code: `_check(
    autocomplete(["car", "card", "care", "cat", "dog"], "car"),
    ["car", "card", "care"],
)`,
        },
        {
          name: '没有匹配',
          code: `_check(autocomplete(["car", "card"], "do"), [])`,
        },
        {
          name: '空前缀返回全部',
          code: `_check(autocomplete(["b", "a", "c"], ""), ["a", "b", "c"])`,
        },
        {
          name: '去重与排序',
          code: `_check(
    autocomplete(["app", "apple", "app", "apply", "ape"], "app"),
    ["app", "apple", "apply"],
)`,
        },
        {
          name: '前缀本身就是完整单词',
          code: `_check(
    autocomplete(["he", "hello", "help", "helm"], "hel"),
    ["hello", "helm", "help"],
)`,
        },
        {
          name: '词表为空',
          code: `_check(autocomplete([], "a"), [])`,
        },
      ],
      hints: [
        '为每个节点保存 children 和 is_end；插入时把每个 word 去重后插入。',
        '沿 prefix 的字符向下走，走不通就返回 []。',
        '从当前节点做 DFS，维护当前路径；遇到 is_end 就加入结果。',
        '最后对结果排序，或者按字符顺序 DFS 自然有序。',
      ],
      solution: `class _TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


def autocomplete(words: list[str], prefix: str) -> list[str]:
    root = _TrieNode()
    for word in set(words):
        node = root
        for char in word:
            if char not in node.children:
                node.children[char] = _TrieNode()
            node = node.children[char]
        node.is_end = True

    node = root
    for char in prefix:
        if char not in node.children:
            return []
        node = node.children[char]

    result = []

    def dfs(current, path):
        if current.is_end:
            result.append(prefix + path)
        for char in sorted(current.children):
            dfs(current.children[char], path + char)

    dfs(node, "")
    return result`,
      solutionNote: '建树 O(总字符数)，查询 O(m + 结果)。按字符顺序 DFS 可以省去最后排序。',
    },
    {
      id: 'trie-4',
      title: '单词拆分',
      difficulty: 3,
      prompt:
        '给定字符串 `s` 和单词列表 `word_dict`，判断 `s` 能否被拆分成一个或多个字典中的单词。字典中的单词可以重复使用。',
      points: ['dp[i] 表示 s 的前 i 个字符能否被拆分', '从每个可达位置出发，沿 Trie 匹配后续字符', '匹配到单词结尾时，把对应的 dp 位置设为 True'],
      signature: 'def word_break(s: str, word_dict: list[str]) -> bool:',
      examples: [
        { input: 's = "leetcode", word_dict = ["leet","code"]', output: 'True' },
        {
          input: 's = "applepenapple", word_dict = ["apple","pen"]',
          output: 'True',
          explain: 'apple + pen + apple',
        },
        {
          input: 's = "catsandog", word_dict = ["cats","dog","sand","and","cat"]',
          output: 'False',
        },
      ],
      constraints: ['1 <= len(s) <= 300', '1 <= len(word_dict) <= 1000', '单词只包含小写字母'],
      starter: `def word_break(s: str, word_dict: list[str]) -> bool:
    """判断 s 能否由字典中的单词拼接而成。"""
    # TODO: Trie + 动态规划
    pass


if __name__ == "__main__":
    print(word_break("leetcode", ["leet", "code"]))`,
      tests: [
        {
          name: '基础拆分',
          code: `_check(word_break("leetcode", ["leet", "code"]), True)
_check(word_break("applepenapple", ["apple", "pen"]), True)`,
        },
        {
          name: '无法拆分',
          code: `_check(
    word_break("catsandog", ["cats", "dog", "sand", "and", "cat"]),
    False,
)`,
        },
        {
          name: '单字符与重复使用',
          code: `_check(word_break("a", ["a"]), True)
_check(word_break("aaaa", ["a", "aa"]), True)
_check(word_break("aaaaa", ["aaaa"]), False)`,
        },
        {
          name: '需要多种组合',
          code: `_check(word_break("cars", ["car", "ca", "rs"]), True)
_check(word_break("ab", ["a"]), False)`,
        },
        {
          name: '单词比字符串长',
          code: `_check(word_break("a", ["aaaaaaaa"]), False)`,
        },
      ],
      hints: [
        '先把 word_dict 建成 Trie，便于快速匹配从某个位置开始的所有单词。',
        'dp = [False] * (len(s) + 1)，dp[0] = True。',
        '对每个 i，如果 dp[i] 为 True，就从 Trie 根节点开始匹配 s[i:]。',
        '每匹配到一个 is_end，就把对应结束位置 j+1 的 dp 设为 True。',
        '最后返回 dp[len(s)]。',
      ],
      solution: `class _TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


def word_break(s: str, word_dict: list[str]) -> bool:
    root = _TrieNode()
    for word in word_dict:
        node = root
        for char in word:
            if char not in node.children:
                node.children[char] = _TrieNode()
            node = node.children[char]
        node.is_end = True

    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True

    for start in range(n):
        if not dp[start]:
            continue
        node = root
        end = start
        while end < n and s[end] in node.children:
            node = node.children[s[end]]
            end += 1
            if node.is_end:
                dp[end] = True

    return dp[n]`,
      solutionNote: '最坏 O(n²)，但 Trie 会在没有匹配时提前停止；空间 O(总字符数 + n)。',
    },
  ],
};

export default trieChapter;
