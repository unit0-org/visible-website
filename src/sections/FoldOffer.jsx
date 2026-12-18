import styles from './FoldOffer.module.css';
import { WasPrice } from './WasPrice';

/**
 * One offer, small enough for the first fold: what it is, what you get (a
 * line each), its price (its usual one struck through while on sale), and
 * `children`, the button.
 */
export function FoldOffer({ offer, unit, children }) {
  return (
    <div className={styles.card}>
      <p className={styles.meta}>{offer.meta}</p>
      <h2 className={styles.name}>{offer.name}</h2>
      <p className={styles.sub}>{offer.sub}</p>
      <ul className={styles.list}>
        {offer.includes.map(({ lead, rest }) => <li key={lead}><span><strong>{lead}</strong> {rest}</span></li>)}
      </ul>
      <p className={styles.price}><WasPrice offer={offer} className={styles.was} /><strong>{`$${offer.price}`}</strong> {unit}</p>
      {children}
    </div>
  );
}
