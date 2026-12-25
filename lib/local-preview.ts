import 'server-only';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { isLocalPreview } from './publication';

export async function requireLocalPreview() {
  if (!isLocalPreview) notFound();
  const host = (await headers()).get('host') || '';
  try {
    if (!['127.0.0.1', 'localhost', '[::1]'].includes(new URL(`http://${host}`).hostname)) notFound();
  } catch { notFound(); }
}
