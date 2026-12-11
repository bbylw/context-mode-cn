import { ChevronDown } from 'lucide-react';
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
    <nav aria-label="文档目录">
      {NAV_GROUPS.map((g) => {
        const expanded = open[g.name] ?? true;
        return (
          <div key={g.name} className="border-b border-line-soft pb-3 last:border-0">
            <button
              type="button"
              onClick={() => setOpen((s) => ({ ...s, [g.name]: !expanded }))}
              className="group flex w-full items-center justify-between py-2.5 pl-3 text-left font-mono text-[10px] font-medium tracking-[0.12em] text-faint uppercase transition-colors hover:text-dim"
              aria-expanded={expanded}
            >
              <span className="flex items-center gap-2">
                {g.name}
                <span className="font-mono text-[9px] tracking-normal text-faint/60 tabular">
                  {g.pages.length}
                </span>
              </span>
              <ChevronDown
                size={12}
                className={`shrink-0 transition-transform duration-200 ${
                  expanded ? 'rotate-0' : '-rotate-90'
                } group-hover:text-dim`}
              />
            </button>
            {expanded && (
              <ul className="space-y-px pb-1">
                {g.pages.map((p) => {
                  const active = p.slug === currentSlug;
                  return (
                    <li key={p.slug}>
                      <button
                        type="button"
                        onClick={() => go(p.slug)}
                        aria-current={active ? 'page' : undefined}
                        className={`w-full border-l py-1.5 pr-2 pl-3 text-left text-[12.5px] leading-5 transition-colors ${
                          active
                            ? 'border-mint bg-mint/[0.04] font-medium text-mint'
                            : 'border-transparent text-dim hover:border-line-hover hover:bg-white/[0.02] hover:text-text'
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
    setPage(null);
    setMissing(false);
    if (!slug) return;
    import('./content')
      .then((m) => {
        if (!alive) return;
        const found = m.getPage(slug);
        if (found) setPage(found);
        else setMissing(true);
      })
      .catch(() => {
        if (alive) setMissing(true);
      });
    return () => {
      alive = false;
    };
  }, [slug]);
  const activeSlug = meta?.slug;

  return (
    <div className="wrap">
      <div className="grid gap-10 lg:grid-cols-[232px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="pt-24">
            <div className="sticky top-14 max-h-[calc(100vh-56px)] overflow-y-auto pb-8 pr-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <p className="mb-2 font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
                文档目录
              </p>
              <DocsSidebar currentSlug={activeSlug} />
            </div>
          </div>
        </aside>
        <div className="min-w-0">
          {!slug ? (
            <DocsHome />
          ) : page ? (
            <DocContent page={page} />
          ) : !missing ? (
            <div className="min-h-[60vh] pt-32">
              <p className="font-mono text-[10.5px] tracking-[0.12em] text-faint uppercase">
                正在加载文档…
              </p>
              <div className="mt-5 h-px w-40 bg-line" aria-hidden="true" />
            </div>
          ) : (
            <div className="py-32">
              <p className="font-mono text-[10.5px] tracking-[0.12em] text-mint uppercase">
                404 / 文档
              </p>
              <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text">
                未找到该文档页：{slug}
              </h1>
              <p className="mt-2 text-[13px] text-dim">
                它可能已更名或尚未翻译，可用顶部搜索找找看。
              </p>
              <button
                type="button"
                onClick={() => (window.location.hash = '/docs')}
                className="mt-6 inline-flex h-10 items-center gap-2 rounded-[4px] bg-mint px-4 text-[13px] font-semibold text-ink"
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
  return PAGE_DESCS[slug] ?? `${title} · Context Mode 文档（安装、工具、网关与基准）。`;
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
              title: `${page.title} · Context Mode`,
              description: descFor(page.slug, page.title),
            }
          : {
              title: '文档 · Context Mode',
              description: 'Context Mode 文档：安装、工具、网关与基准。',
            };
      case 'tools':
        return {
          title: '九个 ctx 工具 · Context Mode',
          description: 'ctx_execute、ctx_search 等九个 MCP 工具的输入、返回与示例。',
        };
      case 'agents':
        return {
          title: '11 款智能体适配 · Context Mode',
          description:
            'Claude Code、Codex、Gemini CLI、Qwen Code、Pi、OMP、OpenCode、Copilot CLI、Kiro、VS Code、ZCode 的安装与检查命令。',
        };
      case 'benchmarks':
        return {
          title: '基准测试 · Context Mode',
          description: '插件字节口径与网关美元口径的双轨基准，含本地复现命令。',
        };
      default:
        return {
          title: 'Context Mode — 让上下文只留答案',
          description:
            '免费、本地运行的编码智能体插件：工具输出留在你的机器上，上下文只留答案。含完整文档与基准。',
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
            <div className="wrap pt-40 pb-32">
              <p className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
                正在加载页面…
              </p>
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
