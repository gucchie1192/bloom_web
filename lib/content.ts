import sanitizeHtml from 'sanitize-html';

export const categories = ['英語学習', '英検', 'IELTS', '大学受験', '学校英語', '大人の英語'];
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function youtubeId(input?: string) {
  if (!input) return null;
  try {
    const u = new URL(input);
    if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
    const host = u.hostname;
    const id = host === 'youtu.be' ? u.pathname.slice(1) : ['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(host) ? (u.pathname === '/watch' ? u.searchParams.get('v') : u.pathname.match(/^\/(?:embed|shorts)\/([^/]+)$/)?.[1]) : null;
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}
export function cmsImageUrl(input?: string) {
  if (!input) return undefined;
  try { const u = new URL(input); return u.protocol === 'https:' && u.hostname === 'images.microcms-assets.io' && !u.username && !u.password && !u.port ? u.href : undefined; } catch { return undefined; }
}
export function safeArticleHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ['p', 'br', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'blockquote', 'a', 'img', 'figure', 'figcaption', 'hr', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'code', 'pre'],
    allowedAttributes: { a: ['href', 'rel'], img: ['src', 'alt', 'width', 'height', 'loading', 'decoding'], th: ['scope'] },
    allowedSchemes: ['https', 'http', 'mailto'], allowProtocolRelative: false,
    transformTags: {
      h1: 'h2',
      a: (_tag, attrs) => ({ tagName: 'a', attribs: { href: attrs.href || '', rel: 'noopener noreferrer' } }),
      img: (_tag, attrs) => ({ tagName: 'img', attribs: { src: cmsImageUrl(attrs.src) || '', alt: attrs.alt || '', loading: 'lazy', decoding: 'async', ...(/^\d{1,4}$/.test(attrs.width || '') ? { width: attrs.width } : {}), ...(/^\d{1,4}$/.test(attrs.height || '') ? { height: attrs.height } : {}) } }),
    },
    exclusiveFilter: frame => frame.tag === 'img' && !frame.attribs.src,
  });
}
