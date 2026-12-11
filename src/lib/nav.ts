import { NAV_META, type NavMetaPage } from '../content/nav-meta';

export interface NavGroup {
  name: string;
  pages: NavMetaPage[];
}

export const GROUP_ORDER = ['快速开始', 'Engine 插件', 'Gateway 网关', '参考与评测'] as const;

export const NAV_GROUPS: NavGroup[] = GROUP_ORDER.map((name) => ({
  name,
  pages: NAV_META.filter((p) => p.group === name),
})).filter((g) => g.pages.length > 0);

export function navNeighbors(slug: string): { prev?: NavMetaPage; next?: NavMetaPage } {
  const i = NAV_META.findIndex((p) => p.slug === slug);
  if (i < 0) return {};
  return {
    prev: i > 0 ? NAV_META[i - 1] : undefined,
    next: i < NAV_META.length - 1 ? NAV_META[i + 1] : undefined,
  };
}
