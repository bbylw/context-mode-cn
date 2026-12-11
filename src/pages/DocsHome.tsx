import { ArrowRight, BookOpen, Compass, FileText } from 'lucide-react';
import { NAV_GROUPS } from '../lib/nav';
import { NAV_META } from '../content/nav-meta';
import { navigate } from '../lib/router';

const GROUP_INTRO: Record<string, string> = {
  快速开始: '两个产品、一个理念，以及可以直接粘贴的提示词。',
  'Engine 插件': '免费本地插件：安装、工具、沙箱、搜索、诊断、基准。',
  'Gateway 网关': '可选托管服务：Recall、Memory、Protect、成本与选型。',
  参考与评测: '给 AI 的统一口径与许可证、社区信息。',
};

export function DocsHome() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <header className="max-w-3xl">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-emerald-300/90">
          <BookOpen size={13} /> 中文文档
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Context Mode <span className="text-gradient">中文全文档</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-dim">
          本站文档依据上游 README（github.com/mksglu/context-mode）与 contextmode.ai/docs
          结构化转述，共四组 {NAV_META.length} 页。 左侧选分组，右侧看页面；支持 ⌘K
          全文搜索与页内目录定位。
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => navigate('docs/overview')}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-2.5 text-sm font-bold text-[#05070d] transition hover:brightness-110"
          >
            <Compass size={15} /> 从「是什么」开始
          </button>
          <button
            type="button"
            onClick={() => navigate('docs/engine-install')}
            className="flex items-center gap-2 rounded-xl border border-line bg-panel/70 px-5 py-2.5 text-sm font-bold text-white transition hover:border-emerald-400/40"
          >
            直达安装 <ArrowRight size={14} />
          </button>
        </div>
      </header>

      <div className="mt-14 space-y-14">
        {NAV_GROUPS.map((g) => (
          <section key={g.name} aria-label={g.name}>
            <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-white">{g.name}</h2>
                <p className="mt-1 text-sm text-dim">{GROUP_INTRO[g.name] ?? ''}</p>
              </div>
              <span className="shrink-0 rounded-full border border-line bg-panel px-3 py-1 font-mono text-[11px] font-semibold text-faint">
                {g.pages.length} 页
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.pages.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => navigate(`docs/${p.slug}`)}
                  className="card-hover group rounded-2xl border border-line bg-panel/60 p-5 text-left"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-mono text-[11px] font-semibold text-faint">
                      <FileText size={12} className="text-emerald-300/80" />
                      /docs/{p.slug}
                    </span>
                    {p.featured && (
                      <span className="flex items-center gap-1 rounded-full bg-emerald-400/12 px-2 py-0.5 text-[10px] font-bold text-emerald-200">
                        <Sparkles size={10} /> 精选
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-[15px] font-bold text-white group-hover:text-emerald-100">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-dim">{p.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                    阅读 <ArrowRight size={12} className="transition group-hover:translate-x-0.5" />
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
