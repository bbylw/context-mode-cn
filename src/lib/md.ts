/**
 * 极简 Markdown 渲染器（无依赖，面向本站自有文档内容）。
 * 支持：标题、段落、粗斜体、行内代码、链接、图片、列表、表格、引用、
 * 代码块、分割线、任务列表、GitHub 风格提示框（> [!NOTE] …）。
 * 所有输出均经 HTML 转义，链接仅放行 http/https/mailto 与站内路径。
 */

const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const safeUrl = (u: string): string => {
  const t = u.trim();
  if (/^(https?:|mailto:)/i.test(t)) return t;
  if (t.startsWith('/') || t.startsWith('#') || t.startsWith('./')) return t;
  return '#';
};

function inline(src: string): string {
  // 先保护行内代码片段，避免被其它规则误伤
  const codes: string[] = [];
  let s = esc(src).replace(/`([^`]+)`/g, (_m, c: string) => {
    codes.push(c);
    return `\u0000${codes.length - 1}\u0000`;
  });

  // 图片 ![alt](url)
  s = s.replace(
    /!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g,
    (_m, alt: string, url: string) => {
      const u = safeUrl(url.replace(/&quot;/g, '"'));
      const ext = u === '#' ? '' : ' loading="lazy" referrerpolicy="no-referrer"';
      return `<img src="${u}" alt="${alt}"${ext} />`;
    },
  );
  // 链接 [text](url)
  s = s.replace(
    /\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g,
    (_m, text: string, url: string) => {
      const u = safeUrl(url.replace(/&quot;/g, '"'));
      const ext = /^https?:/i.test(u) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${u}"${ext}>${text}</a>`;
    },
  );
  // 粗体 / 斜体
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  s = s.replace(/~~([^~]+)~~/g, '<del>$1</del>');

  return s.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => `<code>${codes[Number(i)]}</code>`);
}

interface Heading {
  level: number;
  text: string;
  id: string;
}

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^\p{L}\p{N}-]/gu, '')
    .replace(/^-+|-+$/g, '');

const CALLOUTS: Record<string, { title: string; cls: string }> = {
  NOTE: { title: '说明', cls: 'callout-note' },
  TIP: { title: '提示', cls: 'callout-tip' },
  IMPORTANT: { title: '重要', cls: 'callout-note' },
  WARNING: { title: '注意', cls: 'callout-warn' },
  WARN: { title: '注意', cls: 'callout-warn' },
  CAUTION: { title: '小心', cls: 'callout-danger' },
  DANGER: { title: '危险', cls: 'callout-danger' },
};

export interface RenderResult {
  html: string;
  toc: Heading[];
}

export function renderMarkdown(md: string): RenderResult {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  const toc: Heading[] = [];
  const slugCount = new Map<string, number>();

  let i = 0;
  const n = lines.length;

  const isBlank = (l: string) => /^\s*$/.test(l);
  const isTableSep = (l: string) => /^\s*\|?[\s:|-]+\|?\s*$/.test(l) && l.includes('-');

  while (i < n) {
    const line = lines[i];

    // 代码块
    const fence = line.match(/^```(\S*)/);
    if (fence) {
      const buf: string[] = [];
      i++;
      while (i < n && !lines[i].startsWith('```')) {
        buf.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      const lang = (fence[1] || '').trim().toLowerCase();
      out.push(
        `<div class="md-code"><div class="md-code-bar"><span class="md-code-lang">${
          lang ? esc(lang) : 'code'
        }</span><button type="button" class="md-copy" data-copy>复制</button></div><pre><code>${esc(
          buf.join('\n'),
        )}</code></pre></div>`,
      );
      continue;
    }

    if (isBlank(line)) {
      i++;
      continue;
    }

    // 水平线
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      out.push('<hr />');
      i++;
      continue;
    }

    // 标题
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const text = h[2].trim().replace(/\s+#+\s*$/, '');
      let id = slugify(text) || `section-${toc.length + 1}`;
      const seen = slugCount.get(id) ?? 0;
      slugCount.set(id, seen + 1);
      if (seen > 0) id = `${id}-${seen + 1}`;
      toc.push({ level, text, id });
      // 二三级标题给一个可点的小锚点，方便复制本节位置
      const anchor =
        level >= 2 && level <= 3
          ? `<a class="h-anchor" href="#${id}" tabindex="-1" aria-label="本节链接">#</a>`
          : '';
      out.push(`<h${level} id="${id}">${anchor}${inline(text)}</h${level}>`);
      i++;
      continue;
    }

    // 引用 / 提示框
    if (/^>\s?/.test(line)) {
      const buf: string[] = [];
      while (i < n && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      const first = buf[0]
        ?.trim()
        .match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|WARN|CAUTION|DANGER)\]\s*(.*)$/i);
      if (first) {
        const meta = CALLOUTS[first[1].toUpperCase()];
        const body = [first[2], ...buf.slice(1)].filter((x) => x !== undefined).join('\n');
        out.push(
          `<div class="callout ${meta.cls}"><div class="callout-title">${meta.title}</div>${renderBlocks(body)}</div>`,
        );
      } else {
        out.push(`<blockquote>${renderBlocks(buf.join('\n'))}</blockquote>`);
      }
      continue;
    }

    // 表格
    if (/^\s*\|/.test(line) && i + 1 < n && isTableSep(lines[i + 1])) {
      const splitRow = (l: string): string[] =>
        l
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const head = splitRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < n && /^\s*\|/.test(lines[i])) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${head.map((_c, ci) => `<td>${inline(r[ci] ?? '')}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      out.push(`<table>${thead}${tbody}</table>`);
      continue;
    }

    // 列表
    if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      const items: string[] = [];
      while (i < n) {
        const m = lines[i].match(/^\s*(?:[-*+]|\d+\.)\s+(.*)$/);
        if (!m) break;
        let item = m[1];
        i++;
        // 续行（缩进文本）
        while (i < n && /^\s{2,}\S/.test(lines[i]) && !/^\s*(?:[-*+]|\d+\.)\s+/.test(lines[i])) {
          item += `\n${lines[i].trim()}`;
          i++;
        }
        // 任务列表
        const task = item.match(/^\[([ xX])\]\s+(.*)$/);
        if (task) {
          const checked = task[1].toLowerCase() === 'x' ? ' checked disabled' : ' disabled';
          items.push(
            `<li style="list-style:none;margin-left:-1.5em"><input type="checkbox"${checked} /> ${inline(task[2])}</li>`,
          );
        } else {
          items.push(`<li>${inline(item)}</li>`);
        }
      }
      out.push(ordered ? `<ol>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`);
      continue;
    }

    // 段落（合并连续行；命中下一块结构时停止）
    const buf: string[] = [line.trim()];
    i++;
    while (i < n) {
      const l = lines[i];
      if (isBlank(l)) break;
      if (l.startsWith('```') || /^#{1,4}\s+/.test(l) || /^>\s?/.test(l)) break;
      if (/^\s*\|/.test(l) && i + 1 < n && isTableSep(lines[i + 1])) break;
      if (/^\s*([-*+]|\d+\.)\s+/.test(l)) break;
      buf.push(l.trim());
      i++;
    }
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }

  return { html: out.join('\n'), toc };
}

/** 仅渲染块级内容（用于引用内层），不收集标题锚点。 */
function renderBlocks(md: string): string {
  return renderMarkdown(md).html;
}
