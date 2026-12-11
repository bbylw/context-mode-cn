import { useEffect, useRef } from 'react';

/** IntersectionObserver 驱动的入场动画：元素获得 .in 类后触发 CSS transition。 */
export function initReveal(scope?: ParentNode): () => void {
  const root: ParentNode = scope ?? document;
  const els = Array.from(root.querySelectorAll<HTMLElement>('.reveal:not(.in)'));
  if (els.length === 0) return () => undefined;

  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('in'));
    return () => undefined;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

export function useRevealOnMount(deps: unknown[] = []): void {
  const raf = useRef(0);
  useEffect(() => {
    raf.current = requestAnimationFrame(() => initReveal());
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
