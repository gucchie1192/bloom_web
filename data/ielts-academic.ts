export const academicTitle = 'IELTS・アカデミック英語コース';
export const academicSeoTitle = 'IELTS・アカデミック英語コース｜英検準1級・1級対策｜Bloom English 大井町';
export const academicDescription = '大井町のBloom English。Pathwaysを使用し、英検準1級・IELTS 6.5、英検1級・IELTS 7.0を目指すCEFR B2・C1のアカデミック英語コース。';

export type AcademicBook = {
  title: string;
  subtitle: string;
  href: string;
  // 掲載許諾と購入版の確認後だけ、許諾済みローカル画像を別途追加する。
  approvedCover?: { src: string; alt: string; width: number; height: number };
};

// 現在は全4冊とも表紙なし。外部画像URL・社内確認資料は含めない。
export const academicBooks: readonly AcademicBook[] = [
  {
    "title": "Pathways 3",
    "subtitle": "Reading, Writing, and Critical Thinking",
    "href": "https://www.eltngl.com/products/9780357979938"
  },
  {
    "title": "Pathways 3",
    "subtitle": "Listening, Speaking, and Critical Thinking",
    "href": "https://www.eltngl.com/products/9780357979105"
  },
  {
    "title": "Pathways 4",
    "subtitle": "Reading, Writing, and Critical Thinking",
    "href": "https://www.eltngl.com/products/9780357980118"
  },
  {
    "title": "Pathways 4",
    "subtitle": "Listening, Speaking, and Critical Thinking",
    "href": "https://www.eltngl.com/products/9780357979280"
  }
];
