import {
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  FileSearch,
  History,
  RefreshCw,
  Search,
  Stethoscope,
  Trash2,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import { navigate } from '../lib/router';
import { useRevealOnMount } from '../lib/useInView';
import { CopyButton, Eyebrow, Reveal } from '../components/ui';

type ToolCategory = '运行' | '索引' | '会话' | '维护';

interface ToolDef {
  name: string;
  icon: LucideIcon;
  job: string;
  cat: ToolCategory;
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
    cat: '运行',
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
    cat: '运行',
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
    cat: '索引',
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
    cat: '索引',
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
    cat: '会话',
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
    cat: '会话',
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
    cat: '维护',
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
    cat: '维护',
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
    cat: '维护',
    desc: '删一个会话、一个已索引来源或本项目全部；只动本项目 context.db，一次写完成。',
    inputs: 'session?, source?, project?（恰给其一）',
    reply: '一行说明删了什么',
    example: 'ctx_purge({source:"old-docs"})',
    docSlug: 'engine-privacy',
  },
];

const CATS: ('全部' | ToolCategory)[] = ['全部', '运行', '索引', '会话', '维护'];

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
  const [cat, setCat] = useState<(typeof CATS)[number]>('全部');

  const visible = cat === '全部' ? TOOLS : TOOLS.filter((t) => t.cat === cat);

  return (
    <div className="wrap pt-24 pb-24">
      <header className="max-w-[720px]">
        <Eyebrow>工具参考 / 01</Eyebrow>
        <h1 className="mt-4 text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance sm:text-[2.6rem]">
          九个 ctx 工具，一件事一个
        </h1>
        <p className="mt-4 max-w-[58ch] text-[13.5px] leading-7 text-dim">
          智能体眼中插件的全部能力：跑代码、索引、搜索、接续、诊断、删数据。 多数任务从{' '}
          <code className="rounded-[3px] bg-white/5 px-1 py-0.5 font-mono text-[12px] text-mint-soft">
            ctx_execute
          </code>{' '}
          开始——代码模式的全部威力都在这一条里；其余八个各管一种收尾工作。
        </p>
      </header>

      <div className="mt-8 flex flex-wrap items-center gap-1.5 border-y border-line py-2.5">
        {CATS.map((c) => {
          const count = c === '全部' ? TOOLS.length : TOOLS.filter((t) => t.cat === c).length;
          const active = c === cat;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={active}
              className={`flex h-7 items-center gap-1.5 rounded-[3px] px-2.5 text-[12px] font-medium transition-colors ${
                active ? 'bg-mint text-ink' : 'text-dim hover:bg-white/[0.04] hover:text-text'
              }`}
            >
              {c}
              <span className={`font-mono text-[9.5px] ${active ? 'text-ink/60' : 'text-faint'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((t) => (
          <Reveal key={t.name} className="min-w-0">
            <article className="group flex h-full min-w-0 flex-col rounded-[6px] border border-line bg-panel p-5 transition-colors hover:border-line-hover hover:bg-panel/80">
              <header className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <t.icon size={16} className="text-mint" />
                  <code className="font-mono text-[13px] font-medium text-text">{t.name}</code>
                </div>
                <span className="rounded-[2px] border border-line px-1.5 py-0.5 font-mono text-[9.5px] text-faint">
                  {t.cat}
                </span>
              </header>
              <p className="mt-1.5 font-mono text-[10px] tracking-[0.06em] text-faint">{t.job}</p>
              <p className="mt-3 text-[12.5px] leading-6 text-dim break-words">{t.desc}</p>

              <dl className="mt-4 flex-1 space-y-2.5 border-t border-line-soft pt-3.5">
                <div>
                  <dt className="font-mono text-[9.5px] tracking-[0.1em] text-faint uppercase">
                    输入
                  </dt>
                  <dd className="mt-0.5 font-mono text-[10.5px] leading-5 [overflow-wrap:anywhere] text-mint-soft/90 tabular">
                    {t.inputs}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] tracking-[0.1em] text-faint uppercase">
                    返回
                  </dt>
                  <dd className="mt-0.5 text-[11.5px] leading-5 break-words text-dim">{t.reply}</dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center gap-2 rounded-[3px] border border-line bg-ink px-2.5 py-1.5">
                <code className="min-w-0 flex-1 truncate font-mono text-[10.5px] text-[#cfd0d6]">
                  {t.example}
                </code>
                <CopyButton text={t.example} tone="bare" />
              </div>

              <button
                type="button"
                onClick={() => navigate(`docs/${t.docSlug}`)}
                className="mt-3 inline-flex items-center gap-1 self-start font-mono text-[10.5px] text-mint transition-colors hover:text-mint-soft"
              >
                详情文档{' '}
                <ArrowUpRight
                  size={11}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </article>
          </Reveal>
        ))}
      </div>

      <section className="mt-16">
        <div className="flex items-end justify-between gap-4 border-t border-line pt-6">
          <div>
            <h2 className="flex items-center gap-2 text-[17px] font-semibold tracking-tight text-text">
              <FileSearch size={17} className="text-mint" /> 粘贴即见效：四个真实提示词
            </h2>
            <p className="mt-2 max-w-[62ch] text-[12.5px] leading-6 text-dim">
              2026-11-02 真实运行（Claude Code 2.1.312，claude-haiku-5-5，2.0.0-next.26）。
              复制任意一条粘贴给你的智能体， 再运行{' '}
              <span className="font-mono text-mint-soft">/ctx-stats</span> 看本会话报告。
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-2">
          {TRY_IT.map((r) => (
            <div key={r.prompt} className="flex flex-col bg-panel p-5">
              <p className="flex-1 text-[13px] leading-7 text-text">「{r.prompt}」</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line-soft pt-3 font-mono text-[10.5px]">
                <span className="text-faint">原文 {r.raw}</span>
                <span className="text-mint">上下文 {r.ctx}</span>
                <span className="ml-auto font-medium text-mint">省 {r.saved}</span>
              </div>
              <div className="mt-3">
                <CopyButton text={r.prompt} label="复制这条提示词" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
