import { renderChatMarkdown } from './chat-markdown.util';

describe('renderChatMarkdown', () => {
  it('should return an empty string for empty input', () => {
    expect(renderChatMarkdown('')).toBe('');
    expect(renderChatMarkdown(null as any)).toBe('');
  });

  it('should render markdown headings and emphasis', () => {
    const html = renderChatMarkdown('# Title\n\nHello **world**');
    expect(html).toContain('<h1');
    expect(html).toContain('<strong>world</strong>');
  });

  it('should keep inline HTML from the backend', () => {
    const html = renderChatMarkdown('See <a href="https://example.com">link</a>');
    expect(html).toContain('<a href="https://example.com">link</a>');
  });
});
