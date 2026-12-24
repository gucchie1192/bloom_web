export type AnalyticsEvent = 'trial_cta_click' | 'booking_form_open' | 'contact_form_open' | 'course_detail_click' | 'program_detail_click' | 'instagram_click' | 'map_click';
const coursePath = /^\/courses\/(four-skills|ielts|video-immersion)$/;
const programPath = /^\/programs\/(school-english|eiken|ielts|university-entrance|adult-english)$/;
export function classifyLink(href: string, base: string): AnalyticsEvent | null {
  let url: URL;
  try { url = new URL(href, base); } catch { return null; }
  if (url.origin === new URL(base).origin) {
    if (url.pathname === '/booking') return 'trial_cta_click';
    if (coursePath.test(url.pathname)) return 'course_detail_click';
    if (programPath.test(url.pathname)) return 'program_detail_click';
  }
  if (url.hostname === 'docs.google.com' && url.pathname.includes('1FAIpQLSeGChpkBq7CFgVw8mbWj5Y4oDV6Z76k_DB3n-O26gcqCUGS2A')) return 'booking_form_open';
  if (url.hostname === 'docs.google.com' && url.pathname.includes('1FAIpQLSdHS8MINF64yEAE09oqSAZ7vngncAxU09GoS33ecNXBUQyeGg')) return 'contact_form_open';
  if (url.hostname === 'www.instagram.com') return 'instagram_click';
  if (url.hostname === 'www.google.com' && url.pathname.startsWith('/maps')) return 'map_click';
  return null;
}

// URLのクエリ・ハッシュ・自由入力を送らない。未知のパスも固定値にする。
export function analyticsPath(path: string) {
  const clean = path.split(/[?#]/)[0];
  if (/^\/(?:|booking|contact|courses|programs|blog|access|privacy)$/.test(clean)) return clean;
  if (coursePath.test(clean) || programPath.test(clean)) return clean;
  if (/^\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(clean)) return clean;
  return '/other';
}
