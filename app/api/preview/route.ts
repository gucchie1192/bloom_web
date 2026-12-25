import { NextRequest, NextResponse } from 'next/server';
import { getDraftArticle } from '@/lib/cms';
import { sealPreview, secureEqual } from '@/lib/preview';

export async function GET(request: NextRequest) {
  const secret = process.env.MICROCMS_PREVIEW_SECRET;
  const params = request.nextUrl.searchParams;
  const headers = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer' };
  if (!secret || secret.length < 32 || !secureEqual(params.get('secret') || '', secret)) return new Response(null, { status: 401, headers });
  const id = params.get('contentId') || ''; const key = params.get('draftKey') || '';
  const article = await getDraftArticle(id, key);
  if (!article) return new Response(null, { status: 404, headers });
  // 相対Locationで同じホストに留める。プロキシ内部のホストへ移動するとCookieが届かない。
  const response = new NextResponse(null, { status: 303, headers: { Location: `/preview/blog/${encodeURIComponent(id)}` } });
  response.cookies.set('bloom-preview', sealPreview(id, key), { httpOnly: true, secure: request.nextUrl.protocol === 'https:', sameSite: 'lax', path: '/preview', maxAge: 600 });
  for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
  return response;
}
