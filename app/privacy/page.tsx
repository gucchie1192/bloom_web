import { notFound } from 'next/navigation';
import { isLocalPreview, privacyApproved } from '@/lib/publication';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('/privacy', '個人情報とアクセス解析について｜Bloom English', 'Bloom Englishの予約・お問い合わせにおける個人情報、アクセス解析、外部サービスについて。');
export default function Privacy() {
  if (!privacyApproved && !isLocalPreview) notFound();
  return <article className="article-body mx-auto max-w-3xl px-4 py-12"><h1>個人情報とアクセス解析について</h1><h2>予約・お問い合わせ</h2><p>予約・お問い合わせはGoogleフォームで受け付けています。フォームではお名前、メールアドレス、電話番号、ご希望日時、ご相談内容などをご入力いただきます。無料体験の日程調整やご相談への対応に使用します。</p><h2>アクセス解析</h2><p>サイト改善のため、同意いただいた場合にGoogle Analyticsを利用してページ閲覧やリンクのクリックを計測します。Cookieが使用される場合があります。フォームの回答内容や氏名、メールアドレス、電話番号は解析イベントに含めません。ページ下部の「アクセス解析への同意を取り消す」で以後の計測を停止できます。既存のCookieの削除はブラウザ設定から行えます。</p><h2>外部サービス</h2><p>Googleフォーム、Google Maps、Instagramのリンク先では各サービスの規約・プライバシーポリシーが適用されます。YouTube動画は、動画の読み込みボタンを押した場合に接続します。</p><p><a href="https://policies.google.com/privacy?hl=ja" rel="noopener noreferrer">Googleのプライバシーポリシー</a>、<a href="https://policies.google.com/technologies/partner-sites?hl=ja" rel="noopener noreferrer">Googleによるデータの利用</a></p><h2>お問い合わせ窓口</h2><p>ブルーム・イングリッシュ｜Bloom English<br /><a href="mailto:kaoritaniguchi.bloom@gmail.com">kaoritaniguchi.bloom@gmail.com</a></p></article>;
}
