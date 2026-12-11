import { PostCard } from './PostCard';
import styles from './BeforeAfter.module.css';

/**
 * Two posts by the same person, `before` and `after`, with an arrow between
 * (shapes: PostCard). `note` says they are an example.
 */
export function BeforeAfter({ before, after, note }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.pair}>
        <PostCard post={before} />
        <span className={styles.arrow} aria-hidden="true">→</span>
        <PostCard post={after} isStrong />
      </div>
      <figcaption className={styles.note}>{note}</figcaption>
    </figure>
  );
}
