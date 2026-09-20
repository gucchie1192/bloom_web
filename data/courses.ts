import { Course as CourseDetail } from '@/types';

export const courses: CourseDetail[] = [
  {
    id: 'elementary',
    title: '小学生英語コース',
    target: '小学生',
    description: '英語の基礎を楽しく学び、発音・リスニング・簡単な会話力を身につけます。',
    goal: '英検5級合格、日常英会話の基礎習得',
    price: '月額 8,000円〜',
    level: '初級',
    duration: '12ヶ月',
    features: ['楽しいゲーム教材', 'ネイティブ発音', '定期テスト対策'],
    color: 'orange',
  },
  {
    id: 'junior-high',
    title: '中学生英語コース',
    target: '中学生',
    description: '文法・読解・リスニング・ライティングをバランスよく学び、定期テストと英検対策を同時進行します。',
    goal: '英検4級～3級合格、学校の成績向上',
    price: '月額 10,000円〜',
    level: '中級',
    duration: '12ヶ月',
    features: ['定期テスト対策', '英検対策', 'リスニング強化'],
    color: 'green',
  },
  {
    id: 'high-school',
    title: '高校生英語コース',
    target: '高校生',
    description: '大学受験対応の語彙・文法・読解とともに、英検準2級～2級レベルまで対応します。',
    goal: '大学受験合格、英検2級合格',
    price: '月額 12,000円〜',
    level: '上級',
    duration: '12ヶ月',
    features: ['大学受験対策', '英検対策', '模試分析'],
    color: 'orange',
  },
  {
    id: 'university-entrance',
    title: '大学受験英語コース',
    target: '高校生',
    description: '共通テスト・志望校対策、長文読解・和訳・要約など、入試で必要な全スキルを習得します。',
    goal: '志望大学合格、英検準2級～2級合格',
    price: '月額 14,000円〜',
    level: '上級',
    duration: '6～12ヶ月',
    features: ['過去問演習', 'マーク式対策', '面接対策'],
    color: 'blue',
  },
  {
    id: 'eiken',
    title: '英検対策コース',
    target: '小学生・中学生・高校生',
    description: '英検5級～準1級まで、級ごとの出題傾向に合わせて集中対策を実施します。',
    goal: '各級合格、合格まで最短経路での学習',
    price: '月額 9,000円〜',
    level: '全級対応',
    duration: '3～6ヶ月',
    features: ['語彙対策', '過去問演習', '面接対策'],
    color: 'green',
  },
  {
    id: 'four-skills',
    title: '4技能総合コース',
    target: '全学年',
    description: '読む・書く・聞く・話すの4技能をバランスよく伸ばし、日常から学習・進学まで幅広い目標に対応します。',
    goal: '総合的な英語力習得、実用英語力の定着',
    price: '月額 12,000円〜',
    level: '総合',
    duration: '継続推奨',
    features: ['4技能強化', 'カスタマイズ', '進捗管理'],
    color: 'orange',
  },
  {
    id: 'ielts',
    title: 'IELTS・アカデミック英語コース',
    target: '留学志望者・高校生',
    description: 'IELTS対策から留学準備まで、アカデミックな場面で必要な英語力を実践的に養成します。',
    goal: 'IELTS目標スコア達成、留学準備完成',
    price: '月額 15,000円〜',
    level: 'アカデミック',
    duration: '6～12ヶ月',
    features: ['IELTS対策', '留学準備', 'アカデミック語彙'],
    color: 'blue',
  },
  {
    id: 'individual',
    title: '個別サポートコース',
    target: '全学年',
    description: '一人ひとりの目標や課題に合わせたオーダーメイド学習プランで、効率的に目標達成をサポートします。',
    goal: '個別の目標達成、学習効率の最大化',
    price: '月額 18,000円〜',
    level: '個別対応',
    duration: '継続推奨',
    features: ['マンツーマン指導', 'カスタムカリキュラム', '優先サポート'],
    color: 'green',
  },
];

export type Course = {
  id: string;
  title: string;
  description: string;
  icon: 'globe' | 'graduation' | 'user';
  color: 'orange' | 'green';
  href: string;
};

export const courseMenuItems: Course[] = [
  {
    id: 'four-skills',
    title: '4技能総合コース',
    description:
      '読む・書く・聞く・話すの4技能をバランスよく伸ばし、日常から学習・進学まで幅広い目標に対応する総合コースです。',
    icon: 'globe',
    color: 'orange',
    href: '#contact',
  },
  {
    id: 'ielts-academic',
    title: 'IELTS・アカデミック英語コース',
    description:
      'IELTS対策から留学準備まで、アカデミックな場面で必要な英語力を実践的に養成します。',
    icon: 'graduation',
    color: 'green',
    href: '#contact',
  },
  {
    id: 'personal-support',
    title: '個別サポートコース',
    description:
      '一人ひとりの目標や課題に合わせたオーダーメイドの学習プランで、効率的に目標達成をサポートします。',
    icon: 'user',
    color: 'orange',
    href: '#contact',
  },
];
