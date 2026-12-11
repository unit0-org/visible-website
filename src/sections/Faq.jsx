import { FaqItem } from '@unit0-org/ui-web/organisms/FaqItem';
import styles from './Faq.module.css';

/** Questions to open, beside the heading of their `Section` (`layout="split"`). */
export function Faq({ items }) {
  return <div className={styles.list}>{items.map((item) => <FaqItem key={item.q} item={item} />)}</div>;
}
