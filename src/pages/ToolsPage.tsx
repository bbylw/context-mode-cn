import {
  Braces,
  Code2,
  Database,
  FileSearch,
  History,
  Search,
  Stethoscope,
  Trash2,
  TrendingUp,
  RefreshCw,
} from 'lucide-react';
import { useState } from 'react';
import { navigate } from '../lib/router';
import { useRevealOnMount } from '../lib/useInView';

interface ToolDef {
  name: string;
  icon: typeof Code2;
  job: string;
  desc: string;
  inputs: string;
  reply: string;
  example: string;
  docSlug: string;
}

const TOOLS: ToolDef[] = [
  {
    name: 'ctx_execute',
    icon: Code2,
    job: '跑代码 · 找一个事实',
    desc: '在你的项目目录跑代码或 shell 命令，只有打印的内容回到模型。代码模式的核心工具。',
    inputs: 'language, code, file?, intent?, timeoutMs?, background?, summary?',
    reply: '打印内容最多 16,384 B；更大给 4,096 B 预览 + 全量进索引 + ctx_search 提示',
    example: 'ctx_execute({language:"shell",code:"git log --oneline -5"})',
    docSlug: 'engine-sandbox',
  },
  {
    name: 'ctx_batch',
    icon: Braces,
    job: '多命令一次跑完',
    desc: '一次调用跑多条 shell 命令，索引输出并回答多个查询。命令顺序执行。',
    inputs: 'commands[], queries[]（必填）',
    reply: '输出中匹配的部分 + 一行脚注（产生 / 返回字节）',
    example: 'ctx_batch({commands:["git log --oneline -5"],queries:["recent changes"]})',
    docSlug: 'engine-tools',
  },
  {
    name: 'ctx_index',
    icon: Database,
    job: '存下来日后搜',
    desc: '存文件、文件夹（遵循各层 .gitignore）、文本或 URL（抓取转 Markdown）到本机索引。',
    inputs: 'path?, content?, url?, source?（三选一必给其一）',
    reply: '来源标签（正斜杠路径）与已存块数；块上限 4,096 B',
    example: 'ctx_index({path:"docs/api.md"})',
    docSlug: 'engine-search',
  },
  {
    name: 'ctx_search',
    icon: Search,
    job: '找回存过的输出',
    desc: '在本项目索引中一次多查询检索；本会话命中优先，零命中时拼写修正。',
    inputs: 'queries[], scope?(session|worktree|project), source?, offset?, sort?, after?',
    reply: '每次至多 5 条命中（各 ≤800 B 或整块 ≤2,048 B）+ More 翻页行；中位数 1.7 ms',
    example: 'ctx_search({queries:["auth middleware"]})',
    docSlug: 'engine-search',
  },
  {
    name: 'ctx_resume',
    icon: History,
    job: '压缩后接上线程',
    desc: '把状态块交还给智能体（最后任务、变更文件、未解错误）；大行是带编号的指针。',
    inputs: 'session?, seq?',
    reply: '至多 2,048 B 状态块；用 seq 取回任意一整行',
    example: 'ctx_resume({})',
    docSlug: 'engine-long-sessions',
  },
  {
    name: 'ctx_stats',
    icon: TrendingUp,
    job: '看省了多少',
    desc: '按会话、项目、全部时间统计留在上下文之外的字节数，智能体原样展示。',
    inputs: '空对象 {}',
    reply: 'Markdown 统计表：原始 vs 进入上下文与节省比例、约省 token',
    example: 'ctx_stats({})',
    docSlug: 'engine-first-session',
  },
  {
    name: 'ctx_doctor',
    icon: Stethoscope,
    job: '检查安装 D1–D11',
    desc: '只读检查：版本、Node 与 node:sqlite、宿主配置与 hooks、MCP、项目、数据库、索引、hook 计时、shell。',
    inputs: '空对象 {}',
    reply: '一行一检查的表格：PASS 或给出修复命令；超大报告整份进索引',
    example: 'ctx_doctor({})',
    docSlug: 'engine-doctor',
  },
  {
    name: 'ctx_upgrade',
    icon: RefreshCw,
    job: '更新或卸载插件',
    desc: '更新本智能体的插件条目或卸载它；不动你自己的设置（如 hook 超时）。',
    inputs: 'mode?(upgrade|uninstall), confirmDelete?',
    reply: '改了什么的表格与是否需要重启智能体',
    example: 'ctx_upgrade({})',
    docSlug: 'engine-doctor',
  },
  {
    name: 'ctx_purge',
    icon: Trash2,
    job: '永久删除数据',
    desc: '删一个会话、一个已索引来源或本项目全部；只动本项目 context.db，一次写完成。',
    inputs: 'session?, source?, project?（恰给其一）',
    reply: '一行说明删了什么',
    example: 'ctx_purge({source:"old-docs"})',
    docSlug: 'engine-privacy',
  },
];

