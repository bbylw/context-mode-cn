import { ENGINE_BADGE } from './shared';
import type { DocPage } from './types';

export const enginePages2: DocPage[] = [
  {
    slug: 'engine-tools',
    group: 'Engine 插件',
    title: '九个 ctx 工具参考',
    desc: '智能体眼中的九个 MCP 工具：每个工具管一种工作，参数、返回与上限全部列清。',
    body: `
# 九个 ctx 工具参考

你的智能体能看到九个 ctx 工具，要为每个任务挑一个。这一页给出每个工具的名字、字段、返回与一次示例调用。按任务挑选：跑代码、索引内容、搜索、接续会话、检查安装。

大多数用户只需要三个工具：

- \`ctx_execute\`：跑代码或命令，只有打印的内容进模型；
- \`ctx_search\`：把存下来的输出再找回来；
- \`ctx_stats\`：显示留在上下文之外的字节数。

${ENGINE_BADGE}

## 关键事实

- 九个 MCP 工具的固定顺序：\`ctx_execute\`、\`ctx_batch\`、\`ctx_index\`、\`ctx_search\`、\`ctx_resume\`、\`ctx_stats\`、\`ctx_doctor\`、\`ctx_upgrade\`、\`ctx_purge\`。
- 适用智能体：Claude Code、Codex、Gemini CLI、Qwen Code、Copilot CLI、VS Code、Kiro、ZCode、OpenCode、Pi、OMP，共 11 款。
- 每个工具只接受下面列出的字段；其它字段会得到 \`UNKNOWN_FIELD\` 错误。
- 字段后带 \`?\` 为可选。

## 按任务选工具

- 在大输出里找一个事实：\`ctx_execute\`；
- 跑多条命令，一次问全部输出：\`ctx_batch\`；
- 把文档、文件夹或网页存下来日后搜：\`ctx_index\`；
- 找回存过的输出：\`ctx_search\`；
- 压缩后接上线程：\`ctx_resume\`；
- 看省下的字节：\`ctx_stats\`；
- 检查安装：\`ctx_doctor\`；
- 更新或卸载插件：\`ctx_upgrade\`；
- 删除已存数据：\`ctx_purge\`。

## 代码模式：为什么 ctx_execute 在第一位

大多数任务都从 \`ctx_execute\` 起步——这就是代码模式：智能体写代码读数据，chat 只得到结果。下面四个例子与沙箱页一致，数字来自真实 CI 式调用（2026-11-02 / 2026-11-03，Claude Code 2.1.312 或 Node MCP 客户端，Context Mode 2.0.0-next.26 至 next.34）。

### 例 1：JSON 接口 5,000 条记录 — 99.96%

\`\`\`text
取 https://jsonplaceholder.typicode.com/photos。哪张照片标题最长（给 id 和标题）？多少张标题包含单词 "est"？
\`\`\`

智能体写 JavaScript 在沙箱里取数、遍历、打印 JSON 答案。原文 **1,039,898 B（约 259,975 token）**，进入上下文 **393 B（约 98 token）**，99.96% 留在沙箱内。这是最优情形：答案是两个简短事实。

### 例 2：服务器日志 1,999 行 — 99.7%

\`\`\`text
Linux syslog 里有多少次认证失败？哪 3 个远程主机造成的失败最多？
\`\`\`

智能体用 shell 管道在沙箱里统计。原文 **216,485 B（约 54,121 token）**，进入上下文 **566 B（约 142 token）**，99.7% 留在沙箱内。

### 例 3：网页前 10 条故事 — 95.7%

\`\`\`text
Hacker News 首页前十条是什么？逐条给标题、点数与域名。
\`\`\`

智能体用 Python 正则从页面 HTML 里抓十条。原文 **35,087 B（约 8,772 token）**，进入上下文 **1,501 B（约 375 token）**，95.7% 留在沙箱内。首页内容会变，所以原始大小每次不同。

### 例 4：Git 提交历史 300 条 — 96.3%

\`\`\`text
vitejs/vite 最近 300 个提交里，哪些修了 server？哪些是 v8.3 发布？
\`\`\`

智能体用 \`ctx_batch\` 一次跑两条 git 命令并在索引里查两个问题。原文 **318,426 B（约 79,607 token）**，进入上下文 **11,688 B（约 2,922 token）**，96.3% 留在沙箱内。

> [!TIP]
> 规律很简单：要读的越多、要答的越短，代码模式省得越多。需要原文时（比如你要逐字审阅），让智能体用 \`ctx_search\` 把整块取回即可。

## 逐个工具

### ctx_execute

在你的项目目录里跑代码或 shell 命令，只有打印的内容回到模型。

- 输入：\`language\`、\`code\`，可选 \`file?\`、\`intent?\`、\`timeoutMs?\`、\`background?\`、\`summary?\`。语言为 \`shell\`、\`powershell\`、\`javascript\`、\`typescript\`、\`python\`，或 PATH 上任意运行时名。
- 返回：代码打印的内容，最多 16,384 B。更大的输出给最多 4,096 B 预览，全量进索引，回复末尾附一次 \`ctx_search\` 调用。有 \`intent\` 时回匹配的部分；有 \`file\` 时代码从 \`CTX_FILE\` 读路径。默认与最大超时 600,000 ms。\`background: true\` 时启动进程并返回 pid。

\`\`\`js
ctx_execute({ language: "shell", code: "git log --oneline -5" })
\`\`\`

更多见[沙箱与运行时](/docs/engine-sandbox)。

### ctx_batch

一次调用跑多条 shell 命令，索引它们的输出，并对输出回答多个搜索问题。命令按你给的顺序一条条跑。

- 输入：\`commands[]\`、\`queries[]\`，两者必填。
- 返回：输出中匹配的部分与一行脚注。

\`\`\`js
ctx_batch({ commands: ["git log --oneline -5"], queries: ["recent changes"] })
\`\`\`

### ctx_index

把内容存进项目索引，供智能体之后搜索、只读一次。它接受文件、文件夹（遵循各层 \`.gitignore\`）、文本，或 URL（抓取并转成 Markdown）。

- 输入：可选 \`path?\`、\`content?\`、\`url?\`、\`source?\`；三选一必给其一。
- 返回：来源标签与已存块数。路径标签在所有系统都用正斜杠，例如 \`nested/notes.md\`。

\`\`\`js
ctx_index({ path: "docs/api.md" })
\`\`\`

### ctx_search

搜索 \`ctx_index\` 存过的内容与更早的沙箱输出。一次调用可传多个查询。

- 输入：\`queries[]\`，可选 \`scope?\`（\`session\` / \`worktree\` / \`project\`，默认 \`worktree\`）、\`source?\`、\`offset?\`、\`sort?\`（\`relevance\` / \`timeline\`）、\`after?\`。
- 返回：每次回复至多 5 条命中，每条带来源。\`More:\` 行给出用 \`offset\` 翻下一页的调用。\`sort: "timeline"\` 按最旧优先，用 \`after\` 分页。\`source: "decision"\` 只搜你回答过的问题的行。

\`\`\`js
ctx_search({ queries: ["auth middleware"] })
\`\`\`

更多见[搜索与索引](/docs/engine-search)。

### ctx_resume

压缩或恢复会话后，把智能体还没走完的路交还给它，避免重复劳动。

- 输入：可选 \`session?\`、\`seq?\`。
- 返回：至多 2,048 B 的状态块——最后任务与请求、变更文件、未解错误、搜索词。大行以带编号的指针行显示；用该编号作 \`seq\` 再调一次即可读全行。

\`\`\`js
ctx_resume({})
\`\`\`

更多见[长会话与压缩](/docs/engine-long-sessions)。

### ctx_stats

按会话、项目、全部时间统计留在上下文之外的字节数。

- 输入：空对象。
- 返回：Markdown 表（按智能体分）。智能体会原样展示给你。

\`\`\`js
ctx_stats({})
\`\`\`

### ctx_doctor

从 D1 到 D11 检查安装：版本、Node 与 \`node:sqlite\`、宿主配置与 hooks、MCP、项目、数据库、索引、hook 计时、shell。只读不写。

- 输入：空对象。
- 返回：一行一检查的表格。每行显示 PASS，或给出修复命令。超过 4,096 B 的报告整份进索引（来源 \`ctx_doctor:report\`），回复里用 \`ctx_search\` 指过去。

\`\`\`js
ctx_doctor({})
\`\`\`

更多见[Doctor 指南](/docs/engine-doctor)。

### ctx_upgrade

更新某智能体的插件，或卸载它。只重写宿主配置里 Context Mode Engine 的条目，保留你自己的条目与设置（例如 hook 超时）。

- 输入：可选 \`mode?\`（\`upgrade\` / \`uninstall\`）、\`confirmDelete?\`。
- 返回：改了什么的表格，以及是否需要重启智能体。

\`\`\`js
ctx_upgrade({})
\`\`\`

### ctx_purge

永久删除已存数据：一个会话、一个已索引来源、或本项目全部。只作用于本项目的 \`context.db\`，一次写完成。

- 输入：可选 \`session?\`、\`source?\`、\`project?\`，恰给其一。
- 返回：一行简短说明删了什么。

\`\`\`js
ctx_purge({ source: "old-docs" })
\`\`\`

更多见[隐私](/docs/engine-privacy)。

## 你将得到什么

你在智能体日志里读到任意 ctx 调用，都知道它在做什么。智能体总挑那个把最多输出留在你机器上的工具，模型只读短回复。想看这些数字在你机器上复现，见[基准测试](/docs/engine-benchmarks)。
`,
  },
  {
    slug: 'engine-how-it-works',
    group: 'Engine 插件',
    title: '工作原理深入',
    desc: 'hooks 四个拦截点、沙箱、索引与状态块——一次工具调用的完整旅程，以及每个环节的边界。',
    body: `
# 工作原理深入

你的智能体跑测试，输出 61.4 KB。下面这页一步步拆这一次调用在插件里经历了什么。

${ENGINE_BADGE}

## 一次工具调用的旅程

1. **智能体调用**：你的智能体调用 Bash：\`npm test\`。
2. **PreToolUse hook**：先读你的 deny 规则，然后把调用送进 \`ctx_execute\`。
3. **沙箱运行**：测试在你的机器上、你的项目目录里以你的身份运行。输出：61.4 KB。
4. **FTS5 索引**：完整输出进入你机器上的 \`context.db\`。
5. **短回复**：智能体读 0.4 KB——一段摘要与一条搜索提示。

> [!NOTE]
> 测试运行这一行：61.4 KB → 0.4 KB，5 次运行中位数（[原始文件](https://contextmode.ai/benchmarks/engine/2026-11-01-usecases.md)）。

## 调用前：你的 deny 规则最先

你的智能体保留自己的权限——它的提示、allow/deny 名单与自身沙箱。PreToolUse 按固定次序检查：

1. **你的 deny 名单。** 在 Claude Code 上，它依次读取项目 \`.claude/settings.local.json\`、\`.claude/settings.json\`、用户 \`settings.json\`，规则作用于 Bash 与 Read。
2. **WebFetch。** 把页面送去 \`ctx_index\`，智能体用 \`ctx_search\` 检索它。
3. **curl、HTTP 与构建命令**（在会先把调用转发给 ctx 工具的智能体上）。
4. **整文件 Read 与 shell 转储。** 超过 16,384 B 的整文件 Read，收到一条消息指明该用的确切 \`ctx_execute\` 调用；带范围的 Read 照常运行。

设置 \`CONTEXT_MODE_REQUIRE_SECURITY=1\` 可把策略文件读取出错变成拒绝。

## 调用后：大输出进索引

PostToolUse 把每次调用记进 \`context.db\`（本项目数据库）。当宿主工具输出超过 4,096 B 时，它切块并全量索引。

在 Claude Code、Gemini CLI、Copilot CLI、Pi 与 OMP 上，智能体随后拿到匹配度最高的整块与一行 \`ctx_search\` 提示，替代整份输出。在其余智能体上，PreToolUse 已在调用前把大调用转发给 ctx 工具，于是同一份短回复产生。完整输出逐字留在索引里，直到智能体索要更多。

索引位置：\`~/.context-mode/projects/<projectKey>/context.db\`，每个项目一个数据库，在你的仓库之外。

## hook 出错时：放行

hook 永远以退出码 0 结束。任何错误都给智能体回「放行」，并在 \`~/.context-mode/hook-errors.log\` 写一行。你的智能体继续工作，日后可查日志。被拉起的 hook 在 5,000 ms 后停止。

想检查本机 hooks，运行 \`context-mode doctor\`：它的 D5 检查会真的发起一次 hook 调用并展示结果。见 [Doctor 指南](/docs/engine-doctor)。

## 时间成本

- hook 比裸 \`node\` 启动多 7.3–14.6 ms（每个智能体）。
- \`ctx_search\` 调用中位数 1.7 ms（20 次查询、8 个已索引文件）。
- 每项为 5 次运行中位数，机器为 Apple M1 Pro、Node 26.8.1（2026-10-31 基准）。

## 代码模式：每一步背后的想法

四种任务、同一模式——智能体写代码读数据，模型只看打印结果：

| 任务 | 读原文 | 写代码 | 节省 |
| --- | ---: | ---: | ---: |
| JSON 接口 5,000 条 | 1,039,898 B | 393 B | 99.96% |
| 服务器日志 1,999 行 | 216,485 B | 566 B | 99.7% |
| 网页前 10 条 | 35,087 B | 1,501 B | 95.7% |
| Git 历史 300 条 | 318,426 B | 11,688 B | 96.3% |

（2026-11-02 / 03 真实运行，Claude Code 2.1.312 与 Node MCP 客户端，Context Mode 2.0.0-next.26–34。完整记录见[基准测试](/docs/engine-benchmarks)。）

## 你将得到什么

你的智能体照常工作：同样的工具、同样的权限。大输出进沙箱与索引，模型读短回复。你为自己的工作多留出上下文空间，成本为零。

下一步：看沙箱如何跑代码、只留打印内容，见[沙箱与运行时](/docs/engine-sandbox)。
`,
  },
];
