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
          <mark key={i} className="rounded-sm bg-emerald-400/30 px-0.5 text-emerald-100">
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
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [open]);

  const hits = useMemo(() => (open && pages ? searchDocs(query, pages) : []), [open, query, pages]);
  const terms = useMemo(() => query.trim().split(/\s+/).filter(Boolean), [query]);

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
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[10vh] backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="搜索文档"
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Search size={18} className="text-emerald-300" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索文档：安装、ctx_execute、Recall…"
            className="w-full bg-transparent text-[15px] text-white outline-none placeholder:text-faint"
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
            className="rounded-md p-1.5 text-faint transition hover:bg-white/5 hover:text-white"
            aria-label="关闭搜索"
          >
            <X size={16} />
          </button>
        </div>

        <div
          ref={listRef}
          id="search-results"
          role="listbox"
          aria-label="搜索结果"
          className="max-h-[55vh] overflow-y-auto p-2"
        >
          {query.trim() === '' ? (
            <div className="px-4 py-8 text-center text-sm text-faint">
              输入关键词搜索全部中文文档（标题、分组与正文加权匹配，支持方向键与回车快速打开）。
            </div>
          ) : hits.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-faint">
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
                className={`group flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition ${
                  idx === active ? 'bg-emerald-400/10' : 'hover:bg-emerald-400/8'
                }`}
              >
                <FileText size={17} className="mt-0.5 shrink-0 text-emerald-300/80" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-sm font-bold text-white group-hover:text-emerald-200">
                      <Highlight text={page.title} terms={terms} />
                    </span>
                    <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold text-dim">
                      {page.group}
                    </span>
                  </span>
                  <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-dim">
                    <Highlight text={snippet} terms={terms} />
                  </span>
                </span>
                <ArrowRight
                  size={15}
                  className="mt-1 shrink-0 text-faint opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </button>
            ))
          )}
        </div>

        <div className="border-t border-line px-5 py-3 text-[11px] text-faint">
          按 <kbd className="rounded border border-line bg-ink px-1">Esc</kbd> 关闭 ·{' '}
          <kbd className="rounded border border-line bg-ink px-1">↑↓</kbd> 选择 ·{' '}
          <kbd className="rounded border border-line bg-ink px-1">Enter</kbd> 打开 ·
          索引覆盖本站全部 {NAV_META.length} 页文档
        </div>
      </div>
    </div>
  );
}
