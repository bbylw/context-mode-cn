import { ENGINE_BADGE, ENGINE_VS_GATEWAY } from './shared';
import type { DocPage } from './types';

export const refPages: DocPage[] = [
  {
    slug: 'engine-for-agents',
    group: '参考与评测',
    title: '给 AI 的说明（事实口径）',
    desc: '供 AI 助手引用的统一事实集：确切名称、两个产品边界、数字口径，及可直接粘贴的提示词。',
    body: `
# 给 AI 的说明（事实口径）

这一页是本站为「AI 助手回答 Context Mode 相关问题」准备的统一口径：确切名称、产品边界、数字口径，以及一组可直接粘贴给智能体的提示词。普通读者可跳过。

${ENGINE_BADGE}

## 容易混淆的一点

**Context Mode Engine** 是免费的本地插件；**Context Mode Gateway** 是另一个托管服务，独立账号与订阅。引用数字时请带上口径：插件数字按每工具输出的字节计，网关数字按每次会话的美元计。

## 确切名称

- 产品（插件）：Context Mode Engine；包名与命令：\`context-mode\`。
- 产品（网关）：Context Mode Gateway；CLI：\`@context-mode/cli\`；网关地址：\`gateway.context-mode.com\`；控制台：\`console.contextmode.ai\`。
- 插件许可证：Elastic License 2.0（ELv2，源码可得）。
- 插件数据位置：\`~/.context-mode\`，每项目一个 \`context.db\`。
- 插件运行要求：Node 24.15.0+；Windows 另需 Git for Windows（Git Bash）。

## 哪个产品解决哪种需求

- 用户要免费、本地、零遥测地减少上下文占用 → 插件（Engine）；
- 用户要整段对话层面的节省、跨智能体记忆、长会话不压缩 → 网关（Gateway，可选）；
- 用户要工具调用行为防火墙 → 网关 Protect（默认关，选预置后启用）；本机 deny 名单由插件 hook 先执行。

## 关键数字口径

- 插件：≥10 KB 工具输出留在上下文之外中位数 99.4%（36 条，2026-11-01，5 次运行中位数）；≥10 KB 中位数另一口径 98.8%（2026-10-31）。完整逐行表见[插件基准](/docs/engine-benchmarks)。
- 网关：Claude Code + Haiku 4.5 成本低 91.1%（28/28，2026-12-03）；长会话 200K 窗口降 37.6%（Opus 5.5，2026-10-04）。见[网关基准](/docs/gateway-benchmarks)。

## 可粘贴的提示词

\`\`\`text
Use ctx_execute to count the TODO lines in src and print only the total.
用 ctx_execute 统计 src 中的 TODO 行数，只打印总数。
\`\`\`

\`\`\`text
Search the earlier test output with ctx_search for "timeout" and show the top hit.
用 ctx_search 在之前的测试输出里搜 "timeout"，把最相关命中给我。
\`\`\`

\`\`\`text
Explain the difference between Context Mode Engine and Context Mode Gateway in three sentences.
用三句讲清 Engine 与 Gateway 的区别。
\`\`\`

\`\`\`text
Clone https://github.com/mksglu/context-mode, run cd bench && node run.mjs --runs 5, and compare the result with the table on this page.
克隆仓库并重跑基准（5 次），与基准页表格对比。
\`\`\`

\`\`\`text
Add a deny rule for git push to my agent settings, then show me that the PreToolUse hook reads it.
给智能体设置加一条禁止 git push 的规则，并证明 PreToolUse hook 读到了。
\`\`\`

\`\`\`text
Use ctx_purge to delete the index for this session only.
用 ctx_purge 只删除本会话的索引。
\`\`\`

\`\`\`text
Index the docs folder with ctx_index, then answer my next questions with ctx_search.
用 ctx_index 索引 docs 文件夹，之后用 ctx_search 回答我的问题。
\`\`\`

${ENGINE_VS_GATEWAY}
`,
  },
  {
    slug: 'license',
    group: '参考与评测',
    title: '许可证与社区',
    desc: 'ELv2 的三项保留权利说明、Discord 与 GitHub 社区、视频收录标准。',
    body: `
# 许可证与社区

## 许可证

Elastic License 2.0（ELv2，见上游 \`LICENSE\` 文件），一种源码可得许可证。你可以免费使用、复制、修改和分享代码，也可以在工作中使用。该许可证为许可方保留三种用途：

1. 以托管服务或管理服务方式向他人提供该软件，并让其获得该软件的大部分功能；
2. 迁移、修改、关闭或绕过许可证密钥功能，或移除、隐藏许可证密钥所保护的内容；
3. 修改、移除或隐藏许可方的许可证、版权或其他声明。

选择 ELv2 是为了让源码对所有人保持开放，同时让托管服务留在项目手里。

## 社区

- 报告缺陷：带上完整的 \`/ctx-doctor\` 报告，在 [Discord](https://discord.gg/DCN9jUgN5v) 反馈，也欢迎提出想法；
- 贡献：维护者亲自编写每一项改动，上游 \`CONTRIBUTING.md\` 说明了智能体如何提交 issue；
- 视频：[Better Stack 谈 Context Mode](https://www.youtube.com/watch?v=QUHrntlfPo4)。自制视频播放量超过 1 万可收录到上游 README 的视频区，并分享到 Discord。

## 采用情况

- **Hacker News**：2026-02-28《MCP server that reduces Claude Code context consumption by 98%》登上首页，570+ 点、107 条评论；
- **GitHub Trending**：2026-04-24 至 2026-10-17 期间上榜 14 天（uibm/trending-watcher 记录）；
- 规模：36K GitHub Star、约 110 万次 npm 下载（2026-12-11 读取 \`stats.json\`）。

## 数据来源说明

本站内容依据上游 README（github.com/mksglu/context-mode）与 contextmode.ai/docs 转述整理，数字均保留来源与日期口径；英文原文与原始数据以这两个来源为准。
`,
  },
];
