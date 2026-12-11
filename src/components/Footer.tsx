import { ArrowUpRight } from 'lucide-react';
import { NAV_GROUPS } from '../lib/nav';
import { navigate } from '../lib/router';
import { LogoMark } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))]">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark size={26} />
              <span className="text-[14px] font-semibold text-text">Context Mode</span>
            </div>
            <p className="mt-4 max-w-[34ch] text-[13px] leading-6 text-dim">
              免费、本地运行的编码智能体插件。工具输出留在你的机器上，上下文只留答案。
            </p>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px]">
              <a
                href="https://github.com/mksglu/context-mode"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-dim transition-colors hover:text-mint"
              >
                GitHub <ArrowUpRight size={11} />
              </a>
              <a
                href="https://discord.gg/DCN9jUgN5v"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-dim transition-colors hover:text-mint"
              >
                Discord <ArrowUpRight size={11} />
              </a>
              <a
                href="https://contextmode.ai/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-dim transition-colors hover:text-mint"
              >
                英文文档 <ArrowUpRight size={11} />
              </a>
            </div>
          </div>

          {NAV_GROUPS.map((g) => (
            <div key={g.name}>
              <h2 className="font-mono text-[10.5px] tracking-[0.14em] text-faint uppercase">
                {g.name}
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {g.pages.slice(0, 5).map((p) => (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onClick={() => navigate(`docs/${p.slug}`)}
                      className="text-left text-[12.5px] leading-5 text-dim transition-colors hover:text-text"
                    >
                      {p.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-5 font-mono text-[10.5px] leading-5 text-faint md:flex-row md:items-center md:justify-between">
          <p>
            Elastic License 2.0（ELv2）· 源码可得 · 数字保留原始口径与日期，细节以 GitHub 与
            contextmode.ai 为准。
          </p>
          <p className="shrink-0">36K STAR · ~1.1M NPM DOWNLOADS · 2026-12-11</p>
        </div>
      </div>
    </footer>
  );
}
