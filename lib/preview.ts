import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';

export function secureEqual(a: string, b: string) {
  const x = Buffer.from(a); const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function sealPreview(id: string, draftKey: string) {
  const secret = process.env.MICROCMS_PREVIEW_SECRET;
  if (!secret || secret.length < 32) throw new Error('Preview unavailable');
  const payload = Buffer.from(JSON.stringify({ id, draftKey, expires: Date.now() + 10 * 60 * 1000 })).toString('base64url');
  return `${payload}.${createHmac('sha256', secret).update(payload).digest('hex')}`;
}
export function readPreview(value?: string): { id: string; draftKey: string } | null {
  const secret = process.env.MICROCMS_PREVIEW_SECRET;
  if (!secret || secret.length < 32 || !value || value.length > 3000) return null;
  const [payload, signature] = value.split('.');
  if (!payload || !signature || !secureEqual(signature, createHmac('sha256', secret).update(payload).digest('hex'))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return typeof data.id === 'string' && typeof data.draftKey === 'string' && typeof data.expires === 'number' && data.expires > Date.now() ? { id: data.id, draftKey: data.draftKey } : null;
  } catch { return null; }
}
