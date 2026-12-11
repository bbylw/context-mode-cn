import { CopyButton } from './ui';

export function CodeBlock({
  code,
  label,
  className = '',
}: {
  code: string;
  label?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[6px] border border-line bg-[#08090b] ${className}`}>
      <div className="flex items-center justify-between border-b border-line bg-panel/60 px-3.5 py-2">
        <span className="font-mono text-[10.5px] tracking-[0.1em] text-faint uppercase">
          {label ?? 'terminal'}
        </span>
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-6 text-[#cfd0d6]">
        {code}
      </pre>
    </div>
  );
}
