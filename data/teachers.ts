import { Teacher } from '@/types';

export const teachers: Teacher[] = [
  {
    id: 'sarah',
    name: 'Sarah Johnson',
    bio: 'アメリカ出身。10年以上の英語教学経験。4技能のバランスを重視した指導で、多くの生徒の英語力を向上させてきました。',
    specialization: '基礎・中級・4技能バランス',
    image: '/instructor1.jpg',
  },
  {
    id: 'michael',
    name: 'Michael Chen',
    bio: 'カナダ出身。ビジネス英語とTOEIC対策の専門家。実践的な英語力を身につける指導が得意です。',
    specialization: 'ビジネス英語・TOEIC対策',
    image: '/instructor2.jpg',
  },
  {
    id: 'emma',
    name: 'Emma Wilson',
    bio: 'イギリス出身。発音矯正と会話力向上のエキスパート。生徒一人ひとりに合わせた丁寧な指導を心がけています。',
    specialization: '発音・会話・上級者向け',
    image: '/instructor3.jpg',
  },
];