import { ArrowRight, BarChart3, Cloud, Terminal } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { navigate } from '../lib/router';
import { useRevealOnMount } from '../lib/useInView';

const ENGINE_ROWS: [string, string, string, string][] = [
  ['Lint 报告（JSON）', '281.8 KB', '0.6 KB', '99.8%'],
  ['WebFetch 265 KB 页面', '265.4 KB', '0.4 KB', '99.8%'],
  ['提交历史 300 条', '160.5 KB', '0.3 KB', '99.8%'],
  ['GitHub PR（含检查）25 项', '190.9 KB', '0.8 KB', '99.6%'],
  ['GitHub issue 40 项', '178.7 KB', '0.8 KB', '99.6%'],
  ['浏览器快照', '133.3 KB', '0.5 KB', '99.6%'],
  ['89 KB 源文件 Read', '89.2 KB', '0.4 KB', '99.6%'],
  ['计划输出 72 资源', '33.3 KB', '0.2 KB', '99.4%'],
  ['测试运行 1,106 个测试', '61.4 KB', '0.4 KB', '99.3%'],
  ['Docker 日志 mongo:8.0', '59.0 KB', '0.6 KB', '99.0%'],
  ['工作区安装日志', '14.6 KB', '0.2 KB', '98.6%'],
  ['库文档（小输出）', '6.8 KB', '0.5 KB', '92.6%'],
];

const GATEWAY_ROWS: [string, string, string][] = [
  ['Claude Code · Claude Haiku 4.5', '28/28', '低 91.1%'],
  ['Codex · GPT-6.2 Sol（默认 effort）', '28/28', '低 62.6%'],
  ['Pi · Claude Haiku 4.5', '28/28', '低 74.5%'],
  ['OpenCode · Claude Haiku 4.5', '27/28 通过', '低 78.4%'],
  ['T3 Code · GPT-6.2 Sol（默认 effort）', '28/28', '低 50.4%'],
];

