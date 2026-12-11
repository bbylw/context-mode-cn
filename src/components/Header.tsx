import { BookOpen, Menu, Search, X } from 'lucide-react';
import { GithubIcon } from './icons';
import { lazy, Suspense, useEffect, useState } from 'react';
import { navigate, type Route } from '../lib/router';
import { Logo } from './Logo';

const SearchDialog = lazy(() =>
  import('./SearchDialog').then((m) => ({ default: m.SearchDialog })),
);

const NAV: { label: string; path: string; kind: Route['kind'] }[] = [
  { label: '文档', path: 'docs', kind: 'doc' },
  { label: '智能体', path: 'agents', kind: 'agents' },
  { label: '九个工具', path: 'tools', kind: 'tools' },
  { label: '基准测试', path: 'benchmarks', kind: 'benchmarks' },
];

export function Header({ route }: { route: Route }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onProgress = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
        raf = 0;
      });
    };
    onProgress();
    window.addEventListener('scroll', onProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', onProgress);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [route.path]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route.path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass border-b border-line/80 shadow-[0_8px_40px_rgba(0,0,0,0.45)]'
            : 'border-b border-transparent'
        }`}
      >
        <div
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />

          <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
            {NAV.map((item) => {
              const active = route.kind === item.kind;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    active
                      ? 'bg-emerald-400/10 text-emerald-300'
                      : 'text-dim hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-2 rounded-lg border border-line bg-panel/70 px-3 py-2 text-sm text-faint transition hover:border-emerald-400/40 hover:text-dim sm:flex"
              aria-label="搜索文档"
            >
              <Search size={15} />
              <span className="hidden lg:inline">搜索文档…</span>
              <kbd className="hidden rounded border border-line bg-ink px-1.5 py-0.5 font-mono text-[10px] text-dim lg:inline">
                ⌘K
              </kbd>
            </button>

            <a
              href="https://github.com/mksglu/context-mode"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-lg border border-line bg-panel/70 px-3 py-2 text-sm font-semibold text-dim transition hover:border-emerald-400/40 hover:text-white sm:flex"
            >
              <GithubIcon size={16} />
              <span className="hidden lg:inline">GitHub</span>
            </a>

            <button
              type="button"
              onClick={() => navigate('docs/engine-install')}
              className="hidden items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2 text-sm font-bold text-[#05070d] shadow-[0_6px_24px_rgba(52,211,153,0.35)] transition hover:brightness-110 md:flex"
            >
              <BookOpen size={15} />
              快速安装
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-lg border border-line bg-panel/70 p-2 text-dim md:hidden"
              aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobile-nav" className="glass border-t border-line/70 px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => {
                    navigate(item.path);
                    setMobileOpen(false);
                  }}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-dim transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(true);
                  setMobileOpen(false);
                }}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-dim transition hover:bg-white/5 hover:text-white"
              >
                <Search size={15} /> 搜索文档
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate('docs/engine-install');
                  setMobileOpen(false);
                }}
                className="mt-2 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2.5 text-center text-sm font-bold text-[#05070d]"
              >
                快速安装
              </button>
            </div>
          </div>
        )}
      </header>

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
