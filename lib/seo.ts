import { isLocalPreview } from './publication';
import type { Metadata } from 'next';

export const siteUrl = 'https://bloom-web-ruddy.vercel.app';
export const siteName = 'ブルーム・イングリッシュ｜Bloom English';
export const homeTitle = '大井町の英語塾・英検・IELTS対策｜Bloom English';
export const homeDescription = '東京都品川区大井町の英語塾、ブルーム・イングリッシュ。読む・書く・聞く・話すの4技能、学校の定期テスト、英検、IELTS、英語動画を通した学習をサポートします。無料体験レッスン受付中。';

export function pageMetadata(path: string, title: string, description: string, image = '/images/hero-students.png'): Metadata {
  return {
    ...(isLocalPreview ? { robots: { index: false, follow: false } } : {}),
    title, description, alternates: { canonical: `${siteUrl}${path}` },
    openGraph: { title, description, url: `${siteUrl}${path}`, siteName, locale: 'ja_JP', type: 'website', images: [{ url: image, alt: siteName }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export const organization = {
  '@context': 'https://schema.org', '@type': 'EducationalOrganization',
  '@id': `${siteUrl}/#organization`, name: siteName, url: siteUrl,
  logo: `${siteUrl}/images/bloomenglish-logo.png`,
  email: 'kaoritaniguchi.bloom@gmail.com',
  address: { '@type': 'PostalAddress', postalCode: '140-0014', addressRegion: '東京都', addressLocality: '品川区', streetAddress: '大井1-6-3 アゴラ大井町ビル3F シェアオフィス Mican', addressCountry: 'JP' },
  sameAs: ['https://www.instagram.com/bloomenglish2026'],
};

export function breadcrumb(items: { name: string; path: string }[]) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: `${siteUrl}${item.path}` })) };
}
