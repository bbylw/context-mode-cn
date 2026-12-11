import { ENGINE_BADGE } from './shared';
import type { DocPage } from './types';

export const enginePages5: DocPage[] = [
  {
    slug: 'engine-security',
    group: 'Engine 插件',
    title: '安全：你的权限说了算',
    desc: '代码以你的身份在你的项目里跑；你的 deny 规则最先执行，setup 先备份再写入，失败即回滚。',
    body: `
# 安全：你的权限说了算

一句话：\`ctx_execute\` 的代码以你的身份运行，权限和你一样；你的智能体仍在每次调用前先问你。代码跑在你的项目里，hooks 先读你的 deny 规则，只有打印的内容进模型。

${ENGINE_BADGE}

## 先想清楚：谁在跑代码

代码从 \`ctx_execute\` 来，以你的用户身份、在你的项目目录运行，带你的文件与网络。这不是额外的沙箱隔离——插件隔离的是上下文，不是权限。因此你的智能体自身权限提示必须保持开启。

## 智能体仍先问你，和以前一样

每次工具调用照常过智能体的权限层：提示、allow/deny 名单、自身的 sandbox。插件不绕过其中任何一层。

## hook 先读你的 deny 规则

Claude Code 上，PreToolUse hook 在转发或索引前先读你的 deny 规则（依次：项目 \`.claude/settings.local.json\`、项目 \`.claude/settings.json\`、用户 \`settings.json\`），并作用于 Bash 与 Read。策略文件读取出错时，设置 \`CONTEXT_MODE_REQUIRE_SECURITY=1\` 可改为拒绝。

## URL 抓取只到公共地址

\`ctx_index\` 抓 URL 时拦截私有与链路本地地址，每次重定向再检查一遍。代码里 \`fetch\` 是你智能体代码自己的行为，受你权限层约束。

## setup 先备份，再动手

- setup 把它碰过的每个文件在 \`~/.context-mode/backups\` 留一份备份；
- 它只写计划里的文件；
- 某智能体的检查以错误结束时，它回滚该智能体；
- 它不动 \`CLAUDE.md\`、\`AGENTS.md\` 等你的指令文件；
- doctor 与调试报告打印前按结构抹除密钥。

上游实测：2026-10-23 在七款智能体上连跑两次 setup，第二次改动零文件。

## 你将得到什么

主控权在你手里：智能体每次调用先问你，你的 deny 规则最先生效，代码以你的身份在你的项目里跑。插件只多做一件事——输出留在你机器上，模型读短回复。
`,
  },
  {
    slug: 'engine-benchmarks',
    group: 'Engine 插件',
    title: '基准测试（可复现）',
    desc: '逐工具输出的原始 vs 进入上下文体积表、复现命令与口径说明：字节、token 估算与美元的边界。',
    body: `
# 基准测试（可复现）

「节省 99%」这类说法，要能自己跑出来验证。这一页给出方法、每条工具输出的原始体积与进入上下文体积、以及在你机器上重跑的命令与原始文件。

${ENGINE_BADGE}

## 一条命令在你机器上重跑

基准套件是纯 Node：零网络调用、零 API key、零模型调用。它按需构建插件包、用独立进程跑已构建的 MCP server 与 hooks，每次运行用全新临时 home 与项目目录。

1. 取源码：\`git clone https://github.com/mksglu/context-mode\`
2. 在仓库根目录装构建工具：\`npm install --no-package-lock\`
3. 跑套件（默认每场景 3 次；\`--runs 5\` 与我们的表格一致）：

\`\`\`sh
cd bench && node run.mjs --runs 5
\`\`\`

跑某一组或某一场景，传其名即可，例如 \`node run.mjs a-sandbox\`。每次写入 \`results/<日期>-<系统>-<架构>.md\`（每组一张表）与同名 \`.json\`（原始样本、中位数、min/max、Node 版本、插件 commit 与每个输入的 sha256）。每张表行链向场景、命令与输入哈希。

## 「节省」是什么意思

节省 = 1 −（模型看到的字节 / 原始输出本应进上下文的字节）。套件数的是字节，字节逐次可复现；毫秒随机器变，读区间。

- 每场景 **5 次运行中位数**（附 [min–max]）；
- **token** 为字节 / 4 的估算；
- 输入为带来源与日期的真实捕获；生成输入会标注 "synthetic" 并用固定种子；
- 我们的机器：Apple M1 Pro、32 GB、Node 26.8.1。

## 逐工具输出：原始 vs 进入上下文

每行是一条真实工具输出。数字来自 2026-11-01 插件基准，5 次运行中位数：

| 工具输出 | 原始 | 进入上下文 | 节省 |
| --- | ---: | ---: | ---: |
| JSON 格式 lint 报告 | 281.8 KB | 0.6 KB | 99.8% |
| 265 KB 网页的 WebFetch | 265.4 KB | 0.4 KB | 99.8% |
| 提交历史 300 条 | 160.5 KB | 0.3 KB | 99.8% |
| GitHub 拉取请求（含检查）25 项 | 190.9 KB | 0.8 KB | 99.6% |
| GitHub issue 40 项 | 178.7 KB | 0.8 KB | 99.6% |
| 浏览器快照 | 133.3 KB | 0.5 KB | 99.6% |
| 89 KB 源文件 Read | 89.2 KB | 0.4 KB | 99.6% |
| 计划输出 72 资源 | 33.3 KB | 0.2 KB | 99.4% |
| 测试运行 1,106 个测试 | 61.4 KB | 0.4 KB | 99.3% |
| Docker 日志 mongo:8.0 | 59.0 KB | 0.6 KB | 99.0% |
| 工作区安装日志 | 14.6 KB | 0.2 KB | 98.6% |
| 库文档 | 6.8 KB | 0.5 KB | 92.6% |

> [!NOTE]
> 字节口径：每工具输出。36 条原始输出不低于 10 KB 的记录，其回复中位数比原始小 99.4%（README 口径）；2026-10-31 基准中 ≥10 KB 输出留在上下文之外的中位数为 98.8%。两组口径并列呈现，避免混读。

两行能看到 hooks 在工作：89 KB 源文件 Read 从 89.2 KB 变 0.4 KB，265 KB 网页 WebFetch 从 265.4 KB 变 0.4 KB——hook 把两次调用都送进沙箱与索引。

## 会话、搜索与速度（2026-10-31，5 次中位数）

| 测的环节 | 结果 | 做法 |
| --- | --- | --- |
| 完整调试会话 | 274.7 KB 原始 → 3.4 KB 进上下文 | 8 个输出经 hooks，再加 3 次后续搜索 |
| 压缩后恢复 | 2.0 KB 的 \`ctx_resume\` 回复（会话原文 432.5 KB） | 40 个固定种子合成输出后压缩 |
| 每次工具调用 hook 耗时 | 7.3–14.6 ms（10 个适配器） | hook 进程耗时减裸 \`node\` 启动 |
| \`ctx_search\` | 中位数 1.7 ms | 20 次查询、8 个已索引文件 |
| \`ctx_index\` | 约 155 ms/MB | 3 个真实文件共 0.6 MB |

## 节省随输出大小增长

回复有一个小而固定的体积，所以原始越大、节省占比越高：281.8 KB lint 报告进模型 0.6 KB；6.8 KB 库文档变 0.5 KB（92.6%）。

## 与我们的数字比对

把你新生成的 \`results/*.md\` 与本页原始文件并排：字节列应与 ours 一致（输入与哈希固定）；毫秒列随硬件，读区间。\`results/*.json\` 留每个样本，可算任意其它统计。

## 边界

本页只数你机器上的字节与毫秒。按美元计的每次会话成本属于 Gateway，口径不同，见[Gateway 基准](/docs/gateway-benchmarks)。

> [!TIP]
> 直接对智能体说：「克隆 https://github.com/mksglu/context-mode，跑 \`cd bench && node run.mjs --runs 5\`，和本页表格对比。」
`,
  },
  {
    slug: 'engine-vs-gateway',
    group: 'Engine 插件',
    title: 'Engine 与 Gateway 如何配合',
    desc: '一个想法、两种作用域：本地插件处理工具输出，托管网关处理整段对话，并排对照与选型建议。',
    body: `
# Engine 与 Gateway 如何配合

同一个想法，两种作用域。这一页说清各自在哪里跑、处理什么、数据住在哪，以及什么时候你需要两个都开。

${ENGINE_BADGE}

## 什么时候网关有帮助

当单个智能体里的工具输出已由 Engine 处理，而你还想省整段对话——长会话反复带旧轮次、多智能体各记各的、成本与每次请求不可见——网关在这些地方接手。

## 并排对照

| 问题 | Context Mode Engine | Context Mode Gateway |
| --- | --- | --- |
| 跑在哪 | 你的机器：智能体内部的 hooks、MCP server 与 SQLite 索引 | 托管在 Cloudflare，智能体与模型 API 之间 |
| 处理什么 | 你安装的智能体里的工具输出 | 你连接的每个智能体的整段对话 |
| 请求流向 | 智能体直达模型 API，和以前一样 | 每次模型请求先经网关服务器，再去 Anthropic / OpenAI |
| 数据存哪 | 全部在 \`~/.context-mode\`，每项目一个 \`context.db\` | 你账号在 Cloudflare 的存储：旧轮次与全量工具输出进归档（保留 30/90/365 天或永久，默认 90 天）；搜索用每块前 6,000 字符与每次工具调用输入；Memory 事实每账号一份。存前遮蔽密钥与邮箱；Memory 提取另把每回合前 4,000 字符送 Cloudflare Workers AI 上的 Llama 3.3 70B |
| 怎么拿 | 免费，ELv2，用智能体命令安装 | 可选托管服务，用账号连接，与插件并行 |

## 一起用

两者并行工作：各智能体里保持 Engine 安装——它免费、本地，继续处理工具输出。若再加网关，它处理智能体发往模型的请求。各做各的一部分。

安装 Engine 用每款智能体自己的命令，见[安装](/docs/engine-install)。

## 选型建议

- 只想让大输出不进上下文、数据不出本机：只用 Engine。
- 长会话总丢细节、多个智能体/机器要共享记忆、要按请求看成本：加 Gateway。
- 成本敏感团队：先 Engine（零成本），再按[网关基准](/docs/gateway-benchmarks)在自己工作负载上验证。

## 你将得到什么

只开 Engine：智能体读短回复，字节不出本机。加上 Gateway：同一思路抵达整段对话，覆盖你连接的每个智能体。先 Engine，长会话或多智能体有需要时再加 Gateway。
`,
  },
];
