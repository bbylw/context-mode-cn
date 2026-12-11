import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileText,
  ListTree,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { DocPage as DocPageT } from '../content/types';
import { navNeighbors } from '../lib/nav';
import { renderMarkdown } from '../lib/md';
import { navigate } from '../lib/router';

function CopyPrompt({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="flex items-center gap-1.5 rounded-lg border border-line bg-panel/80 px-3 py-1.5 text-xs font-semibold text-dim transition hover:border-emerald-400/40 hover:text-white"
    >
      {copied ? <Check size={13} className="text-emerald-300" /> : <Copy size={13} />}
      {copied ? '已复制' : '复制提示词'}
    </button>
  );
}

export function DocContent({ page }: { page: DocPageT }) {
  const articleRef = useRef<HTMLDivElement>(null);
  const rendered = useMemo(() => renderMarkdown(page.body), [page.body]);
  const { prev, next } = navNeighbors(page.slug);
  const [activeId, setActiveId] = useState<string>('');

  // 站内链接重写：把指向 docs 锚点的普通 <a> 转成 hash 路由跳转点击
  useEffect(() => {
    const root = articleRef.current;
    if (!root) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a');
      if (!a) return;
      const href = a.getAttribute('href') ?? '';
      if (href.startsWith('/docs/') && !href.startsWith('http')) {
        e.preventDefault();
        navigate(href.slice(1));
      }
    };
    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, []);

  // 当前可视标题高亮
  const tocHeadings = rendered.toc.filter((h) => h.level <= 3);
  useEffect(() => {
    const root = articleRef.current;
    if (!root || tocHeadings.length === 0) return;
    const headings = tocHeadings
      .map((h) => root.querySelector<HTMLElement>(`#${CSS.escape(h.id)}`))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveId((e.target as HTMLElement).id);
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 },
    );
    headings.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tocHeadings]);

  const firstPrompt = (() => {
    const m = page.body.match(/```text\n([\s\S]*?)```/);
    return m ? m[1].trim() : null;
  })();

  return (
    <div className="w-full pt-28 pb-24">
      <div className="grid gap-10 xl:grid-cols-[210px_minmax(0,1fr)_200px]">
        {/* ---------- 左侧目录（宽屏） ---------- */}
        <aside className="hidden xl:block">
          <div className="sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto pr-2">
            <p className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-faint">
              <ListTree size={13} /> 本页目录
            </p>
            {tocHeadings.length === 0 ? (
              <p className="text-xs text-faint">（本页无小节标题）</p>
            ) : (
              <ul className="space-y-1.5 border-l border-line/70">
                {tocHeadings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? 'ml-4' : ''}>
                    <a
                      href={`#${h.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById(h.id)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className={`-ml-px block border-l-2 py-1 pl-3 text-[13px] leading-snug transition ${
                        activeId === h.id
                          ? 'border-emerald-300 font-semibold text-emerald-200'
                          : 'border-transparent text-dim hover:text-white'
                      }`}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>

        {/* ---------- 正文 ---------- */}
        <article ref={articleRef} className="min-w-0 w-full">
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/8 px-3 py-1 text-[11px] font-bold text-emerald-200">
                {page.group}
              </span>
              {page.featured && (
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/8 px-3 py-1 text-[11px] font-bold text-cyan-200">
                  精选页
                </span>
              )}
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {page.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-dim">{page.desc}</p>
            <button
              type="button"
              onClick={() => navigate('docs')}
              className="mb-4 flex w-full items-center gap-2 rounded-xl border border-line bg-panel/70 px-4 py-3 text-sm font-semibold text-dim transition hover:border-emerald-400/40 hover:text-white lg:hidden"
            >
              <BookOpen size={16} className="text-emerald-300" /> 查看文档目录（全部文档）
            </button>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[12px] text-faint">/docs/{page.slug}</span>
              {firstPrompt && <CopyPrompt text={firstPrompt} />}
              <a
                href="https://github.com/mksglu/context-mode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-semibold text-faint transition hover:text-emerald-300"
              >
                上游仓库 <ExternalLink size={12} />
              </a>
            </div>
          </header>

          <div
            className="prose-cn"
            // 内容为本站自有 Markdown，已在渲染器内转义
            dangerouslySetInnerHTML={{ __html: rendered.html }}
          />

          {/* 上/下一篇 */}
          <nav
            className="mt-16 grid gap-3 border-t border-line pt-8 sm:grid-cols-2"
            aria-label="相邻页面"
          >
            {prev ? (
              <button
                type="button"
                onClick={() => navigate(`docs/${prev.slug}`)}
                className="group rounded-2xl border border-line bg-panel/60 p-5 text-left transition hover:border-emerald-400/40"
              >
                <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-faint">
                  <ArrowLeft size={12} /> 上一篇
                </span>
                <span className="mt-2 block text-sm font-bold text-white group-hover:text-emerald-200">
                  {prev.title}
                </span>
                <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-dim">
                  {prev.group}
                </span>
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button
                type="button"
                onClick={() => navigate(`docs/${next.slug}`)}
                className="group rounded-2xl border border-line bg-panel/60 p-5 text-right transition hover:border-emerald-400/40"
              >
                <span className="flex items-center justify-end gap-1.5 text-[11px] font-bold tracking-wider text-faint">
                  下一篇 <ArrowRight size={12} />
                </span>
                <span className="mt-2 block text-sm font-bold text-white group-hover:text-emerald-200">
                  {next.title}
                </span>
                <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-dim">
                  {next.group}
                </span>
              </button>
            )}
          </nav>

          <p className="mt-10 flex items-center gap-2 text-xs text-faint">
            <FileText size={13} />
            内容依据上游 README 与 contextmode.ai/docs 中文转述；数字口径与日期见正文注记。
            <a
              href="https://contextmode.ai/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-300/90 hover:text-emerald-200"
            >
              英文原页 <ExternalLink size={11} />
            </a>
          </p>
        </article>

        {/* ---------- 右侧：本页目录（中屏）/ 快速入口 ---------- */}
        <aside className="hidden xl:block">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-2xl border border-line bg-panel/60 p-5">
              <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-faint">
                <BookOpen size={13} /> 快速入口
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {[
                  { label: '安装插件', path: 'docs/engine-install' },
                  { label: '试一试提示词', path: 'docs/try-it' },
                  { label: '九个 ctx 工具', path: 'docs/engine-tools' },
                  { label: '网关快速开始', path: 'docs/gateway-quick-start' },
                  { label: '基准测试', path: 'benchmarks' },
                ].map((l) => (
                  <li key={l.path}>
                    <button
                      type="button"
                      onClick={() => navigate(l.path)}
                      className="text-dim transition hover:text-emerald-300"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-panel/60 p-5">
              <p className="text-[11px] font-bold tracking-[0.18em] text-faint">本页信息</p>
              <dl className="mt-3 space-y-2 text-[13px]">
                <div className="flex justify-between">
                  <dt className="text-faint">分组</dt>
                  <dd className="font-semibold text-white">{page.group}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-faint">路径</dt>
                  <dd className="font-mono text-[12px] text-emerald-200">/docs/{page.slug}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-faint">小节</dt>
                  <dd className="font-semibold text-white">{tocHeadings.length} 节</dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
