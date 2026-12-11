import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export function CodeBlock({
  code,
  label,
  className = '',
}: {
  code: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-line bg-[#070b14] ${className}`}
    >
      <div className="flex items-center justify-between border-b border-line/70 bg-panel/60 px-4 py-2">
        <span className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-faint">
          <span className="flex gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <i className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <i className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </span>
          {label ?? 'terminal'}
        </span>
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-dim transition hover:bg-white/5 hover:text-white"
          aria-label="复制代码"
        >
          {copied ? <Check size={13} className="text-emerald-300" /> : <Copy size={13} />}
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-[#c9d6f2]">
        {code}
      </pre>
    </div>
  );
}
