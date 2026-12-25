import Image from 'next/image';
import type { AcademicBook } from '@/data/ielts-academic';
import styles from './IeltsAcademicCourse.module.css';

export default function TextbookCard({ book }: { book: AcademicBook }) {
  // 現在のデータにapprovedCoverはない。将来も外部画像の直読みは許可しない。
  const cover = book.approvedCover;
  const hasApprovedLocalCover = cover?.src.startsWith('/images/approved-textbooks/') && !cover.src.includes('..') && !cover.src.includes('\\');
  return (
    <div className={styles.book}>
      {cover && hasApprovedLocalCover && <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} />}
      <strong>{book.title}<br />{book.subtitle}</strong>
      <a href={book.href} target="_blank" rel="noopener noreferrer" aria-label={`${book.title} ${book.subtitle}：出版社公式教材ページ（別タブで開きます）`}>出版社公式教材ページ</a>
    </div>
  );
}
