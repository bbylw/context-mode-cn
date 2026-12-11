import { ENGINE_BADGE, ENGINE_VS_GATEWAY } from './shared';
import type { DocPage } from './types';

export const gettingStartedPages: DocPage[] = [
  {
    slug: 'overview',
    group: '快速开始',
    title: 'Context Mode 是什么',
    desc: '两个产品、一个理念：让工具输出不进入上下文，把完整数据留在本地，只把答案交给模型。',
    featured: true,
    body: `
# Context Mode 是什么

编码智能体会读文件、跑命令、抓网页，每一个结果都会进入它的上下文窗口。Context Mode 把这件工作搬到本地沙箱里做：完整输出保存在你机器上的 SQLite 索引里，只把智能体请求的那一小部分交给它。

一句话说清：**它让工具输出不进入智能体的上下文窗口，并把所有数据留在你的机器上。**

${ENGINE_BADGE}

## 两个产品，一个理念

| | Context Mode Engine（插件） | Context Mode Gateway（网关） |
| --- | --- | --- |
| 它是什么 | 免费、本地运行的插件，跑在你的机器上 | 可选的托管服务，跑在 Cloudflare 上 |
| 在哪里运行 | 智能体旁边：hooks、沙箱、MCP 工具、SQLite 索引 | 智能体与模型 API 之间，请求路径上 |
| 处理什么 | 工具输出：测试日志、命令结果、网页、文件 | 整段对话：旧轮次、工具输出、记忆、技能 |
| 数据在哪 | \`~/.context-mode\`，每项一个 \`context.db\`，零遥测 | 你的账号存储（Cloudflare），存储前遮蔽密钥与邮箱 |
| 费用 | 永久免费（ELv2 源码可得许可证） | 有账号与订阅，含免费额度 |
| 支持智能体 | Claude Code 等 11 款 | Claude Code、Codex、OpenCode、Pi 等 |

同一个理念，两种作用域：Engine 把「大输出」挡在上下文之外；Gateway 把这个思路扩展到整段长对话。两者可以并行使用，Engine 始终免费且本地。

${ENGINE_VS_GATEWAY}

## 为什么需要它

- **插件永久免费。** 以源码可得许可证发布，在家里和工作中都可免费使用。
- **在你的机器上运行。** hooks、沙箱和搜索都作为本地进程运行在智能体旁边。
- **数据留在你的机器上。** 所有索引都在 \`~/.context-mode\` 下：每个项目一个 \`context.db\`。
- **零遥测。** 插件把所有使用数据留在本地；它发起的每一次网络调用都列在[隐私页面](/docs/engine-privacy)上。
- **离线可工作。** 沙箱运行、文件索引和搜索都使用本地 SQLite 与你自己的运行时。
- **代码模式（Code Mode）。** 智能体不读数据本身，而是写一小段脚本，只有脚本打印的内容进入上下文。
- **回复很小。** 在 36 条原始输出不低于 10 KB 的基准记录上，插件回复的中位数体积比原始输出小 **99.4%**。

## 核心数字

| 指标 | 数字 | 来源 |
| --- | --- | --- |
| ≥10 KB 工具输出留在上下文之外的比例（中位数） | 99.4%（36 条记录） | 2026-11-01 基准，5 次运行中位数 |
| 一次完整调试会话 | 281,261 B → 3,266 B（约 70K → 817 token） | \`g-session-total\` 记录 |
| 压缩后恢复 | 442,893 B 对话记录 → 2,019 B 状态块（约 111K → 505 token） | \`e-long-session\` 记录 |
| GitHub Star / npm 下载 | 36K Star · 约 110 万次下载 | 2026-12-11 读取 \`stats.json\` |
| Gateway 成本（Claude Code + Haiku 4.5） | 比直连低 91.1%，28/28 次运行更便宜 | 2026-12-03，7 个任务 |

> [!TIP]
> token 数为按「每 token 约 4 B」估算。基准的原始文件与复现命令见[基准测试](/docs/engine-benchmarks)页面，你可以在自己的机器上一条命令重跑。

## 在 11 款智能体上运行

Claude Code、Codex、Gemini CLI、Qwen Code、Pi、OMP、OpenCode、Copilot CLI、Kiro、VS Code（Copilot）、ZCode——同一套 hooks、MCP 工具与 skills，每款智能体都用各自的原生安装命令。[安装指南](/docs/engine-install)逐款列出了命令，[智能体适配](/docs/engine-agents)说明了每款的接入方式。

## 从哪里开始

- 想先免费本地用起来：从[安装插件](/docs/engine-install)开始，五分钟跑完第一次会话。
- 想先理解原理：[工作原理](/docs/engine-how-it-works)一步步拆解一次工具调用的旅程。
- 想要整段对话级别的节省与记忆：看[网关快速开始](/docs/gateway-quick-start)与[节省原理](/docs/gateway-how-saving-works)。
`,
  },
  {
    slug: 'try-it',
    group: '快速开始',
    title: '试一试：粘贴即见效',
    desc: '四条可以直接粘贴给智能体的提示词，每条都真实运行过，附原始体积与进入上下文的体积。',
    body: `
# 试一试：粘贴即见效

安装后把下面任意一条提示词粘贴到你的智能体里。每条都曾在 Claude Code 2.1.312 中真实运行过，答案与源数据一致。运行完提示词后，运行 stats skill，自己读报告（见[第一次会话](/docs/engine-first-session)）。

## 读一个 React 文档页

\`\`\`text
在 https://react.dev/reference/react/useEffect 上，找出连接聊天服务器并做清理的示例，并列出依赖数组的规则。
\`\`\`

hook 把 WebFetch 转到沙箱，智能体在页面中搜索示例和规则。原始 **601,984 B**，进入上下文 **20,860 B**，节省 **96.5%**（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。

## 查一个 JSON 接口（最佳情况）

\`\`\`text
获取 https://jsonplaceholder.typicode.com/photos。哪张照片的标题最长（给出 id 和标题），有多少张照片的标题包含单词 "est"？
\`\`\`

智能体在沙箱中对 5,000 条 JSON 记录运行代码，得到两个答案。原始 **1,039,898 B**，进入上下文 **393 B**，节省 **99.96%**（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。答案是两个简短事实，所以这是四个例子里的最佳情况。

## 数一份服务器日志

\`\`\`text
这是一份 Linux syslog 样本：https://raw.githubusercontent.com/logpai/loghub/master/Linux/Linux_2k.log。其中有多少次认证失败，哪 3 个远程主机造成的失败最多？
\`\`\`

智能体在沙箱中统计一份 1,999 行 syslog 里的失败次数。原始 **216,485 B**，进入上下文 **566 B**，节省 **99.7%**（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。

## 读 Hacker News 首页

\`\`\`text
当前 Hacker News 首页前十条是什么？逐条给出标题、点数和域名。
\`\`\`

hook 把 WebFetch 转到沙箱，智能体从页面里读取十条内容。原始 **35,087 B**，进入上下文 **1,501 B**，节省 **95.7%**（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。首页内容会变，所以原始大小每次运行都不同。

## 查看节省量

在提示词之后立刻运行 stats skill。每个智能体的命令不同；skill 会调用 \`ctx_stats\` 并原样显示报告。

| 智能体 | 命令 |
| --- | --- |
| Claude Code | \`/ctx-stats\` |
| Codex | \`$ctx-stats\` |
| Copilot CLI | \`/ctx-stats\` |
| Gemini CLI | 调用 ctx_stats 并把报告显示给我 |
| Kiro | 调用 ctx_stats 并把报告显示给我 |
| OMP | \`/skill:ctx-stats\` |
| OpenCode | 调用 ctx_stats 并把报告显示给我 |
| Pi | \`/skill:ctx-stats\` |
| Qwen Code | 调用 ctx_stats 并把报告显示给我 |
| VS Code（Copilot） | \`/ctx-stats\` |
| ZCode | 调用 ctx_stats 并把报告显示给我 |

上面那条 JSON 提示词作为一次 \`ctx_execute\` 调用运行后，一份真实报告的前几行：

\`\`\`text
context-mode stats
────────────────────────────────────────────────────────────────────────────────

This session · 1 call · <1m active
  1015.5 KB became 3.7 KB: 1011.8 KB kept out (99.6%)
  Without context-mode |████████████████████████████████████████|  1015.5 KB
  With context-mode    |█░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░|     3.7 KB
  about 259K tokens kept out, 1.3 times a 200K window
\`\`\`

2026-11-03 用 2.0.0-next.35 采集：临时 HOME 下通过 MCP 调用 \`release-out/server.mjs\`。

> [!TIP]
> 其他智能体用同样的工具完成同样的工作：\`ctx_execute\`、\`ctx_index\` 和 \`ctx_search\`。基准测试中的 headline 数字取 5 次运行的中位数，方法见[基准测试](/docs/engine-benchmarks)。
`,
  },
  {
    slug: 'how-it-works-overview',
    group: '快速开始',
    title: '工作原理总览',
    desc: '一次工具调用的五步旅程：你的规则先行、大输出进索引、短回复回上下文，以及代码模式。',
    body: `
# 工作原理总览

以「运行测试套件」为例，一次工具调用在 Context Mode 里经历五步：

1. **智能体发起调用。** 比如 Bash 工具运行 \`npm test\`，输出 61.4 KB。
2. **PreToolUse hook。** 先读你的 deny（禁止）规则，再把这次调用送进沙箱的 \`ctx_execute\`。
3. **沙箱运行。** 在你的机器上、你的项目目录里以你的身份运行，输出 61.4 KB。
4. **索引落盘。** 完整输出切块进入本机 SQLite 索引（FTS5 全文搜索）。
5. **短回复回到上下文。** 智能体只读 0.4 KB：一段摘要加一条搜索提示。

测试运行这一行在基准里是：**61.4 KB → 0.4 KB**，5 次运行的中位数。

## 四个关键词

- **hooks**：智能体自身提供的拦截点。调用前（PreToolUse）先检查你的规则；调用后（PostToolUse）把大输出送进索引。
- **沙箱**：在你机器上以你的身份跑代码的本地进程。代码在那儿读完整数据，chat 里只出现它打印的内容。
- **索引**：每项一个 \`context.db\`，位于 \`~/.context-mode/projects/<projectKey>/\`，在你的仓库之外。
- **代码模式（Code Mode）**：智能体不读数据本身，而是写脚本读数据——「读」变成「写代码找答案」。

## 调用前：你的 deny 规则优先

你的智能体仍保留自己的权限：提示、allow/deny 名单与自身沙箱。PreToolUse 按固定顺序检查：

1. **你的 deny 名单。** 在 Claude Code 上，它依次读取项目 \`.claude/settings.local.json\`、\`.claude/settings.json\`、用户 \`settings.json\`，对 Bash 与 Read 生效。
2. **WebFetch。** 页面送去 \`ctx_index\`，智能体用 \`ctx_search\` 在其中检索。
3. **curl、HTTP 与构建命令**（在调用前能转发的智能体上）。
4. **整文件 Read 与 shell 转储。** 超过 16,384 B 的整文件 Read 会收到提示，指明该用哪一次 \`ctx_execute\` 调用；带范围的 Read 照常运行。

设置 \`CONTEXT_MODE_REQUIRE_SECURITY=1\` 可把策略文件读取失败变成拒绝。

## 调用后：大输出进索引

PostToolUse 把每次调用记进本项目数据库。输出超过 4,096 B 时切块并全量索引。智能体随后拿到匹配度最高的那几个整块，以及一行 \`ctx_search\` 提示，替代整份输出；完整内容逐字留在索引里，等智能体需要时再取。

## hook 报错不阻断

hook 永远以退出码 0 结束。任何错误都回「放行」，并在 \`~/.context-mode/hook-errors.log\` 写一行。你的智能体照常工作，日志留待日后排查。被拉起的 hook 5,000 ms 无响应即停止。

## 代码模式：为什么这是核心

大多数任务都从 \`ctx_execute\` 开始：智能体写代码读数据，chat 只得到结果。四个真实任务对比如下：

| 任务 | 读原文进入上下文 | 写代码只回答案 | 留在上下文之外 |
| --- | ---: | ---: | ---: |
| JSON 接口 5,000 条记录 | 1,039,898 B（约 259,975 token） | 393 B（约 98 token） | 99.96% |
| 服务器日志 1,999 行 | 216,485 B（约 54,121 token） | 566 B（约 142 token） | 99.7% |
| 网页前 10 条故事 | 35,087 B（约 8,772 token） | 1,501 B（约 375 token） | 95.7% |
| Git 提交历史 300 条 | 318,426 B（约 79,607 token） | 11,688 B（约 2,922 token） | 96.3% |

> [!NOTE]
> 「读它」＝整份输出进 chat；「写代码」＝输出留在沙箱，chat 只拿答案。完整调用记录与复现数据见[基准测试](/docs/engine-benchmarks)。

## 时间成本

- hook 比裸 \`node\` 启动多 7.3–14.6 ms（每智能体，2026-10-31 基准）。
- \`ctx_search\` 中位数 1.7 ms（20 次查询、8 个已索引文件）。
- \`ctx_index\` 约 155 ms/MB。

## 深入阅读

- [沙箱与运行时](/docs/engine-sandbox)：五种命名语言、超时、谁在跑代码。
- [搜索与索引](/docs/engine-search)：切块、排名、作用域。
- [长会话与压缩恢复](/docs/engine-long-sessions)：状态块与 \`ctx_resume\`。
`,
  },
];
