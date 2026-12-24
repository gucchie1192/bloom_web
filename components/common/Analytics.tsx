'use client';
import Script from 'next/script';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { analyticsPath, classifyLink } from '@/lib/analytics';
import { siteUrl } from '@/lib/seo';
import Link from 'next/link';

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; } }

let sessionConsent: string | null = null;
function consentSnapshot() {
  try { return localStorage.getItem('bloom-analytics-consent') || sessionConsent; } catch { return sessionConsent; }
}
function subscribeConsent(update: () => void) {
  window.addEventListener('storage', update);
  window.addEventListener('bloom-consent', update);
  return () => { window.removeEventListener('storage', update); window.removeEventListener('bloom-consent', update); };
}

export default function Analytics({ measurementId }: { measurementId: string | null }) {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribeConsent, consentSnapshot, () => null);
  const lastPath = useRef<string | null>(null);
  const initialized = useRef(false);
  const enabled = !!measurementId && consent === 'accepted' && !pathname.startsWith('/preview');
  useEffect(() => {
    if (!enabled || initialized.current) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: unknown[]) => { window.dataLayer!.push(args); };
    window.gtag('js', new Date());
    let referrer = '';
    try { referrer = document.referrer ? new URL(document.referrer).origin : ''; } catch { /* 不正URLを送らない */ }
    window.gtag('config', measurementId, { send_page_view: false, page_location: `${siteUrl}${analyticsPath(pathname)}`, page_referrer: referrer, allow_google_signals: false, allow_ad_personalization_signals: false });
    initialized.current = true;
  }, [enabled, measurementId, pathname]);
  useEffect(() => {
    if (!enabled || lastPath.current === pathname) return;
    window.gtag?.('event', 'page_view', { page_location: `${siteUrl}${analyticsPath(pathname)}`, page_path: analyticsPath(pathname), page_referrer: lastPath.current ? `${siteUrl}${analyticsPath(lastPath.current)}` : undefined });
    lastPath.current = pathname;
  }, [enabled, pathname]);
  useEffect(() => {
    if (!enabled) return;
    const click = (event: MouseEvent) => {
      const anchor = event.target instanceof Element ? event.target.closest('a') : null;
      if (!anchor) return;
      const name = classifyLink(anchor.href, window.location.origin);
      if (!name) return;
      const location = anchor.dataset.ctaLocation || (anchor.closest('header') ? 'header' : anchor.closest('footer') ? 'footer' : 'content');
      window.gtag?.('event', name, {
        page_path: analyticsPath(pathname),
        cta_location: /^[a-z0-9-]{1,80}$/.test(location) ? location : 'content',
        ...(name === 'program_detail_click' ? { program_id: new URL(anchor.href).pathname.split('/').pop() } : {}),
      });
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, [enabled, pathname]);
  function choose(value: string) {
    try { localStorage.setItem('bloom-analytics-consent', value); } catch { /* セッション中のみ反映 */ }
    sessionConsent = value;
    window.dispatchEvent(new Event('bloom-consent'));
    if (value === 'rejected' && initialized.current) window.location.reload();
  }
  if (!measurementId || pathname.startsWith('/preview')) return null;
  return <>
    {enabled && <Script id="bloom-ga" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />}
    <aside className="border-t border-orange-100 bg-white px-4 py-5 text-sm leading-7" aria-label="アクセス解析の設定">
      <div className="mx-auto max-w-5xl">
        {consent === null ? <><p>サイト改善のため、同意いただいた場合にGoogle Analyticsで閲覧・クリックを計測します。<Link href="/privacy" className="underline">個人情報とアクセス解析について</Link></p><div className="mt-3 flex flex-wrap gap-4"><button onClick={() => choose('accepted')} className="min-h-11 rounded-full bg-[#5F8A32] px-5 text-white">解析に同意する</button><button onClick={() => choose('rejected')} className="min-h-11 rounded-full border px-5">同意しない</button></div></> : <button className="min-h-11 underline" onClick={() => choose(consent === 'accepted' ? 'rejected' : 'accepted')}>{consent === 'accepted' ? 'アクセス解析への同意を取り消す' : 'アクセス解析を許可する'}</button>}
      </div>
    </aside>
  </>;
}
