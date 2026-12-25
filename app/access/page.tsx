import { pageMetadata } from '@/lib/seo';
import LocationAddress from '@/components/common/LocationAddress';
import TrialCTA from '@/components/common/TrialCTA';
export const metadata = pageMetadata('/access', '大井町の教室・アクセス｜Bloom English', 'Bloom Englishの所在地は東京都品川区大井1-6-3 アゴラ大井町ビル3F、シェアオフィス Micanです。');
export default function Access() { return <div className="mx-auto max-w-4xl px-4 py-12"><h1 className="text-3xl font-bold text-[#5F8A32]">教室・アクセス</h1><section className="my-10 rounded-3xl bg-white p-8"><h2 className="mb-5 text-2xl font-bold">Bloom Englishの所在地</h2><LocationAddress /><p className="mt-5 leading-8">所在地のリンクからGoogle Mapsを確認できます。来室をご希望の方は、事前にご予約・お問い合わせをお願いします。</p></section><TrialCTA location="access" /></div>; }
