import type { Course as CourseDetail } from '@/types';

export const courses: CourseDetail[] = [
  {
    id: 'four-skills',
    title: '4技能総合コース（英検・定期テスト対策）',
    target: '全学年',
    description: '読む・書く・聞く・話すの4技能をバランスよく伸ばしながら、英検対策や学校の定期テスト対策にも対応する総合コースです。',
    goal: '総合的な英語力習得、英検合格・定期テストに向けた力の定着',
    price: '月額 12,000円〜',
    level: '総合',
    duration: '継続推奨',
    features: ['4技能強化', '英検対策', '定期テスト対策'],
    color: 'orange',
  },
  {
    id: 'ielts',
    title: 'IELTS・アカデミック英語コース',
    target: '留学志望者・高校生',
    description: 'IELTS対策から留学準備まで、アカデミックな場面で必要な英語力を実践的に養成します。',
    goal: 'IELTS目標スコア達成、留学準備完成',
    price: '月額 11,000円〜',
    level: 'アカデミック',
    duration: '6～12ヶ月',
    features: ['IELTS対策', '留学準備', 'アカデミック語彙'],
    color: 'green',
  },
  {
    id: 'video-immersion',
    title: '動画で学ぶ英語イマージョンコース',
    target: '英語動画を通して英語を学びたい方',
    description: '英語動画や映像教材を活用し、自然な英語表現・リスニング力・語感を身につけるイマージョン型のコースです。',
    goal: '自然な英語表現の習得、リスニング力・語感の向上',
    price: 'お問い合わせください',
    level: '学習状況に合わせて対応',
    duration: 'お問い合わせください',
    features: ['英語動画・映像教材', 'リスニング強化', '自然な英語表現'],
    color: 'orange',
  },
];

export type Course = {
  id: string;
  title: string;
  description: string;
  icon: 'globe' | 'graduation' | 'video';
  color: 'orange' | 'green';
  href: string;
};

export const courseMenuItems: Course[] = courses.map((course) => ({
  id: course.id,
  title: course.title,
  description: course.description,
  icon: course.id === 'four-skills' ? 'globe' : course.id === 'ielts' ? 'graduation' : 'video',
  color: course.color === 'green' ? 'green' : 'orange',
  href: `/courses/${course.id}`,
}));
