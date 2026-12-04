# PyStruct · 数据结构 Python 训练场

一个在浏览器里学、练数据结构的交互式网站。10 个章节，从数组到并查集；每章都有「定义 → 应用 → 可交互演示 → 4 道代码练习」的完整路径。

练习不需要安装 Python：代码在浏览器内通过 Pyodide 执行，测试逐条反馈，进度自动保存。

![PyStruct 首页](docs/home.png)

## 为什么是 PyStruct

- **边看边动**：数组扩容、栈的进出、BST 遍历、BFS 扩散、Trie 前缀共享、并查集路径压缩，每一个结构都能直接操作。
- **即写即测**：每道题带 3–6 组用例，逐条显示通过 / 失败与失败原因。
- **一体化练习**：题目、函数签名、示例、提示、参考答案、代码编辑器、运行结果都在同一页。
- **零环境配置**：Python 运行时完全在浏览器里，代码不上传服务器；首次加载约 5–15 秒，之后保持就绪。
- **进度留存**：完成的练习、每道题最后一次编辑的代码都会保存在 `localStorage`。

## 章节

| 章节 | 内容 | 练习 |
| --- | --- | --- |
| 01 数组与列表 | 索引、扩容、双指针、Kadane | 4 |
| 02 栈 | LIFO、括号匹配、单调栈、MinStack | 4 |
| 03 队列 | FIFO、循环队列、deque、滑动窗口 | 4 |
| 04 链表 | 哨兵、反转、快慢指针、合并删除 | 4 |
| 05 哈希表 | 哈希冲突、链地址法、计数、连续序列 | 4 |
| 06 二叉树 | 四种遍历、递归、BST 边界 | 4 |
| 07 堆 | 上浮 / 下沉、heapq、Top-K | 4 |
| 08 图 | 邻接表、BFS / DFS、连通分量、拓扑排序 | 4 |
| 09 前缀树 | Trie、前缀查询、自动补全、单词拆分 | 4 |
| 10 并查集 | 路径压缩、按大小合并、Kruskal 基础 | 4 |

共 **40 道练习**，全部带参考实现与测试用例。

## 练习页

![练习页](docs/practice.png)

## 技术栈

- **React 19 + TypeScript + Vite 6**
- **Tailwind CSS 3** + 自定义深色设计系统
- **CodeMirror 6**：Python 语法高亮、补全、快捷键
- **Pyodide 0.27.7**：在 Web Worker 中运行 CPython 3.12（从 jsDelivr CDN 加载）
- **Lucide**：界面图标
- 自托管字体：Space Grotesk Variable / JetBrains Mono Variable

## 本地运行

```bash
npm install
npm run dev
```

打开终端提示的地址（默认 http://localhost:5173）。

生产构建：

```bash
npm run build
npm run preview
```

## 项目结构

```text
src/
├── components/
│   ├── content/       # 结构化内容渲染
│   ├── layout/        # 侧边栏、AppShell、移动端抽屉
│   ├── practice/      # CodeMirror 编辑器、练习工作台
│   ├── ui/            # 按钮、代码块、图标等基础组件
│   └── viz/           # 10 个交互式数据结构演示
├── data/
│   ├── chapters/      # 10 个章节的知识点与练习定义
│   ├── cheatsheet.ts  # 速查表数据
│   └── types.ts
├── lib/
│   ├── python/        # Pyodide Worker、执行器与超时控制
│   ├── progress.tsx   # localStorage 进度
│   ├── router.ts      # 基于 hash 的轻量路由
│   └── ...
├── pages/             # 首页、章节页、速查表
└── styles/
```

## 判题与运行时

- 用户代码、测试用例和测试辅助代码都在同一个 Python 命名空间里执行。
- 每个测试单独捕获异常；断言消息会显示期望值与实际值。
- 单次运行超过 12 秒会被终止，防止死循环冻结页面。
- 运行环境遇到网络 / CDN 问题时会显示错误，并提供「重试加载」。

## 进度数据

- 已完成练习：`pystruct:progress:v1`
- 每道题的代码：`pystruct:code:v1:<exercise-id>`

清理浏览器站点数据即可重置。

## 部署

### Vercel（推荐，支持私有仓库）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fzhouheiya415%2FDataStructure)

也可以手动导入：

1. 登录 [Vercel](https://vercel.com)，点击 **Add New → Project**
2. 在 **Import Git Repository** 中授权并选择 `zhouheiya415/DataStructure`
3. Framework Preset 选择 **Vite**（通常会自动识别）
4. Build Command 保持 `npm run build`，Output Directory 保持 `dist`
5. 不需要环境变量，直接 **Deploy**

`vercel.json` 已经写好了构建配置。部署完成后会得到 `https://<project>.vercel.app` 地址；之后推送到 `main` 会自动重新部署。

如果用 CLI：

```bash
npm i -g vercel
vercel login
vercel --prod
```

### GitHub Pages

GitHub Pages 需要仓库为公开，或当前账户方案支持私有仓库 Pages。仓库已包含两种可选方式：

- **静态分支**：Settings → Pages → Source 选择 **Deploy from a branch**，Branch 选 **gh-pages**，Folder 选 **/ (root)**。
- **GitHub Actions**：Source 选择 **GitHub Actions**，推送到 `main` 后运行 `.github/workflows/deploy.yml`。

### 任意静态托管

把 `npm run build` 生成的 `dist/` 部署到任意静态托管即可。项目使用 hash 路由与相对资源路径，不依赖服务器重写规则。

## 验证

40 道练习的参考实现已用 Python 3.12 / Pyodide 验证：每组完整用例、每条用例独立执行、所有起始代码语法检查均通过。
