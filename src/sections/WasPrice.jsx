import styles from './WasPrice.module.css';

const inDollars = (price) => `$${price.toLocaleString('en-CA')}`;

/**
 * An offer's usual price, struck through, beside the price it is on sale
 * for. Nothing when it is not on sale. `className` sizes it to its price.
 */
export function WasPrice({ offer, className }) {
  if (!offer.listPrice) return null;
  return <s className={`${styles.was} ${className ?? ''}`}><span className={styles.hidden}>Regular price </span>{inDollars(offer.listPrice)}</s>;
}
