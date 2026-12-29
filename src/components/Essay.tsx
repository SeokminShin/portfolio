import Link from 'next/link';
import type { ReactNode } from 'react';
import Math from '@/components/Math';
import { getPost, readingOrder } from '@/data/posts';
import styles from './essay.module.css';

interface EssayProps {
  slug: string;
  children: ReactNode;
  /** Reference entries, rendered as a numbered list after the text. */
  references?: ReactNode[];
}

/**
 * Shared frame for every essay: header, text column, references and the links
 * to the previous and next essay. Titles, dates and order all come from
 * src/data/posts.ts, so an essay page only holds its own text.
 */
export default function Essay({ slug, children, references }: EssayProps) {
  const post = getPost(slug);
  const index = readingOrder.indexOf(post);
  const previous = readingOrder[index - 1];
  const next = readingOrder[index + 1];
  const [title, ...rest] = post.title.split(': ');
  const subtitle = rest.join(': ');

  return (
    <article className={styles.essay}>
      <header className={styles.header}>
        <p className={styles.meta}>
          <Link href="/posts">Blog</Link>
          <span>Essay {index + 1} of {readingOrder.length}</span>
          <span>{post.date}</span>
        </p>
        <h1 className={styles.title}>
          {title}
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        </h1>
        <p className={styles.summary}>{post.excerpt}</p>
        {post.updated && <p className={styles.updated}>Revised {post.updated}</p>}
      </header>

      <div className={styles.body}>{children}</div>

      {references && (
        <section className={styles.references} aria-labelledby="references-title">
          <h2 id="references-title">References</h2>
          <ol>
            {references.map((reference, i) => <li key={i}>{reference}</li>)}
          </ol>
        </section>
      )}

      <nav className={styles.series} aria-label="Previous and next essay">
        {previous && (
          <Link href={`/posts/${previous.slug}`}>
            <small>Previous essay</small>
            <span>{previous.shortTitle ?? previous.title}</span>
          </Link>
        )}
        {next && (
          <Link href={`/posts/${next.slug}`} className={styles.next}>
            <small>Next essay</small>
            <span>{next.shortTitle ?? next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}

/** Display equation. */
export function Eq({ math }: { math: string }) {
  return <Math math={math} block className={styles.equation} />;
}

/** The one or two sentences an essay wants the reader to keep. */
export function Point({ children }: { children: ReactNode }) {
  return <div className={styles.point}>{children}</div>;
}

/** Side information: the link to the last essay, thanks, short summaries. */
export function Aside({ children }: { children: ReactNode }) {
  return <aside className={styles.aside}>{children}</aside>;
}