export function BenchmarksPage() {
  useRevealOnMount();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <header className="max-w-3xl">
        <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-emerald-300/90">
          基准测试
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          两套口径，<span className="text-gradient">都可复现</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-dim">
          插件数每工具输出的字节；网关数每次会话的美元。两套数字分开读、各有原始文件与方法——
          插件侧一条命令就能在你的机器上重跑，网关侧有逐次的平台 JSON 证据。
        </p>
      </header>

      {/* 两套口径卡 */}
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.05] p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <Terminal size={17} className="text-emerald-300" /> Engine · 字节口径
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-dim">
            「节省 = 1 − 进入上下文字节 / 原始字节」。36 条 ≥10 KB 记录的中位数回复比原始小 99.4%
            （README 口径）；2026-10-31 基准 ≥10 KB 中位数 98.8%。token 为字节/4 估算。
          </p>
        </div>
        <div className="rounded-2xl border border-indigo-400/25 bg-indigo-400/[0.05] p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <Cloud size={17} className="text-indigo-300" /> Gateway · 美元口径
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-dim">
            配对运行：同一任务同一检查，直连 vs 经网关，按标价数美元（含网关自身 token）。 140
            次运行中 137 次成本更低，280 次运行中 278 次双臂通过。
          </p>
        </div>
      </div>

      {/* 插件逐行表 */}
      <section className="mt-14">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-white">
          <BarChart3 size={20} className="text-emerald-300" /> 逐工具输出：原始 vs 进入上下文
        </h2>
        <p className="mt-2 text-sm text-dim">
          2026-11-01 插件基准 · 5 次运行中位数 · Apple M1 Pro · Node 26.8.1 · 原始字节口径。
        </p>
        <div className="reveal mt-6 overflow-x-auto rounded-2xl border border-line bg-panel/60">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-ink-2/70 text-[11px] tracking-wider text-faint">
                <th className="px-5 py-3.5 font-bold">工具输出</th>
                <th className="px-5 py-3.5 font-bold">原始</th>
                <th className="px-5 py-3.5 font-bold">进入上下文</th>
                <th className="px-5 py-3.5 font-bold">体积比（条）</th>
                <th className="px-5 py-3.5 text-right font-bold">节省</th>
              </tr>
            </thead>
            <tbody>
              {ENGINE_ROWS.map(([tool, raw, ctx, saved]) => (
                <tr
                  key={tool}
                  className="border-b border-line/50 last:border-0 hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-3 font-semibold text-white">{tool}</td>
                  <td className="px-5 py-3 font-mono text-[13px] text-dim">{raw}</td>
                  <td className="px-5 py-3 font-mono text-[13px] text-emerald-300">{ctx}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/8">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                          style={{ width: saved }}
                        />
                      </div>
                      <span className="font-mono text-[11px] text-faint">ctx</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-[13px] font-bold text-emerald-200">
                    {saved}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-faint">
          注：条形为「节省占比」可视化（回复有固定小体积，原始越大占比越高）；精确字节以表格数字为准。
          两行能直接看到 hooks 的作用：89 KB 源文件 Read 与 265 KB 网页 WebFetch
          都被转入沙箱与索引。
        </p>
      </section>

      {/* 会话与速度 */}
      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="reveal rounded-2xl border border-line bg-panel/60 p-6">
          <h3 className="text-base font-bold text-white">会话级（2026-10-31）</h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-dim">
            <li>
              <strong className="text-white">完整调试会话</strong>：274.7 KB 原始 → 3.4 KB
              进上下文（8 输出经 hooks + 3 次搜索）。
            </li>
            <li>
              <strong className="text-white">压缩后恢复</strong>：2.0 KB 的 ctx_resume
              回复（会话原文 432.5 KB；40 个固定种子合成输出）。
            </li>
            <li>
              <strong className="text-white">README 实测</strong>：完整调试会话 281,261 B → 3,266
              B（约 70K → 817 token）。
            </li>
          </ul>
        </div>
        <div
          className="reveal rounded-2xl border border-line bg-panel/60 p-6"
          style={{ transitionDelay: '80ms' }}
        >
          <h3 className="text-base font-bold text-white">速度（2026-10-31，中位数）</h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-dim">
            <li>
              hook 每调用 <strong className="text-white">7.3–14.6 ms</strong>（较裸 node 启动，10
              个适配器）；
            </li>
            <li>
              <code className="font-mono text-emerald-200">ctx_search</code> 中位数{' '}
              <strong className="text-white">1.7 ms</strong>（20 查询 × 8 文件）；
            </li>
            <li>
              <code className="font-mono text-emerald-200">ctx_index</code> 约{' '}
              <strong className="text-white">155 ms/MB</strong>。
            </li>
          </ul>
        </div>
      </section>

      {/* 复现 */}
      <section
        className="mt-12 rounded-2xl border border-line bg-panel/50 p-6 sm:p-8"
        aria-label="本地复现"
      >
        <h2 className="text-lg font-extrabold text-white">
          在你的机器上重跑（零 API、零模型调用）
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-dim">
          套件是纯 Node：零网络、零密钥、零模型调用。每次运行用全新临时 home
          与项目，输出样本、中位数与每个输入的 sha256 都写进 results 文件。
        </p>
        <div className="mt-5">
          <CodeBlock
            label="bash · bench"
            code={`git clone https://github.com/mksglu/context-mode
cd context-mode && npm install --no-package-lock
cd bench && node run.mjs --runs 5   # 默认每场景 3 次；--runs 5 与本页表格一致`}
          />
        </div>
        <button
          type="button"
          onClick={() => navigate('docs/engine-benchmarks')}
          className="mt-5 flex items-center gap-1.5 text-sm font-bold text-emerald-300 transition hover:text-emerald-200"
        >
          基准方法全文 <ArrowRight size={14} />
        </button>
      </section>

      {/* 网关表 */}
      <section className="mt-14">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-white">
          <Cloud size={20} className="text-indigo-300" /> 网关：七个任务平台评测（2026-12-03）
        </h2>
        <p className="mt-2 text-sm text-dim">
          每条 7 个任务 × 4 次运行；成本按标价，网关自身 token 已计入。五款智能体 140 次中 137
          次更便宜。
        </p>
        <div className="reveal mt-6 overflow-x-auto rounded-2xl border border-line bg-panel/60">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-ink-2/70 text-[11px] tracking-wider text-faint">
                <th className="px-5 py-3.5 font-bold">智能体 · 模型</th>
                <th className="px-5 py-3.5 font-bold">通过</th>
                <th className="px-5 py-3.5 text-right font-bold">成本变化</th>
              </tr>
            </thead>
            <tbody>
              {GATEWAY_ROWS.map(([agent, pass, delta]) => (
                <tr
                  key={agent}
                  className="border-b border-line/50 last:border-0 hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-3 font-semibold text-white">{agent}</td>
                  <td className="px-5 py-3 font-mono text-[13px] text-dim">{pass}</td>
                  <td className="px-5 py-3 text-right font-mono text-[13px] font-bold text-indigo-200">
                    {delta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 grid gap-3 text-sm leading-relaxed text-dim md:grid-cols-3">
          <p className="rounded-xl border border-line bg-panel/50 p-4">
            <strong className="text-white">短任务下限：</strong>六个短任务 176 会话合并降
            24.5%（每任务 21%–29%，2026-09-29）。
          </p>
          <p className="rounded-xl border border-line bg-panel/50 p-4">
            <strong className="text-white">长会话：</strong>200K 窗口降 37.6%（$4.8627 →
            $3.0353/次，Opus 5.5，2026-10-04），经网关零压缩。
          </p>
          <p className="rounded-xl border border-line bg-panel/50 p-4">
            <strong className="text-white">CI 任务：</strong>每次运行降 37%–48%（2026-12-04，含 95%
            区间），接法见无头 CI 文档。
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('docs/gateway-benchmarks')}
          className="mt-6 flex items-center gap-1.5 text-sm font-bold text-indigo-300 transition hover:text-indigo-200"
        >
          网关基准全文与方法 <ArrowRight size={14} />
        </button>
      </section>
    </div>
  );
}
