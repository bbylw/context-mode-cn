import { ArrowUpRight, BarChart3, Cloud, Terminal } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { CompressionBar, Eyebrow, Panel, SectionHead } from '../components/ui';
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
    <div className="wrap pt-24 pb-24">
      <header className="max-w-[720px]">
        <Eyebrow>基准测试 / 01</Eyebrow>
        <h1 className="mt-4 text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance sm:text-[2.6rem]">
          两套口径，都可复现
        </h1>
        <p className="mt-4 max-w-[60ch] text-[13.5px] leading-7 text-dim">
          插件数每工具输出的字节；网关数每次会话的美元。两套数字分开读、各有原始文件与方法——
          插件侧一条命令就能在你的机器上重跑，网关侧有逐次的平台 JSON 证据。
        </p>
      </header>

      <Panel className="mt-8 grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <div className="font-mono text-[10.5px] tracking-[0.12em] text-faint uppercase">
            头条 / ≥10 KB 记录中位数
          </div>
          <div className="mt-3 flex items-start gap-1">
            <span className="font-mono text-[3.4rem] leading-none font-medium tracking-[-0.045em] text-mint tabular">
              99.4
            </span>
            <span className="mt-1.5 font-mono text-[1.35rem] leading-none font-medium text-mint/70">
              %
            </span>
          </div>
          <p className="mt-2 text-[13px] text-dim">的输出字节不进入上下文</p>
          <p className="mt-4 max-w-[44ch] text-[11.5px] leading-6 text-faint tabular">
            2026-11-01 · macOS arm64 · 36 条原始输出不低于 10 KB 的记录 · 每行 5 次运行中位数 · 1 KB
            = 1,024 B。
          </p>
        </div>
        <div className="rounded-[4px] border border-line bg-ink p-5">
          <div className="font-mono text-[10px] tracking-[0.1em] text-faint uppercase">
            完整调试会话
          </div>
          <div className="mt-3">
            <CompressionBar
              raw="281,261 B"
              ctx="3,266 B"
              saved="98.8%"
              label="8 次输出 + 3 次搜索"
            />
          </div>
          <p className="mt-4 font-mono text-[10px] leading-5 text-faint">
            约 70K → 817 token（按每 token 4 B 估算）
          </p>
        </div>
      </Panel>

      <div className="mt-3 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-2">
        <div className="bg-panel p-5">
          <h2 className="flex items-center gap-2 text-[13.5px] font-semibold text-text">
            <Terminal size={15} className="text-mint" /> Engine · 字节口径
          </h2>
          <p className="mt-2 text-[12.5px] leading-6 text-dim">
            「节省 = 1 − 进入上下文字节 / 原始字节」。36 条 ≥10 KB 记录的中位数回复比原始小 99.4%
            （README 口径）；2026-10-31 基准 ≥10 KB 中位数 98.8%。token 为字节/4 估算。
          </p>
        </div>
        <div className="bg-panel p-5">
          <h2 className="flex items-center gap-2 text-[13.5px] font-semibold text-text">
            <Cloud size={15} className="text-mint" /> Gateway · 美元口径
          </h2>
          <p className="mt-2 text-[12.5px] leading-6 text-dim">
            配对运行：同一任务同一检查，直连 vs 经网关，按标价数美元（含网关自身 token）。 140
            次运行中 137 次成本更低，280 次运行中 278 次双臂通过。
          </p>
        </div>
      </div>

      <section className="mt-14">
        <SectionHead
          index="02"
          eyebrow="逐工具输出"
          title="原始 vs 进入上下文"
          desc="2026-11-01 插件基准 · 5 次运行中位数 · Apple M1 Pro · Node 26.8.1 · 原始字节口径。"
          action={<span className="font-mono text-[10px] text-faint">12 SAMPLES</span>}
        />

        <Panel className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-line font-mono text-[10px] tracking-[0.1em] text-faint uppercase">
                <th className="px-5 py-3 font-medium">工具输出</th>
                <th className="px-5 py-3 font-medium">原始</th>
                <th className="px-5 py-3 font-medium">进入上下文</th>
                <th className="px-5 py-3 font-medium">节省占比</th>
                <th className="px-5 py-3 text-right font-medium">节省</th>
              </tr>
            </thead>
            <tbody>
              {ENGINE_ROWS.map(([tool, raw, ctx, saved]) => (
                <tr
                  key={tool}
                  className="border-b border-line-soft transition-colors last:border-0 hover:bg-white/[0.018]"
                >
                  <td className="px-5 py-3 text-[12.5px] font-medium text-text">{tool}</td>
                  <td className="px-5 py-3 font-mono text-[11.5px] text-dim tabular">{raw}</td>
                  <td className="px-5 py-3 font-mono text-[11.5px] text-mint tabular">{ctx}</td>
                  <td className="px-5 py-3">
                    <div className="h-1 w-24 overflow-hidden rounded-full bg-raise">
                      <div className="h-full bg-mint" style={{ width: saved }} aria-hidden="true" />
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-[11.5px] font-medium text-mint tabular">
                    {saved}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <p className="mt-3 max-w-[70ch] text-[11.5px] leading-6 text-faint">
          注：条形为「节省占比」可视化（回复有固定小体积，原始越大占比越高）；精确字节以表格数字为准。
          两行能直接看到 hooks 的作用：89 KB 源文件 Read 与 265 KB 网页 WebFetch
          都被转入沙箱与索引。
        </p>
      </section>

      <section className="mt-12 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-2">
        <div className="bg-panel p-5">
          <h3 className="text-[13.5px] font-semibold text-text">会话级（2026-10-31）</h3>
          <ul className="mt-3 space-y-2.5 text-[12.5px] leading-6 text-dim">
            <li className="border-b border-line-soft pb-2.5">
              <strong className="font-medium text-text">完整调试会话</strong>：274.7 KB 原始 → 3.4
              KB 进上下文（8 输出经 hooks + 3 次搜索）。
            </li>
            <li className="border-b border-line-soft pb-2.5">
              <strong className="font-medium text-text">压缩后恢复</strong>：2.0 KB 的 ctx_resume
              回复（会话原文 432.5 KB；40 个固定种子合成输出）。
            </li>
            <li>
              <strong className="font-medium text-text">README 实测</strong>：完整调试会话 281,261 B
              → 3,266 B（约 70K → 817 token）。
            </li>
          </ul>
        </div>
        <div className="bg-panel p-5">
          <h3 className="text-[13.5px] font-semibold text-text">速度（2026-10-31，中位数）</h3>
          <ul className="mt-3 space-y-2.5 text-[12.5px] leading-6 text-dim">
            <li className="border-b border-line-soft pb-2.5">
              hook 每调用 <strong className="font-medium text-text">7.3–14.6 ms</strong>（较裸 node
              启动，10 个适配器）；
            </li>
            <li className="border-b border-line-soft pb-2.5">
              <code className="font-mono text-[11px] text-mint-soft">ctx_search</code> 中位数{' '}
              <strong className="font-medium text-text">1.7 ms</strong>（20 查询 × 8 文件）；
            </li>
            <li>
              <code className="font-mono text-[11px] text-mint-soft">ctx_index</code> 约{' '}
              <strong className="font-medium text-text">155 ms/MB</strong>。
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-12" aria-label="本地复现">
        <SectionHead
          index="03"
          eyebrow="本地复现"
          title="在你的机器上重跑"
          desc="套件是纯 Node：零网络、零密钥、零模型调用。每次运行用全新临时 home 与项目，输出样本、中位数与每个输入的 sha256 都写进 results 文件。"
        />
        <div className="mt-6">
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
          className="mt-4 inline-flex items-center gap-1 font-mono text-[10.5px] text-mint transition-colors hover:text-mint-soft"
        >
          基准方法全文 <ArrowUpRight size={11} />
        </button>
      </section>

      <section className="mt-14">
        <SectionHead
          index="04"
          eyebrow="网关评测"
          title="七个任务，五款智能体"
          desc="每条 7 个任务 × 4 次运行；成本按标价，网关自身 token 已计入。五款智能体 140 次中 137 次更便宜。"
          action={
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-faint">
              <BarChart3 size={12} /> 2026-12-03
            </span>
          }
        />

        <Panel className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left">
            <thead>
              <tr className="border-b border-line font-mono text-[10px] tracking-[0.1em] text-faint uppercase">
                <th className="px-5 py-3 font-medium">智能体 · 模型</th>
                <th className="px-5 py-3 font-medium">通过</th>
                <th className="px-5 py-3 text-right font-medium">成本变化</th>
              </tr>
            </thead>
            <tbody>
              {GATEWAY_ROWS.map(([agent, pass, delta]) => (
                <tr key={agent} className="border-b border-line-soft last:border-0">
                  <td className="px-5 py-3 text-[12.5px] font-medium text-text">{agent}</td>
                  <td className="px-5 py-3 font-mono text-[11.5px] text-dim">{pass}</td>
                  <td className="px-5 py-3 text-right font-mono text-[11.5px] font-medium text-mint">
                    {delta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <div className="mt-3 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-3">
          <p className="bg-panel p-4 text-[12px] leading-6 text-dim">
            <strong className="font-medium text-text">短任务下限：</strong>六个短任务 176 会话合并降
            24.5%（每任务 21%–29%，2026-09-29）。
          </p>
          <p className="bg-panel p-4 text-[12px] leading-6 text-dim">
            <strong className="font-medium text-text">长会话：</strong>200K 窗口降 37.6%（$4.8627 →
            $3.0353/次，Opus 5.5，2026-10-04），经网关零压缩。
          </p>
          <p className="bg-panel p-4 text-[12px] leading-6 text-dim">
            <strong className="font-medium text-text">CI 任务：</strong>每次运行降
            37%–48%（2026-12-04，含 95% 区间），接法见无头 CI 文档。
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('docs/gateway-benchmarks')}
          className="mt-4 inline-flex items-center gap-1 font-mono text-[10.5px] text-mint transition-colors hover:text-mint-soft"
        >
          网关基准全文与方法 <ArrowUpRight size={11} />
        </button>
      </section>
    </div>
  );
}