const TRY_IT = [
  {
    prompt:
      '获取 https://jsonplaceholder.typicode.com/photos。哪张照片标题最长（给 id 和标题）？标题含 "est" 的有多少张？',
    raw: '1,039,898 B',
    ctx: '393 B',
    saved: '99.96%',
  },
  {
    prompt: 'Linux syslog 里有多少次认证失败？哪 3 个远程主机造成的失败最多？',
    raw: '216,485 B',
    ctx: '566 B',
    saved: '99.7%',
  },
  {
    prompt: '在 react.dev 的 useEffect 页找连接聊天服务器并做清理的示例，列依赖数组规则。',
    raw: '601,984 B',
    ctx: '20,860 B',
    saved: '96.5%',
  },
  {
    prompt: '当前 Hacker News 首页前十条是什么？逐条给标题、点数与域名。',
    raw: '35,087 B',
    ctx: '1,501 B',
    saved: '95.7%',
  },
];

export function ToolsPage() {
  useRevealOnMount();
  const [copied, setCopied] = useState<string>('');

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(''), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <header className="max-w-3xl">
        <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-emerald-300/90">
          工具参考
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          九个 <span className="text-gradient">ctx 工具</span>，一件事一个
        </h1>
        <p className="mt-4 text-base leading-relaxed text-dim">
          智能体眼中插件的全部能力：跑代码、索引、搜索、接续、诊断、删数据。 多数任务从{' '}
          <code className="font-mono text-emerald-200">ctx_execute</code> 开始——
          代码模式的全部威力都在这一条里；其余八个各管一种收尾工作。
        </p>
      </header>

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {TOOLS.map((t, i) => (
          <article
            key={t.name}
            className="reveal card-hover flex h-full flex-col rounded-2xl border border-line bg-panel/60 p-5"
            style={{ transitionDelay: `${(i % 3) * 70}ms` }}
          >
            <header className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                  <t.icon size={16} />
                </span>
                <div>
                  <code className="font-mono text-sm font-bold text-white">{t.name}</code>
                  <div className="text-[11px] font-semibold text-faint">{t.job}</div>
                </div>
              </div>
            </header>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-dim">{t.desc}</p>
            <dl className="mt-4 space-y-2 text-[12px] leading-relaxed">
              <div>
                <dt className="font-bold text-faint">输入</dt>
                <dd className="mt-0.5 font-mono text-emerald-100/90">{t.inputs}</dd>
              </div>
              <div>
                <dt className="font-bold text-faint">返回</dt>
                <dd className="mt-0.5 text-dim">{t.reply}</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-center justify-between gap-2 rounded-lg bg-ink/70 px-3 py-2">
              <code
                className="min-w-0 truncate font-mono text-[11.5px] text-[#c9d6f2]"
                title={t.example}
              >
                {t.example}
              </code>
              <button
                type="button"
                onClick={() => copy(t.example, t.name)}
                className="shrink-0 rounded-md border border-line px-2 py-1 text-[11px] font-semibold text-dim transition hover:border-emerald-400/40 hover:text-white"
              >
                {copied === t.name ? '已复制' : '复制'}
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate(`docs/${t.docSlug}`)}
              className="mt-3 self-start text-xs font-bold text-emerald-300 transition hover:text-emerald-200"
            >
              详情文档 →
            </button>
          </article>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-white">
          <FileSearch size={20} className="text-emerald-300" /> 粘贴即见效：四个真实提示词
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-dim">
          2026-11-02 真实运行（Claude Code
          2.1.312，claude-haiku-5-5，2.0.0-next.26）。复制任意一条粘贴给你的智能体， 再运行{' '}
          <code className="font-mono text-emerald-200">/ctx-stats</code> 看本会话报告。
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {TRY_IT.map((r) => (
            <div key={r.prompt} className="rounded-2xl border border-line bg-panel/60 p-5">
              <p className="text-sm leading-relaxed text-white">「{r.prompt}」</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line/60 pt-3 font-mono text-[12px]">
                <span className="text-dim">原文 {r.raw}</span>
                <span className="text-emerald-300">上下文 {r.ctx}</span>
                <span className="ml-auto font-bold text-emerald-200">省 {r.saved}</span>
              </div>
              <button
                type="button"
                onClick={() => copy(r.prompt, r.prompt)}
                className="mt-3 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-dim transition hover:border-emerald-400/40 hover:text-white"
              >
                {copied === r.prompt ? '已复制，去智能体里粘贴' : '复制这条提示词'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
