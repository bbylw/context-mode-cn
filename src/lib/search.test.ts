import { describe, expect, it } from 'vitest';
import { ALL_PAGES } from '../content';
import { searchDocs } from './search';

describe('searchDocs', () => {
  it('空查询无结果', () => {
    expect(searchDocs('', ALL_PAGES)).toEqual([]);
    expect(searchDocs('   ', ALL_PAGES)).toEqual([]);
  });

  it('能按标题词找到安装页', () => {
    const hits = searchDocs('安装', ALL_PAGES);
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].page.slug).toBe('engine-install');
  });

  it('能按工具名找到工具页', () => {
    const hits = searchDocs('ctx_execute', ALL_PAGES);
    expect(hits.some((h) => h.page.slug === 'engine-tools')).toBe(true);
  });

  it('Recall 可检索', () => {
    const hits = searchDocs('Recall', ALL_PAGES);
    expect(hits.some((h) => h.page.slug === 'gateway-recall')).toBe(true);
    expect(hits[0].snippet.length).toBeGreaterThan(0);
  });
});
