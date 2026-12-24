import fonts from '@/data/fonts.json';
// 記事の新しい文字に備えた完全版は、記事がある画面だけで読み込む。
export default function FullFontStyles() {
  return <link rel="stylesheet" href={fonts.fullStylesheet} precedence="complete-fonts" />;
}
