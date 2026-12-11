import styles from './Packages.module.css';

const inDollars = (price) => `$${price.toLocaleString('en-CA')}`;

/** What an offer holds, ticked: `items` is [{ lead, rest }]. */
function Ticks({ items, className }) {
  return (
    <ul className={`${styles.ticks} ${className ?? ''}`}>
      {items.map(({ lead, rest }) => <li key={lead}><span><strong>{lead}</strong> {rest}</span></li>)}
    </ul>
  );
}

/** One package: its price by its name, then what it adds. */
function Package({ offer }) {
  return (
    <div className={styles.card}>
      <p className={styles.meta}>{offer.meta}</p>
      <div className={styles.head}><h3>{offer.name}</h3><strong className={styles.price}>{inDollars(offer.price)}</strong></div>
      <p className={styles.sub}>{offer.sub} {offer.terms ?? 'Paid once'}.</p>
      <Ticks items={offer.includes} />
    </div>
  );
}

/** What every package holds, said once, then the packages side by side. */
export function Packages({ shared, packages }) {
  return (
    <>
      <div className={styles.shared}><h3>In every package</h3><Ticks items={shared} className={styles.row} /></div>
      <div className={styles.grid}>{packages.map((offer) => <Package key={offer.name} offer={offer} />)}</div>
    </>
  );
}
