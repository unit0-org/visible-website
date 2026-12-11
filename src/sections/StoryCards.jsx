import styles from './StoryCards.module.css';

function SampleTag({ isSample }) {
  if (!isSample) return null;

  return <p className={styles.sample}>Sample</p>;
}

/**
 * Stories as cards: `stories` is [{ href, title, summary, person, role,
 * isSample }]. An invented one says so.
 */
export function StoryCards({ stories }) {
  return (
    <ul className={styles.grid}>
      {stories.map(({ href, title, summary, person, role, isSample }) => (
        <li key={href} className={styles.card}>
          <SampleTag isSample={isSample} />
          <p className={styles.who}>{person} · {role}</p>
          <h3 className={styles.title}><a href={href}>{title}</a></h3>
          <p className={styles.summary}>{summary}</p>
        </li>
      ))}
    </ul>
  );
}
