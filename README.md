# PyStruct · Python 数据结构练习

一个用 Python 练习数据结构的网站。10 个章节，从数组到并查集；每章包含定义、应用、交互演示和 4 道代码练习。

**在线体验**：<https://zhouheiya415.github.io/DataStructure/>

练习不需要安装 Python：代码在浏览器内通过 Pyodide 执行，测试逐条反馈，进度自动保存。

![PyStruct 首页](docs/home.png)

## 功能

- **交互演示**：数组扩容、栈的进出、BST 遍历、BFS 扩散、Trie 前缀共享、并查集路径压缩，都可以直接操作。
- **在线运行与测试**：每道题包含 3–6 组正确性测试，显示通过情况和失败原因。
- **复杂度检查**：每道题附带大规模输入和耗时预算；复杂度和正确性分开显示，耗时超预算不会记为完成。
- **练习页面**：题目、函数签名、示例、提示、参考答案、代码编辑器和运行结果在同一页。
- **无需安装 Python**：Python 运行时在浏览器里，代码不会上传到服务器；首次加载约 5–15 秒。
- **学习记录**：保存完成进度、每道题的代码、测试次数和最近练习历史；支持导出 / 导入 JSON。
- **进度保存**：记录保存在当前浏览器的 `localStorage`，不需要登录。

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

## 学习记录

打开 `#/records` 可以查看：

- 已完成练习数和章节完成情况
- 测试次数、练习天数、最近一次测试时间
- 最近 12 次“运行测试”的结果、通过用例数和耗时
- 导出 / 导入 JSON，或在当前浏览器清空记录

![学习记录页](docs/records.png)

记录保存在当前浏览器，不会上传，也不会自动同步到其他电脑。换电脑时先导出记录，再在新电脑导入即可。不同浏览器、本地地址和线上地址各自拥有独立记录。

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
- 每道题增加 1 项复杂度检查：构造大规模输入，并对函数本身的运行时间设置预算。
- 正确性和复杂度都会显示各自的通过情况；只有两者都通过，练习才会记为完成。
- 复杂度检查基于运行时间，是工程上的近似判断，不是形式化的复杂度证明；当前不检查空间复杂度，不同设备的耗时也会有差异。
- 单次运行超过 12 秒会被终止，防止死循环冻结页面。
- 运行环境遇到网络 / CDN 问题时会显示错误，并提供「重试加载」。

## 进度数据

- 已完成练习：`pystruct:progress:v1`
- 练习历史：`pystruct:history:v1`
- 每道题的代码：`pystruct:code:v1:<exercise-id>`

学习记录页可以导出这些数据为 JSON，并在另一台电脑导入。清理浏览器站点数据也会重置全部记录。

## 部署

### GitHub Pages（当前线上版本）

站点已经通过 `gh-pages` 分支发布：<https://zhouheiya415.github.io/DataStructure/>。

配置位置：**Settings → Pages → Build and deployment**

- Source: **Deploy from a branch**
- Branch: **gh-pages**
- Folder: **/ (root)**

`main` 是源码分支，不要选它作为 Pages 发布源；浏览器不能直接运行 TypeScript。

### Vercel（可选，支持私有仓库）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fzhouheiya415%2FDataStructure)

也可以手动导入：

1. 登录 [Vercel](https://vercel.com)，点击 **Add New → Project**
2. 在 **Import Git Repository** 中授权并选择 `zhouheiya415/DataStructure`
3. Framework Preset 选择 **Vite**（通常会自动识别）
4. Build Command 保持 `npm run build`，Output Directory 保持 `dist`
5. 不需要环境变量，直接 **Deploy**

`vercel.json` 已经写好了构建配置。部署完成后会得到 `https://<project>.vercel.app` 地址；之后推送到 `main` 会自动重新部署。

### 自定义域（可选）

自定义域是让你用自己的域名访问站点，例如把

`https://zhouheiya415.github.io/DataStructure/`

变成

`https://ds.example.com/`

需要的条件：

1. 拥有一个域名（需要向域名注册商购买；已有域名则只需添加子域名，不额外付费）
2. 能修改该域名的 DNS 记录
3. GitHub Pages 的 HTTPS 证书由 GitHub 免费签发

以最常见的子域名 `ds.example.com` 为例：

1. 在 DNS 服务商添加一条 **CNAME** 记录：
   - 主机记录：`ds`
   - 记录值：`zhouheiya415.github.io`
2. 回到 **Settings → Pages → Custom domain**，填入 `ds.example.com` 并保存
3. 等待 DNS 检查通过，再勾选 **Enforce HTTPS**

注意：

- 如果是根域名（如 `example.com`），需要配置 GitHub Pages 的 A 记录，比子域名复杂一些；建议先用子域名。
- 使用 `gh-pages` 分支发布时，建议在分支根目录添加一个 `CNAME` 文件，内容为你的域名，避免后续部署覆盖自定义域配置。
- 项目使用相对资源路径和 hash 路由，配置自定义域后不需要重新构建或改代码。

### 任意静态托管

把 `npm run build` 生成的 `dist/` 部署到任意静态托管即可。项目使用 hash 路由与相对资源路径，不依赖服务器重写规则。

## 验证

40 道练习的参考实现已用 Python 3.12 / Pyodide 验证：每组完整用例、每条用例独立执行、复杂度检查、所有起始代码语法检查均通过。
