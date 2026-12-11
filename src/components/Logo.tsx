import { navigate } from '../lib/router';

export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <defs>
        <linearGradient id="cm-logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34d399" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="26" height="26" rx="7" fill="url(#cm-logo-grad)" />
      <path d="M10 12h12M10 16h8" stroke="#05070d" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="21" cy="20" r="2.2" fill="#05070d" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => navigate('')}
      className="group flex items-center gap-2.5 text-left"
      aria-label="Context Mode 中文站 首页"
    >
      <LogoMark />
      <span className="leading-none">
        <span className="block text-[15px] font-extrabold tracking-tight text-white">
          Context Mode
        </span>
        {!compact && (
          <span className="mt-1 block text-[11px] font-semibold tracking-[0.18em] text-emerald-300/90">
            中文站 · CN
          </span>
        )}
      </span>
    </button>
  );
}
