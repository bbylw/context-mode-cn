import { enginePages } from './pages-engine';
import { enginePages2 } from './pages-engine-2';
import { enginePages3 } from './pages-engine-3';
import { enginePages4 } from './pages-engine-4';
import { enginePages5 } from './pages-engine-5';
import { gatewayPages1 } from './pages-gateway-1';
import { gatewayPages2 } from './pages-gateway-2';
import { gatewayPages3 } from './pages-gateway-3';
import { gatewayPages4 } from './pages-gateway-4';
import { gettingStartedPages } from './pages-getting-started';
import { refPages } from './pages-ref';
import type { DocGroup, DocPage } from './types';

export type { DocPage } from './types';

const ORDER: Record<string, number> = {
  overview: 0,
  'try-it': 1,
  'how-it-works-overview': 2,
  'engine-install': 10,
  'engine-first-session': 11,
  'engine-tools': 12,
  'engine-how-it-works': 13,
  'engine-sandbox': 14,
  'engine-search': 15,
  'engine-long-sessions': 16,
  'engine-agents': 17,
  'engine-doctor': 18,
  'engine-privacy': 19,
  'engine-security': 20,
  'engine-benchmarks': 21,
  'engine-vs-gateway': 22,
  'gateway-quick-start': 30,
  'gateway-how-saving-works': 31,
  'gateway-recall': 32,
  'gateway-memory': 33,
  'gateway-protect': 34,
  'gateway-search': 35,
  'gateway-skills': 36,
  'gateway-session-resume': 37,
  'gateway-active-context': 38,
  'gateway-instructions': 39,
  'gateway-prompt-caching': 40,
  'gateway-plans': 41,
  'gateway-benchmarks': 42,
  'gateway-ci': 43,
  'gateway-cli': 44,
  'gateway-landscape': 45,
  'engine-for-agents': 50,
  license: 51,
};

const ALL_RAW: DocPage[] = [
  ...gettingStartedPages,
  ...enginePages,
  ...enginePages2,
  ...enginePages3,
  ...enginePages4,
  ...enginePages5,
  ...gatewayPages1,
  ...gatewayPages2,
  ...gatewayPages3,
  ...gatewayPages4,
  ...refPages,
];

const GROUP_ORDER: DocPage['group'][] = ['快速开始', 'Engine 插件', 'Gateway 网关', '参考与评测'];

export const ALL_PAGES: DocPage[] = [...ALL_RAW].sort(
  (a, b) => (ORDER[a.slug] ?? 999) - (ORDER[b.slug] ?? 999),
);

export const DOC_GROUPS: DocGroup[] = GROUP_ORDER.map((name) => ({
  name,
  pages: ALL_PAGES.filter((p) => p.group === name),
})).filter((g) => g.pages.length > 0);

export const PAGE_MAP = new Map(ALL_PAGES.map((p) => [p.slug, p]));

export function getPage(slug: string): DocPage | undefined {
  return PAGE_MAP.get(slug);
}

export function neighbors(slug: string): { prev?: DocPage; next?: DocPage } {
  const i = ALL_PAGES.findIndex((p) => p.slug === slug);
  if (i < 0) return {};
  return {
    prev: i > 0 ? ALL_PAGES[i - 1] : undefined,
    next: i < ALL_PAGES.length - 1 ? ALL_PAGES[i + 1] : undefined,
  };
}
