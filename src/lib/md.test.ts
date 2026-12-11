import { describe, expect, it } from 'vitest';
import { renderMarkdown } from './md';

describe('renderMarkdown', () => {
  it('标题生成锚点并收集目录', () => {
    const { html, toc } = renderMarkdown('# 标题一\n\n## 第二节\n\n正文。');
    expect(html).toContain('<h1 id="标题一">标题一</h1>');
    expect(toc.map((t) => t.id)).toEqual(['标题一', '第二节']);
  });

  it('表格正确渲染', () => {
    const md = '| A | B |\n| --- | --- |\n| 1 | 2 |';
    const { html } = renderMarkdown(md);
    expect(html).toContain('<th>A</th>');
    expect(html).toContain('<td>1</td>');
  });

  it('尖括号被转义（防注入）', () => {
    const { html } = renderMarkdown('你好 <script>alert(1)</script>');
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('代码块内代码被转义', () => {
    const { html } = renderMarkdown('```\nconst a = "<div>";\n```');
    expect(html).toContain('&lt;div&gt;');
  });

  it('提示框渲染', () => {
    const { html } = renderMarkdown('> [!NOTE]\n> **注意**：内容');
    expect(html).toContain('callout-note');
    expect(html).toContain('注意');
  });

  it('危险链接被拦截', () => {
    const { html } = renderMarkdown('[点我](javascript:alert(1))');
    expect(html).not.toContain('javascript:');
  });

  it('行内代码里 * 不被斜体化', () => {
    const { html } = renderMarkdown('用 `a*b` 乘法');
    expect(html).toContain('<code>a*b</code>');
  });
});
