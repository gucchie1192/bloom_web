import { createHmac } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { secureEqual } from '@/lib/preview';

export async function POST(request: Request) {
  const secret = process.env.MICROCMS_WEBHOOK_SECRET;
  if (!secret || secret.length < 32) return new Response(null, { status: 503 });
  const signature = request.headers.get('x-microcms-signature') || '';
  if (!/^[a-f0-9]{64}$/.test(signature)) return new Response(null, { status: 401 });
  if (Number(request.headers.get('content-length') || 0) > 1048576) return new Response(null, { status: 413 });
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 1048576) { await reader.cancel(); return new Response(null, { status: 413 }); }
    chunks.push(value);
  }
  const bytes = Buffer.concat(chunks);
  const expected = createHmac('sha256', secret).update(bytes).digest('hex');
  if (!secureEqual(signature, expected)) return new Response(null, { status: 401 });
  revalidateTag('articles', { expire: 0 });
  for (const path of ['/', '/blog', '/programs', '/sitemap.xml']) revalidatePath(path);
  revalidatePath('/blog/[slug]', 'page');
  revalidatePath('/programs/[id]', 'page');
  return Response.json({ revalidated: true });
}
