import styles from './PostCard.module.css';

const ACTIONS = ['Like', 'Comment', 'Repost', 'Send'];

function Banner({ text }) {
  if (!text) return null;

  return <p className={styles.banner}>{text}</p>;
}

/**
 * A LinkedIn post, drawn: `post` is { label, author, role, lines, banner };
 * `isStrong` is the one to look at.
 */
export function PostCard({ post, isStrong }) {
  return (
    <div className={`${styles.side} ${isStrong ? styles.strong : styles.weak}`}>
      <p className={styles.label}>{post.label}</p>
      <div className={styles.card}>
        <div className={styles.head}>
          <span className={styles.avatar} aria-hidden="true">{post.author}</span>
          <p><strong>{post.author}</strong><span>{post.role}</span></p>
        </div>
        <div className={styles.body}>{post.lines.map((line) => <p key={line}>{line}</p>)}</div>
        <Banner text={post.banner} />
        <p className={styles.actions} aria-hidden="true">{ACTIONS.map((name) => <span key={name}>{name}</span>)}</p>
      </div>
    </div>
  );
}
