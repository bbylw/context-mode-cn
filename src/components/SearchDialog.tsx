import { ArrowRight, FileText, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { navigate } from '../lib/router';
import { searchDocs } from '../lib/search';
import { ALL_PAGES } from '../content';

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const hits = useMemo(() => searchDocs(query), [query]);

  if (!open) return null;

  const go = (slug: string) => {
    onClose();
    navigate(`docs/${slug}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[10vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="搜索文档"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Search size={18} className="text-emerald-300" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索文档：安装、ctx_execute、Recall、slash…"
            className="w-full bg-transparent text-[15px] text-white outline-none placeholder:text-faint"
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

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {query.trim() === '' ? (
            <div className="px-4 py-8 text-center text-sm text-faint">
              输入关键词搜索全部中文文档（标题、分组与正文加权匹配）。
            </div>
          ) : hits.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-faint">
              没有找到「{query}」相关页面。换个关键词试试。
            </div>
          ) : (
            hits.map(({ page, snippet }) => (
              <button
                key={page.slug}
                type="button"
                onClick={() => go(page.slug)}
                className="group flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-emerald-400/8"
              >
                <FileText size={17} className="mt-0.5 shrink-0 text-emerald-300/80" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-sm font-bold text-white group-hover:text-emerald-200">
                      {page.title}
                    </span>
                    <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold text-dim">
                      {page.group}
                    </span>
                  </span>
                  <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-dim">
                    {snippet}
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
          按 <kbd className="rounded border border-line bg-ink px-1">Esc</kbd> 关闭 ·
          索引覆盖本站全部 {ALL_PAGES.length} 页文档
        </div>
      </div>
    </div>
  );
}
