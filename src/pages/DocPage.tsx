import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  ExternalLink,
  FileText,
  ListTree,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { DocPage as DocPageT } from '../content/types';
import { navNeighbors } from '../lib/nav';
import { renderMarkdown } from '../lib/md';
import { navigate } from '../lib/router';
import { CopyButton } from '../components/ui';

export function DocContent({ page }: { page: DocPageT }) {
  const articleRef = useRef<HTMLDivElement>(null);
  // 正文开头的一级标题与页首标题重复，渲染前去掉，目录也随之少一行重复项
  const bodyMd = useMemo(() => {
    const lead = page.body.match(/^\s*#\s+(.+)\n/);
    if (lead && lead[1].trim() === page.title.trim()) return page.body.slice(lead[0].length);
    return page.body;
  }, [page.body, page.title]);
  const rendered = useMemo(() => renderMarkdown(bodyMd), [bodyMd]);
  const { prev, next } = navNeighbors(page.slug);
  const [activeId, setActiveId] = useState<string>('');

  // 站内链接重写：把指向 docs 的普通 <a> 转成 hash 路由跳转；页内锚点改为滚动
  useEffect(() => {
    const root = articleRef.current;
    if (!root) return;
    const onClick = async (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const copyBtn = target.closest<HTMLElement>('[data-copy]');
      if (copyBtn) {
        const code = copyBtn.closest('.md-code')?.querySelector('code')?.textContent ?? '';
        try {
          await navigator.clipboard.writeText(code);
          copyBtn.classList.add('is-copied');
          copyBtn.textContent = '已复制';
          setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            copyBtn.textContent = '复制';
          }, 1600);
        } catch {
          /* clipboard unavailable */
        }
        return;
      }
      const a = target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href') ?? '';
      if (href.startsWith('/docs/') && !href.startsWith('http')) {
        e.preventDefault();
        navigate(href.slice(1));
      } else if (href.startsWith('#') && !href.startsWith('#/')) {
        // 不能改 hash（会切路由），直接滚动到本节
        e.preventDefault();
        document
          .getElementById(href.slice(1))
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  // 阅读时长按每分钟 400 字估算，取整分钟
  const minutes = Math.max(1, Math.round(page.body.replace(/\s+/g, '').length / 400));

  return (
    <div className="pt-24 pb-24">
      <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_196px]">
        <article ref={articleRef} className="min-w-0 max-w-[760px]">
          <header className="border-b border-line pb-7">
            <p className="flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] tracking-[0.12em] uppercase">
              <button
                type="button"
                onClick={() => navigate('docs')}
                className="text-mint transition-colors hover:text-mint-soft"
              >
                文档
              </button>
              <span className="text-faint/60">/</span>
              <span className="text-faint">{page.group}</span>
              {page.featured && <span className="ml-1 text-faint">· 精选</span>}
            </p>
            <h1 className="mt-3 text-[1.85rem] leading-[1.15] font-semibold tracking-[-0.03em] text-balance text-text sm:text-[2.15rem]">
              {page.title}
            </h1>
            <p className="mt-3 max-w-[62ch] text-[13.5px] leading-7 text-dim">{page.desc}</p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-faint tabular">
                <Clock size={11} /> 约 {minutes} 分钟
              </span>
              <span className="h-3 w-px bg-line" aria-hidden="true" />
              <span className="font-mono text-[10.5px] text-faint tabular">
                {tocHeadings.length} 个标题
              </span>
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

          {/* 窄屏：本页目录折叠面板；桌面由右侧目录承担 */}
          {tocHeadings.length > 0 && (
            <details className="group mt-5 rounded-[4px] border border-line xl:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-3.5 py-2.5 font-mono text-[10.5px] tracking-[0.1em] text-dim uppercase transition-colors hover:text-text [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2">
                  <ListTree size={12} className="text-mint" /> 本页目录
                  <span className="text-faint tabular">{tocHeadings.length}</span>
                </span>
                <ChevronDown size={13} className="transition-transform group-open:rotate-180" />
              </summary>
              <ul className="border-t border-line-soft px-3.5 py-2">
                {tocHeadings.map((h) => (
                  <li key={h.id}>
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById(h.id)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                      className={`block w-full py-1.5 text-left text-[12.5px] leading-5 text-dim transition-colors hover:text-mint ${
                        h.level === 3 ? 'pl-3' : ''
                      }`}
                    >
                      {h.text}
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}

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
