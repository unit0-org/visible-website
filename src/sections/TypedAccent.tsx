import styles from './TypedAccent.module.css';

interface Props { text: string; className?: string }

/**
 * The title's last words, typed out letter by letter under the highlight,
 * then a cursor that blinks three times and goes: their story is next.
 * CSS only; with motion turned off it is plain text, with no cursor.
 * Readers and search engines get the words once: the letters are drawn. Inside `.line`, so its
 * rules outrank ui-web's PageTitle, which sets every span in it on a line.
 */
export function TypedAccent({ text, className }: Props) {
  return (
    <span className={styles.line} style={{ '--letters': text.length }}>
      <span className={`${className ?? ''} ${styles.typed}`}>
        <span className={styles.spoken}>{text}</span>
        {[...text].map((letter, i) => (
          <span key={i} aria-hidden="true" className={styles.letter} style={{ '--i': i }} data-letter={letter} />
        ))}
      </span>
      <span aria-hidden="true" className={styles.cursor} />
    </span>
  );
}
