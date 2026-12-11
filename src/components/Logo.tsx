import { navigate } from '../lib/router';

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <rect width="32" height="32" rx="6" fill="#5be38b" />
      <path d="M9 11h14M9 16h9" stroke="#0b0c0e" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="18" y="19" width="5" height="5" fill="#0b0c0e" />
    </svg>
  );
}

export function Logo() {
  return (
    <button
      type="button"
      onClick={() => navigate('')}
      className="group flex items-center gap-2.5 text-left"
      aria-label="Context Mode 首页"
    >
      <LogoMark />
      <span className="flex items-baseline gap-2">
        <span className="text-[14px] font-semibold tracking-[-0.01em] text-text">Context Mode</span>
        <span className="rounded-[2px] border border-line px-1 py-px font-mono text-[9px] font-medium tracking-[0.12em] text-faint transition-colors group-hover:border-mint/40 group-hover:text-mint">
          CN
        </span>
      </span>
    </button>
  );
}
