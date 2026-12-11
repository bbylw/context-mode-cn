import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { AGENTS } from '../content/shared';
import { navigate } from '../lib/router';
import { useRevealOnMount } from '../lib/useInView';
import { CopyButton, Eyebrow } from '../components/ui';

export function AgentsPage() {
  useRevealOnMount();
  const [index, setIndex] = useState(0);
  const agent = AGENTS[index];

  const rows = [
    { label: '安装', code: agent.install },
    { label: '检查', code: agent.check },
    { label: '更新', code: agent.update },
    { label: '卸载', code: agent.remove },
  ];

  return (
    <div className="wrap pt-24 pb-24">
      <header className="max-w-[720px]">
        <Eyebrow>智能体适配 / 01</Eyebrow>
        <h1 className="mt-4 text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance sm:text-[2.6rem]">
          11 款智能体，同一套三件套
        </h1>
        <p className="mt-4 max-w-[60ch] text-[13.5px] leading-7 text-dim">
          每款都拿到 hooks、九个 ctx 工具的 MCP server 与插件 skills；区别只在三件套如何到达：
          插件包、hook 文件，或智能体内部插件。选你的智能体，复制命令，重启后运行检查。
        </p>
      </header>

      <div className="mt-8 grid overflow-hidden rounded-[6px] border border-line bg-panel lg:grid-cols-[264px_minmax(0,1fr)]">
        {/* mobile selector */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-line p-2.5 lg:hidden">
          {AGENTS.map((a, i) => (
            <button
              key={a.name}
              type="button"
              onClick={() => setIndex(i)}
              className={`shrink-0 rounded-[3px] px-2.5 py-1.5 text-[11.5px] whitespace-nowrap transition-colors ${
                i === index ? 'bg-mint text-ink' : 'text-dim hover:bg-white/[0.04]'
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>

        <nav className="hidden flex-col border-r border-line lg:flex" aria-label="选择智能体">
          {AGENTS.map((a, i) => (
            <button
              key={a.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-current={i === index ? 'true' : undefined}
              className={`flex w-full items-center gap-3 border-b border-line-soft px-4 py-3 text-left transition-colors ${
                i === index
                  ? 'border-l-2 border-l-mint bg-mint/[0.055] pl-[14px]'
                  : 'border-l-2 border-l-transparent hover:bg-white/[0.025]'
              }`}
            >
              <span
                className={`w-4 font-mono text-[9.5px] tabular ${
                  i === index ? 'text-mint' : 'text-faint'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                className={`flex-1 text-[12.5px] ${
                  i === index ? 'font-medium text-mint' : 'text-text'
                }`}
              >
                {a.name}
              </span>
              <span
                className={`font-mono text-[9px] ${i === index ? 'text-mint/60' : 'text-faint'}`}
              >
                {a.way}
              </span>
            </button>
          ))}
          <div className="mt-auto flex items-center justify-between border-t border-line px-4 py-3 font-mono text-[9.5px] text-faint">
            <span>11 / 11 已适配</span>
            <span className="text-mint">CI 三平台</span>
          </div>
        </nav>

        <div className="min-w-0 p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[20px] font-semibold tracking-tight text-text">{agent.name}</h2>
              <p className="mt-1 font-mono text-[10.5px] text-faint">
                {agent.way} / 三件套：hooks · MCP · skills
              </p>
            </div>
            <span className="rounded-[2px] border border-mint/25 bg-mint/[0.06] px-2 py-1 font-mono text-[9.5px] text-mint">
              已验证
            </span>
          </div>

          <div className="mt-6 space-y-2.5">
            {rows.map((r) => (
              <div
                key={r.label}
                className="overflow-hidden rounded-[4px] border border-line bg-ink"
              >
                <div className="flex items-center justify-between border-b border-line-soft bg-raise/50 px-3 py-1.5">
                  <span className="font-mono text-[9.5px] tracking-[0.1em] text-faint uppercase">
                    {r.label}
                  </span>
                  <CopyButton text={r.code} tone="bare" />
                </div>
                <pre className="overflow-x-auto px-3 py-2.5 font-mono text-[11.5px] leading-6 text-[#cfd0d6] tabular">
                  {r.code}
                </pre>
              </div>
            ))}
          </div>

          <p className="mt-5 border-t border-line pt-4 text-[11.5px] leading-6 text-faint">
            {agent.status}。前置：Node 24.15+，Windows 另装 Git for Windows。
          </p>
        </div>
      </div>

      <div className="mt-3 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-2">
        <div className="bg-panel p-5">
          <h2 className="text-[13.5px] font-semibold text-text">通用 npm 安装（所有智能体）</h2>
          <p className="mt-1.5 text-[12.5px] leading-6 text-dim">
            不确定走哪条路时，npm 方式对所有智能体都适用：
          </p>
          <div className="mt-3 rounded-[4px] border border-line bg-ink px-3 py-2.5 font-mono text-[11.5px] leading-6 text-[#cfd0d6]">
            npm i -g context-mode
            <br />
            context-mode setup
          </div>
          <button
            type="button"
            onClick={() => navigate('docs/engine-install')}
            className="mt-4 inline-flex items-center gap-1 font-mono text-[10.5px] text-mint transition-colors hover:text-mint-soft"
          >
            安装详情与逐步说明 <ArrowUpRight size={11} />
          </button>
        </div>

        <div className="bg-panel p-5">
          <h2 className="text-[13.5px] font-semibold text-text">我们如何测试这些适配</h2>
          <ul className="mt-2 space-y-1.5 text-[12px] leading-6 text-dim">
            <li className="flex gap-2">
              <span className="text-mint">·</span>
              Claude Code、Codex、Gemini CLI、Qwen Code、Pi、OpenCode、Copilot CLI、ZCode
              用真实二进制 + 插件 hook，干净临时 home + 本地测试模型；
            </li>
            <li className="flex gap-2">
              <span className="text-mint">·</span>OMP 18.20.0 同方式通过，CI 三平台安装真实 OMP；
            </li>
            <li className="flex gap-2">
              <span className="text-mint">·</span>VS Code 与 Kiro 检查覆盖 hook 设置层（kiro-cli
              2.35.2 加载全部 6 个 hook 条目）。
            </li>
          </ul>
          <button
            type="button"
            onClick={() => navigate('docs/engine-agents')}
            className="mt-4 inline-flex items-center gap-1 font-mono text-[10.5px] text-mint transition-colors hover:text-mint-soft"
          >
            适配总览文档 <ArrowUpRight size={11} />
          </button>
        </div>
      </div>

      <p className="mt-5 font-mono text-[10.5px] leading-5 text-faint">
        全部适配器 hook 耗时为裸 node 启动的 7.3–14.6 ms（2026-10-31，10 个适配器中位数）； CI 在
        Linux / macOS / Windows 为 11 款运行 setup、doctor、一次 hook 与一次 MCP 握手。
      </p>
    </div>
  );
}
