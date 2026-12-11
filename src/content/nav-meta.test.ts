import { describe, expect, it } from 'vitest';
import { ALL_PAGES } from './index';
import { NAV_META } from './nav-meta';

describe('NAV_META 与文档内容一致性', () => {
  it('数量与 slug 集合一致', () => {
    expect(NAV_META.length).toBe(ALL_PAGES.length);
    expect(new Set(NAV_META.map((p) => p.slug))).toEqual(new Set(ALL_PAGES.map((p) => p.slug)));
  });

  it('每个 slug 的 group/title 与源数据一致', () => {
    const bySlug = new Map(ALL_PAGES.map((p) => [p.slug, p]));
    for (const meta of NAV_META) {
      const page = bySlug.get(meta.slug);
      expect(page, meta.slug).toBeDefined();
      expect(meta.group).toBe(page?.group);
      expect(meta.title).toBe(page?.title);
    }
  });

  it('无重复 slug', () => {
    const slugs = NAV_META.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
