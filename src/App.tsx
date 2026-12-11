import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ALL_PAGES, DOC_GROUPS, getPage } from './content';
import { useHashRoute } from './lib/router';
import { AgentsPage } from './pages/AgentsPage';
import { BenchmarksPage } from './pages/BenchmarksPage';
import { DocContent } from './pages/DocPage';
import { DocsHome } from './pages/DocsHome';
import { Home } from './pages/Home';
import { ToolsPage } from './pages/ToolsPage';

/** 文档区三级侧边栏：分组可折叠 + 当前页高亮（≥lg 显示）。 */
function DocsSidebar({ currentSlug }: { currentSlug?: string }) {
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(DOC_GROUPS.map((g) => [g.name, true])),
  );

  useEffect(() => {
    setOpen((prev) => {
      const next = { ...prev };
      for (const g of DOC_GROUPS) {
        if (g.pages.some((p) => p.slug === currentSlug)) next[g.name] = true;
      }
      return next;
    });
  }, [currentSlug]);

  const go = (slug: string) => {
    if (window.location.hash !== `#/docs/${slug}`) {
      window.location.hash = `/docs/${slug}`;
    }
  };

  return (
    <nav className="space-y-1" aria-label="文档目录">
      {DOC_GROUPS.map((g) => {
        const expanded = open[g.name] ?? true;
        return (
          <div key={g.name} className="pt-3 first:pt-0">
            <button
              type="button"
              onClick={() => setOpen((s) => ({ ...s, [g.name]: !expanded }))}
              className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-[11px] font-bold tracking-[0.14em] text-faint transition hover:text-dim"
              aria-expanded={expanded}
            >
              {g.name}
              <span className={`text-[10px] transition-transform ${expanded ? 'rotate-180' : ''}`}>
                ▾
              </span>
            </button>
            {expanded && (
              <ul className="mt-1 space-y-0.5">
                {g.pages.map((p) => {
                  const active = p.slug === currentSlug;
                  return (
                    <li key={p.slug}>
                      <button
                        type="button"
                        onClick={() => go(p.slug)}
                        className={`w-full rounded-lg px-3 py-1.5 text-left text-[13px] leading-snug transition ${
                          active
                            ? 'bg-emerald-400/10 font-bold text-emerald-200'
                            : 'text-dim hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {p.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function DocsShell({ slug }: { slug?: string }) {
  const page = slug ? getPage(slug) : undefined;
  const activeSlug = page?.slug;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto pt-24 pb-10 pr-3">
            <DocsSidebar currentSlug={activeSlug} />
          </div>
        </aside>
        <div className="min-w-0">
          {!slug ? (
            <DocsHome />
          ) : page ? (
            <DocContent page={page} />
          ) : (
            <div className="py-32 text-center">
              <p className="text-lg font-bold text-white">未找到该文档页：{slug}</p>
              <p className="mt-2 text-sm text-dim">它可能已更名或尚未翻译，可用顶部搜索找找看。</p>
              <button
                type="button"
                onClick={() => (window.location.hash = '/docs')}
                className="mt-6 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-2.5 text-sm font-bold text-[#05070d]"
              >
                返回文档首页
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}

export default function App() {
  const route = useHashRoute();
  const page = useMemo(
    () => (route.kind === 'doc' && route.slug ? getPage(route.slug) : undefined),
    [route],
  );

  const meta = useMemo(() => {
    switch (route.kind) {
      case 'doc':
        return page
          ? {
              title: `${page.title} · Context Mode 中文站`,
              description: page.desc,
            }
          : {
              title: '文档 · Context Mode 中文站',
              description: 'Context Mode 中文文档：安装、工具、网关与基准。',
            };
      case 'tools':
        return {
          title: '九个 ctx 工具 · Context Mode 中文站',
          description: 'ctx_execute、ctx_search 等九个 MCP 工具的输入、返回与示例。',
        };
      case 'agents':
        return {
          title: '11 款智能体适配 · Context Mode 中文站',
          description:
            'Claude Code、Codex、Gemini CLI、Qwen Code、Pi、OMP、OpenCode、Copilot CLI、Kiro、VS Code、ZCode 的安装与检查命令。',
        };
      case 'benchmarks':
        return {
          title: '基准测试 · Context Mode 中文站',
          description: '插件字节口径与网关美元口径的双轨基准，含本地复现命令。',
        };
      default:
        return {
          title: 'Context Mode 中文站 — 让上下文只留答案',
          description:
            '免费、本地运行的编码智能体插件：工具输出留在你的机器上，上下文只留答案。含完整中文文档与基准。',
        };
    }
  }, [route.kind, page]);

  usePageMeta(meta.title, meta.description);

  return (
    <div className="min-h-screen bg-ink text-text">
      <Header route={route} />
      <main>
        {route.kind === 'home' && <Home />}
        {route.kind === 'doc' && <DocsShell slug={route.slug} />}
        {route.kind === 'tools' && <ToolsPage />}
        {route.kind === 'agents' && <AgentsPage />}
        {route.kind === 'benchmarks' && <BenchmarksPage />}
      </main>
      <Footer />
    </div>
  );
}

// 保留引用避免 tree-shaking 误判（文档计数由 DocsHome 使用）
export const DOC_COUNT = ALL_PAGES.length;
