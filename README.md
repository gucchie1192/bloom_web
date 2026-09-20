# Bloom English - 英語を、世界とつながる力へ。

Next.js + TypeScript + Tailwind CSSで構築した、英語塾の集客用ホームページです。

## 🚀 プロジェクト概要

本プロジェクトは、英語塾の特徴を分かりやすく伝え、無料体験・問い合わせへの導線を最適化したホームページです。

### 特徴

- ✅ レスポンシブデザイン（スマートフォン・タブレット・デスクトップ対応）
- ✅ ハンバーガーメニュー対応
- ✅ FAQアコーディオン機能
- ✅ TypeScript型安全性
- ✅ SEO最適化（title、meta description）
- ✅ データドリブン設計（コース、料金、講師情報は配列で管理）
- ✅ フォームバリデーション（React Hook Form + Zod）
- ✅ 4技能（読む・書く・聞く・話す）バランス重視のカリキュラム
- ✅ 高速ビルド（Turbopack使用）

## 📋 ページ構成

- **/ (トップページ)**: 全体の概要、特徴、コース、料金、講師、実績、生徒の声、FAQ、問い合わせ
- **/courses**: コース一覧（詳細情報付き）
- **/instructors**: 講師紹介
- **/pricing**: 料金プラン
- **/results**: 実績・生徒の声
- **/booking**: レッスン予約・無料体験
- **/contact**: お問い合わせ

## 🛠️ 技術スタック

- **フレームワーク**: Next.js 16.2.4
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **フォーム**: React Hook Form + Zod
- **ビルド**: Turbopack

## 📦 ファイル構成

```
bloom_web/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # ルートレイアウト（Header、Footer）
│   ├── page.tsx                  # トップページ
│   ├── globals.css               # グローバルスタイル
│   ├── courses/page.tsx
│   ├── instructors/page.tsx
│   ├── pricing/page.tsx
│   ├── results/page.tsx
│   ├── contact/page.tsx
│   └── booking/page.tsx
│
├── components/
│   ├── common/
│   │   ├── Header.tsx            # ナビゲーション（ハンバーガーメニュー対応）
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx              # ヒーロー
│   │   ├── FeatureSection.tsx    # 特徴
│   │   ├── CourseSection.tsx     # コース
│   │   ├── PricingSection.tsx    # 料金
│   │   ├── TeacherSection.tsx    # 講師
│   │   ├── ResultsSection.tsx    # 実績
│   │   ├── TestimonialsSection.tsx # 生徒の声
│   │   ├── FAQSection.tsx        # FAQ
│   │   └── ContactCTA.tsx        # 問い合わせCTA
│   ├── cards/
│   │   ├── CourseCard.tsx
│   │   ├── InstructorCard.tsx
│   │   ├── PricingCard.tsx
│   │   └── TestimonialCard.tsx
│   ├── forms/
│   │   ├── ContactForm.tsx       # 拡張版（学年・希望コース付き）
│   │   └── BookingForm.tsx
│   └── ui/
│       └── Accordion.tsx         # FAQアコーディオン
│
├── types/
│   └── index.ts                  # TypeScript型定義
│
├── data/
│   ├── courses.ts                # コースデータ配列
│   ├── pricing.ts                # 料金データ配列
│   ├── teachers.ts               # 講師データ配列
│   ├── faq.ts                    # FAQデータ配列
│   └── testimonials.ts           # 生徒の声データ配列
│
├── public/
│   ├── course1.jpg, course2.jpg, course3.jpg
│   ├── instructor1.jpg, instructor2.jpg, instructor3.jpg
│   └── (その他SVG)
│
└── package.json
```

## 🚀 セットアップ・実行方法

### インストール

```bash
cd bloom_web
npm install
```

### 開発サーバー起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) にアクセスします。

### ビルド

```bash
npm run build
```

### 本番環境実行

```bash
npm run start
```

## 📝 カスタマイズガイド

### コース情報を変更する

`data/courses.ts` を編集します。

```typescript
export const courses: Course[] = [
  {
    id: 'beginner',
    title: '初心者向けコース',
    description: '...',
    price: '¥10,000/月',
    image: '/course1.jpg',
    level: '初級',
    duration: '3-6ヶ月',
  },
  // 追加・編集・削除...
];
```

