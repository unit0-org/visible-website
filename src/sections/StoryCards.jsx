import styles from './StoryCards.module.css';

/**
 * Stories as cards: `stories` is [{ href, title, summary, person, role }].
 */
export function StoryCards({ stories }) {
  return (
    <ul className={styles.grid}>
      {stories.map(({ href, title, summary, person, role }) => (
        <li key={href} className={styles.card}>
          <p className={styles.who}>{person} · {role}</p>
          <h3 className={styles.title}><a href={href}>{title}</a></h3>
          <p className={styles.summary}>{summary}</p>
        </li>
      ))}
    </ul>
  );
}
