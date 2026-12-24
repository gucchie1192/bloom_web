import { Testimonial } from '@/types';

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial1',
    studentName: 'Aさん（高校3年生）',
    grade: '高校3年生',
    comment: '4技能のバランスが良くて、試験だけでなく実践的な英語力が身につきました。TOEICも200点アップしました！',
    rating: 5,
  },
  {
    id: 'testimonial2',
    studentName: 'Bさん（社会人）',
    grade: '社会人',
    comment: 'ビジネス英語コースで、会議やメールでの英語力が格段に向上。ネイティブ講師の指導がとても自然で役立ちました。',
    rating: 5,
  },
  {
    id: 'testimonial3',
    studentName: 'Cさん（大学生）',
    grade: '大学生',
    comment: '留学準備コースで、発音と会話力が向上。カナダ留学が決まり、自信を持って渡航できました。',
    rating: 5,
  },
  {
    id: 'testimonial4',
    studentName: 'Dさん（中学2年生）',
    grade: '中学2年生',
    comment: '基礎コースで英語の楽しさに気づきました。先生が優しくて、わからないところを丁寧に教えてくれます。',
    rating: 5,
  },
  {
    id: 'testimonial5',
    studentName: 'Eさん（会社員）',
    grade: '会社員',
    comment: 'オンラインでも対面と同じクオリティのレッスンが受けられて便利。仕事と両立しながら英語力を伸ばせました。',
    rating: 5,
  },
  {
    id: 'testimonial6',
    studentName: 'Fさん（高校1年生）',
    grade: '高校1年生',
    comment: '定期テストの英語の成績が80点以上になりました。4技能をバランスよく学べるのが良いと思います。',
    rating: 5,
  },
];

// 掲載用の感想。回答者から提供された原文を段落ごとに管理します。
export const publishedTestimonials = [
  {
    id: "parent-junior-high-2",
    respondent: "中学2年生の保護者",
    paragraphs: [
      "以前は英語が嫌いで苦手意識もありましたが、先生の丁寧で工夫されたご指導のおかげで、今では苦手意識がなくなり、前向きに勉強に取り組めるようになりました。動画など、さまざまな教材を取り入れた楽しい授業のおかげで、授業を楽しみにしています。",
      "気持ちや学習意欲に波があり、難しい面もある子ですが、その時々の様子に合わせて上手に対応してくださり、いつも感謝しています。子供の気持ちに寄り添いながら、英語の楽しさを教えてくださる先生に出会えて本当によかったです。",
    ],
  },
];
