import { Pricing } from '@/types';

export const pricingPlans: Pricing[] = [
  {
    id: 'light',
    plan: 'ライトプラン',
    price: '¥8,000/月',
    features: ['週1回レッスン（50分）', 'オンライン対応', '基本教材付', 'メールサポート'],
    isPopular: false,
  },
  {
    id: 'standard',
    plan: 'スタンダードプラン',
    price: '¥12,000/月',
    features: ['週2回レッスン（50分）', 'オンライン・対面選択可', '教材・定期テスト付', '進捗レポート毎月', '質問対応'],
    isPopular: true,
  },
  {
    id: 'premium',
    plan: 'プレミアムプラン',
    price: '¥16,000/月',
    features: ['週3回レッスン（50分）', '個別カリキュラム対応', '全教材・優先サポート付', '優先予約権', 'グループレッスン無料', '月1回個別カウンセリング'],
    isPopular: false,
  },
];