import { ExternalLink, MessageCircle } from 'lucide-react';
import { GithubIcon } from './icons';
import { NAV_META } from '../content/nav-meta';
import { navigate } from '../lib/router';
import { LogoMark } from './Logo';

const GROUP_ORDER = ['快速开始', 'Engine 插件', 'Gateway 网关', '参考与评测'];
const FOOTER_GROUPS = GROUP_ORDER.map((name) => ({
  name,
  pages: NAV_META.filter((p) => p.group === name),
})).filter((g) => g.pages.length > 0);

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark size={30} />
              <div className="leading-none">
                <div className="text-sm font-extrabold text-white">Context Mode 中文站</div>
                <div className="mt-1 text-[11px] tracking-[0.18em] text-emerald-300/80">
                  CONTEXT-MODE.NDJP.NET
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-dim">
              免费、本地运行的编码智能体插件中文站。工具输出留在你的机器上，上下文只留答案。
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="https://github.com/mksglu/context-mode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-line bg-panel px-3 py-2 text-xs font-semibold text-dim transition hover:border-emerald-400/40 hover:text-white"
              >
                <GithubIcon size={14} /> 上游 GitHub
              </a>
              <a
                href="https://discord.gg/DCN9jUgN5v"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-line bg-panel px-3 py-2 text-xs font-semibold text-dim transition hover:border-emerald-400/40 hover:text-white"
              >
                <MessageCircle size={14} /> Discord 社区
              </a>
              <a
                href="https://contextmode.ai/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-line bg-panel px-3 py-2 text-xs font-semibold text-dim transition hover:border-emerald-400/40 hover:text-white"
              >
                <ExternalLink size={14} /> 英文文档
              </a>
            </div>
          </div>

          {FOOTER_GROUPS.map((g) => (
            <div key={g.name}>
              <h4 className="text-xs font-bold tracking-[0.14em] text-faint">{g.name}</h4>
              <ul className="mt-4 space-y-2.5">
                {g.pages.slice(0, 6).map((p) => (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onClick={() => navigate(`docs/${p.slug}`)}
                      className="text-sm text-dim transition hover:text-emerald-300"
                    >
                      {p.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line/70 pt-6 text-xs leading-relaxed text-faint md:flex-row md:items-center md:justify-between">
          <p>
            插件以 Elastic License
            2.0（ELv2）发布，源码可得、永久免费。本站为中文转述，数字保留原始口径与日期，细节以
            GitHub 与 contextmode.ai 为准。
          </p>
          <p className="shrink-0 font-mono">36K Star · ~1.1M npm downloads</p>
        </div>
      </div>
    </footer>
  );
}
