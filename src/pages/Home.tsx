import {
  ArrowRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Cpu,
  FileSearch,
  Gauge,
  Globe,
  HardDrive,
  Layers,
  Lock,
  MessagesSquare,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { CodeBlock } from '../components/CodeBlock';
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

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: ReactNode;
  desc?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-emerald-300/90">
        {eyebrow}
      </div>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {desc && <p className="mt-4 text-base leading-relaxed text-dim">{desc}</p>}
    </Reveal>
  );
}

export function Home() {
  useRevealOnMount();
  const marquee = [...AGENT_NAMES, ...AGENT_NAMES];

  return (
    <div className="overflow-x-clip">
      {/* ================= HERO ================= */}
      <section className="noise relative">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-500/14 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-24 right-[8%] h-56 w-56 rounded-full bg-cyan-500/12 blur-[100px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-36 pb-16 sm:px-6 lg:px-8 lg:pt-44">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/8 px-4 py-1.5 text-xs font-bold text-emerald-200">
                <Sparkles size={13} />
                免费 · 本地运行 · 零遥测 · 永久免费
                <span className="h-3 w-px bg-emerald-300/40" />
                <span className="text-emerald-300/80">11 款智能体</span>
              </span>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-7 text-[2.6rem] leading-[1.08] font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
                让上下文
                <span className="text-gradient">只留答案</span>
                <br />
                不装输出
              </h1>
            </Reveal>

            <Reveal delay={170}>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-dim sm:text-lg">
                Context Mode 是免费、本地运行的编码智能体插件：工具输出不进上下文窗口，
                完整数据留在你机器上的 SQLite 索引里；智能体写代码读数据，只拿回打印的那几行。
              </p>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate('docs/engine-install')}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-7 py-3.5 text-[15px] font-bold text-[#05070d] shadow-[0_10px_36px_rgba(52,211,153,0.4)] transition hover:brightness-110 sm:w-auto"
                >
                  <Play size={16} className="transition group-hover:scale-110" />
                  立即安装插件
                  <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('benchmarks')}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-panel/70 px-7 py-3.5 text-[15px] font-bold text-white transition hover:border-emerald-400/40 hover:bg-panel sm:w-auto"
                >
                  <BarChart3 size={16} className="text-emerald-300" />
                  看真实基准
                </button>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-faint">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-300/80" /> Node 24.15+
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-300/80" /> 离线可搜索
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-300/80" /> ELv2 源码可得
                </span>
              </div>
            </Reveal>
          </div>

          {/* hero demo */}
          <Reveal delay={200} className="relative mx-auto mt-16 max-w-4xl">
            <div
              className="absolute -inset-3 rounded-[28px] bg-gradient-to-r from-emerald-500/20 via-cyan-500/12 to-indigo-500/18 blur-2xl"
              aria-hidden="true"
            />
            <div className="glass relative overflow-hidden rounded-2xl border border-line shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
              <div className="flex items-center gap-2 border-b border-line/70 px-5 py-3">
                <i className="h-3 w-3 rounded-full bg-rose-400/80" />
                <i className="h-3 w-3 rounded-full bg-amber-400/80" />
                <i className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-3 font-mono text-xs text-faint">你的智能体 · ctx_execute</span>
                <span className="ml-auto rounded-full bg-emerald-400/12 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                  节省 99.96%
                </span>
              </div>
              <div className="grid gap-0 md:grid-cols-[1.25fr_1fr]">
                <div className="border-b border-line/70 p-5 md:border-r md:border-b-0">
                  <div className="font-mono text-[12px] leading-relaxed text-dim">
                    <span className="text-cyan-300">⏺</span> ctx_execute · javascript
                    <br />
                    <span className="text-faint">const</span> photos ={' '}
                    <span className="text-faint">await</span> (
                    <span className="text-faint">await</span> fetch(
                    <span className="text-emerald-200">"…/photos"</span>)).json();
                    <br />
                    <span className="text-faint">let</span> longest ={' '}
                    <span className="text-faint">null</span>;
                    <br />
                    <span className="text-faint">for</span> (
                    <span className="text-faint">const</span> p{' '}
                    <span className="text-faint">of</span> photos) {'{ … }'}
                    <br />
                    console.log(JSON.stringify({'{'} total, longest {'}'}))
                    <span className="animate-blink ml-1 inline-block h-3.5 w-[7px] translate-y-0.5 bg-emerald-300" />
                  </div>
                </div>
                <div className="bg-emerald-400/[0.04] p-5">
                  <div className="font-mono text-[12px] leading-relaxed text-[#c9d6f2]">
                    <span className="text-emerald-300">⎿</span> exit 0 · 239 B
                    <br />
                    {'{ "total": 5000,'}
                    <br />
                    &nbsp;&nbsp;"longest": {'{ "id": 653, "length": 86 }'},
                    <br />
                    &nbsp;&nbsp;"titlesContainingEst": 892 {'}'}
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-line/60 pt-3 text-[11px] font-semibold text-faint">
                    <span>原文 1,039,898 B</span>
                    <ChevronRight size={12} className="text-emerald-300" />
                    <span className="text-emerald-300">进入上下文 393 B</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* stats */}
          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-3 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="card-hover h-full rounded-2xl border border-line bg-panel/60 p-5 text-center">
                  <div className="font-mono text-xl font-bold text-white sm:text-2xl">
                    {s.value}
                  </div>
                  <div className="mt-2 text-[13px] font-semibold text-dim">{s.label}</div>
                  <div className="mt-1 text-[11px] text-faint">{s.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* agent marquee */}
        <div className="relative border-y border-line/60 bg-ink-2/60 py-4">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent"
            aria-hidden="true"
          />
          <div className="flex overflow-hidden">
            <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
              {marquee.map((name, i) => (
                <span key={`${name}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
                  <span className="text-sm font-bold tracking-wide text-dim/90">{name}</span>
                  <span className="h-1 w-1 rounded-full bg-emerald-400/60" />
                </span>
              ))}
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] tracking-wider text-faint">
            同一套 hooks · MCP 工具 · skills — 11 款智能体原生接入
          </p>
        </div>
      </section>

      {/* ================= WHY / HOW ================= */}
      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="工作原理"
          title={
            <>
              一次调用，<span className="text-gradient">五步旅程</span>
            </>
          }
          desc="以跑测试为例看插件如何工作：你的规则最先、大输出进本机索引、chat 只拿短回复。"
        />

        <div className="relative mt-14 grid gap-4 md:grid-cols-5">
          <div
            className="absolute top-8 right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent md:block"
            aria-hidden="true"
          />
          {[
            { n: '01', t: '智能体调用', d: 'Bash 运行 npm test，输出 61.4 KB。' },
            { n: '02', t: 'PreToolUse', d: '先读你的 deny 规则，再转发沙箱。' },
            { n: '03', t: '沙箱运行', d: '本机以你的身份跑完，拿到 61.4 KB。' },
            { n: '04', t: '索引落盘', d: '完整输出切块进 context.db（FTS5）。' },
            { n: '05', t: '短回复', d: '智能体只读 0.4 KB：摘要 + 搜索提示。' },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="card-hover relative h-full rounded-2xl border border-line bg-panel/70 p-5 text-center">
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/10 font-mono text-xs font-bold text-emerald-200">
                  {s.n}
                </div>
                <h3 className="mt-4 text-sm font-bold text-white">{s.t}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-dim">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mx-auto mt-10 max-w-3xl">
          <div className="rounded-2xl border border-line bg-panel/50 p-6 text-center">
            <p className="text-sm leading-relaxed text-dim">
              测试运行这一行在基准里是 <strong className="text-white">61.4 KB → 0.4 KB</strong>（5
              次运行中位数）。 hook 出错时永远放行，智能体照常工作；你的权限层一层不少。
            </p>
            <button
              type="button"
              onClick={() => navigate('docs/how-it-works-overview')}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-300 transition hover:text-emerald-200"
            >
              深入工作原理 <ArrowRight size={14} />
            </button>
          </div>
        </Reveal>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="border-y border-line/60 bg-ink-2/50">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="插件能力 · Engine"
            title={
              <>
                为智能体减负的<span className="text-gradient">六件事</span>
              </>
            }
            desc="全部在本机运行：沙箱、索引、零遥测、抗压缩、规则优先、毫秒诊断。"
          />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 90}>
                <button
                  type="button"
                  onClick={() => navigate(f.path)}
                  className="card-hover group h-full w-full rounded-2xl border border-line bg-panel/70 p-6 text-left"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300 transition group-hover:scale-105">
                    <f.icon size={20} />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{f.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                    阅读文档{' '}
                    <ArrowRight size={12} className="transition group-hover:translate-x-0.5" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INSTALL STRIP ================= */}
      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-emerald-300/90">
              安装
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              每款智能体，
              <span className="text-gradient">用自己的命令</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-dim">
              Claude Code 用插件市场命令，Pi 用{' '}
              <code className="font-mono text-emerald-200">pi install</code>， 其余通用 npm +
              setup。重启后运行 <code className="font-mono text-emerald-200">/ctx-doctor</code>，
              每项检查打印 PASS 或修复命令。需要 Node 24.15+（Windows 另装 Git for Windows）。
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-dim">
              {[
                'setup 同时是修复工具：先备份、再执行，失败自动回滚',
                'CI 在三平台为全部 11 款验证 setup / doctor / hook / MCP 握手',
                '智能体标签页可切换查看每款的安装、检查、更新与卸载命令',
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-300" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('docs/engine-install')}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3 text-sm font-bold text-[#05070d] transition hover:brightness-110"
              >
                查看全部安装命令 <ArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => navigate('agents')}
                className="flex items-center gap-2 rounded-xl border border-line bg-panel/70 px-6 py-3 text-sm font-bold text-white transition hover:border-emerald-400/40"
              >
                <Boxes size={15} className="text-emerald-300" /> 智能体总览
              </button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <CodeBlock
              label="claude-code · 安装"
              code={`# Claude Code
claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode

# 检查（在智能体内）
/ctx-doctor

# 通用 npm（所有智能体）
npm i -g context-mode
context-mode setup`}
            />
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[
                { k: '数据位置', v: '~/.context-mode' },
                { k: '遥测', v: '零' },
                { k: '许可证', v: 'ELv2 · 永久免费' },
              ].map((x) => (
                <div key={x.k} className="rounded-xl border border-line bg-panel/60 px-3 py-3">
                  <div className="text-[10px] font-bold tracking-wider text-faint">{x.k}</div>
                  <div className="mt-1 truncate font-mono text-[12px] font-bold text-white">
                    {x.v}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= GATEWAY ================= */}
      <section className="border-y border-line/60 bg-ink-2/50">
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div
            className="pointer-events-none absolute top-0 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[110px]"
            aria-hidden="true"
          />
          <div className="relative">
            <SectionHead
              eyebrow="可选服务 · Gateway"
              title={
                <>
                  同一个想法，<span className="text-gradient">扩展到整段对话</span>
                </>
              }
              desc="网关是独立的托管服务（有账号与订阅）：Recall、Memory、Protect、Skills 与逐请求成本视图。插件始终免费且本地，网关处理发往模型的请求，各做各的一部分。"
            />

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {GATEWAY_FEATURES.map((f, i) => (
                <Reveal key={f.title} delay={i * 80}>
                  <button
                    type="button"
                    onClick={() => navigate(f.path)}
                    className="card-hover group h-full w-full rounded-2xl border border-line bg-panel/70 p-6 text-left"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-400/10 text-indigo-300 transition group-hover:scale-105">
                      <f.icon size={20} />
                    </div>
                    <h3 className="mt-5 text-base font-bold text-white">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-dim">{f.desc}</p>
                  </button>
                </Reveal>
              ))}
            </div>

            <Reveal delay={140} className="mt-10">
              <div className="glass mx-auto flex max-w-4xl flex-col items-center justify-between gap-5 rounded-2xl border border-line px-7 py-6 sm:flex-row">
                <div className="flex items-center gap-3">
                  <Cloud size={22} className="shrink-0 text-indigo-300" />
                  <p className="text-sm leading-relaxed text-dim">
                    <strong className="text-white">免费额度先试：</strong>
                    每月 10,000 次请求、全功能、不绑卡。接一条命令即可：
                    <code className="ml-2 rounded bg-white/5 px-2 py-0.5 font-mono text-[12px] text-emerald-200">
                      npx @context-mode/cli
                    </code>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('docs/gateway-quick-start')}
                  className="flex shrink-0 items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-400/10 px-5 py-2.5 text-sm font-bold text-indigo-200 transition hover:bg-indigo-400/20"
                >
                  网关快速开始 <ArrowRight size={14} />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= BENCH PREVIEW ================= */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="基准测试"
          title={
            <>
              数字要能<span className="text-gradient">自己跑出来</span>
            </>
          }
          desc="逐工具输出的真实对比：原始体积 vs 进入上下文体积，5 次运行中位数，原始文件与复现命令齐全。"
        />

        <Reveal
          delay={100}
          className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-line bg-panel/60"
        >
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-ink-2/70 text-[11px] tracking-wider text-faint">
                <th className="px-5 py-3.5 font-bold">工具输出</th>
                <th className="hidden px-5 py-3.5 font-bold sm:table-cell">原始</th>
                <th className="px-5 py-3.5 font-bold">进入上下文</th>
                <th className="px-5 py-3.5 text-right font-bold">节省</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['JSON lint 报告', '281.8 KB', '0.6 KB', '99.8%'],
                ['265 KB 网页 WebFetch', '265.4 KB', '0.4 KB', '99.8%'],
                ['8.9 万字源文件 Read', '89.2 KB', '0.4 KB', '99.6%'],
                ['测试运行 1,106 个测试', '61.4 KB', '0.4 KB', '99.3%'],
                ['库文档（小输出）', '6.8 KB', '0.5 KB', '92.6%'],
              ].map(([tool, raw, ctx, saved]) => (
                <tr key={tool} className="border-b border-line/50 last:border-0">
                  <td className="px-5 py-3.5 font-semibold text-white">{tool}</td>
                  <td className="hidden px-5 py-3.5 font-mono text-[13px] text-dim sm:table-cell">
                    {raw}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[13px] text-emerald-300">{ctx}</td>
                  <td className="px-5 py-3.5 text-right font-mono text-[13px] font-bold text-emerald-200">
                    {saved}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-col items-start justify-between gap-3 border-t border-line bg-ink-2/50 px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-xs text-faint">
              口径：字节 / 工具输出 · 2026-11-01 · M1 Pro · Node 26.8.1 · 中位数 5 次
            </p>
            <button
              type="button"
              onClick={() => navigate('benchmarks')}
              className="flex items-center gap-1.5 text-sm font-bold text-emerald-300 transition hover:text-emerald-200"
            >
              完整基准与复现命令 <ArrowRight size={14} />
            </button>
          </div>
        </Reveal>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative border-t border-line/60 bg-ink-2/60">
        <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
          <Reveal>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10">
              <Cpu size={26} className="text-emerald-300" />
            </div>
            <h2 className="mt-7 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              两分钟，<span className="text-gradient">装好插件</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-dim">
              复制一条命令，重启你的智能体，贴一条提示词——亲眼看到 1 MB 输出变成 393 B。
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate('docs/try-it')}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-7 py-3.5 text-[15px] font-bold text-[#05070d] shadow-[0_10px_36px_rgba(52,211,153,0.4)] transition hover:brightness-110"
              >
                <FileSearch size={16} /> 先试一条提示词
              </button>
              <button
                type="button"
                onClick={() => navigate('docs/engine-install')}
                className="flex items-center gap-2 rounded-xl border border-line bg-panel/80 px-7 py-3.5 text-[15px] font-bold text-white transition hover:border-emerald-400/40"
              >
                <Wrench size={16} className="text-emerald-300" /> 完整安装指南
              </button>
            </div>
            <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-faint">
              <Globe size={12} /> 36K Star · 约 110 万次 npm 下载 · 曾登 Hacker News 首页与 GitHub
              Trending
            </p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-faint">
              <Zap size={12} className="text-emerald-300/70" /> 本站由 Vite+（vite-plus）+ React 19
              + Tailwind CSS 4 驱动
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
