# Context Mode

**一款免费、本地运行的插件，适用于 11 款编码智能体。它让工具输出不进入智能体的上下文窗口，并把所有使用数据留在你的机器上。插件永久免费。**

[![npm downloads](https://img.shields.io/npm/dt/context-mode?label=npm%20downloads)](https://www.npmjs.com/package/context-mode) [![GitHub stars](https://img.shields.io/github/stars/mksglu/context-mode?style=flat&color=yellow)](https://github.com/mksglu/context-mode) [![Discord](https://img.shields.io/discord/1478479412700909750?label=Discord&logo=discord&color=5865f2)](https://discord.gg/DCN9jUgN5v) [![License: ELv2](https://img.shields.io/badge/License-ELv2-blue.svg)](https://github.com/mksglu/context-mode/blob/main/LICENSE)

**36K GitHub Star · 110 万次 npm 下载**（2026-12-11 读取，[stats.json](https://github.com/mksglu/context-mode/blob/main/stats.json)）· 曾登上 Hacker News 首页与 GitHub Trending：[图表与数据来源](#adoption-stars-and-npm-downloads)

> Context Mode 插件免费、本地运行，源码在 GitHub 上公开。**Context Mode Gateway** 是另一个托管服务，有独立账号与订阅。它把同样的思路从工具输出扩展到整段对话：Gateway Recall 让长会话可检索，Gateway Memory 让智能体跨会话、跨工具共享学到的内容。[了解 Gateway 的工作原理](https://contextmode.ai/docs/how-saving-works?utm_source=github&utm_medium=readme&utm_content=quote)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/hero-dark.png">
  <img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/hero-light.png" alt="Context Mode 插件：免费、本地运行、零遥测，插件把数据留在你的机器上。2026-11-01 基准测试：节省 99.4% 的输出字节数（36 条原始输出不低于 10 KB 的记录的中位数）。一次完整调试会话（g-session-total 行）：原始 281,261 B 变为上下文中的 3,266 B，约从 70K 降到 817 个 token（按每 token 4 B 估算）。压缩后恢复（e-long-session 行）：442,893 B 的对话记录变为 2,019 B 的状态块，约从 111K 降到 505 个 token（估算）。可在 10 款编码智能体上运行，提供 9 个 MCP 工具。">
</picture>

**目录：** [为什么需要它](#why) · [采用情况](#adoption-stars-and-npm-downloads) · [安装](#install) · [试一试](#try-it) · [使用场景](#use-cases) · [基准测试](#benchmarks) · [工作原理](#how-it-works) · [工具](#tools) · [安全与隐私](#security-and-privacy) · [Context Mode Gateway](#context-mode-gateway) · [许可证](#license) · [社区](#community)

<a id="why"></a>
## 为什么需要它

编码智能体会读取文件、运行命令、抓取网页，而每一个结果都会进入它的上下文窗口。
Context Mode 插件把这项工作放到本地沙箱中运行，把完整输出保存在你机器上的 SQLite 索引里，只把智能体请求的那部分交给它。

- **插件永久免费。** 以源码可得许可证发布，你在家里和工作中都可以免费使用。
- **在你的机器上运行。** hooks、沙箱和搜索都作为本地进程运行在智能体旁边。
- **插件把数据留在你的机器上。** 所有索引都在 `~/.context-mode` 下：每个项目一个 `context.db`。
- **零遥测。** 插件把所有使用数据留在你的机器上。[安全与隐私](#security-and-privacy)列出了它发起的每一次网络调用。
- **安装后可离线工作。** 沙箱运行、文件索引和搜索都使用本地 SQLite 和你自己的运行时。
- **代码模式（Code Mode）。** 智能体不读取数据本身，而是写一小段脚本，只有脚本打印的内容会进入上下文：见[工作原理第 5 步](#code-mode)。
- **回复很小。** 在 36 条原始输出不低于 10 KB 的基准记录上，插件回复的中位数体积比原始输出小 99.4%。

<a id="adoption-stars-and-npm-downloads"></a>
## 采用情况：Star 数与 npm 下载量

<table><tr>
<td width="50%"><a href="https://contextmode.ai/open-source/stats?utm_source=github&utm_medium=readme&utm_content=adoption#stars"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/star-history-dark.png"><img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/star-history-light.png" alt="折线图：自 2026-02-23 起 mksglu/context-mode 累计 GitHub Star 数，由每日任务重绘。"></picture></a></td>
<td width="50%"><a href="https://contextmode.ai/open-source/stats?utm_source=github&utm_medium=readme&utm_content=adoption#daily"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/npm-downloads-dark.png"><img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/npm-downloads-light.png" alt="面积图：context-mode 最近 90 天的每日 npm 下载量，由每日任务重绘。"></picture></a></td>
</tr></table>

打开[交互图表](https://contextmode.ai/open-source/stats?utm_source=github&utm_medium=readme&utm_content=adoption#daily)，把鼠标移到柱子上即可读取数值。页面上的标签页可以按天、周、月、年查看。Star 数据来自 GitHub GraphQL API（`starredAt`）；npm 下载量来自 `api.npmjs.org/downloads/range`。截至 2026-10-29 累计 68.3 万次 npm 下载（`stats.json` 保留每日副本）。两张图都由每日任务重绘。

- **Hacker News。** 2026-02-28，《MCP server that reduces Claude Code context consumption by 98%》登上首页，获得 570+ 点和 107 条评论（[讨论帖](https://news.ycombinator.com/item?id=47193064)）。
- **GitHub Trending。** 一个监测 GitHub Trending 的机器人记录了 2026-04-24 至 2026-10-17 期间该仓库上榜的 14 天（[uibm/trending-watcher](https://github.com/uibm/trending-watcher/issues?q=%22mksglu%2Fcontext-mode%22)）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/stargazers-dark.png">
  <img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/stargazers-light.png" alt="mksglu/context-mode 的 Star 用户在 GitHub 资料中填写的公司：Microsoft、Tencent、Alibaba、ByteDance、Google 等。">
</picture>

以下公司的工程师为项目点了 Star：每个名字都来自 2 个或以上 Star 用户资料中的 company 字段，数据于 2026-11-01 通过 GitHub GraphQL API 读取（[数据](https://github.com/mksglu/context-mode/blob/main/docs/assets/readme/data/stargazer-companies.json)）。

<a id="install"></a>
## 安装

选择你使用的智能体：[Claude Code](#install-claude-code) · [Codex](#install-codex) · [Gemini CLI](#install-gemini) · [Qwen Code](#install-qwen) · [Pi](#install-pi) · [OMP](#install-omp) · [OpenCode](#install-opencode) · [Copilot CLI](#install-copilot-cli) · [Kiro](#install-kiro) · [VS Code](#install-vscode) · [ZCode](#install-zcode)

展开对应区块，复制其中的安装命令。每个区块还包含更新、检查和卸载步骤，[安装指南](https://contextmode.ai/docs/engine/install?utm_source=github&utm_medium=readme&utm_content=install)会逐步说明。

插件要求 Node 24.15.0 或更高版本，见 [package.json](https://github.com/mksglu/context-mode/blob/main/package.json) 中的 engines 字段。在 Windows 上还需要 Git for Windows：shell 工具运行在 Git Bash 中，doctor 会检查它。
contextmode 以 npm 包和 `context-mode` 命令安装。
Claude Code、Codex、Gemini CLI 和 Qwen Code 从 GitHub 安装，各自的命令中写明了发布分支。

<details id="install-claude-code"><summary><b>Claude Code</b></summary>

```sh
claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode
```

```sh
# 更新
claude plugin update context-mode@context-mode
# 检查
claude plugin list
# 卸载
claude plugin marketplace remove context-mode
```

Hooks ✓（插件包） · MCP ✓ · Skills ✓

</details>
<details id="install-codex"><summary><b>Codex</b></summary>

```sh
codex plugin marketplace add mksglu/context-mode
codex plugin add context-mode@context-mode
# 一次性步骤：信任插件 hooks
npm i -g context-mode
context-mode setup --agents codex
```

```sh
# 更新
codex plugin marketplace upgrade context-mode
# 检查
codex mcp list
# 卸载
codex plugin remove context-mode@context-mode
```

Hooks ✓（hook 文件） · MCP ✓ · Skills ✓

</details>
<details id="install-gemini"><summary><b>Gemini CLI</b></summary>

```sh
gemini extensions install https://github.com/mksglu/context-mode
```

```sh
# 更新
gemini extensions update context-mode
# 检查
GEMINI_CLI_TRUST_WORKSPACE=true gemini mcp list
# 卸载
gemini extensions uninstall context-mode
```

Hooks ✓（插件包） · MCP ✓ · Skills ✓

</details>
<details id="install-qwen"><summary><b>Qwen Code</b></summary>

```sh
qwen extensions install https://github.com/mksglu/context-mode:context-mode
```

```sh
# 更新
qwen extensions update context-mode
# 检查
qwen extensions list
# 卸载
qwen extensions uninstall context-mode
```

Hooks ✓（插件包） · MCP ✓ · Skills ✓

</details>
<details id="install-pi"><summary><b>Pi</b></summary>

```sh
pi install npm:context-mode
```

```sh
# 更新
pi update --extensions
# 检查
pi list
# 卸载
pi remove npm:context-mode
```

Hooks ✓（插件自身的事件处理器） · MCP ✓（插件内置的 ctx 工具） · Skills ✓

</details>
<details id="install-omp"><summary><b>OMP</b></summary>

```sh
omp plugin install context-mode
```

```sh
# 更新
omp plugin upgrade context-mode
# 检查
omp plugin list
# 卸载
omp plugin uninstall context-mode
```

Hooks ✓（插件自身的事件处理器） · MCP ✓（插件内置的 ctx 工具） · Skills ✓

</details>
<details id="install-opencode"><summary><b>OpenCode</b></summary>

```sh
opencode plugin add context-mode
```

```sh
# 更新
opencode plugin update
# 检查
opencode mcp list --pure          # OpenCode 1.19
opencode mcp list --standalone    # OpenCode 2
# 卸载
opencode plugin remove context-mode
```

Hooks ✓（插件自身的事件处理器） · MCP ✓ · Skills ✓

</details>
<details id="install-copilot-cli"><summary><b>Copilot CLI</b></summary>

```sh
npm i -g context-mode
context-mode setup --agents copilot-cli
```

```sh
# 更新
context-mode upgrade
# 检查
context-mode doctor --agents copilot-cli
copilot mcp list
# 卸载
context-mode setup --remove --agents copilot-cli
```

Hooks ✓（hook 文件） · MCP ✓ · Skills ✓

</details>
<details id="install-kiro"><summary><b>Kiro</b></summary>

```sh
npm i -g context-mode
context-mode setup --agents kiro
```

```sh
# 更新
context-mode upgrade
# 检查
context-mode doctor --agents kiro
# 卸载
context-mode setup --remove --agents kiro
```

Hooks ✓（hook 文件） · MCP ✓ · Skills ✓

</details>
<details id="install-vscode"><summary><b>VS Code（Copilot）</b></summary>

```sh
npm i -g context-mode
context-mode setup --agents vscode
```

```sh
# 更新
context-mode upgrade
# 检查
context-mode doctor --agents vscode
# 卸载
context-mode setup --remove --agents vscode
```

Hooks ✓（hook 文件） · MCP ✓ · Skills ✓

</details>
<details id="install-zcode"><summary><b>ZCode</b></summary>

```sh
zcode plugins marketplace add mksglu/context-mode
zcode plugins install context-mode@context-mode
```

```sh
# 更新
zcode plugins update context-mode@context-mode
# 检查
zcode plugins list
# 卸载
zcode plugins uninstall context-mode@context-mode
```

Hooks ✓（hook 文件） · MCP ✓ · Skills ✓

</details>

npm 安装方式适用于所有智能体：

```sh
npm i -g context-mode
context-mode setup
```

setup 同时也是修复工具。它会显示计划、保存你之前的配置，然后执行计划；某一步提前结束时，它会恢复保存的配置。卸载：

```sh
context-mode setup --remove
npm rm -g context-mode
```

重启智能体，然后在其中运行 `/ctx-doctor`。每项检查都会打印 PASS 或修复命令，[Doctor 指南](https://contextmode.ai/docs/engine/doctor?utm_source=github&utm_medium=readme&utm_content=install-doctor)解释了每一项检查。

<details><summary><b>我们如何测试安装</b></summary>

每个智能体都能获得 hooks、MCP server 和插件 skills；上面每个区块的最后一行说明了方式。
hooks 通过三种方式之一到达各个智能体：在插件包内（Claude Code、Gemini CLI、Qwen Code）、在 hook 文件内（Codex、Copilot CLI、Kiro、VS Code、ZCode），或在智能体内部的插件中（OpenCode、Pi、OMP）。[Agents 指南](https://contextmode.ai/docs/engine/agents?utm_source=github&utm_medium=readme&utm_content=install-agents)展示了每个智能体运行的内容。
我们用每个智能体的真实二进制文件和插件 hook 跑过：Claude Code、Codex、Gemini CLI、Qwen Code、Pi、OpenCode、Copilot CLI 和 ZCode。每次运行都使用干净的临时 home 目录和本地测试模型，版本为 2.0.0-next.15。OMP 18.20.0 以同样方式配合 ADR-0026 运行，CI 在 Linux、macOS 和 Windows 上安装真实的 OMP。
对于 VS Code 和 Kiro，检查覆盖 hook 设置：VS Code 用文档中的载荷运行 hook 命令，kiro-cli 2.35.2 加载全部 6 个 hook 条目。
CI 在 Linux、macOS 和 Windows 上，用打包后的包为全部 11 个智能体运行 setup、doctor、一次 hook 和一次 MCP 握手。记录见：[HOOKS-FIRE.md](https://github.com/mksglu/context-mode/blob/main/docs/architecture/release/HOOKS-FIRE.md)。
每个智能体使用各自的安装命令，原因见 [ADR-0023](https://github.com/mksglu/context-mode/blob/main/docs/architecture/adr/ADR-0023-native-install.md)。

</details>

使用插件的第一个任务，逐步操作：[First session](https://contextmode.ai/docs/engine/first-session?utm_source=github&utm_medium=readme&utm_content=install-next)。或者现在就粘贴[试一试](#try-it)里的提示词。

<a id="try-it"></a>
## 试一试

安装后把下面任意一条提示词粘贴到你的智能体里。每条都曾在 Claude Code 2.1.312 中真实运行过一次，答案与源数据一致（[证据与复现步骤](https://github.com/mksglu/context-mode/blob/main/bench/evidence/try-it-2026-11-02/README.md)）。[基准测试](#benchmarks)中的 headline 数字取 5 次运行的中位数。其他智能体用同样的工具完成同样的工作：`ctx_execute`、`ctx_index` 和 `ctx_search`。
运行完提示词后，运行 stats skill，自己读报告（[查看节省量](#see-the-saving)）。
```text
在 https://react.dev/reference/react/useEffect 上，找出连接聊天服务器并做清理的示例，并列出依赖数组的规则。
```
hook 把 WebFetch 转到沙箱，智能体在页面中搜索示例和规则。原始 601,984 B，进入上下文 20,860 B，节省 96.5%（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。
```text
获取 https://jsonplaceholder.typicode.com/photos。哪张照片的标题最长（给出 id 和标题），有多少张照片的标题包含单词 "est"？
```
智能体在沙箱中对 5,000 条 JSON 记录运行代码，得到两个答案。原始 1,039,898 B，进入上下文 393 B，节省 99.96%（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。答案是两个简短事实，所以这是四个例子里的最佳情况。
```text
这是一份 Linux syslog 样本：https://raw.githubusercontent.com/logpai/loghub/master/Linux/Linux_2k.log。其中有多少次认证失败，哪 3 个远程主机造成的失败最多？
```
智能体在沙箱中统计一份 1,999 行 syslog 里的失败次数。原始 216,485 B，进入上下文 566 B，节省 99.7%（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。
```text
当前 Hacker News 首页前十条是什么？逐条给出标题、点数和域名。
```
hook 把 WebFetch 转到沙箱，智能体从页面里读取十条内容。原始 35,087 B，进入上下文 1,501 B，节省 95.7%（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。首页内容会变，所以原始大小每次运行都不同。

<a id="see-the-saving"></a>
### 查看节省量

在提示词之后立刻运行 stats skill。每个智能体的命令不同；skill 会调用 `ctx_stats` 并原样显示报告。

| 智能体 | 命令 |
|---|---|
| Claude Code | `/ctx-stats` |
| Codex | `$ctx-stats` |
| Copilot CLI | `/ctx-stats` |
| Gemini CLI | `调用 ctx_stats 并把报告显示给我。` |
| Kiro | `调用 ctx_stats 并把报告显示给我。` |
| OMP | `/skill:ctx-stats` |
| OpenCode | `调用 ctx_stats 并把报告显示给我。` |
| Pi | `/skill:ctx-stats` |
| Qwen Code | `调用 ctx_stats 并把报告显示给我。` |
| VS Code（Copilot） | `/ctx-stats` |
| ZCode | `调用 ctx_stats 并把报告显示给我。` |

上面那条 JSON 提示词作为一次 `ctx_execute` 调用运行后，一份真实报告的前几行：

```text
context-mode stats
────────────────────────────────────────────────────────────────────────────────

This session · 1 call · <1m active
  1015.5 KB became 3.7 KB: 1011.8 KB kept out (99.6%)
  Without context-mode |████████████████████████████████████████|  1015.5 KB
  With context-mode    |█░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░|     3.7 KB
  about 259K tokens kept out, 1.3 times a 200K window
```
2026-11-03 用 2.0.0-next.35 采集：临时 HOME 下通过 MCP 调用 `release-out/server.mjs`。

接下来是 [使用场景](#use-cases) 中 20 个真实工具的同样数字。

<a id="use-cases"></a>
## 使用场景

来自公共项目的真实工具输出，经过 Context Mode 处理。2026-11-01 基准测试，版本 2.0.0-next.23（commit 16a4bcc5），每项取 5 次运行的中位数。

| 你做的事 | 工具 | 原始 | 进入上下文 | 节省 |
|---|---|---:|---:|---:|
| [读取浏览器页面](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-devtools-mcp-snapshot) | Chrome DevTools MCP `take_snapshot`，[代码模式](#code-mode) | 136,514 B | 463 B | 99.7% |
| [列出 40 个 issue](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-gh-issue-list-vite) | GitHub CLI `gh issue list --json`，[代码模式](#code-mode) | 182,943 B | 850 B | 99.5% |
| [列出 25 个带检查的 PR](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-gh-pr-list-vite) | GitHub CLI `gh pr list --json`，[代码模式](#code-mode) | 195,471 B | 776 B | 99.6% |
| [查询库文档](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-context7-query-docs-vite) | Context7 `query-docs`，[代码模式](#code-mode) | 6,917 B | 473 B | 93.2% |
| [运行 1,106 个测试](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-vitest-run-vite) | Vitest `vitest run --reporter=verbose`，[代码模式](#code-mode) | 62,909 B | 429 B | 99.3% |
| [lint 一个源码目录](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-biome-lint-vite) | Biome `biome lint --reporter=json`，[代码模式](#code-mode) | 288,523 B | 577 B | 99.8% |
| [安装一个 workspace](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-pnpm-install-vite) | pnpm `pnpm install --frozen-lockfile`，[代码模式](#code-mode) | 14,988 B | 199 B | 98.7% |
| [安装包](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-npm-install-log) | npm `npm install --loglevel http`，[代码模式](#code-mode) | 37,761 B | 435 B | 98.8% |
| [读取容器日志](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-docker-logs-mongo) | Docker `docker logs`，[代码模式](#code-mode) | 60,374 B | 587 B | 99.0% |
| [规划 72 个资源](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-terraform-plan) | Terraform `terraform plan`，[代码模式](#code-mode) | 34,081 B | 166 B | 99.5% |
| [读取 300 条提交及文件统计](https://github.com/mksglu/context-mode/blob/main/bench/a-sandbox/README.md#a-git-log-stat-vite) | git `git log --stat`，[代码模式](#code-mode) | 164,385 B | 268 B | 99.8% |
| [读取一个 89 KB 的源文件](https://github.com/mksglu/context-mode/blob/main/bench/f-hook-redirect/README.md#f-read-vite-config) | Read，由 hook 送到 `ctx_execute` | 91,362 B | 375 B | 99.6% |
| [抓取一个 265 KB 的文档页面](https://github.com/mksglu/context-mode/blob/main/bench/f-hook-redirect/README.md#f-webfetch-vite-docs) | WebFetch，送到 `ctx_index` 和 `ctx_search` | 271,731 B | 439 B | 99.8% |
| [抓取一个 214 KB 的 API 响应](https://github.com/mksglu/context-mode/blob/main/bench/f-hook-redirect/README.md#f-bash-curl-post) | Bash 里的 curl，运行后被替换 | 219,175 B | 291 B | 99.9% |
| [在 Bash 里打印 187 KB 的 git log](https://github.com/mksglu/context-mode/blob/main/bench/f-hook-redirect/README.md#f-bash-dump-post) | Bash，输出在运行后被替换 | 191,120 B | 204 B | 99.9% |
| [通过宿主工具打印同样的 git log](https://github.com/mksglu/context-mode/blob/main/bench/d-externalize/README.md#d-real-git-log) | 超出上限的宿主工具输出，整体索引 | 191,120 B | 2,842 B | 98.5% |
| [通过宿主工具打印 214 KB 的 GitHub API 响应](https://github.com/mksglu/context-mode/blob/main/bench/d-externalize/README.md#d-real-github-json) | 超出上限的宿主工具输出，整体索引 | 219,175 B | 4,060 B | 98.1% |
| [读取一个 45 KB 的日志文件](https://github.com/mksglu/context-mode/blob/main/bench/f-hook-redirect/README.md#f-read-large-file) | Read，由 hook 送到 `ctx_execute` | 46,216 B | 371 B | 99.2% |
| [读取一个 60 KB 的源文件](https://github.com/mksglu/context-mode/blob/main/bench/f-hook-redirect/README.md#f-read-big-source) | Read，由 hook 送到 `ctx_execute` | 61,576 B | 374 B | 99.4% |
| [完整调试一整个会话：8 次输出，3 次搜索](https://github.com/mksglu/context-mode/blob/main/bench/g-overhead/README.md#g-session-total) | 所有 hooks 与工具 | 281,261 B | 3,266 B | 98.8% |

来源：[bench/results/2026-11-01-darwin-arm64.json](https://github.com/mksglu/context-mode/blob/main/bench/results/2026-11-01-darwin-arm64.json)，每行一条记录；[SOURCE.md](https://github.com/mksglu/context-mode/blob/main/bench/fixtures/data/SOURCE.md) 说明了每项输入的来源。
点击任务即可打开对应案例：命令、带 sha256 的输入文件，以及运行命令，你可以在自己的机器上跑同一行。

智能体只得到它请求的那部分。完整输出留在本地索引里，`ctx_search` 可以读回来。
带命令的行在[沙箱](https://contextmode.ai/docs/engine/sandbox?utm_source=github&utm_medium=readme&utm_content=usecases)中运行；智能体随后用[搜索](https://contextmode.ai/docs/engine/search?utm_source=github&utm_medium=readme&utm_content=usecases)找到其余内容。
Context7 那一行原始输出为 6,917 B，低于 headline 规则的 10 KB 门槛，所以 headline 没有把它算进去。

接下来在[基准测试](#benchmarks)里看这些字节是如何统计的。

<a id="benchmarks"></a>
## 基准测试

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/fig-saving-dark.png">
  <img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/fig-saving-light.png" alt="柱状图：原始输出不低于 10 KB 的各分类节省字节数中位数。沙箱 99.5%，批处理 93.1%，外部化 98.3%，hook 重定向 99.8%，会话总计 98.8%。下表另含检索，为 77.2%。">
</picture>

本 README 中每个 headline 数字的规则：只取原始输出不低于 10 KB 的行，每行取 5 次运行的中位数，用 `ctx_bytes` 对 `raw_bytes` 测量；一个分类取该分类各行的中位数；1 KB = 1,024 B。
符合条件的 36 行、下面六个分类：插件让输出字节数的中位数有 99.4% 没有进入上下文。基准测试于 2026-11-01 在 macOS arm64 上用 2.0.0-next.23 完成（commit 16a4bcc5 及文件中记录的本地改动）。

| 分类 | 运行内容 | 行数 | 节省中位数 |
|---|---|---:|---:|
| a. 沙箱 | 对文件或命令执行 `ctx_execute` | 19 | 99.5% |
| b. 检索 | 对本地索引执行 `ctx_search` | 3 | 77.2% |
| c. 批处理 | `ctx_batch`：运行多条命令，然后搜索 | 2 | 93.1% |
| d. 外部化 | 超出上限的宿主工具输出，整体索引 | 4 | 98.3% |
| f. hook 重定向 | 把大的 Read、curl 或 WebFetch 送到沙箱 | 7 | 99.8% |
| g. 会话总计 | 一次完整脚本化会话 | 1 | 98.8% |

搜索回复（分类 b）带有匹配文本，所以节省 77.2%。分类 e（长会话）见[更长的会话](#longer-sessions)。完整文件列出每一行，包括小体积的行：[2026-11-01-darwin-arm64.md](https://github.com/mksglu/context-mode/blob/main/bench/results/2026-11-01-darwin-arm64.md)。
用 `cd bench && node run.mjs` 复现。它只需要普通的 Node，且离线运行；[bench/README.md](https://github.com/mksglu/context-mode/blob/main/bench/README.md) 列出了每个场景及其选项。
方法、数据文件和复现步骤：[基准测试指南](https://contextmode.ai/docs/engine/benchmarks?utm_source=github&utm_medium=readme&utm_content=benchmarks)。

<a id="longer-sessions"></a>
### 更长的会话

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/fig-oss-dark.png">
  <img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/fig-oss-light.png" alt="会话在增长，上下文保持很小。PreToolUse hook 把工具调用送到 ctx_execute 或 ctx_index；完整输出进入 context.db，只返回很小的回复。压缩时快照保留状态，ctx_resume 和 ctx_search 把它读回来。">
</picture>

假设你花一整个下午调试一个很慢的测试。智能体读取文件、运行测试套件、抓取文档，每个结果都进入上下文窗口。窗口满了之后，宿主会压缩它，从此智能体只能看到一段简短摘要和你的下一条消息。

Context Mode 把每次大型工具调用的完整输出保存在你机器上的 `context.db` 里，只给智能体一个很小的回复。压缩时，一个不超过 2,048 B 的快照保留会话状态。压缩之后，智能体调用 `ctx_resume` 读回快照，并用 `ctx_search` 按关键词找到之前的任何输出。

基准测试中，一次包含 40 个工具输出和一次压缩的脚本化会话产生了 442,893 B 的对话记录，让智能体恢复状态的 `ctx_resume` 数据块为 2,019 B（基准文件中的 `e-long-session` 行；[打开案例](https://github.com/mksglu/context-mode/blob/main/bench/e-continuity/README.md#e-long-session)）。
同一基准中，一条 666,796 B 的大日志只有 3,380 B 进入上下文，完整日志留在索引里供 `ctx_search` 使用（`d-synth-1m` 行；[打开案例](https://github.com/mksglu/context-mode/blob/main/bench/d-externalize/README.md#d-synth-1m)）。
快照如何选择保留内容：[长会话指南](https://contextmode.ai/docs/engine/long-sessions?utm_source=github&utm_medium=readme&utm_content=longer-sessions)和 [ADR-0009](https://github.com/mksglu/context-mode/blob/main/docs/architecture/adr/0009-compaction-and-memory.md)。

<a id="speed"></a>
### 速度

5 次运行的中位数，2026-11-01 基准测试。

| 指标 | 结果 |
|---|---|
| 每个智能体的 hook 耗时（相对裸 `node` 启动） | 7.5 ms 到 12.3 ms |
| `ctx_search`，对 8 个已索引文件执行 20 次查询 | 中位数 1.62 ms，最大 6.70 ms |
| `ctx_index`，3 个真实文件，625,649 B | 每 MB 150 ms |

来源：[基准文件](https://github.com/mksglu/context-mode/blob/main/bench/results/2026-11-01-darwin-arm64.md)中的 `g-hook-kiro` 至 `g-hook-claude-code`、`g-search-latency` 和 `g-index-per-mb` 行，包含每个智能体和每次查询。[开销案例](https://github.com/mksglu/context-mode/blob/main/bench/g-overhead/README.md)展示了每一项的运行方式。

接下来在[工作原理](#how-it-works)中看一次工具调用内部发生了什么。

<a id="how-it-works"></a>
## 工作原理

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/fig-flow-dark.png">
  <img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/fig-flow-light.png" alt="一次工具调用的分步过程：智能体运行工具，PreToolUse hook 拒绝一次大的 Read 并指出应使用的 ctx_execute 调用，MCP server 在沙箱中运行它，SQLite FTS5 保存输出，压缩后返回一个不超过 2,048 B 的状态块。">
</picture>

一次工具调用，按时间顺序，从安装到 hook 出错。

1. **安装。** 每个智能体自己的安装命令都会把 MCP server、hooks 以及 `ctx-doctor`、`ctx-stats`、`ctx-upgrade` 这些 skills 加入该智能体的配置目录，例如 `~/.codex/skills/<name>/SKILL.md`。`context-mode setup` 会写入或修复原生命令遗漏的任何部分（[ADR-0023](https://github.com/mksglu/context-mode/blob/main/docs/architecture/adr/ADR-0023-native-install.md)）。
2. **会话开始。** `SessionStart` hook 打开项目数据库。如果这个会话之前运行过，智能体会收到一行提示，让它调用 `ctx_resume`（[dispatch.ts](https://github.com/mksglu/context-mode/blob/main/src/core/hooks/dispatch.ts)）。
3. **PreToolUse 检查。** 工具运行前，`PreToolUse` hook 按固定顺序检查调用：用户的拒绝列表、WebFetch、curl 和 wget、内联 HTTP 和构建命令，然后是超过 `OUTPUT_CAP`（16,384 B）的整文件 Read，以及 `cat`、`tail` 这类单文件 shell 转储。带行号的 Read 照常运行（[decide.ts](https://github.com/mksglu/context-mode/blob/main/src/core/policy/decide.ts)）。
4. **精确的调用。** 命中某条规则时，hook 会拦下该调用，并在回复中指出应当使用的确切 `ctx_*` 调用，例如带 `{"language":"shell","code":"<the command>","intent":"<what you need>"}` 的 `ctx_execute`。对于 WebFetch，回复会指定 `ctx_index`，然后是 `ctx_search`（[read-deny.ts](https://github.com/mksglu/context-mode/blob/main/src/core/policy/read-deny.ts)）。
5. **沙箱。** 这就是代码模式这一步：智能体的脚本在这里运行，只有它打印的内容会返回。`ctx_execute` 把脚本写到临时目录，并用项目目录中的参数列表启动运行时。超时为 `EXEC_TIMEOUT_MS`（600,000 ms，既是默认值也是最大值）；超时时会终止整个进程组（Windows 上为 `taskkill /F /T`）。子进程得到你的环境变量，但去掉 `NODE_OPTIONS` 之类的预加载变量；智能体得到脚本打印的内容，最多 `OUTPUT_CAP`（[execute.ts](https://github.com/mksglu/context-mode/blob/main/src/core/tools/execute.ts)）。
   <a id="code-mode"></a>**代码模式（Code Mode）。** 智能体把一小段脚本作为工具参数发送，脚本在沙箱中读取数据，只有它打印的内容进入上下文。以下是两次真实调用，格式与 Claude Code 终端中显示的一致：

   `ctx_execute` 处理 5,000 条 JSON 记录，来自使用 Context Mode 2.0.0-next.26 的 Try-it 运行中 Claude Code 2.1.312 的日志流（[04-api-json.json](https://github.com/mksglu/context-mode/blob/main/bench/evidence/try-it-2026-11-02/04-api-json.json)）。数据为 1,039,898 B；智能体得到 254 B。

   ```text
   ⏺ context-mode - ctx_execute (MCP)(language: "javascript", c…jsonplaceholder.typicode.com/photos\");
     if (!res.ok) throw new Error(\"HTTP \" + res.status);
     const photos = await res.json();
     let longest = null;
     for (const p of photos) {
       if (!longest || p.title.length > longest.title.length) longest = p;
     }
     const withEst = photos.filter(p => p.title.includes(\"est\")).length;
     const ties = photos.filter(p => p.title.length === longest.title.length).map(p => p.id);
     console.log(JSON.stringify({ total: photos.length, longest…nd count of titles containing \"est\"")
     ⎿  exit 0 · 239 B
        {
          "total": 5000,
          "longest": {
            "id": 653,
            "title": "temporibus commodi et fugit doloremque re…rit exercitationem necessitatibus aut",
            "length": 86
          },
          "longestTieIds": [
            653
          ],
          "titlesContainingEst": 892
        }
   ```

   `ctx_batch` 处理一份安装日志和一份很长的 git log，这是 2026-11-03 对 Context Mode 2.0.0-next.36 的 `release-out/server.mjs` 的一次真实 MCP 调用（[2026-11-03-ctx-batch.json](https://github.com/mksglu/context-mode/blob/main/bench/evidence/code-mode/2026-11-03-ctx-batch.json)）。命令打印了 228,881 B；智能体得到 8,667 B，也就是匹配它两个查询的部分，完整输出留在索引里。

   ```text
   ⏺ context-mode - ctx_batch (MCP)(commands: ["cat npm-install… queries: ["cache miss","feat commit"])
     ⎿  ## cache miss
        js.org/@esbuild%2fwin32-x64 282ms (cache miss)
        npm http fetch GET 200 https://registry.npmjs.org/@esbuild%2flinux-s390x 79ms (cache miss)
        npm http fetch GET 200 https://registry.npmjs.org/@esbuild%2fopenbsd-x64 101ms (cache miss)
        npm http fetch GET 200 https://registry.npmjs.org/@esbuild%2fwin32-arm64 99ms (cache miss)
        npm http fetch GET 200 https://registry.npmjs.org/@esbuild%2fdarwin-arm64 99ms (cache miss)
        … +95 lines (ctrl+o to expand)
   ```
6. **索引。** 完整输出以不超过 `MAX_CHUNK_BYTES`（4,096 B）的分块进入索引。Markdown 分块停留在同一个标题章节内，放得下的代码块保持完整。每个分块进入两张 SQLite FTS5 表：一张用 Porter 词干处理单词，另一张是 trigram 表，用于路径、名称和单词片段（[fts.ts](https://github.com/mksglu/context-mode/blob/main/src/core/store/fts.ts)）。

   `ctx_index` 对本仓库 `docs/how-it-works.md` 的一份副本执行，这是 2026-11-03 对 Context Mode 2.0.0-next.36 的 `release-out/server.mjs` 的一次真实 MCP 调用（[calls.json](https://github.com/mksglu/context-mode/blob/main/bench/evidence/terminal-calls-2026-11-03/calls.json)）。文件为 11,577 B；智能体得到 64 B。

   ```text
   ⏺ context-mode - ctx_index (MCP)(path: "how-it-works.md")
     ⎿  Indexed 1 source(s), 17 chunk(s) from s1. Label: how-it-works.md
   ```
7. **搜索。** `ctx_search` 用 BM25 对每张表排序，再用倒数排名融合合并两个列表：命中项得分为 1/(`RRF_K` + rank)，其中 `RRF_K` = 60。返回空列表前，它会尝试用已索引的词做拼写修正。搜索范围覆盖本会话、本工作树（默认）或整个项目，每个片段最多 `SNIPPET_MAX_BYTES`（800 B）（[search.ts](https://github.com/mksglu/context-mode/blob/main/src/core/tools/search.ts)）。

   同一次运行中，对该索引执行 `ctx_search`，所在项目还包含一份 `AGENTS.md`。一次搜索同时读取索引和所有智能体的记忆文件。智能体得到 1,268 B：一条内容命中、一条记忆命中，各自带有来源和标题。关于跨机器、跨智能体、跨会话共享的记忆，见 [Context Mode Gateway Memory](https://contextmode.ai/docs/memory?utm_source=github&utm_medium=readme&utm_content=search-memory)。

   ```text
   ⏺ context-mode - ctx_search (MCP)(queries: ["compaction state block"])
     ⎿  Query "compaction state block":
        how-it-works.md #14: ### Session continuity
        
        The hooks log each prompt, edit, command, tool error, i…e same rows always give the same bytes.
        memory AGENTS.md #0: # Agent rules
        … +10 lines (ctrl+o to expand)
   ```
8. **先运行，再替换。** 在先运行工具的宿主上，`PostToolUse` hook 检查结果。超过 `REPLACE_TRIGGER_BYTES`（4,096 B）的输出会整体进入索引，智能体得到最匹配的若干分块，以及一行用于查询其余内容的 `ctx_search` 提示（[dispatch.ts](https://github.com/mksglu/context-mode/blob/main/src/core/hooks/dispatch.ts)）。
9. **日志与压缩。** hooks 把每条提示、编辑、命令、工具错误和决策记入日志。压缩后，智能体会收到一个不超过 `STATE_BUDGET`（2,048 B）的状态块，其中每个过长的行都变成一个指向完整行的 `ctx_resume(seq)` 指针；一次 `ctx_resume` 的回复最多 `RESUME_CAP`（2,048 B）。下一条提示到来时，一个提示匹配块会通过 BM25 取回与之匹配的日志行（[ADR-0009](https://github.com/mksglu/context-mode/blob/main/docs/architecture/adr/0009-compaction-and-memory.md)）。

   同一次运行中，空参数的 `ctx_resume` 返回状态块：209 B。

   ```text
   ⏺ context-mode - ctx_resume (MCP)()
     ⎿  <context_mode_state session="mcp:85e67fa2-28ef-45eb-9d5b-a967129b74c0" upto="2">
        indexed how-it-works.md
        source s1: how-it-works.md (11536 B)
        more: ctx_search(queries:[], scope:"session")
        </context_mode_state>
   ```
10. **数据库。** 每个项目在 `~/.context-mode` 下有一个 `context.db`，使用 Node 内置的 `node:sqlite`。数据库运行在 WAL 模式，关闭时执行 PASSIVE checkpoint。新数据库先在临时名称下构建，再以一步原子操作移入目标位置；繁忙超时为 `DB_TIMEOUT_MS`（5,000 ms）（[db.ts](https://github.com/mksglu/context-mode/blob/main/src/core/store/db.ts)）。
11. **hook 出错。** hook 总是以 exit 0 结束。发生任何错误时，它给出宿主的放行回复，并向 `~/.context-mode/hook-errors.log` 写入一行日志，这样你的智能体可以继续工作。派生的 hook 超时为 `HOOK_TIMEOUT_MS`（5,000 ms）（[fallback.ts](https://github.com/mksglu/context-mode/blob/main/src/core/hooks/fallback.ts)）。

每个数字及其原因：[工作原理](https://github.com/mksglu/context-mode/blob/main/docs/how-it-works.md)。hook 遵循的规则：[ADR-0008](https://github.com/mksglu/context-mode/blob/main/docs/architecture/adr/0008-enforcement-rewrite-and-cap.md)。接下来是智能体调用的[工具](#tools)。

<a id="tools"></a>
## 工具

| 工具 | 作用 |
|---|---|
| `ctx_execute` | 在沙箱中运行代码或 shell 命令；返回它打印的内容 |
| `ctx_batch` | 运行多条命令，索引输出，并在一次调用中搜索 |
| `ctx_index` | 把文件、文本或 URL 索引进项目数据库 |
| `ctx_search` | 搜索本地索引；返回匹配的部分 |
| `ctx_resume` | 返回插件的本地状态块（最多 2,048 B），或按 `seq` 返回一整行 |
| `ctx_stats` | 显示有多少输出没有进入上下文 |
| `ctx_doctor` | 检查安装；每项检查打印 PASS 或修复命令 |
| `ctx_upgrade` | 安装、升级或卸载；替换旧的 contextmode 条目 |
| `ctx_purge` | 按会话、来源或项目删除已索引数据 |

以下是 2026-11-03 对 Context Mode 2.0.0-next.36 同一次真实运行的三次调用（[calls.json](https://github.com/mksglu/context-mode/blob/main/bench/evidence/terminal-calls-2026-11-03/calls.json)）。

`ctx_stats`：智能体得到 3,097 B，第一行是摘要。

```text
⏺ context-mode - ctx_stats (MCP)()
  ⎿  ctx_stats: 82.5% kept out all-time, 82.5% this session.
     … +59 lines (ctrl+o to expand)
```

执行 `context-mode setup --agents claude-code` 之后的 `ctx_doctor`：862 B，每项检查一行。

```text
⏺ context-mode - ctx_doctor (MCP)()
  ⎿  Environment: context-mode 2.0.0-next.36 (8facf27), agent claude-code 0 (client r20-live)
     Environment: darwin-arm64, Node v26.8.1, shell /bin/zsh
     | Check | Status | Detail | Fix |
     |---|---|---|---|
     | D1 version | PASS | 2.0.0-next.36 (8facf27): ahead of next on npm (2.0.0-next.34) |  |
     | D2 node | PASS | ok |  |
     … +11 lines (ctrl+o to expand)
```

`ctx_purge` 删除一个来源：66 B。

```text
⏺ context-mode - ctx_purge (MCP)(source: "how-it-works.md")
  ⎿  ctx_purge: deleted 18 rows (scope: source). This cannot be undone.
```

完整参考：[工具文档](https://contextmode.ai/docs/engine/tools?utm_source=github&utm_medium=readme&utm_content=tools)。

智能体中的命令：`/ctx-stats` 显示 `ctx_stats` 的结果，`/ctx-doctor` 运行 `ctx_doctor`（提交缺陷报告时请附上它的报告），`/ctx-upgrade` 运行 `ctx_upgrade`，然后运行 `ctx_doctor`。

<a id="security-and-privacy"></a>
## 安全与隐私

- 插件把所有数据留在你的机器上，每个项目在 `~/.context-mode` 下有一个数据库，`ctx_purge` 可以按会话、来源或项目删除。请阅读[安全指南](https://contextmode.ai/docs/engine/security?utm_source=github&utm_medium=readme&utm_content=security)。
- 插件零遥测：使用数据、事件和崩溃报告都留在你的机器上。它只为四类调用使用网络，每一次都由你或你的智能体发起：

| 调用 | 时机 | 文件 |
|---|---|---|
| 为 `ctx_index` 抓取 URL | 你的智能体请求某个页面。抓取会阻止私有地址和链路本地地址，检查主机名指向的每个地址，连接它检查过的地址，并在每次重定向时再次检查。 | [fetch.ts](https://github.com/mksglu/context-mode/blob/main/src/core/sandbox/fetch.ts) |
| 一次 npm dist-tags 读取，失败时用 `git ls-remote` 读取发布标签兜底 | 你运行 `context-mode doctor` 检查新版本 | [doctor-env.ts](https://github.com/mksglu/context-mode/blob/main/src/core/ops/doctor-env.ts) |
| `npm i -g context-mode`，或 `gh issue create` | 你运行 `context-mode upgrade`，或你按键发送调试报告 | [commands.ts](https://github.com/mksglu/context-mode/blob/main/src/cli/commands.ts) |
| 智能体自己的安装命令，npm 或 git | 你安装或更新 | 你的智能体 |

- [tests/0008-enforcement.test.mjs](https://github.com/mksglu/context-mode/blob/main/tests/0008-enforcement.test.mjs) 中的守卫测试 D-PRIVACY-NET-1 会扫描源码中的 HTTP 客户端、socket、DNS 查询、git 网络调用以及 gh 或 npm 派生进程。它会标记每一个新增的调用点，从而让这张表保持准确。
- doctor 和调试报告会在打印前按结构去除密钥。

`ctx_execute` 中的代码以你的用户身份在你的宿主上运行，可以访问你的文件、网络和环境（预加载变量除外），所以请保持智能体自身的权限提示开启。这里的“沙箱”是指输出留在沙箱中、不进入上下文。

智能体的 Bash 拒绝和询问规则同样适用于 `ctx_execute` 和 `ctx_batch`：对每条 shell 命令都适用，对写在其他语言代码任意位置的命令、以及内联解释器代码（如 python -c，例如 os.system('git push')）中的命令也适用。它们匹配的是智能体发送的代码文本。代码在运行时通过拼接或解码字符串构造出来的命令不在这段文本内，而哪些文件能被代码打开由你的操作系统决定。
当一个 Claude Code 设置文件解析失败时，其他文件的规则仍然生效，`ctx_doctor` 会指出该文件。
插件存了什么、存在哪里、如何删除：[隐私说明](https://contextmode.ai/docs/engine/privacy?utm_source=github&utm_medium=readme&utm_content=privacy)。

<a id="context-mode-gateway"></a>
## Context Mode Gateway

插件处理工具输出，在你的机器上运行，本身已经完整。Context Mode Gateway 是另一个托管服务，有独立账号与订阅。它作用于每一次请求，覆盖你所有的智能体。它共有 11 项功能，完整列表：上下文节省、Recall、Memory、Skills、搜索、会话恢复、Active Context、Instructions、Protect、提示词缓存，以及 Live 与分析。
当你希望在每次请求上都获得节省、跨会话和跨智能体的记忆，或团队的成本报告时，再加 Gateway。对于一台机器上的一个项目，插件就够用了。两者可以一起使用：[Gateway 指南](https://contextmode.ai/docs/engine/gateway?utm_source=github&utm_medium=readme&utm_content=gateway)。
Gateway 的 Recall、搜索和会话恢复运行在 Gateway 服务器上，跨会话、跨智能体。插件的 `ctx_search` 和 `ctx_resume` 读取的是某个项目本地的 `context.db`。
启用 Gateway 后，你的请求会经过它的服务器；插件仍然把自己的数据留在你的机器上。

| 产品 | 运行位置 | 范围 | 计费 |
|---|---|---|---|
| Context Mode 插件 | 在你的机器上 | 单个项目，本地 `context.db` | 免费 |
| Context Mode Gateway | 托管服务 | 所有会话和智能体 | 订阅制，与插件分开 |

用一条命令配置 Gateway：

```sh
npx @context-mode/cli
```

`npx @context-mode/cli` 会让你登录 Gateway 账号（该账号有独立订阅），并为每个智能体写入一处配置改动。
支持的应用：Claude Code、Claude Desktop、Codex、Codex Desktop、T3 Code、OpenCode 和 Pi。Gateway CLI 根据其 npm engines 字段要求 Node 20.12 或更高版本。

<a href="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/live.mp4"><img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/live.webp" width="100%" alt="Gateway Live 会话画面：本次会话节省的钱、每次请求挡掉的字节数、保留和发送的历史记录，以及每条请求及其成本和节省量的信息流"></a>

**Live。** 一次正在进行的会话：本次会话节省的钱、每次请求挡掉的字节数、保留和发送的历史记录，以及每条请求及其成本和节省量的信息流。点击图片查看完整视频。

文档：[节省是如何发生的](https://contextmode.ai/docs/how-saving-works?utm_source=github&utm_medium=readme&utm_content=live)

<table>
<tr><td width="50%"><a href="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/overview.webp"><img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/overview-1200.webp" alt="Gateway 总览：30 天内的省钱金额、AI 支出、提示词缓存折扣和每次请求成本"></a><br><b>总览。</b>一屏查看你的支出以及 Gateway 每天帮你省下的钱。<br>文档：<a href="https://contextmode.ai/docs/how-saving-works?utm_source=github&utm_medium=readme&utm_content=overview">节省是如何发生的</a></td><td width="50%"><a href="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/analytics.webp"><img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/analytics-1200.webp" alt="Gateway 分析：随时间变化的省钱金额，按来源拆分"></a><br><b>分析。</b>每笔节省来自哪里：隐藏的工具、归档的旧结果、留在归档里的大输出，以及被裁剪的上下文。<br>文档：<a href="https://contextmode.ai/docs/how-saving-works?utm_source=github&utm_medium=readme&utm_content=analytics">节省是如何发生的</a></td></tr>
<tr><td width="50%"><a href="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/spend.webp"><img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/spend-1200.webp" alt="Gateway 支出：按模型划分的每日支出、每次请求成本和缓存命中率"></a><br><b>支出。</b>每日及每个模型的支出、每次请求成本和缓存命中率，帮助你规划预算。<br>文档：<a href="https://contextmode.ai/docs/prompt-caching?utm_source=github&utm_medium=readme&utm_content=spend">提示词缓存</a></td><td width="50%"><a href="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/memory.webp"><img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/memory-top-1200.webp" alt="Gateway Memory：Recall 节省的钱和每天的搜索次数"></a><br><b>Memory。</b>事实和决策跨会话、跨智能体保留。画面显示 Recall 省下的钱，以及有多少次搜索找到了答案。<br>文档：<a href="https://contextmode.ai/docs/memory?utm_source=github&utm_medium=readme&utm_content=memory">Memory</a></td></tr>
<tr><td width="50%"><a href="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/skills.webp"><img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/skills-1200.webp" alt="Gateway Skills：从 GitHub 导入以及已安装 skill 列表"></a><br><b>Skills。</b>添加一次 skill，所有客户端都会在需要时使用它。可以从 GitHub 导入 skills，并查看已安装的 skills。<br>文档：<a href="https://contextmode.ai/docs/skills?utm_source=github&utm_medium=readme&utm_content=skills">Skills</a></td><td width="50%"><a href="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/protect.webp"><img src="https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/gateway/protect-1200.webp" alt="Gateway Protect：一条阻止 terraform destroy 的新命令规则"></a><br><b>Protect。</b>在每条 shell 命令运行前检查的规则。这里是一条阻止 <code>terraform destroy</code> 的规则。<br>文档：<a href="https://contextmode.ai/docs/protect?utm_source=github&utm_medium=readme&utm_content=protect">Protect</a></td></tr>
</table>

这些画面中的数字来自作者本人账号 30 天的数据（2026-10-03 至 2026-11-01），所以应理解为一个账号的使用情况。点击图片查看完整尺寸。

开启 Gateway 后可以尝试的三条提示词。每条下面的那行说明了它展示的功能。
```text
把这个项目从 Jest 迁移到 Vitest。转换每个测试文件，修好配置，每批之后运行测试套件，并告诉我还剩什么。
```
Memory 会在漫长的任务中保留计划和文件清单。
```text
接着我们昨天在 Jest 到 Vitest 迁移上停下的地方继续。哪些做完了，哪些还没做，哪个测试之前是失败的？
```
Recall 会在全新会话里带回昨天的工作。
```text
周二我们选了哪个日期库，为什么否决了另外两个？
```
搜索会在过去的会话里找到答案。

<details>
<summary>Gateway 功能，来自 contextmode.ai/docs</summary>

来源：[contextmode.ai/docs](https://contextmode.ai/docs/how-saving-works?utm_source=github&utm_medium=readme&utm_content=features)：

| 功能 | 作用 | 你会得到 | 详情 |
|---|---|---|---|
| 上下文节省（Context Saving） | 折叠旧工具输出，把数据处理变成代码运行（代码模式），精简工具 schema，放置缓存标记 | 超过 2,048 B 的工具输出变成一个简短指针，完整副本被归档 | 在工具调用多的会话里节省最多 |
| Recall | 模型看到近期工作和较旧工作的索引；智能体到归档中搜索其余内容 | Gateway、Claude Code、Opus 5.5、200K 上下文窗口，2026-10-04：每次会话平均成本从 $4.8627 降到 $3.0353（美元降低 37.6%，见下方 `ab.json`） | 成本在 Claude Code 中使用 Claude Opus 5.5 测量 |
| Memory | 每条事实保留两个时间：它何时为真，以及 Gateway 何时得知 | 同一账号下的 Claude Code 和 Codex 共享一个存储，已端到端测试 | 记忆块进入新会话的第一个请求 |
| Skills | Gateway 上为你账号准备的 skill 目录；它会加载与你的消息匹配的 skill | 需要某个 skill 的那条消息上，匹配的 skill 会被加载 | 可从 GitHub 导入 skill；加载后的 skill 完整加入提示词 |
| 搜索 | 搜索经过 Gateway 的提示词、命令和工具输出，可在控制台使用，也可作为智能体工具使用 | 从控制台或你的智能体里找到任何过去的提示词、命令或工具输出 | 控制台搜索每个工具结果的前 4,000 个字符 |
| 会话恢复（Session resume） | 一条命令把对话重建为原生 Claude Code 或 Codex 会话 | 在 Claude Code 或 Codex 中继续对话 | 恢复文本、工具名称和摘要；命令有效期 15 分钟 |
| Active Context | 设置一个会话线程在最早部分移入归档前携带多少内容：200K、500K 或 1M token | 按线程选择窗口大小 | 比保留部分更早的图片会变成一个简短文本备注 |
| Instructions | 一段不超过 4,096 字符的文本，告诉每个智能体如何回答你 | 首次请求之后从提供商缓存读取 | 设定智能体给你写内容的方式 |
| Protect | 工具调用防火墙：按行为检查 shell 命令、文件读写、网页抓取和工具服务器调用 | 每次调用运行前都检查 | 读取调用本身，所以对于脚本文件和运行时构造的路径，请保持智能体的沙箱开启；需主动启用 |
| 提示词缓存 | 让请求对缓存友好：在提示词固定部分放置缓存标记，并缓存抓取的页面 | 包含在上面测得的成本中 | 最多使用 4 个缓存标记，即提供商上限 |
| Live 与分析 | 展示每次请求以及 Gateway 为其省下的内容，实时并随时间累积 | 实时并跨时间查看每次请求及其节省量 | 覆盖所有经过 Gateway 的请求 |

</details>

仅 Gateway 有：它与单独使用 Claude Code 的成本对比，Claude Opus 5.5，按标价计算的每次会话平均美元成本。插件的数字见[基准测试](#benchmarks)。

- 六个短任务（2026-09-29）：176 个会话合并后美元成本降低 24.5%（每个任务 21% 到 29%）。[v3-opus55-short.json](https://contextmode.ai/benchmarks/data/v3-opus55-short.json?utm_source=github&utm_medium=readme&utm_content=bench)
- Claude Code 长会话，200K 窗口（2026-10-03/04）：每次会话平均成本从 $4.8627 降到 $3.0353（美元降低 37.6%，3 组成对的平均值）。[ab.json](https://contextmode.ai/benchmarks/recall/200k-r2/ab.json?utm_source=github&utm_medium=readme&utm_content=bench)
- 每次运行前我们都修正了规则：[contextmode.ai/docs/benchmarks](https://contextmode.ai/docs/benchmarks?utm_source=github&utm_medium=readme&utm_content=bench)。

Gateway 会把请求路由到 Anthropic 和 OpenAI。你的请求在发往模型的途中会经过 Gateway 的服务器。它会保留会话的可检索记录，供 Recall 和搜索使用，并在读回归档输出时遮蔽密钥和电子邮件地址。隐私页面见 [contextmode.ai/privacy](https://contextmode.ai/privacy?utm_source=github&utm_medium=readme&utm_content=privacy)。
在 Protect 旁边，请保持智能体自身的沙箱开启。

<a id="license"></a>
## 许可证

Elastic License 2.0（ELv2，见 `LICENSE` 文件），一种源码可得许可证。你可以免费使用、复制、修改和分享代码，也可以在工作中使用。
该许可证为许可方保留三种用途：

1. 以托管服务或管理服务的方式向他人提供该软件，并让其获得该软件的大部分功能。
2. 迁移、修改、关闭或绕过许可证密钥功能，或移除、隐藏许可证密钥所保护的内容。
3. 修改、移除或隐藏许可方的许可证、版权或其他声明。

我们选择 ELv2，是为了让源码对所有人保持开放，同时让托管服务留在项目手里。

<a id="community"></a>
## 社区

请带上完整的 `/ctx-doctor` 报告，到 [Discord](https://discord.gg/DCN9jUgN5v) 报告缺陷，也欢迎在那里提出想法。维护者亲自编写每一项改动；[CONTRIBUTING.md](https://github.com/mksglu/context-mode/blob/main/CONTRIBUTING.md) 说明了智能体如何提交 issue。

**视频。** [Better Stack 谈 Context Mode](https://www.youtube.com/watch?v=QUHrntlfPo4)。欢迎你自己制作视频并分享到 [Discord](https://discord.gg/DCN9jUgN5v)；播放量超过 1 万的视频我们会收录到这里。
