import { ArrowRight, FileText, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { NAV_META } from '../content/nav-meta';
import { navigate } from '../lib/router';
import type { DocPage } from '../content/types';
import { highlightParts, loadSearchIndex, searchDocs } from '../lib/search';

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  return (
    <>
      {highlightParts(text, terms).map((part, i) =>
        part.hit ? (
          <mark key={i} className="rounded-[2px] bg-mint/25 px-0.5 text-mint-soft">
            {part.text}
          </mark>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState<DocPage[] | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    loadSearchIndex()
      .then((p) => alive && setPages(p))
      .catch(() => alive && setPages([]));
    return () => {
      alive = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [open]);

  const hits = useMemo(() => (open && pages ? searchDocs(query, pages) : []), [open, query, pages]);
  const terms = useMemo(() => query.trim().split(/\s+/).filter(Boolean), [query]);
  const recent = useMemo(() => {
    if (!pages) return [];
    return NAV_META.slice(0, 5)
      .map((meta) => pages.find((p) => p.slug === meta.slug))
      .filter((p): p is DocPage => !!p);
  }, [pages]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-idx="${active}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  const go = (slug: string) => {
    onClose();
    navigate(`docs/${slug}`);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (hits.length ? (a + 1) % hits.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (hits.length ? (a - 1 + hits.length) % hits.length : 0));
    } else if (e.key === 'Enter' && hits[active]) {
      e.preventDefault();
      go(hits[active].page.slug);
    } else if (e.key === 'Tab') {
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
        'input, button, [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[10vh] backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={panelRef}
        className="w-full max-w-[620px] overflow-hidden rounded-[6px] border border-line bg-panel shadow-[0_32px_80px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="搜索文档"
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search size={16} className="text-mint" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索文档：安装、ctx_execute、Recall…"
            className="search-input w-full bg-transparent text-[14px] text-text outline-none placeholder:text-faint"
            role="combobox"
            aria-expanded={hits.length > 0}
            aria-controls="search-results"
            aria-activedescendant={
              hits[active] ? `search-hit-${hits[active].page.slug}` : undefined
            }
            aria-label="搜索文档"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-[3px] p-1.5 text-faint transition-colors hover:bg-white/5 hover:text-text"
            aria-label="关闭搜索"
          >
            <X size={15} />
          </button>
        </div>

        <div
          ref={listRef}
          id="search-results"
          role="listbox"
          aria-label="搜索结果"
          className="max-h-[52vh] overflow-y-auto p-1.5"
        >
          {query.trim() === '' ? (
            <>
              <p className="px-3 pt-2 pb-1.5 font-mono text-[10.5px] tracking-[0.12em] text-faint uppercase">
                最近常用
              </p>
              {recent.length === 0 ? (
                <div className="px-3 py-6 text-[13px] text-faint">正在建立索引…</div>
              ) : (
                recent.map((page, idx) => (
                  <button
                    key={page.slug}
                    type="button"
                    role="option"
                    aria-selected={idx === active}
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => go(page.slug)}
                    className="group flex w-full items-center gap-3 rounded-[3px] px-3 py-2.5 text-left transition-colors hover:bg-white/[0.04]"
                  >
                    <FileText size={15} className="shrink-0 text-faint" />
                    <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-text">
                      {page.title}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-faint">/{page.slug}</span>
                  </button>
                ))
              )}
            </>
          ) : hits.length === 0 ? (
            <div className="px-4 py-10 text-center text-[13px] text-faint">
              {pages === null ? '正在建立索引…' : `没有找到「${query}」相关页面。换个关键词试试。`}
            </div>
          ) : (
            hits.map(({ page, snippet }, idx) => (
              <button
                key={page.slug}
                id={`search-hit-${page.slug}`}
                data-idx={idx}
                type="button"
                role="option"
                aria-selected={idx === active}
                onMouseEnter={() => setActive(idx)}
                onClick={() => go(page.slug)}
                className={`group flex w-full items-start gap-3 rounded-[3px] px-3 py-2.5 text-left transition-colors ${
                  idx === active ? 'bg-mint/[0.07]' : 'hover:bg-white/[0.035]'
                }`}
              >
                <FileText size={15} className="mt-0.5 shrink-0 text-faint" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-[13px] font-medium text-text">
                      <Highlight text={page.title} terms={terms} />
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-faint">{page.group}</span>
                  </span>
                  <span className="mt-1 line-clamp-2 block text-[12px] leading-5 text-dim">
                    <Highlight text={snippet} terms={terms} />
                  </span>
                </span>
                <ArrowRight
                  size={14}
                  className="mt-1 shrink-0 text-faint opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </button>
            ))
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2.5 font-mono text-[10px] text-faint">
          <span className="flex items-center gap-3">
            <span>
              <kbd className="rounded-[2px] border border-line bg-ink px-1 text-[10px]">↑↓</kbd>{' '}
              选择
            </span>
            <span>
              <kbd className="rounded-[2px] border border-line bg-ink px-1 text-[10px]">↵</kbd> 打开
            </span>
            <span>
              <kbd className="rounded-[2px] border border-line bg-ink px-1 text-[10px]">Esc</kbd>{' '}
              关闭
            </span>
          </span>
          <span>{NAV_META.length} 页已索引</span>
        </div>
      </div>
    </div>
  );
}
