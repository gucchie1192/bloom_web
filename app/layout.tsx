import { getArticles } from '@/lib/cms';
import Analytics from '@/components/common/Analytics';
import { programPagesEnabled } from '@/data/programs';
import JsonLd from '@/components/common/JsonLd';
import { pageMetadata, siteUrl, homeTitle, homeDescription, organization } from '@/lib/seo';
import type { Metadata } from "next";
import localFont from 'next/font/local';
import { isLocalPreview, privacyApproved } from '@/lib/publication';
import "./globals.css";
import FullFontStyles from '@/components/common/FullFontStyles';
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

const notoSansJP = localFont({ src: [
  { path: '../public/fonts/noto-sans-jp-critical-400.woff2', weight: '400' },
  { path: '../public/fonts/noto-sans-jp-critical-500.woff2', weight: '500' },
  { path: '../public/fonts/noto-sans-jp-critical-600.woff2', weight: '600' },
  { path: '../public/fonts/noto-sans-jp-critical-700.woff2', weight: '700' },
], display: 'swap', variable: '--font-critical-sans' });
const notoSerifJP = localFont({ src: [
  { path: '../public/fonts/noto-serif-jp-critical-600.woff2', weight: '600' },
  { path: '../public/fonts/noto-serif-jp-critical-700.woff2', weight: '700' },
  { path: '../public/fonts/noto-serif-jp-critical-900.woff2', weight: '900' },
], display: 'swap', variable: '--font-critical-serif' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata('/', homeTitle, homeDescription),
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  ...(isLocalPreview ? { robots: { index: false, follow: false } } : {}),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const showBlog = (await getArticles()).length > 0;

  return (
    <html
      lang="ja"
      className={`${notoSansJP.variable} ${notoSerifJP.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {isLocalPreview && <FullFontStyles />}
        <JsonLd data={organization} />
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Bloom English', url: siteUrl, inLanguage: 'ja', publisher: { '@id': `${siteUrl}/#organization` } }} />
        <Header showBlog={showBlog} showPrograms={programPagesEnabled} />
        <main className="flex-1">{children}</main>
        <Footer showBlog={showBlog} showPrograms={programPagesEnabled} showPrivacy={privacyApproved || isLocalPreview} />
        {process.env.NODE_ENV === 'production' && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production') && privacyApproved && /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '') && <Analytics measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!} />}
      </body>
    </html>
  );
}
