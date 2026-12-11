import type { DocPage } from './types';

export const gatewayPages4: DocPage[] = [
  {
    slug: 'gateway-benchmarks',
    group: 'Gateway 网关',
    title: '网关基准测试',
    desc: '五款智能体、七个任务、配对运行：每款成本降幅与通过率，及可复现的评测方法。',
    body: `
# 网关基准测试

网关的数字按美元量：每个任务在「直连」与「经网关」两臂各跑数次，数通过率与成本。六个短任务 176 个会话合并降 24.5%；七任务平台评测 2026-12-03 完成，280 次运行里 278 次双臂都通过，主结论是成本。

> [!NOTE]
> 本页数字与插件基准口径不同：插件数每工具输出的字节（见[插件基准](/docs/engine-benchmarks)），网关数每次会话的美元。对比时请勿混读。

## 七个任务平台评测（2026-12-03）

按智能体与模型分列（成本降幅；回退值是标价计算，现金口径以 API 计费为准，Claude 套餐口径为标价价值）：

| 智能体 · 模型 | 任务通过 | 成本变化 |
| --- | --- | --- |
| Claude Code · Claude Haiku 4.5 | 28/28 双臂通过 | **低 91.1%**，28/28 更便宜 |
| Codex · GPT-6.2 Sol（默认 effort） | 28/28 | **低 62.6%** |
| Pi · Claude Haiku 4.5 | 28/28 | **低 74.5%** |
| OpenCode · Claude Haiku 4.5 | 27/28 通过（网关臂） | **低 78.4%** |
| T3 Code · GPT-6.2 Sol（默认 effort） | 28/28 | **低 50.4%** |

五款智能体 140 次运行中 137 次成本更低。七个任务分别为：测试修复循环（minitest）、npm test 短循环、代码搜索（150 文件 grep）、单行编辑、仓库历史问答（320 提交 git log）、单个大 JSON、大文档脚本处理。Claude Code + Haiku 4.5 分项：90.5% / 90.5% / 95.1% / 91.0% / 88.9% / 92.2%。

## 六个短任务（2026-09-29）

176 个会话合并后美元成本降低 **24.5%**（每个短任务 21%–29%）。问题短、工具调用少时可省有限，24.5% 是短任务的诚实下限。

## 长会话（2026-10-03/04）

Claude Code 长会话、200K 窗口、Claude Opus 5.5、标价计费：每次会话平均成本从 $4.8627 降到 $3.0353，**降 37.6%**（3 组配对均值）。直连触发 3 次压缩，经网关从未压缩。这是 Recall 的功劳：见[Recall](/docs/gateway-recall)。

## CI 任务（2026-12-04）

四个 CI 任务（Sonnet 5.5 与 Opus 5.5）：每次运行成本低 **37%–48%**，附 95% 区间与证据链接。接法见[无头 CI](/docs/gateway-ci)。

## tau3-banking（探索性）

确认轮（2026-11-01）与早期探索轮另有记录，口径与主评测不同，不并入上表；细节见上游评测页。

## 方法

- 配对运行：同一任务、同一检查（测试/Grep 答案核验），两臂只差是否经网关；
- 成本按标价计算（含网关自身工具、Memory、Skills 的 token，都计入）；
- 每次运行前修正规则并预注册，保证可比；
- 证据文件逐次公开（平台 JSON、长会话 A/B JSON、CI 表格）。

## 自己验证

- 插件侧：一条命令本地重跑，见[插件基准](/docs/engine-benchmarks)；
- 网关侧：免费额度 10,000 次/月足够自测，先接一个应用在自己任务上量一周；
- 无头场景：两行环境变量接入，见[无头 CI](/docs/gateway-ci)。

## 上游来源

- 平台评测：https://contextmode.ai/benchmarks/platforms （逐任务 JSON 在同页链接）；
- 长会话 A/B：https://contextmode.ai/benchmarks/recall/200k-r2/ab.json ；
- 方法学与原始文件以 contextmode.ai/benchmarks 为准，本站为文档化整理。
`,
  },
  {
    slug: 'gateway-ci',
    group: 'Gateway 网关',
    title: '无头 CI：两行接入',
    desc: '给 CI 里的智能体两行环境变量即可走网关：每次运行成本低 37%–48%。',
    body: `
# 无头 CI：两行接入

在 PR、CI 失败排查、issue 处理、发版流程里跑智能体（无头模式），接入网关只需两行环境变量；也可以用一条命令把它们写进 workflow。

## 两行环境变量

\`\`\`sh
ANTHROPIC_BASE_URL=https://gateway.context-mode.com
ANTHROPIC_CUSTOM_HEADERS=...
\`\`\`

\`npx @context-mode/cli ci init\` 把这两行写进你的 workflow 文件。密钥行由已登录的终端生成（CLI key），写进 CI 的 secrets，不要进仓库明文。

## 客户端

Claude Code 无头（\`claude -p\`）、Claude Agent SDK、Codex、OpenCode、Pi——各自按 base URL 连接。

## 节省多少

四个 CI 任务（Sonnet 5.5 与 Opus 5.5，2026-12-04）：每次运行成本低 **37%–48%**，每项附 95% 区间与证据链接，见[网关基准](/docs/gateway-benchmarks)。

## 运作方式

与交互场景相同：折叠旧工具输出、精简 schema、缓存友好布局、页面缓存。CI 里一次性任务的轮次少，折叠占比决定节省幅度——日志越长、步数越多，省得越多。

## 前置与限制

- 需要 CI 密钥（由已登录终端生成）；
- GitHub 不会把 secrets 给 fork 的 PR，任务自动跳过——与 GitHub 的保护行为一致；
- 本地调试时同样两行可迁移，把 CI 验证过的配置一把搬到本地。

## 建议

- CI 任务统一走一条 workflow 模板：装智能体 → \`ci init\` 写入两行 → 跑任务 → 归档结论；
- 失败排查类任务尤其受益：长日志先折叠，智能体在归档里检索细节。
`,
  },
  {
    slug: 'gateway-cli',
    group: 'Gateway 网关',
    title: '网关 CLI 参考',
    desc: '七个命令：连接、登录、设置、状态、诊断、登出、断开——各自的参数与承诺。',
    body: `
# 网关 CLI 参考

npm 包 \`@context-mode/cli\`（\`npx @context-mode/cli\` 运行）提供七个命令：connect（连接）、login（登录）、setup（设置）、status（状态）、doctor（诊断）、logout（登出）、disconnect（断开）。需要 Node 20.12+，只编辑它认识的应用的配置文件。

## 运行方式

\`\`\`sh
npx @context-mode/cli            # 无命令：连接（登录 + 选应用 + 写配置 + 测试）
npx @context-mode/cli login      # 登录
npx @context-mode/cli setup --agent codex   # 只设置某款应用
npx @context-mode/cli status     # 看状态
npx @context-mode/cli doctor     # 诊断
npx @context-mode/cli logout     # 登出
npx @context-mode/cli disconnect # 断开网关
\`\`\`

## 四个客户端应用与写入文件

| 应用 | 写入 | 备注 |
| --- | --- | --- |
| Claude Code | \`~/.claude/settings.json\` | 用你的 Claude 登录/订阅/API Key；写后重启 |
| Claude Desktop | 开发者配置中的 contextmode 条目 | 需完全退出（Cmd+Q）再打开，Code 与 Cowork 走网关 |
| Codex | \`~/.codex/config.toml\` | 只认 Codex 自己的登录（ChatGPT 或 \`codex login --with-api-key\` 存的 Key）；仅在 shell 导出的 \`OPENAI_API_KEY\` 不发送 |
| Codex Desktop | 同上 \`~/.codex/config.toml\` | 需完全退出再打开 |
| T3 Code | Claude 与 Codex 两份配置 | 用你已装的 Claude Code/Codex 与其登录；Providers 里 CODEX_HOME 保持 \`~/.codex\`、Shadow home 留空 |
| OpenCode | \`~/.config/opencode/opencode.json\` | 需要你自己的 Anthropic API Key（\`opencode auth login\` 或 \`ANTHROPIC_API_KEY\`）；Claude 订阅走不通；文件不写 Key |
| Pi | \`~/.pi/agent/models.json\` | 在 Pi 内用 \`/login\` 或设 \`ANTHROPIC_API_KEY\` / \`OPENAI_API_KEY\`；订阅同样走不通 |

## setup 的承诺

- 只改它认识的应用的配置文件，逐个备份旧文件；
- 写前登录检查：无登录则引导浏览器登录 Anthropic Key、Claude Code 登录或 Codex 登录（三者居一）；
- 每款写后发一条测试请求，逐行打印，最后给控制台地址；
- \`disconnect\` 移除网关配置（保留你的其他设置与凭证）。

## status 与 doctor

- \`status\`：当前登录账号、各应用连接状态与用量摘要；
- \`doctor\`：逐项检查 Node 版本、登录、各应用配置、连通性，失败给出修复命令。

## 退出路径

- 仅退出登录：\`logout\`；
- 完全断开网关：\`disconnect\`（恢复配置到接入前备份，并移除网关条目）。
`,
  },
  {
    slug: 'gateway-landscape',
    group: 'Gateway 网关',
    title: '选型地图：同类工具对比',
    desc: '对比 LLM 网关、token 优化器、智能体防火墙、沙箱、记忆层与原生能力的边界，附选择清单。',
    body: `
# 选型地图：同类工具对比

这一页是一份带日期的对比（源页面读取于 2026-09-29/30，工具会变；「未文档化」指在所读页面中未找到）。Context Mode 的位置：本地插件加可选托管网关，两产品分工见[配合说明](/docs/engine-vs-gateway)。

## 何时选 Context Mode

- 想大幅降低编程智能体的每次运行成本（长日志、长会话多）；
- 想一款插件覆盖 11 款智能体、零遥测、数据只留本机；
- 需要跨会话记忆、长会话不压缩、工具调用防火墙；
- 团队想要统一用量视图与配额。

## 四个问题问每个工具

1. 它跑在哪：本机、私有云还是托管？
2. 它处理什么：工具输出、整段对话还是两者？
3. 数据留在哪、留多久、能否删？
4. 数字口径是什么：字节、token、美元？在什么任务上测的？

## 类别对比

### LLM 网关

位置在请求路径上、按供应商路由与计费。差异：Context Mode 网关在此之上折叠输出、归档旧轮次（Recall）、记忆（Memory）与 Protect 检查；选纯路由/故障切换/多供应商负载均衡时，专用 LLM 网关更专精。

### Token / 上下文优化器

多做压缩、裁剪、摘要。差异：插件路线是「输出进本机索引 + 代码模式只回答案」，不靠摘要丢细节；网关路线是「首次折叠 + 归档可检索」。需要原文逐字可回时，这两条路线更稳。

### 智能体防火墙 / 守卫

多拦截危险调用。差异：Protect 按 22 种能力维度检查、98 包装词/33 载体覆盖，且默认关闭、预置可选；需要策略即服务（policy-as-service）或细粒度审计时看这一类。

### 沙箱

隔离运行环境防代码逃逸。与插件的本地沙箱定位不同：插件沙箱以你身份跑代码、隔离的是上下文；重隔离需求请选专用沙箱并与插件并行（两者不冲突）。

### 记忆层

跨会话事实存储。差异：双时钟时态存储（何时为真 / 何时得知）加信任层级，官方评测中旧值残留 0/24；见[Memory](/docs/gateway-memory)。

### 可观测性

看每次请求与成本。网关控制台 Live 与分析页覆盖经过网关的请求；要覆盖所有供应商直连流量，需另选全量观测。

### 原生客户端能力

自动压缩、原生恢复、会话管理由各客户端提供，免费且原生。差异：网关侧的 Recall / 恢复覆盖多客户端与换机场景；原生恢复读全文件细节更多。取舍见[会话恢复](/docs/gateway-session-resume)与[活跃上下文](/docs/gateway-active-context)。

### Skills 生态

本地 skill 文件；网关的 Skills 目录按账号共享、从 GitHub 导入、按消息命中自动加载，见[Skills](/docs/gateway-skills)。

## 选型清单

- 想省钱且要可复现：先插件（零成本），要整段对话级再加网关；
- 数据合规：插件路线数据不出本机；网关路线数据上云（有保留期与遮蔽）；
- 团队治理：需要 Memory 共享、Protect 团队规则、用量池时，网关 Standard；
- 极端隔离：专用沙箱 + 插件并行，Protect 作为行为层补充。

> [!IMPORTANT]
> 本页为要点转述。逐工具细节、引用与各家文档链接以英文原页「Context Mode vs LLM gateways, token optimizers and agent firewalls」(contextmode.ai/docs/landscape) 为准。
`,
  },
];
