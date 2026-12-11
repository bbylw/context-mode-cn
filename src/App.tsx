import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import type { DocPage as DocPageT } from './content/types';
import { NAV_META } from './content/nav-meta';
import { NAV_GROUPS } from './lib/nav';
import { useHashRoute } from './lib/router';

const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const AgentsPage = lazy(() =>
  import('./pages/AgentsPage').then((m) => ({ default: m.AgentsPage })),
);
const BenchmarksPage = lazy(() =>
  import('./pages/BenchmarksPage').then((m) => ({ default: m.BenchmarksPage })),
);
const DocContent = lazy(() => import('./pages/DocPage').then((m) => ({ default: m.DocContent })));
const DocsHome = lazy(() => import('./pages/DocsHome').then((m) => ({ default: m.DocsHome })));
const ToolsPage = lazy(() => import('./pages/ToolsPage').then((m) => ({ default: m.ToolsPage })));

/** 文档区三级侧边栏：分组可折叠 + 当前页高亮（≥lg 显示）。 */
function DocsSidebar({ currentSlug }: { currentSlug?: string }) {
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(NAV_GROUPS.map((g) => [g.name, true])),
  );

  useEffect(() => {
    setOpen((prev) => {
      const next = { ...prev };
      for (const g of NAV_GROUPS) {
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
      {NAV_GROUPS.map((g) => {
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
  const meta = slug ? NAV_META.find((p) => p.slug === slug) : undefined;
  const [page, setPage] = useState<DocPageT | null>(null);
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    let alive = true;
    if (!slug) {
      setPage(null);
      setMissing(false);
      return;
    }
    setMissing(false);
    import('./content')
      .then((m) => {
        if (!alive) return;
        const found = m.getPage(slug);
        if (found) setPage(found);
        else {
          setPage(null);
          setMissing(true);
        }
      })
      .catch(() => alive && setMissing(true));
    return () => {
      alive = false;
    };
  }, [slug]);
  const activeSlug = meta?.slug;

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

const SITE = 'https://context-mode.ndjp.net';

const PAGE_DESCS: Record<string, string> = {
  overview: 'Context Mode 是什么：两个产品、一个理念，工具输出不进上下文窗口。',
  'engine-install': '11 款智能体各自的安装命令、检查、更新与卸载，含 npm 通用方式。',
  'engine-tools': '九个 ctx 工具参考：ctx_execute、ctx_search 等的参数、返回与示例。',
  'engine-how-it-works': 'hooks、沙箱与索引如何协作，一次工具调用的完整旅程。',
  'gateway-quick-start': '一条命令连接智能体到托管网关：登录、写配置、测试请求。',
  'gateway-recall': 'Recall 让长会话零压缩：近期窗口 + 旧工作索引 + 归档检索。',
  'gateway-memory': 'Memory 双时态记忆：每个事实两个时钟，跨会话跨智能体共享。',
};

function descFor(slug: string, title: string): string {
  return PAGE_DESCS[slug] ?? `${title} · Context Mode 中文文档（安装、工具、网关与基准）。`;
}

function canonicalFor(route: { kind: string; slug?: string }): string {
  switch (route.kind) {
    case 'doc':
      return route.slug ? `${SITE}/#/docs/${route.slug}` : `${SITE}/#/docs`;
    case 'tools':
      return `${SITE}/#/tools`;
    case 'agents':
      return `${SITE}/#/agents`;
    case 'benchmarks':
      return `${SITE}/#/benchmarks`;
    default:
      return `${SITE}/`;
  }
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function usePageMeta(title: string, description: string, canonical: string) {
  useEffect(() => {
    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [title, description, canonical]);
}

export default function App() {
  const route = useHashRoute();
  const page = useMemo(
    () =>
      route.kind === 'doc' && route.slug ? NAV_META.find((x) => x.slug === route.slug) : undefined,
    [route],
  );

  const meta = useMemo(() => {
    switch (route.kind) {
      case 'doc':
        return page
          ? {
              title: `${page.title} · Context Mode 中文站`,
              description: descFor(page.slug, page.title),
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

  usePageMeta(meta.title, meta.description, canonicalFor(route));

  return (
    <div className="min-h-screen bg-ink text-text">
      <a href="#main" className="skip-link">
        跳转到主要内容
      </a>
      <Header route={route} />
      <main id="main">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 pt-40 pb-32 text-center sm:px-6 lg:px-8">
              <p className="text-sm text-faint">正在加载页面…</p>
            </div>
          }
        >
          {route.kind === 'home' && <Home />}
          {route.kind === 'doc' && <DocsShell slug={route.slug} />}
          {route.kind === 'tools' && <ToolsPage />}
          {route.kind === 'agents' && <AgentsPage />}
          {route.kind === 'benchmarks' && <BenchmarksPage />}
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
