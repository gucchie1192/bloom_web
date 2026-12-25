// 掲載前に docs/content-review.md の確認が必要な編集下書き。
import { isLocalPreview } from '@/lib/publication';
export const programs = [
  { id: 'school-english', title: '中高生の英語4技能・学校英語対策', seoTitle: '大井町の中学生・高校生向け英語塾｜Bloom English', summary: '学校の英語と、読む・書く・聞く・話す力をつなげる学習。', audience: '学校英語の理解を深めたい中学生・高校生', concern: '授業で学ぶ英語を定着させたい、4技能をバランスよく学びたい方へ。', description: '品川区大井町のBloom Englishでは、4技能総合コースを通して、読む・書く・聞く・話す力を育てます。学校の定期テストに向けた学習もご相談いただけます。', topics: ['読む・書く・聞く・話すの4技能', '学校の定期テストに向けた学習'], courseIds: ['four-skills'], category: '学校英語' },
  { id: 'eiken', title: '英検対策', seoTitle: '大井町・品川区の英検対策｜Bloom English', summary: '英検に向けた学習を、総合的な英語力の土台から。', audience: '英検に向けて学習を進めたい方', concern: '試験勉強と英語4技能の学習を両立したい方へ。', description: '大井町・品川区で英検対策をお考えの方へ。Bloom Englishの4技能総合コースでは、英語4技能を伸ばしながら英検に向けた学習にも対応しています。対応級や個別の対策内容はお問い合わせください。', topics: ['英検に向けた学習', '4技能をバランスよく伸ばす学習'], courseIds: ['four-skills'], category: '英検' },
  { id: 'ielts', title: 'IELTS対策', seoTitle: '品川区・大井町のIELTS対策｜Bloom English', summary: 'IELTSと留学準備を、アカデミック英語につなげる。', audience: 'IELTSを学ぶ高校生・留学志望者', concern: 'IELTSに向けた学習や留学準備を進めたい方へ。', description: '品川区大井町のBloom Englishでは、IELTS・アカデミック英語コースをご案内しています。IELTS対策から留学準備まで、アカデミックな場面で必要な英語力を養います。目標スコアや現在の学習状況をご相談ください。', topics: ['IELTS対策', '留学準備', 'アカデミック語彙'], courseIds: ['ielts'], category: 'IELTS' },
  { id: 'university-entrance', title: '大学受験英語の学習相談', seoTitle: '大井町の大学受験英語の学習相談｜Bloom English', summary: '受験に向けた英語学習の進め方を相談したい方へ。', audience: '大学受験に向けて英語学習を考えている方', concern: '英語の基礎や学習方法について相談したい方へ。', description: '大学受験に向けた英語学習をお考えの方は、現在の学習状況と目標をお知らせください。対応可能な内容をご案内します。共通テストや志望校別の対策をご希望の方は、対応について事前にお問い合わせください。', topics: ['現在の英語学習と目標の相談', '関連する4技能総合コースの確認'], courseIds: ['four-skills'], category: '大学受験' },
  { id: 'adult-english', title: '大人の英語学習相談', seoTitle: '大井町の大人向け英語学習相談｜Bloom English', summary: '英語の学び直しや動画を通した学習を考えている方へ。', audience: '英語を学び直したい方・英語動画に関心のある方', concern: '興味のある題材を通して英語に触れたい方へ。', description: 'Bloom Englishでは、英語動画や映像教材を通して自然な表現、リスニング力、語感を身につけるコースをご案内しています。大人の方の受講や学習内容は、目的に合わせて事前にご相談ください。', topics: ['英語動画・映像教材を活用した学習', '自然な英語表現・リスニング・語感'], courseIds: ['video-immersion'], category: '大人の英語' },
];

// 未承認のページは本番で表示せず、専用のローカル確認モードだけで開く。
export const programPagesEnabled = process.env.PROGRAM_CONTENT_APPROVED === 'true' || isLocalPreview;
