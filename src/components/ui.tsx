import { Check, Copy } from 'lucide-react';
import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'quiet';
type ButtonSize = 'sm' | 'md';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-mint text-ink hover:bg-mint-soft active:translate-y-px disabled:bg-mint/50 disabled:text-ink/60',
  secondary:
    'border border-line bg-transparent text-text hover:border-line-hover hover:bg-white/[0.035] active:translate-y-px',
  quiet: 'text-dim hover:bg-white/[0.04] hover:text-text',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-[12.5px] gap-1.5',
  md: 'h-10 px-4 text-[13.5px] gap-2',
};

export function Button({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      type="button"
      className={`inline-flex shrink-0 items-center justify-center rounded-[4px] font-semibold transition-colors ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Eyebrow({ children, index }: { children: ReactNode; index?: string }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.16em] text-mint uppercase">
      {index && <span className="text-faint">{index}</span>}
      <span className="h-px w-5 bg-mint/60" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  desc,
  action,
  className = '',
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  desc?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-[640px]">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 className="mt-4 text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.025em] text-balance text-text sm:text-[2rem]">
          {title}
        </h2>
        {desc && <p className="mt-3 max-w-[58ch] text-[14px] leading-7 text-dim">{desc}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[6px] border border-line bg-panel shadow-[inset_0_1px_0_rgba(255,255,255,0.025)] ${className}`}
    >
      {children}
    </div>
  );
}

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function CopyButton({
  text,
  label = '复制',
  className = '',
  tone = 'line',
}: {
  text: string;
  label?: string;
  className?: string;
  tone?: 'line' | 'bare';
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  const styles =
    tone === 'bare'
      ? 'text-faint hover:text-text'
      : 'rounded-[3px] border border-line px-2 py-1 text-faint hover:border-mint/35 hover:text-text';

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-[3px] font-mono text-[10.5px] font-medium transition-colors ${styles} ${className}`}
      aria-label={copied ? '已复制' : label}
    >
      {copied ? <Check size={12} className="text-mint" /> : <Copy size={12} />}
      {copied ? '已复制' : label}
    </button>
  );
}

export function CompressionBar({
  raw,
  ctx,
  saved,
  label = '压缩对比',
  className = '',
}: {
  raw: string;
  ctx: string;
  saved: string;
  label?: string;
  className?: string;
}) {
  const savedNumber = Number.parseFloat(saved.replace('%', '')) || 0;
  // 绿色段表示被挡在上下文之外的比例，长度与数字一致
  const width = Math.min(100, Math.max(0.8, savedNumber));

  return (
    <div className={className}>
      <div className="flex flex-col gap-1 font-mono text-[10.5px] tracking-[0.08em] uppercase sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
        <span className="text-faint">{label}</span>
        <span className="font-medium text-mint tabular sm:text-right">{saved} 留在上下文之外</span>
      </div>
      <div
        className="mt-2.5 h-1 w-full overflow-hidden rounded-[1px] bg-raise"
        role="img"
        aria-label={`${saved} 的输出留在上下文之外`}
      >
        <div
          className="h-full bg-mint transition-[width] duration-700 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
      <div className="mt-2.5 flex items-baseline justify-between gap-3 font-mono text-[11px]">
        <span className="text-dim">原始 {raw}</span>
        <span className="text-mint">进入上下文 {ctx}</span>
      </div>
    </div>
  );
}
