import { AGENTS, ENGINE_BADGE } from './shared';
import type { DocPage } from './types';

const agentSections = AGENTS.map(
  (a) => `
### ${a.name}

${a.way}。运行安装命令，重启智能体，在智能体里运行检查命令。

安装：

\`\`\`sh
${a.install}
\`\`\`

检查：\`${a.check}\`

- 更新：\`${a.update.split('\n')[0]}\`
- 卸载：\`${a.remove.split('\n')[0]}\`
- 状态：${a.status}

完整命令（含多步卸载）见[安装](/docs/engine-install)页面，与[智能体适配](/docs/engine-agents)总览表。`,
).join('\n');

export const enginePages: DocPage[] = [
  {
    slug: 'engine-install',
    group: 'Engine 插件',
    title: '安装插件（11 款智能体）',
    desc: '每款智能体各用自己的原生命令安装；重启后运行 /ctx-doctor，每项检查都会打印 PASS 或修复命令。',
    featured: true,
    body: `
# 安装插件（11 款智能体）

展开对应区块，复制其中的安装命令。每个区块还包含更新、检查和卸载步骤。

${ENGINE_BADGE}

## 前置条件

- 插件要求 **Node 24.15.0 或更高版本**（见上游 \`package.json\` 的 engines 字段）。
- 在 Windows 上还需要 **Git for Windows**：shell 工具运行在 Git Bash 中，doctor 会检查它。
- \`context-mode\` 以 npm 包和同名命令安装；Claude Code、Codex、Gemini CLI、Qwen Code 从 GitHub 安装，各自命令中写明了发布分支。

## 每款智能体的命令

${agentSections}

## npm 通用安装（所有智能体）

\`\`\`sh
npm i -g context-mode
context-mode setup
\`\`\`

\`setup\` 同时也是修复工具：它会显示计划、保存你之前的配置，然后执行；某一步提前结束时，它会恢复保存的配置。只修某一款时加 \`--agents <id>\`，例如 \`context-mode setup --agents codex\`。

卸载：

\`\`\`sh
context-mode setup --remove
npm rm -g context-mode
\`\`\`

> [!TIP]
> 重启智能体，然后在其中运行 \`/ctx-doctor\`。每项检查都会打印 PASS 或修复命令，[Doctor 指南](/docs/engine-doctor)解释了每一项检查（D1–D11）。

## 智能体如何获得 hooks

每个智能体都能获得 hooks、MCP server 和插件 skills。hooks 通过三种方式之一到达：

- **在插件包内**：Claude Code、Gemini CLI、Qwen Code；
- **在 hook 文件内**：Codex、Copilot CLI、Kiro、VS Code、ZCode；
- **在智能体内部的插件中**：OpenCode、Pi、OMP。

每款智能体使用各自安装命令的原因见上游 ADR-0023（原生安装决策）。我们用每款智能体的真实二进制与插件 hook 跑过验证：Claude Code、Codex、Gemini CLI、Qwen Code、Pi、OpenCode、Copilot CLI、ZCode 使用干净的临时 home 目录与本地测试模型；OMP 18.20.0 同方式通过，CI 在 Linux、macOS、Windows 上为全部 11 款运行 setup、doctor、一次 hook 与一次 MCP 握手。

## 下一步

使用插件完成第一个任务：[第一次会话](/docs/engine-first-session)逐步操作。或者现在就粘贴[试一试](/docs/try-it)里的提示词。
`,
  },
  {
    slug: 'engine-first-session',
    group: 'Engine 插件',
    title: '第一次会话',
    desc: '安装之后的第一项任务：跑测试、读网页、看输出如何被缩短，再用 ctx_stats 亲眼确认节省量。',
    body: `
# 第一次会话

安装之后的问题总是同一个：它真的在工作吗？这一页带你跑完第一项任务，看清输出如何从一大屏变成几行。

${ENGINE_BADGE}

## 第 1 步：运行你的测试

在你的智能体里直接说：

\`\`\`text
运行测试套件，并告诉我哪些测试失败了。
\`\`\`

## 输出会发生什么

每一次大工具调用都走同一条短路。一步步看：

1. **智能体调用**：Bash 工具运行 \`npm test\`。
2. **沙箱运行**：测试在你的机器上、你的项目目录里以你的身份运行。输出 61.4 KB。
3. **短回复**：智能体只读 0.4 KB——一段摘要和一条搜索提示。

> [!NOTE]
> 测试运行这一行：61.4 KB → 0.4 KB，5 次运行中位数（[原始文件](https://contextmode.ai/benchmarks/engine/2026-11-01-usecases.md)）。

## 或者：读一个大网页

对智能体说：

\`\`\`text
在当前 Hacker News 首页上，给出前十条的标题、点数和域名，逐条列出。
\`\`\`

hook 把 WebFetch 转到沙箱索引，智能体只读回十行答案：原始 35,087 B → 进入上下文 1,501 B，节省 95.7%。

## 第 2 步：读 ctx_stats

让智能体报告本会话省下的量：

\`\`\`text
调用 ctx_stats 并把报告显示给我。
\`\`\`

在有斜杠命令的智能体上，\`/ctx-stats\` 调用同一个工具。报告分三层：

- **本会话**：智能体启动以来你这段时间的工作；
- **项目**：本项目所有会话；
- **全部时间**：这台机器上 Engine 记录过的每个会话。

## 你将得到什么

你在自己的会话里亲眼看到证明：大输出进来，短回复出去。完整输出留在你机器上的索引里，智能体日后能用 \`ctx_search\` 搜回来。上下文窗口为你自己的工作保留了空间。

## 试一试：八个请求

以下请求都有真实运行结果（2026-11-02，Context Mode 2.0.0-next.26，Claude Code 2.1.312，claude-haiku-5-5，每条一次运行，空文件夹）。节省 = 1 −（模型读到的字节 / 原始字节）。每个答案都与 git、GitHub API、node 或 grep 的地面真值一致。

| 请求 | 原始数据 | 模型读到 | 节省 |
| --- | ---: | ---: | ---: |
| 在 react.dev 的 useEffect 页找连接聊天服务器并清理的示例，列依赖数组规则 | 601,984 B | 20,860 B | 96.5% |
| 取 jsonplaceholder 的 5,000 条照片：标题最长者？含 "est" 的标题多少？ | 1,039,898 B | 393 B | 99.96% |
| Linux syslog：多少次认证失败？最多的 3 个远程主机是谁？ | 216,485 B | 566 B | 99.7% |
| Hacker News 首页前十条，逐条给标题、点数与域名 | 35,087 B | 1,501 B | 95.7% |

上表四条是智能体使用 Context Mode 工具的路径；另有四条是智能体用 shell 管道截断输出的路径，效果取决于模型习惯。无论哪条路径，关键动作都是 \`ctx_execute\`、\`ctx_index\`、\`ctx_search\`。

## 继续

- [沙箱与运行时](/docs/engine-sandbox)：它到底跑了什么代码、用了哪个运行时。
- [九个 ctx 工具](/docs/engine-tools)：逐个参考。
`,
  },
];
