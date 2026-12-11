import { ALL_PAGES } from '../content';
import type { DocPage } from '../content';

export interface SearchHit {
  page: DocPage;
  score: number;
  snippet: string;
}

const FIELD_WEIGHTS = {
  title: 10,
  desc: 5,
  slug: 3,
  group: 2,
  body: 1,
} as const;

function countOccurrences(haystack: string, needle: string): number {
  if (!needle) return 0;
  let count = 0;
  let idx = 0;
  const h = haystack.toLowerCase();
  const n = needle.toLowerCase();
  for (;;) {
    const found = h.indexOf(n, idx);
    if (found < 0) break;
    count++;
    idx = found + n.length;
  }
  return count;
}

function stripMd(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`~\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function makeSnippet(body: string, terms: string[]): string {
  const plain = stripMd(body);
  const lower = plain.toLowerCase();
  let bestIdx = -1;
  let bestTerm = '';
  for (const t of terms) {
    const idx = lower.indexOf(t.toLowerCase());
    if (idx >= 0 && (bestIdx < 0 || idx < bestIdx)) {
      bestIdx = idx;
      bestTerm = t;
    }
  }
  if (bestIdx < 0) return plain.slice(0, 110) + (plain.length > 110 ? '…' : '');
  const start = Math.max(0, bestIdx - 42);
  const end = Math.min(plain.length, bestIdx + bestTerm.length + 72);
  return `${start > 0 ? '…' : ''}${plain.slice(start, bestIdx)}${plain.slice(bestIdx, end)}${end < plain.length ? '…' : ''}`;
}

/** 轻量全文搜索：加权字段匹配 + 正文片段。 */
export function searchDocs(query: string, limit = 8): SearchHit[] {
  const q = query.trim();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const hits: SearchHit[] = [];

  for (const page of ALL_PAGES) {
    let score = 0;
    for (const term of terms) {
      score += countOccurrences(page.title, term) * FIELD_WEIGHTS.title;
      score += countOccurrences(page.desc, term) * FIELD_WEIGHTS.desc;
      score += countOccurrences(page.slug, term) * FIELD_WEIGHTS.slug;
      score += countOccurrences(page.group, term) * FIELD_WEIGHTS.group;
      score += Math.min(countOccurrences(page.body, term), 12) * FIELD_WEIGHTS.body;
    }
    if (score > 0) {
      hits.push({ page, score, snippet: makeSnippet(page.body, terms) });
    }
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
