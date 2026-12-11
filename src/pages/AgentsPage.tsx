import { ArrowRight, Check, Copy, MonitorSmartphone } from 'lucide-react';
import { useState } from 'react';
import { AGENTS, type AgentRow } from '../content/shared';
import { navigate } from '../lib/router';
import { useRevealOnMount } from '../lib/useInView';

function CmdRow({ label, code }: { label: string; code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };
  const firstLine = code.split('\n')[0];
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-ink/70 px-3 py-2">
      <div className="min-w-0">
        <div className="text-[10px] font-bold tracking-wider text-faint">{label}</div>
        <code className="block truncate font-mono text-[12px] text-emerald-100" title={code}>
          {firstLine}
        </code>
      </div>
      <button
        type="button"
        onClick={copy}
        className="flex shrink-0 items-center gap-1 rounded-md border border-line px-2 py-1 text-[11px] font-semibold text-dim transition hover:border-emerald-400/40 hover:text-white"
        aria-label={`复制${label}命令`}
      >
        {copied ? <Check size={12} className="text-emerald-300" /> : <Copy size={12} />}
        {copied ? '已复制' : '复制'}
      </button>
    </div>
  );
}

function AgentCard({ agent }: { agent: AgentRow }) {
  return (
    <article className="card-hover flex h-full flex-col rounded-2xl border border-line bg-panel/60 p-5">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-white">{agent.name}</h3>
          <span className="mt-1.5 inline-block rounded-full border border-line bg-ink/60 px-2.5 py-0.5 text-[11px] font-semibold text-dim">
            {agent.way}
          </span>
        </div>
        <MonitorSmartphone size={18} className="mt-0.5 shrink-0 text-emerald-300/70" />
      </header>

      <div className="mt-4 space-y-2">
        <CmdRow label="安装" code={agent.install} />
        <CmdRow label="检查" code={agent.check} />
        <CmdRow label="更新" code={agent.update} />
        <CmdRow label="卸载" code={agent.remove} />
      </div>

      <p className="mt-4 flex-1 text-[12px] leading-relaxed text-faint">{agent.status}</p>
    </article>
  );
}

export function AgentsPage() {
  useRevealOnMount();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <header className="max-w-3xl">
        <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-emerald-300/90">
          智能体适配
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          11 款智能体，<span className="text-gradient">同一套三件套</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-dim">
          每款都拿到 hooks、九个 ctx 工具的 MCP server 与插件 skills；区别只在三件套如何到达：
          插件包、hook 文件，或智能体内部插件。选你的智能体，复制命令，重启后运行检查。
        </p>
        <div className="mt-6 rounded-2xl border border-line bg-panel/60 p-5">
          <p className="text-sm leading-relaxed text-dim">
            全部适配器 hook 耗时为裸 <code className="font-mono text-emerald-200">node</code> 启动的
            7.3–14.6 ms（2026-10-31，10 个适配器中位数）；CI 在 Linux / macOS / Windows 为 11 款
            运行 setup、doctor、一次 hook 与一次 MCP 握手。前置：Node 24.15+，Windows 另装 Git for
            Windows。
          </p>
        </div>
      </header>

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {AGENTS.map((a, i) => (
          <div key={a.name} className="reveal" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
            <AgentCard agent={a} />
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-panel/60 p-6">
          <h2 className="text-base font-bold text-white">通用 npm 安装（所有智能体）</h2>
          <p className="mt-2 text-sm leading-relaxed text-dim">
            不确定走哪条路时，npm 方式对所有智能体都适用：
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-ink p-4 font-mono text-[13px] text-[#c9d6f2]">
            {`npm i -g context-mode
context-mode setup`}
          </pre>
          <button
            type="button"
            onClick={() => navigate('docs/engine-install')}
            className="mt-4 flex items-center gap-1.5 text-sm font-bold text-emerald-300 transition hover:text-emerald-200"
          >
            安装详情与逐步说明 <ArrowRight size={14} />
          </button>
        </div>
        <div className="rounded-2xl border border-line bg-panel/60 p-6">
          <h2 className="text-base font-bold text-white">我们如何测试这些适配</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-dim">
            <li>
              Claude Code、Codex、Gemini CLI、Qwen Code、Pi、OpenCode、Copilot CLI、ZCode
              用真实二进制 + 插件 hook，干净临时 home + 本地测试模型；
            </li>
            <li>OMP 18.20.0 同方式通过，CI 三平台安装真实 OMP；</li>
            <li>
              VS Code 与 Kiro 检查覆盖 hook 设置层（kiro-cli 2.35.2 加载全部 6 个 hook 条目）。
            </li>
          </ul>
          <button
            type="button"
            onClick={() => navigate('docs/engine-agents')}
            className="mt-4 flex items-center gap-1.5 text-sm font-bold text-emerald-300 transition hover:text-emerald-200"
          >
            适配总览文档 <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
