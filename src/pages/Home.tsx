import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Cloud,
  Gauge,
  HardDrive,
  Layers,
  Lock,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import {
  Button,
  CompressionBar,
  CopyButton,
  Eyebrow,
  Panel,
  Reveal,
  SectionHead,
} from '../components/ui';
import { AGENTS } from '../content/shared';
import { navigate } from '../lib/router';
import { useRevealOnMount } from '../lib/useInView';

const AGENT_NAMES = AGENTS.map((a) => a.name);

const FEATURES: { icon: LucideIcon; title: string; desc: string; path: string }[] = [
  {
    icon: Terminal,
    title: '代码模式',
    desc: '智能体写一小段脚本读数据，只有打印的内容进上下文——读原文还是写代码，99% 体积留沙箱。',
    path: 'docs/engine-sandbox',
  },
  {
    icon: HardDrive,
    title: '本地索引',
    desc: '大输出切块进入本机 SQLite 索引（FTS5），每项目一个 context.db，随时一次搜索找回来。',
    path: 'docs/engine-search',
  },
  {
    icon: Lock,
    title: '零遥测',
    desc: '所有数据留在 ~/.context-mode，零使用数据、零模型调用；四个网络入口点全部公开列明。',
    path: 'docs/engine-privacy',
  },
  {
    icon: Sparkles,
    title: '压缩不丢线索',
    desc: '会话日志加至多 2,048 B 状态块，压缩后一回合接上任务，细节按 seq 一次取回。',
    path: 'docs/engine-long-sessions',
  },
  {
    icon: ShieldCheck,
    title: '你的规则先行',
    desc: 'PreToolUse 先读你的 deny 名单再转发；权限层不绕过，代码以你的身份在你的项目里跑。',
    path: 'docs/engine-security',
  },
  {
    icon: Gauge,
    title: '毫秒级诊断',
    desc: 'doctor 从 D1 到 D11 逐项 PASS 或给修复命令；setup 先备份再写入，失败即回滚。',
    path: 'docs/engine-doctor',
  },
];

const GATEWAY_FEATURES: { icon: LucideIcon; title: string; desc: string; path: string }[] = [
  {
    icon: MessagesSquare,
    title: 'Recall 长会话',
    desc: '近期窗口加旧工作索引，其余进归档——长会话零压缩，成本降 37.6%，记忆题 38/40。',
    path: 'docs/gateway-recall',
  },
  {
    icon: Layers,
    title: 'Memory 双时钟',
    desc: '每个事实两个时钟：何时为真、何时得知。旧值残留 0/24（对照组 23/24）。',
    path: 'docs/gateway-memory',
  },
  {
    icon: ShieldCheck,
    title: 'Protect 防火墙',
    desc: '按行为检查命令、文件、站点与工具服务器，覆盖 22 维能力；默认关闭，你说开才拦。',
    path: 'docs/gateway-protect',
  },
  {
    icon: BarChart3,
    title: '按请求看成本',
    desc: '控制台逐请求显示 token、成本与节省；长任务直接成本降 91.1%（28/28 更便宜）。',
    path: 'docs/gateway-benchmarks',
  },
];

const STATS: { value: string; label: string; sub: string }[] = [
  { value: '99.4%', label: '≥10 KB 输出留在上下文之外的中位数', sub: '36 条记录 · 2026-11-01' },
  { value: '281 KB → 3.3 KB', label: '一次完整调试会话', sub: '约 70K → 817 token' },
  { value: '11 款', label: '编码智能体原生支持', sub: 'Claude Code 等全部覆盖' },
  { value: '36K / 1.1M', label: 'GitHub Star / npm 下载', sub: '2026-12-11 读取 stats.json' },
];

const STEPS = [
  { t: '智能体调用', d: 'Bash 运行 npm test，输出 61.4 KB。' },
  { t: 'PreToolUse', d: '先读你的 deny 规则，再转发沙箱。' },
  { t: '沙箱运行', d: '本机以你的身份跑完，拿到 61.4 KB。' },
  { t: '索引落盘', d: '完整输出切块进 context.db（FTS5）。' },
  { t: '短回复', d: '智能体只读 0.4 KB：摘要 + 搜索提示。' },
];

