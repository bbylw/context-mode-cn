import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  FileText,
  PlugZap,
  Sparkles,
} from 'lucide-react';
import { NAV_GROUPS } from '../lib/nav';
import { NAV_META } from '../content/nav-meta';
import { navigate } from '../lib/router';

const GROUP_INTRO: Record<string, string> = {
  快速开始: '两个产品、一个理念，以及可以直接粘贴的提示词。',
  'Engine 插件': '免费本地插件：安装、工具、沙箱、搜索、诊断、基准。',
  'Gateway 网关': '可选托管服务：Recall、Memory、Protect、成本与选型。',
  参考与评测: '给 AI 的统一口径与许可证、社区信息。',
};

const QUICK_PATHS: {
  step: string;
  title: string;
  desc: string;
  path: string;
  icon: typeof Compass;
}[] = [
  {
    step: '01',
    title: '认识两个产品',
    desc: 'Engine 在本地处理工具输出，Gateway 可选托管。',
    path: 'docs/overview',
    icon: Compass,
  },
  {
    step: '02',
    title: '装好插件',
    desc: '11 款智能体各有自己的安装命令。',
    path: 'docs/engine-install',
    icon: PlugZap,
  },
  {
    step: '03',
    title: '接上网关',
    desc: '可选：Recall、Memory、Protect 与成本视图。',
    path: 'docs/gateway-quick-start',
    icon: Sparkles,
  },
];

export function DocsHome() {
  return (
    <div className="pt-24 pb-24">
      <header className="max-w-[720px]">
        <p className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-mint uppercase">
          <BookOpen size={12} /> 文档 / {NAV_META.length} 页
        </p>
        <h1 className="mt-4 text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance sm:text-[2.6rem]">
          Context Mode 文档中心
        </h1>
        <p className="mt-4 max-w-[58ch] text-[13.5px] leading-7 text-dim">
          本站文档依据上游 README（github.com/mksglu/context-mode）与 contextmode.ai/docs
          结构化转述，共四组 {NAV_META.length} 页。左侧选分组， 右侧看页面；支持 ⌘K
          全文搜索与页内目录定位。
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => navigate('docs/overview')}
            className="inline-flex h-9 items-center gap-2 rounded-[4px] bg-mint px-4 text-[12.5px] font-semibold text-ink transition-colors hover:bg-mint-soft"
          >
            <Compass size={14} /> 从「是什么」开始
          </button>
          <button
            type="button"
            onClick={() => navigate('docs/engine-install')}
            className="inline-flex h-9 items-center gap-2 rounded-[4px] border border-line px-4 text-[12.5px] font-semibold text-text transition-colors hover:border-line-hover hover:bg-white/[0.02]"
          >
            直达安装 <ArrowRight size={13} />
          </button>
        </div>
      </header>

      {/* 推荐阅读顺序：三步走完文档主线 */}
      <div className="mt-10 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-3">
        {QUICK_PATHS.map((p) => (
          <button
            key={p.step}
            type="button"
            onClick={() => navigate(p.path)}
            className="group bg-ink p-4 text-left transition-colors hover:bg-panel"
          >
            <span className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-faint">
              <span>STEP {p.step}</span>
              <p.icon size={13} className="text-mint" />
            </span>
            <span className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-text transition-colors group-hover:text-mint">
              {p.title}
              <ArrowRight
                size={12}
                className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
              />
            </span>
            <span className="mt-1 block text-[12px] leading-5 text-dim">{p.desc}</span>
          </button>
        ))}
      </div>

      <div className="mt-14 space-y-12">
        {NAV_GROUPS.map((g, gi) => (
          <section key={g.name} aria-label={g.name}>
            <div className="flex flex-wrap items-end justify-between gap-3 border-t border-line pt-5">
              <div>
                <h2 className="text-[16px] font-semibold tracking-tight text-text">
                  <span className="mr-2.5 font-mono text-[10.5px] text-faint">
                    {String(gi + 1).padStart(2, '0')}
                  </span>
                  {g.name}
                </h2>
                <p className="mt-1 text-[12.5px] text-dim">{GROUP_INTRO[g.name] ?? ''}</p>
              </div>
              <span className="font-mono text-[10px] text-faint tabular">
                {g.pages.length} PAGES
              </span>
            </div>

            <div className="mt-2 grid md:grid-cols-2 md:gap-x-10">
              {g.pages.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => navigate(`docs/${p.slug}`)}
                  className="group -mx-2 flex items-start gap-3 rounded-[4px] border-b border-line-soft px-2 py-3.5 text-left transition-colors hover:bg-white/[0.018]"
                >
                  <span className="mt-0.5 w-5 shrink-0 font-mono text-[10px] text-faint tabular">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="text-[13.5px] font-medium text-text transition-colors group-hover:text-mint">
                        {p.title}
                      </span>
                      {p.featured && <Sparkles size={11} className="shrink-0 text-mint" />}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-[12px] leading-5 text-dim">
                      {p.desc}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={13}
                    className="mt-1 shrink-0 text-faint opacity-0 transition group-hover:opacity-100"
                  />
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-12 flex items-center gap-2 border-t border-line pt-5 font-mono text-[10.5px] text-faint">
        <FileText size={12} /> 内容依据上游 README 与 contextmode.ai/docs 整理
      </p>
    </div>
  );
}
