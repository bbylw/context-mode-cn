import { ArrowUpRight } from 'lucide-react';
import { LogoMark } from './Logo';

const LINKS = [
  { label: 'GitHub', href: 'https://github.com/mksglu/context-mode' },
  { label: 'Discord', href: 'https://discord.gg/DCN9jUgN5v' },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="wrap py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark size={24} />
              <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-text">
                Context Mode
              </span>
            </div>
            <p className="mt-3.5 max-w-[46ch] text-[12.5px] leading-6 text-dim">
              免费、本地运行的编码智能体插件。工具输出留在你的机器上，上下文只留答案。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:justify-end md:pt-0.5">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-dim uppercase transition-colors hover:text-mint"
              >
                {l.label}
                <ArrowUpRight
                  size={11}
                  className="text-faint transition-colors group-hover:text-mint"
                />
              </a>
            ))}
            <span className="hidden h-3 w-px bg-line md:block" aria-hidden="true" />
            <span className="font-mono text-[10.5px] tracking-[0.1em] text-faint">
              ELv2 · 源码可得
            </span>
            <a
              href="https://contextmode.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10.5px] tracking-[0.1em] text-faint transition-colors hover:text-text"
            >
              CONTEXTMODE.AI
            </a>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-line pt-4 font-mono text-[10.5px] leading-5 text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>数字保留原始口径与日期，细节以 GitHub 与 contextmode.ai 为准。</p>
          <p className="shrink-0 tracking-[0.06em]">36K STAR · ~1.1M NPM · 2026-12-11</p>
        </div>
      </div>
    </footer>
  );
}