const BENCH_ROWS: [string, string, string, string][] = [
  ['JSON lint 报告', '281.8 KB', '0.6 KB', '99.8%'],
  ['265 KB 网页 WebFetch', '265.4 KB', '0.4 KB', '99.8%'],
  ['8.9 万字源文件 Read', '89.2 KB', '0.4 KB', '99.6%'],
  ['测试运行 1,106 个测试', '61.4 KB', '0.4 KB', '99.3%'],
  ['库文档（小输出）', '6.8 KB', '0.5 KB', '92.6%'],
];

export function Home() {
  useRevealOnMount();

  return (
    <div className="overflow-x-clip">
      {/* ================= HERO ================= */}
      <section className="top-light relative overflow-hidden border-b border-line">
        <div className="blueprint absolute inset-0" aria-hidden="true" />
        <div className="wrap relative grid gap-14 pt-24 pb-14 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-center lg:pt-32 lg:pb-16">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow>免费 · 本地 · 零遥测</Eyebrow>
                <span className="rounded-[2px] border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint">
                  v2.0
                </span>
              </div>
              <h1 className="mt-6 text-[clamp(2.7rem,6.4vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-text">
                让上下文
                <br />
                <span className="text-mint">只留答案</span>
              </h1>
              <p className="mt-6 max-w-[46ch] text-[14.5px] leading-7 text-dim">
                Context Mode
                是免费、本地运行的编码智能体插件：工具输出不进上下文窗口，完整数据留在你机器上的
                SQLite 索引里；智能体写代码读数据，只拿回打印的那几行。
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                <Button variant="primary" onClick={() => navigate('docs/engine-install')}>
                  立即安装插件 <ArrowRight size={14} />
                </Button>
                <Button onClick={() => navigate('benchmarks')}>
                  <BarChart3 size={14} className="text-mint" />
                  看真实基准
                </Button>
              </div>

              <div className="mt-8 flex max-w-[400px] items-center justify-between gap-3 rounded-[4px] border border-line bg-ink px-3 py-2">
                <code className="truncate font-mono text-[12px] text-dim">
                  npm i -g context-mode
                </code>
                <CopyButton text="npm i -g context-mode" />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10.5px] text-faint">
                <span className="flex items-center gap-1.5">
                  <Check size={11} className="text-mint" /> Node 24.15+
                </span>
                <span className="flex items-center gap-1.5">
                  <Check size={11} className="text-mint" /> 离线可搜索
                </span>
                <span className="flex items-center gap-1.5">
                  <Check size={11} className="text-mint" /> ELv2 源码可得
                </span>
              </div>
            </Reveal>
          </div>

          {/* terminal demo */}
          <Reveal delay={120}>
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-6 rounded-full bg-mint/[0.045] blur-3xl"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[6px] border border-line bg-[#08090b] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                  <span className="font-mono text-[10.5px] tracking-[0.1em] text-faint uppercase">
                    agent / ctx_execute
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] text-mint">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint" /> LIVE
                  </span>
                </div>

                <div className="px-4 py-4 font-mono text-[11.5px] leading-6">
                  <div className="text-cyan-glow">⏺ ctx_execute · javascript</div>
                  <div className="mt-1 text-dim">
                    <span className="text-[#6b7280]">const</span> photos ={' '}
                    <span className="text-[#6b7280]">await</span> (
                    <span className="text-[#6b7280]">await</span> fetch(
                    <span className="text-mint-soft">"/photos"</span>)).json();
                  </div>
                  <div className="text-dim">
                    <span className="text-[#6b7280]">let</span> longest ={' '}
                    <span className="text-[#6b7280]">null</span>;
                  </div>
                  <div className="text-dim">
                    <span className="text-[#6b7280]">for</span> (
                    <span className="text-[#6b7280]">const</span> p{' '}
                    <span className="text-[#6b7280]">of</span> photos) {'{ … }'}
                  </div>
                  <div className="text-dim">
                    console.log(JSON.stringify({'{'} total, longest {'}'}))
                    <span className="animate-blink ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-mint" />
                  </div>
                </div>

                <div className="border-t border-line bg-mint/[0.025] px-4 py-3.5 font-mono text-[11.5px] leading-6">
                  <div className="text-mint">⎿ exit 0 · 239 B</div>
                  <div className="mt-1 text-[#cfd0d6]">
                    {'{ "total": 5000,'}
                    <br />
                    &nbsp;&nbsp;"longest": {'{ "id": 653, "length": 86 }'},
                    <br />
                    &nbsp;&nbsp;"titlesContainingEst": 892 {'}'}
                  </div>
                </div>

                <div className="border-t border-line px-4 py-4">
                  <CompressionBar raw="1,039,898 B" ctx="393 B" saved="99.96%" label="本次调用" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= STATS + AGENTS ================= */}
      <section className="border-b border-line">
        <div className="wrap">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`py-7 ${i % 2 === 1 ? 'border-l border-line pl-5' : ''} ${
                  i > 1 ? 'border-t border-line lg:border-t-0' : ''
                } ${i === 2 ? 'lg:border-l lg:border-line lg:pl-6' : ''} ${
                  i === 3 ? 'lg:border-l lg:pl-6' : ''
                } ${i === 1 ? 'lg:pl-6' : ''}`}
              >
                <div className="font-mono text-[16px] leading-tight font-medium tracking-[-0.03em] whitespace-nowrap text-text tabular sm:text-[19px] lg:text-[20px]">
                  {s.value}
                </div>
                <div className="mt-2 min-h-10 text-[12.5px] leading-5 text-dim">{s.label}</div>
                <div className="mt-1 font-mono text-[10px] text-faint tabular">{s.sub}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line py-5">
            <span className="font-mono text-[10.5px] tracking-[0.12em] text-faint uppercase">
              11 款智能体
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
              {AGENT_NAMES.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => navigate('agents')}
                  className="text-[12px] text-dim transition-colors hover:text-mint"
                >
                  {name}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => navigate('agents')}
              className="ml-auto inline-flex items-center gap-1 font-mono text-[10.5px] text-mint transition-colors hover:text-mint-soft"
            >
              查看适配 <ArrowRight size={11} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="wrap py-20">
        <SectionHead
          index="02"
          eyebrow="工作原理"
          title="一次调用，五步旅程"
          desc="以跑测试为例：你的规则最先，大输出进本机索引，chat 只拿短回复。"
          action={
            <Button size="sm" onClick={() => navigate('docs/how-it-works-overview')}>
              深入工作原理 <ArrowUpRight size={13} />
            </Button>
          }
        />

        <div className="mt-10 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <div key={s.t} className="bg-ink p-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-faint">
                <span>STEP 0{i + 1}</span>
                <span
                  className={`h-1 w-1 rounded-full ${i === 0 ? 'bg-mint' : 'bg-line-hover'}`}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-4 text-[13.5px] font-semibold text-text">{s.t}</h3>
              <p className="mt-1.5 text-[12.5px] leading-6 text-dim">{s.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-5 max-w-[70ch] text-[12.5px] leading-6 text-faint">
          测试运行这一行在基准里是{' '}
          <strong className="font-medium text-text">61.4 KB → 0.4 KB</strong>
          （5 次运行中位数）。hook 出错时永远放行，智能体照常工作；你的权限层一层不少。
        </p>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="border-y border-line bg-ink-2">
        <div className="wrap py-20">
          <SectionHead
            index="03"
            eyebrow="插件能力 · Engine"
            title="为智能体减负的六件事"
            desc="全部在本机运行：沙箱、索引、零遥测、抗压缩、规则优先、毫秒诊断。"
            action={
              <Button size="sm" onClick={() => navigate('docs/engine-tools')}>
                九个工具参考 <ArrowUpRight size={13} />
              </Button>
            }
          />

          <div className="mt-9 grid gap-x-12 md:grid-cols-2">
            {FEATURES.map((f, i) => (
              <button
                key={f.title}
                type="button"
                onClick={() => navigate(f.path)}
                className="group flex items-start gap-4 border-t border-line py-5 text-left"
              >
                <span className="mt-0.5 font-mono text-[10.5px] text-faint">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <f.icon size={17} className="mt-0.5 shrink-0 text-mint" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-semibold text-text transition-colors group-hover:text-mint">
                    {f.title}
                  </span>
                  <span className="mt-1.5 block text-[12.5px] leading-6 text-dim">{f.desc}</span>
                </span>
                <ArrowUpRight
                  size={14}
                  className="mt-1 shrink-0 text-faint opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INSTALL ================= */}
      <section className="wrap py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <Eyebrow index="04">安装</Eyebrow>
            <h2 className="mt-4 text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.025em] sm:text-[2rem]">
              每款智能体，
              <br />
              用自己的命令
            </h2>
            <p className="mt-4 max-w-[50ch] text-[13.5px] leading-7 text-dim">
              Claude Code 用插件市场命令，Pi 用{' '}
              <code className="rounded-[3px] bg-white/5 px-1 py-0.5 font-mono text-[12px] text-mint-soft">
                pi install
              </code>
              ，其余通用 npm + setup。重启后运行{' '}
              <code className="rounded-[3px] bg-white/5 px-1 py-0.5 font-mono text-[12px] text-mint-soft">
                /ctx-doctor
              </code>
              ，每项检查打印 PASS 或修复命令。
            </p>

            <ul className="mt-7 space-y-3 border-t border-line pt-6">
              {[
                'setup 同时是修复工具：先备份、再执行，失败自动回滚',
                'CI 在三平台为全部 11 款验证 setup / doctor / hook / MCP 握手',
                '智能体页可切换查看每款的安装、检查、更新与卸载命令',
              ].map((t) => (
                <li key={t} className="flex gap-2.5 text-[12.5px] leading-6 text-dim">
                  <Check size={14} className="mt-1 shrink-0 text-mint" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <Button variant="primary" onClick={() => navigate('docs/engine-install')}>
                全部安装命令 <ArrowRight size={14} />
              </Button>
              <Button onClick={() => navigate('agents')}>智能体总览</Button>
            </div>
          </div>

          <div>
            <CodeBlock
              label="claude-code · install"
              code={`# Claude Code
claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode

# 检查（在智能体内）
/ctx-doctor

# 通用 npm（所有智能体）
npm i -g context-mode
context-mode setup`}
            />
            <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-[4px] border border-line bg-line">
              {[
                { k: '数据位置', v: '~/.context-mode' },
                { k: '遥测', v: '零' },
                { k: '许可证', v: 'ELv2' },
              ].map((x) => (
                <div key={x.k} className="bg-ink px-3.5 py-3">
                  <div className="font-mono text-[9.5px] tracking-[0.1em] text-faint uppercase">
                    {x.k}
                  </div>
                  <div className="mt-1 truncate font-mono text-[11.5px] text-text">{x.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= GATEWAY ================= */}
      <section className="border-y border-line bg-ink-2">
        <div className="wrap py-20">
          <SectionHead
            index="05"
            eyebrow="可选服务 · Gateway"
            title="同一个想法，扩展到整段对话"
            desc="网关是独立的托管服务，有账号与订阅：Recall、Memory、Protect、Skills 与逐请求成本视图。插件始终免费且本地。"
            action={
              <Button size="sm" onClick={() => navigate('docs/gateway-quick-start')}>
                网关快速开始 <ArrowUpRight size={13} />
              </Button>
            }
          />

          <div className="mt-9 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
            {GATEWAY_FEATURES.map((f) => (
              <button
                key={f.title}
                type="button"
                onClick={() => navigate(f.path)}
                className="group bg-panel p-5 text-left transition-colors hover:bg-raise"
              >
                <div className="flex items-center justify-between">
                  <f.icon size={17} className="text-mint" />
                  <ArrowUpRight
                    size={14}
                    className="text-faint opacity-0 transition group-hover:opacity-100"
                  />
                </div>
                <h3 className="mt-4 text-[13.5px] font-semibold text-text">{f.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-6 text-dim">{f.desc}</p>
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-col items-start justify-between gap-4 rounded-[6px] border border-line bg-ink px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Cloud size={17} className="mt-0.5 shrink-0 text-mint" />
              <p className="text-[12.5px] leading-6 text-dim">
                <strong className="font-medium text-text">免费额度先试：</strong>
                每月 10,000 次请求、全功能、不绑卡。接一条命令即可：
                <code className="ml-1.5 rounded-[3px] bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-mint-soft">
                  npx @context-mode/cli
                </code>
              </p>
            </div>
            <Button size="sm" onClick={() => navigate('docs/gateway-quick-start')}>
              连接网关
            </Button>
          </div>
        </div>
      </section>

      {/* ================= BENCHMARKS ================= */}
      <section className="wrap py-20">
        <SectionHead
          index="06"
          eyebrow="基准测试"
          title="数字要能自己跑出来"
          desc="逐工具输出的真实对比：原始体积 vs 进入上下文体积，5 次运行中位数，原始文件与复现命令齐全。"
          action={
            <Button size="sm" onClick={() => navigate('benchmarks')}>
              完整基准 <ArrowUpRight size={13} />
            </Button>
          }
        />

        <Panel className="mt-9 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-line font-mono text-[10px] tracking-[0.1em] text-faint uppercase">
                <th className="px-4 py-3 font-medium sm:px-5" scope="col">
                  工具输出
                </th>
                <th className="hidden px-5 py-3 font-medium sm:table-cell" scope="col">
                  原始
                </th>
                <th className="px-4 py-3 font-medium sm:px-5" scope="col">
                  进入上下文
                </th>
                <th className="px-4 py-3 text-right font-medium sm:px-5" scope="col">
                  节省
                </th>
              </tr>
            </thead>
            <tbody>
              {BENCH_ROWS.map(([tool, raw, ctx, saved]) => (
                <tr key={tool} className="border-b border-line-soft last:border-0">
                  <td className="px-4 py-3.5 text-[12.5px] font-medium text-text sm:px-5">
                    {tool}
                  </td>
                  <td className="hidden px-5 py-3.5 font-mono text-[11.5px] text-dim sm:table-cell">
                    {raw}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[11.5px] text-mint sm:px-5">{ctx}</td>
                  <td className="px-4 py-3.5 text-right sm:px-5">
                    <div className="flex items-center justify-end gap-2.5">
                      <div className="hidden h-1 w-16 overflow-hidden rounded-full bg-raise sm:block">
                        <div
                          className="h-full bg-mint"
                          style={{ width: saved }}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="font-mono text-[11.5px] font-medium text-mint">{saved}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 font-mono text-[10px] text-faint sm:px-5">
            <span>字节 / 工具输出 · 2026-11-01 · M1 Pro · 中位数 5 次</span>
            <button
              type="button"
              onClick={() => navigate('benchmarks')}
              className="inline-flex items-center gap-1 text-mint transition-colors hover:text-mint-soft"
            >
              复现命令 <ArrowRight size={11} />
            </button>
          </div>
        </Panel>
      </section>

      {/* ================= CTA ================= */}
      <section className="border-t border-line bg-ink-2">
        <div className="wrap py-20 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-[4px] border border-mint/25 bg-mint/[0.06]">
            <Zap size={18} className="text-mint" />
          </div>
          <h2 className="mt-6 text-[1.9rem] leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[2.4rem]">
            两分钟，装好插件
          </h2>
          <p className="mx-auto mt-3 max-w-[46ch] text-[13.5px] leading-7 text-dim">
            复制一条命令，重启你的智能体，贴一条提示词——亲眼看到 1 MB 输出变成 393 B。
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <Button variant="primary" onClick={() => navigate('docs/try-it')}>
              先试一条提示词 <ArrowRight size={14} />
            </Button>
            <Button onClick={() => navigate('docs/engine-install')}>完整安装指南</Button>
          </div>
          <p className="mt-7 font-mono text-[10.5px] leading-5 text-faint">
            36K Star · 约 110 万次 npm 下载 · Hacker News 首页与 GitHub Trending
          </p>
        </div>
      </section>
    </div>
  );
}
