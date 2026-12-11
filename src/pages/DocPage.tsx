import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, FileText, ListTree } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { DocPage as DocPageT } from '../content/types';
import { navNeighbors } from '../lib/nav';
import { renderMarkdown } from '../lib/md';
import { navigate } from '../lib/router';
import { CopyButton } from '../components/ui';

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
      { rootMargin: '-76px 0px -70% 0px', threshold: 0 },
    );
    headings.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tocHeadings]);

  const firstPrompt = (() => {
    const m = page.body.match(/```text\n([\s\S]*?)```/);
    return m ? m[1].trim() : null;
  })();

  return (
    <div className="pt-24 pb-24">
      <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_196px]">
        <article ref={articleRef} className="min-w-0 max-w-[760px]">
          <header className="border-b border-line pb-7">
            <p className="font-mono text-[10.5px] tracking-[0.12em] text-mint uppercase">
              {page.group}
              {page.featured && <span className="ml-2 text-faint">/ 精选</span>}
            </p>
            <h1 className="mt-3 text-[1.85rem] leading-[1.15] font-semibold tracking-[-0.03em] text-balance text-text sm:text-[2.15rem]">
              {page.title}
            </h1>
            <p className="mt-3 max-w-[62ch] text-[13.5px] leading-7 text-dim">{page.desc}</p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10.5px] text-faint">/docs/{page.slug}</span>
              {firstPrompt && <CopyButton text={firstPrompt} label="复制提示词" />}
              <a
                href="https://github.com/mksglu/context-mode"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10.5px] text-faint transition-colors hover:text-mint"
              >
                上游仓库 <ExternalLink size={10} />
              </a>
            </div>

            <button
              type="button"
              onClick={() => navigate('docs')}
              className="mt-5 flex w-full items-center gap-2 rounded-[4px] border border-line px-3 py-2.5 text-[12.5px] text-dim transition-colors hover:border-line-hover hover:bg-white/[0.02] hover:text-text lg:hidden"
            >
              <BookOpen size={14} className="text-mint" /> 查看全部文档目录
            </button>
          </header>

          <div
            className="prose-cn mt-8"
            // 内容为本站自有 Markdown，已在渲染器内转义
            dangerouslySetInnerHTML={{ __html: rendered.html }}
          />

          <nav
            className="mt-16 grid gap-3 border-t border-line pt-6 sm:grid-cols-2"
            aria-label="相邻页面"
          >
            {prev ? (
              <button
                type="button"
                onClick={() => navigate(`docs/${prev.slug}`)}
                className="group rounded-[4px] border border-line px-4 py-3 text-left transition-colors hover:border-line-hover hover:bg-white/[0.02]"
              >
                <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-faint uppercase">
                  <ArrowLeft size={11} /> 上一篇
                </span>
                <span className="mt-1.5 block text-[13px] font-medium text-text transition-colors group-hover:text-mint">
                  {prev.title}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] text-faint">{prev.group}</span>
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button
                type="button"
                onClick={() => navigate(`docs/${next.slug}`)}
                className="group rounded-[4px] border border-line px-4 py-3 text-left transition-colors hover:border-line-hover hover:bg-white/[0.02] sm:text-right"
              >
                <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-faint uppercase sm:justify-end">
                  下一篇 <ArrowRight size={11} />
                </span>
                <span className="mt-1.5 block text-[13px] font-medium text-text transition-colors group-hover:text-mint">
                  {next.title}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] text-faint">{next.group}</span>
              </button>
            )}
          </nav>

          <p className="mt-10 flex flex-wrap items-center gap-2 font-mono text-[10px] text-faint">
            <FileText size={11} />
            内容依据上游 README 与 contextmode.ai/docs 整理
            <a
              href="https://contextmode.ai/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-mint/80 transition-colors hover:text-mint"
            >
              英文原页 <ExternalLink size={10} />
            </a>
          </p>
        </article>

        <aside className="hidden xl:block">
          <div className="sticky top-14 space-y-7 py-1">
            <div>
              <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-faint uppercase">
                <ListTree size={11} /> 本页目录
              </p>
              {tocHeadings.length === 0 ? (
                <p className="mt-3 text-[11px] text-faint">（本页无小节标题）</p>
              ) : (
                <ul className="mt-2.5 border-l border-line">
                  {tocHeadings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById(h.id)
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className={`-ml-px block border-l py-1.5 text-[11.5px] leading-4 transition-colors ${
                          h.level === 3 ? 'pl-5' : 'pl-3'
                        } ${
                          activeId === h.id
                            ? 'border-mint bg-mint/[0.04] text-mint'
                            : 'border-transparent text-faint hover:bg-white/[0.02] hover:text-dim'
                        }`}
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-line pt-4">
              <p className="font-mono text-[10px] tracking-[0.12em] text-faint uppercase">
                快速入口
              </p>
              <ul className="mt-2.5 space-y-2">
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
                      className="text-left text-[11.5px] text-dim transition-colors hover:text-mint"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
