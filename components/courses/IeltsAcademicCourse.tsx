import Link from 'next/link';
import FullFontStyles from '@/components/common/FullFontStyles';
import JsonLd from '@/components/common/JsonLd';
import TrialCTA from '@/components/common/TrialCTA';
import { academicBooks, academicDescription, academicTitle } from '@/data/ielts-academic';
import { siteUrl } from '@/lib/seo';
import type { Course } from '@/types';
import TextbookCard from './TextbookCard';
import styles from './IeltsAcademicCourse.module.css';

// 本文・対照値・注釈は提供された01_ready_to_embed.htmlから移植。
export default function IeltsAcademicCourse({ course }: { course: Pick<Course, 'price' | 'duration'> }) {
  return (
    <div className={styles.page}>
      <FullFontStyles />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Course', '@id': `${siteUrl}/courses/ielts#course`, url: `${siteUrl}/courses/ielts`, name: academicTitle, description: academicDescription, educationalLevel: ['CEFR B2', 'CEFR C1'], provider: { '@id': `${siteUrl}/#organization` } }} />
      <div className={styles.container}>
        <Link href="/#courses" className={styles.back}>← コース一覧に戻る</Link>
        <section className={styles.academic}>
          <header className={styles["hero"]}>
            <h1><span>IELTS・アカデミック</span><span>英語コース</span></h1>
            <p className={styles["tagline"]}><span>英語を学ぶだけでなく、</span><span>英語で学ぶ力を。</span></p>
            <p>国内外の大学進学や海外留学を見据え、実践的かつ高度な英語力を養うコースです。</p>
            <p>National Geographic Learningのアカデミック英語教材『Pathways』を使用し、科学、文化、社会、環境など、幅広いテーマを英語で学びます。</p>
            <p>語彙・文法の知識を深めながら、リーディング、リスニング、ライティング、スピーキングの4技能をバランスよく伸ばします。</p>
            <p>さらに、論理的思考力（Critical Thinking）、ディスカッション力、プレゼンテーション力など、大学での学びや将来の国際社会での活躍に必要な力を養います。</p>
            <p>国際的な言語能力の指標であるCEFR（ヨーロッパ言語共通参照枠）に基づき、2つのレベルのコースを設けています。</p>
          </header>
          <section className={styles["part"]}>
            <h2>CEFRとは？</h2>
            <p>CEFR（Common European Framework of Reference for Languages：ヨーロッパ言語共通参照枠）とは、外国語の運用能力をA1からC2までの6段階で示す国際的な指標です。</p>
            <p>英検、IELTS、TOEFLなど、異なる英語資格・検定試験のレベルを国際基準に照らして把握することができます。</p>
            <p>Bloom Englishでは、CEFRを指標とし、国内外の大学進学や海外留学を見据えた、世界で通用する英語力の育成を目指しています。</p>
          </section>
          <section className={styles["part"]}>
            <figure aria-label="英語資格・検定試験とCEFRの対照表">
              <h2>英語資格・検定試験とCEFRの対照表</h2>
              <div className={styles["table-wrap"]} role="region" aria-label="英語資格・検定試験とCEFRの対照表（横スクロール可能）" aria-describedby="ielts-cefr-note" tabIndex={0}>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">CEFR</th>
                      <th scope="col">レベル</th>
                      <th scope="col">英検の目安</th>
                      <th scope="col">IELTS</th>
                      <th scope="col">TOEFL iBT（新スコア）</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className={styles["c2"]}>
                      <th scope="row">C2</th>
                      <td>最上級</td>
                      <td>—</td>
                      <td>8.5～9.0</td>
                      <td>6.0</td>
                    </tr>
                    <tr className={styles["c1"]}>
                      <th scope="row">C1</th>
                      <td>上級</td>
                      <td>1級</td>
                      <td>7.0～8.0</td>
                      <td>5.0～5.5</td>
                    </tr>
                    <tr className={styles["b2"]}>
                      <th scope="row">B2</th>
                      <td>中上級</td>
                      <td>準1級</td>
                      <td>5.5～6.5</td>
                      <td>4.0～4.5</td>
                    </tr>
                    <tr className={styles["b1"]}>
                      <th scope="row">B1</th>
                      <td>中級</td>
                      <td>2級</td>
                      <td>4.0～5.0</td>
                      <td>3.0～3.5</td>
                    </tr>
                    <tr className={styles["a2"]}>
                      <th scope="row">A2</th>
                      <td>初級</td>
                      <td>準2級プラス・準2級</td>
                      <td>—</td>
                      <td>2.0～2.5</td>
                    </tr>
                    <tr className={styles["a1"]}>
                      <th scope="row">A1</th>
                      <td>入門</td>
                      <td>3級</td>
                      <td>—</td>
                      <td>1.0～1.5</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className={styles["note"]} id="ielts-cefr-note">※各試験とCEFRの対応は目安であり、試験間の直接的なスコア換算ではありません。英検のCEFR判定はCSEスコアに基づきます。IELTSはOverall、TOEFL iBTは2026年1月21日以降の新スコア（1～6）です。「—」は参照資料に対応値の記載がないことを示します。</p>
              <p className={styles["source"]}>出典：
                <a href="https://www.eiken.or.jp/ielts/merit/" target="_blank" rel="noopener noreferrer">日本英語検定協会</a>{' ／ '}
                <a href="https://ielts.org/news-and-insights/finding-the-right-english-proficiency-test-for-you" target="_blank" rel="noopener noreferrer">IELTS公式</a>{' ／ '}
                <a href="https://www.jp.ets.org/pdfs/toefl/toefl-ibt-test-at-a-glance.pdf#page=21" target="_blank" rel="noopener noreferrer">ETS公式（新スコア）</a>（2026年12月20日確認）
              </p>
            </figure>
          </section>
          <section className={[styles["course"], styles["b2"]].join(' ')}>
            <h2>CEFR B2コース</h2>
            <p className={styles["target"]}>到達目標：英検準1級合格・IELTS 6.5</p>
            <p>アカデミックなテーマを扱った英文や音声を理解し、自分の考えを論理的に英語で伝える力を養います。</p>
            <p>高度な語彙や文法を習得するとともに、英文読解、エッセイライティング、ディスカッション、プレゼンテーションなどを通して、実践的な英語運用能力を高めます。</p>
            <h3>使用教材：Pathways 3（National Geographic Learning）</h3>
            <div className={styles["books"]}>
              <TextbookCard book={academicBooks[0]} />
              <TextbookCard book={academicBooks[1]} />
            </div>
          </section>
          <section className={[styles["course"], styles["c1"]].join(' ')}>
            <h2>CEFR C1コース</h2>
            <p className={styles["target"]}>到達目標：英検1級合格・IELTS 7.0</p>
            <p>より高度なアカデミック英語を学び、複雑な英文や講義を正確に理解し、社会的・学術的なテーマについて論理的かつ説得力のある英語で発信する力を養います。</p>
            <p>多角的な視点から物事を考え、根拠を示しながら議論する力を伸ばし、国内外の大学で英語を使って学ぶための高度な英語運用能力の習得を目指します。</p>
            <h3>使用教材：Pathways 4（National Geographic Learning）</h3>
            <div className={styles["books"]}>
              <TextbookCard book={academicBooks[2]} />
              <TextbookCard book={academicBooks[3]} />
            </div>
          </section>
        </section>
        <section className={styles.fees} aria-labelledby="ielts-fees-heading">
          <h2 id="ielts-fees-heading">受講料・受講期間</h2>
          <dl><div><dt>受講料</dt><dd>{course.price}</dd></div><div><dt>受講期間</dt><dd>{course.duration}</dd></div></dl>
        </section>
        <div className={styles.actions}><TrialCTA location="course-ielts" /></div>
      </div>
    </div>
  );
}
