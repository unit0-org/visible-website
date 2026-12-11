import styles from './Points.module.css';

/**
 * Plain cards, for what isn't a benefit (a pain, a fact): `items` is
 * [{ name, desc }]. ui-web's Outcomes ticks its cards, which would read as
 * good news.
 */
export function Points({ items }) {
  return (
    <ul className={styles.grid}>
      {items.map(({ name, desc }) => (
        <li key={name} className={styles.card}>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.desc}>{desc}</p>
        </li>
      ))}
    </ul>
  );
}
