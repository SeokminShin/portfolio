import type { Metadata } from 'next';
import Link from 'next/link';
import { readingOrder } from '@/data/posts';
import { social } from '@/lib/site';
import styles from '../portfolio.module.css';

const TITLE = 'Blog';
const DESCRIPTION =
  'Essays by Seokmin Shin on electrochemical measurement, thermodynamics, and the kinetics of intercalation.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...social({ title: TITLE, description: DESCRIPTION, path: '/posts/' }),
};

export default function BlogIndex() {
  return (
    <div className={`${styles.page} ${styles.sections}`}>
      <header>
        <h1 className={styles.pageTitle}>Blog</h1>
        <p className={styles.pageIntro}>
          I write here about electrochemistry and thermodynamics. Each essay starts from the question
          that the previous one left, so I recommend you to read them in this order.
        </p>
      </header>

      <ol className={styles.essayList}>
        {readingOrder.map((post, index) => (
          <li key={post.slug}>
            <Link href={`/posts/${post.slug}`} className={styles.essayRow}>
              <span className={styles.essayNumber}>{index + 1}</span>
              <div>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <time>{post.date}</time>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
