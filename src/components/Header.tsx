import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { navigate, type Route } from '../lib/router';
import { Button } from './ui';
import { GithubIcon } from './icons';
import { Logo } from './Logo';

const SearchDialog = lazy(() =>
  import('./SearchDialog').then((m) => ({ default: m.SearchDialog })),
);

const NAV: { label: string; path: string; kind: Route['kind'] }[] = [
  { label: '文档', path: 'docs', kind: 'doc' },
  { label: '智能体', path: 'agents', kind: 'agents' },
  { label: '工具', path: 'tools', kind: 'tools' },
  { label: '基准', path: 'benchmarks', kind: 'benchmarks' },
];

export function Header({ route }: { route: Route }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
        setScrolled(window.scrollY > 8);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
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
        className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 ${
          scrolled || mobileOpen
            ? 'border-line bg-ink/92 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="wrap flex h-14 items-center gap-4">
          <Logo />

          <nav className="ml-2 hidden h-14 items-center md:flex" aria-label="主导航">
            {NAV.map((item) => {
              const active = route.kind === item.kind;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative flex h-14 items-center px-3.5 text-[13px] font-medium transition-colors ${
                    active ? 'text-text' : 'text-dim hover:text-text'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3.5 bottom-0 h-px bg-mint transition-opacity ${
                      active ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="group flex h-8 items-center gap-2 rounded-[4px] border border-line px-2 text-faint transition-colors hover:border-line-hover hover:bg-white/[0.02] hover:text-text sm:px-2.5"
              aria-label="搜索文档"
            >
              <Search size={14} className="transition-colors group-hover:text-mint" />
              <span className="hidden text-[12px] lg:inline">搜索</span>
              <kbd className="hidden h-4.5 items-center rounded-[2px] border border-line bg-raise px-1.5 font-mono text-[9.5px] leading-none text-faint lg:inline-flex">
                ⌘K
              </kbd>
            </button>

            <a
              href="https://github.com/mksglu/context-mode"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-8 w-8 items-center justify-center rounded-[4px] border border-line text-faint transition-colors hover:border-line-hover hover:bg-white/[0.02] hover:text-text sm:flex"
              aria-label="上游 GitHub 仓库"
            >
              <GithubIcon size={15} />
            </a>

            <Button
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => navigate('docs/engine-install')}
            >
              安装插件
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-line text-dim md:hidden"
              aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-mint/70"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />

        {mobileOpen && (
          <div
            id="mobile-nav"
            className="absolute inset-x-0 top-full h-[calc(100dvh-56px)] overflow-y-auto border-t border-line bg-ink px-5 py-4 md:hidden"
          >
            <nav className="flex flex-col" aria-label="移动导航">
              {NAV.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => {
                    navigate(item.path);
                    setMobileOpen(false);
                  }}
                  aria-current={route.kind === item.kind ? 'page' : undefined}
                  className={`flex items-center justify-between border-b border-line-soft py-3.5 text-left text-[14px] transition-colors ${
                    route.kind === item.kind ? 'text-mint' : 'text-dim hover:text-text'
                  }`}
                >
                  {item.label}
                  <span className="font-mono text-[10px] text-faint">/{item.path}</span>
                </button>
              ))}
            </nav>
            <div className="mt-4 flex gap-2">
              <Button
                variant="primary"
                className="flex-1"
                onClick={() => {
                  navigate('docs/engine-install');
                  setMobileOpen(false);
                }}
              >
                安装插件
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  setSearchOpen(true);
                  setMobileOpen(false);
                }}
              >
                搜索文档
              </Button>
            </div>

            <div className="mt-8 border-t border-line pt-4">
              <p className="font-mono text-[10px] tracking-[0.12em] text-faint uppercase">
                外部链接
              </p>
              <div className="mt-3 flex flex-col gap-2.5">
                <a
                  href="https://github.com/mksglu/context-mode"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[13px] text-dim transition-colors hover:text-text"
                >
                  GitHub <ArrowUpRight size={13} className="text-faint" />
                </a>
                <a
                  href="https://contextmode.ai/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[13px] text-dim transition-colors hover:text-text"
                >
                  英文文档 <ArrowUpRight size={13} className="text-faint" />
                </a>
              </div>
            </div>

            <p className="mt-8 font-mono text-[10px] text-faint">
              免费 · 本地 · 零遥测 · 11 款智能体
            </p>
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
