import { ENGINE_BADGE } from './shared';
import type { DocPage } from './types';

export const enginePages4: DocPage[] = [
  {
    slug: 'engine-agents',
    group: 'Engine 插件',
    title: '11 款智能体接入总览',
    desc: '同一套 hooks、MCP 工具与 skills，三种到达方式：插件包、hook 文件、智能体内部插件。',
    body: `
# 11 款智能体接入总览

Context Mode Engine 支持 11 款编码智能体：Claude Code、Codex、Gemini CLI、Qwen Code、Copilot CLI、VS Code、Kiro、ZCode、OpenCode、Pi、OMP。每款都拿到相同三件套：hooks、带九个工具的 MCP server、插件 skills。这一页说明三件套如何到达每款智能体。

${ENGINE_BADGE}

## 找到你的智能体

选你的智能体，跑它的安装命令，重启智能体，再运行检查。逐步命令见[安装](/docs/engine-install)。

| 智能体 | 接入方式 | 检查命令 | 状态（源数据） |
| --- | --- | --- | --- |
| Claude Code | 插件包 | \`/ctx-doctor\` | 2026-10-26 通过（2.1.309） |
| Codex | 插件包 + 信任 hooks | \`/ctx-doctor\` | 2026-10-26 通过（0.164.0） |
| Gemini CLI | 插件包 | \`/ctx-doctor\` | 2026-10-26 通过（0.65.0） |
| Qwen Code | 插件包 | \`/ctx-doctor\` | 2026-10-26 通过（0.26.1） |
| Pi | 智能体内部插件 | \`pi list\` | 2026-10-26 通过（0.73.1） |
| OpenCode | 智能体内部插件 | \`/ctx-doctor\` | 2026-10-26 已检查安装与 hooks |
| OMP | 智能体内部插件 | \`omp plugin list\` | 2026-11-13 通过（18.20.0） |
| Copilot CLI | npm + setup | \`/ctx-doctor\` | 2026-10-26 通过（1.0.103） |
| Kiro | npm + setup | \`/ctx-doctor\` | hook 设置层已检查（kiro-cli 2.35.2） |
| VS Code | npm + setup | \`/ctx-doctor\` | 文档载荷已运行 hook 命令 |
| ZCode | 插件包 | \`/ctx-doctor\` | 2026-10-26 通过 |

## 三件套如何到达

- **插件包内**（Claude Code、Gemini CLI、Qwen Code）：随智能体自己的插件系统安装，hooks 与 MCP 随包到达。
- **hook 文件内**（Codex、Copilot CLI、Kiro、VS Code、ZCode）：\`context-mode setup\` 把 hook 条目写进智能体配置，并先备份原文件。
- **智能体内部插件**（OpenCode、Pi、OMP）：智能体在自己进程内加载插件，其事件处理器即 hooks，ctx 工具由插件内置提供。

## 我们如何测试（上游记录）

我们用各智能体的真实二进制与插件 hook 跑过：Claude Code、Codex、Gemini CLI、Qwen Code、Pi、OpenCode、Copilot CLI、ZCode，每次干净临时 home + 本地测试模型（版本 2.0.0-next.15）；OMP 18.20.0 同方式配合验证，CI 在 Linux、macOS、Windows 安装真实 OMP。VS Code 与 Kiro 的检查覆盖 hook 设置层。CI 在三大平台、用打包后的包，为全部 11 款运行 setup、doctor、一次 hook 与一次 MCP 握手。

## 成本

hook 比裸 \`node\` 启动多 7.3–14.6 ms / 调用（2026-10-31 基准，10 个适配器中位数；OMP 在该轮之后加入）。
`,
  },
  {
    slug: 'engine-doctor',
    group: 'Engine 插件',
    title: 'Doctor：检查与修复',
    desc: 'hooks 悄无声息时跑一条命令：从 D1 到 D11 逐项 PASS 或给出修复命令，再用 setup 一键修复。',
    body: `
# Doctor：检查与修复

hooks 似乎没在工作时，跑一条命令：\`context-mode doctor\`。它按固定顺序检查这台机器上的每个智能体（D1–D11），每项就绪显示 PASS，否则打印修复这项的命令。\`context-mode setup\` 负责修复 doctor 找出的问题。

${ENGINE_BADGE}

## 第 1 步：运行 doctor

在智能体里运行 \`/ctx-doctor\`。智能体也可调用 \`ctx_doctor\` 工具。在 Pi 或任意终端：

\`\`\`sh
context-mode doctor
\`\`\`

终端命令随 npm 包分发。若你是用智能体自己的命令装的，先用 npm 取一次终端命令：

\`\`\`sh
npm i -g context-mode
\`\`\`

只查某一款，加 \`--agents <id>\`，例如 \`context-mode doctor --agents codex\`。

## 第 2 步：读检查项 D1–D11

doctor 按顺序运行 D1–D11（D5b 紧随 D5）。每项显示 PASS，或指出问题与修复命令。四组划分如下：

**版本、Node 与 shell（D1、D2、D11）**

- D1：构建比最新发布旧。修复：\`ctx_upgrade\`。D1 用 \`git ls-remote\` 查版本，上限 10 s；离线报告 \`UNKNOWN\`，其它检查继续。
- D2：Node 早于 24.15.0，或 \`node:sqlite\` 加载失败。修复：装 Node 24.15.0+。
- D11：shell 需要修复（macOS/Linux 用 \`sh\`，Windows 用 Git Bash）。修复：装 Git for Windows。

**宿主配置（D3、D4、D5b、D10）**

- D3：MCP 条目、hook 条目或 hook 超时需修。修复：\`ctx_upgrade\`。
- D4：配置里残留旧 context-mode 条目。修复：\`ctx_upgrade\`。
- D5b：Claude Code hooks 与 VS Code \`chat.useClaudeHooks\` 对同一仓库双触发。二选一关掉一个。
- D10：hooks 运行模式需变更。修复：行内命令。

**hooks、MCP 与项目目录（D5、D6、D7）**

- D5：一次真实 hook 调用回的形状不对或太慢。修复：\`ctx_upgrade\`。
- D6：智能体与 MCP server 的握手失败。修复：行内命令。
- D7：插件看到的项目目录与智能体运行目录不一致。修复：在正确目录重启智能体。

**本地数据（D8、D9）**

- D8：\`context.db\` 结构或完整性需修。修复：\`ctx_upgrade\`，或 doctor 下次直接自愈并把旧数据留作 \`context.db.<时间戳>.bak\`。
- D9：索引来源与块需修。修复：行内命令。

全绿样例（按真实命令的打印顺序）：

\`\`\`text
context-mode doctor

PASS D1 version: the newest release
PASS D2 node: 24.15.0 or later
PASS D3 host config: MCP entry and hooks set
PASS D4 old entries: clean
PASS D5 hook round trip: reply in your agent's shape
PASS D5b double-fire: one hook set active
PASS D6 MCP: handshake ready
PASS D7 project and worktree: same folder as your agent
PASS D8 context.db: schema and integrity good
PASS D9 index: sources and chunks counted
PASS D10 enforcement mode: mode shown
PASS D11 shell: sh found
\`\`\`

## 第 3 步：用 setup 修复

\`context-mode setup\` 先显示计划、备份将被改的每个文件，再执行；某一步出错即回滚该智能体的配置。doctor 在终端里发现问题时会问一句：现在修吗？

常用选项：

- \`--agents <id>\`：只处理某款；
- \`--remove\`：卸载该智能体的条目；
- 无参：对所有已检测到的智能体重写计划。

## 第 4 步：带着报告求助

向 [Discord](https://discord.gg/DCN9jUgN5v) 或 GitHub issue 报告时，带上完整 \`/ctx-doctor\` 报告。doctor 与调试报告在打印前按结构抹除密钥。

## 你将得到什么

一轮 doctor 告诉你问题出在版本、Node、配置、hooks 还是数据库哪一段；setup 只重写计划里的文件，逐个备份，失败自动恢复。
`,
  },
  {
    slug: 'engine-privacy',
    group: 'Engine 插件',
    title: '隐私：数据不出本机',
    desc: '每项目一个 context.db、四个网络入口点、自动清理规则，与一次删除整段的 ctx_purge。',
    body: `
# 隐私：数据不出本机

你的工具输出、搜索索引与会话日志都躺在 \`~/.context-mode\` 里。网络只出现在四个明确的入口，你可用 \`ctx_purge\` 一次删掉任意会话、来源或整个项目。

${ENGINE_BADGE}

## 数据住在哪

Context Mode Engine 每项目一个数据库：

\`\`\`text
~/.context-mode/projects/<key>/context.db
\`\`\`

key 由 git 仓库路径导出，同一仓库的所有 worktree 共用一个数据库。文件在你家目录、仓库之外，所以不会混进提交。它保存：

- 被留在上下文之外的工具输出；
- 覆盖这些输出的搜索索引；
- 会话日志：你的提示、编辑、命令与工具错误。

同目录还有 \`backups/\`、doctor 的 \`reports/\` 与 \`hook-errors.log\`。搜索用 SQLite FTS5 与你自己的运行时，全在本机。

## 什么用网络

### 零使用数据，零模型调用

你的使用数据留在本机，只有你的智能体跟模型说话。索引、搜索结果、状态块都由规则与 BM25 排名在本机构建。

网关是另一回事：网关模式下，你的提示与工具输出会经过托管在 Cloudflare 上的服务。「零使用数据」只适用于 Engine。网关的数据条款见[官方隐私页](https://contextmode.ai/privacy)。

网络出现在四个点：

- **安装与更新。** 智能体自己的安装命令，或 npm 与 git 拉取包。
- **版本检查。** doctor 运行 \`git ls-remote https://github.com/mksglu/context-mode.git release\` 看新版本，最多等 10 s。离线时版本打印 \`unknown\`，其它检查继续。
- **你点名的 URL。** \`ctx_index\` 在智能体请求时抓 URL。它拦私有与链路本地地址，每次重定向再查一遍。
- **智能体跑的代码。** \`ctx_execute\` 的代码以你的用户身份、用你的网络运行，和你 shell 里任何命令一样。

doctor 与调试报告在输出前按结构抹除密钥。

## 数据留多久

引擎自动清理旧数据，清理在所有智能体关闭该项目时进行：

- 已索引项 30 天零读取后删除；
- 每项目至多留 500 MB 索引输出，超限先删最旧；
- 整个项目在所有智能体中关闭 14 天后删除。

会话日志留到你清除为止；正打开的项目不动。

## 立刻删：ctx_purge

让智能体调用 \`ctx_purge\`。每次恰给一个作用域：会话、来源或整项目。在本项目数据库内一次写永久删除。

\`\`\`js
ctx_purge({ session: "<session id>" })   // 一个会话的日志
ctx_purge({ source: "nested/notes.md" })  // 一个已索引来源
ctx_purge({ project: true })              // 本项目全部事件、块与来源
\`\`\`

手动清理：删 \`~/.context-mode/projects/\` 下对应文件夹即可。

## 你将得到什么

你知道每个字节住在哪：家目录里每项目一个文件。你知道网络的四个入口点。留存时长你定，一次调用删干净。
`,
  },
];
