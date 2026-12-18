import styles from './MarkedText.module.css';

interface Props { text: string; mark?: string; isStill?: boolean }

/** `text` with the words of `mark` under a marker pen; none, and it is plain. `isStill` keeps the pen from moving. */
export function MarkedText({ text, mark, isStill }: Props) {
  const at = mark ? text.indexOf(mark) : -1;
  if (!mark || at < 0) return <>{text}</>;

  return <>{text.slice(0, at)}<mark className={isStill ? `${styles.mark} ${styles.still}` : styles.mark}>{mark}</mark>{text.slice(at + mark.length)}</>;
}
