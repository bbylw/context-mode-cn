import { useEffect, useState } from 'react';

export interface Route {
  /** 'home' | 'docs' | 'docs/<slug>' | 'tools' | 'benchmarks' | 'agents' */
  path: string;
  slug?: string;
  kind: 'home' | 'doc' | 'tools' | 'benchmarks' | 'agents';
}

function parseHash(hash: string): Route {
  const raw = hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  if (!raw || raw === '') return { path: '', kind: 'home' };
  const [head, tail] = raw.split('/');
  if (head === 'docs') {
    return tail
      ? { path: raw, kind: 'doc', slug: tail }
      : { path: raw, kind: 'doc', slug: undefined };
  }
  if (head === 'tools') return { path: raw, kind: 'tools' };
  if (head === 'benchmarks') return { path: raw, kind: 'benchmarks' };
  if (head === 'agents') return { path: raw, kind: 'agents' };
  return { path: '', kind: 'home' };
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export function navigate(path: string): void {
  const target = path.startsWith('#') ? path : `#/${path.replace(/^\//, '')}`;
  if (window.location.hash === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = target;
}