### 料金プランを変更する

`data/pricing.ts` を編集します。

### 講師情報を変更する

`data/teachers.ts` を編集します。

### FAQを追加する

`data/faq.ts` を編集します。

### 生徒の声を追加する

`data/testimonials.ts` を編集します。

### スタイルをカスタマイズする

`app/globals.css` または各コンポーネントのTailwind CSSクラスを編集します。

## 🎨 デザイン特徴

- **カラースキーム**: 青（#0066cc）・ネイビー系を使用
- **背景**: 白を基調に、セクションに淡いグレー（#f9fafb）を使用
- **CTA**: 目立つ青のボタン
- **フォント**: デフォルト（Geist Sans）
- **レイアウト**: モバイルファースト・レスポンシブ

## 📱 レスポンシブ対応

- **モバイル (< 768px)**: 縦並び、ハンバーガーメニュー
- **タブレット (768px - 1024px)**: 2-3列グリッド
- **デスクトップ (> 1024px)**: フル対応

## ✅ 実装済みチェックリスト

- ✅ トップページ（全セクション）
- ✅ コース紹介ページ
- ✅ 料金ページ
- ✅ 講師紹介ページ
- ✅ 実績・生徒の声ページ
- ✅ 問い合わせページ（拡張フォーム）
- ✅ 予約ページ（無料体験）
- ✅ レスポンシブ対応
- ✅ ハンバーガーメニュー
- ✅ FAQアコーディオン
- ✅ フォームバリデーション
- ✅ SEO用タイトル・メタ説明
- ✅ npm run build 成功
- ✅ TypeScript型定義

## 🔧 デプロイ

### Vercelへのデプロイ

本プロジェクトはVercelに最適化されています。以下の2つの方法でデプロイできます。

#### パターンA：Vercel CLIでデプロイする方法
```bash
# Vercel CLIをインストール
npm i -g vercel

# Vercelにログイン
vercel login

# プロジェクトをデプロイ（初回）
vercel

# 本番環境にデプロイ（2回目以降）
vercel --prod
```

#### パターンB：GitHub連携でデプロイする方法
1. GitHubにリポジトリを作成し、プロジェクトをpush
2. Vercelダッシュボードで「New Project」をクリック
3. GitHubリポジトリをImport
4. Build Commandが `npm run build` になっているか確認
5. Deployボタンをクリック
6. デプロイ完了後、発行されたURLを確認

### カスタマー確認用URLの共有方法
- Vercelデプロイ後、ダッシュボードの「Domains」または「Deployments」からURLを取得
- 確認用URL: https://bloom-web-ruddy.vercel.app
- URLをカスタマーに共有（例: https://bloom-web-ruddy.vercel.app）
- PC・スマホ・別Wi-Fi・モバイル回線からアクセス可能

### 修正後に再デプロイする手順
- コードを修正後、GitHubにpush（パターンBの場合）
- Vercelが自動で再デプロイ
- またはVercel CLIで `vercel --prod` を実行（パターンAの場合）
- 数分で新しいURLが反映されます

```bash
npm install -g vercel
vercel
```

### 他のサービスへのデプロイ

本プロジェクトはNext.js標準の構成のため、以下にも対応：
- Netlify
- AWS Amplify
- Google Cloud Run
- Docker

## 📄 SEO最適化

- ✅ 各ページにメタデータ（title、description）を設定
- ✅ alt属性を画像に追加（テンプレート内）
- ✅ semantic HTML構造
- ✅ モバイル対応
- ✅ 高速ページロード（Turbopack）

## 🐛 トラブルシューティング

### ビルドエラーが出る場合

```bash
rm -rf .next
npm run build
```

### ポート3000が使用中の場合

```bash
npm run dev -- -p 3001
```

## 📞 サポート

詳細は以下を参照してください：
- [Next.js 公式ドキュメント](https://nextjs.org/docs)
- [TypeScript 公式ドキュメント](https://www.typescriptlang.org/docs/)
- [Tailwind CSS 公式ドキュメント](https://tailwindcss.com/docs)

---

**最終更新**: 2026年5月5日  
**バージョン**: 1.0.0
