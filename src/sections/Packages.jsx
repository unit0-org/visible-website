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

/**
 * One package: its name over its price, then what it holds. With `listsShared`
 * it ticks what every package holds too; otherwise `note` sums that up. An
 * `addOn` is not included, so it gets a plus, not a tick.
 */
function Package({ offer, shared, note, unit }) {
  const items = offer.listsShared ? [...shared, ...offer.includes] : offer.includes;
  return (
    <div className={styles.card}>
      <p className={styles.meta}>{offer.meta}</p>
      <div className={styles.head}><h3>{offer.name}</h3><p><strong className={styles.price}>{inDollars(offer.price)}</strong> <span className={styles.unit}>{unit}</span></p></div>
      <p className={styles.sub}>{offer.sub} {offer.terms ?? 'Paid once'}.</p>
      {note && !offer.listsShared && <p className={styles.note}>{note}</p>}
      <Ticks items={items} />
      {offer.addOn && <p className={styles.addOn}><span><strong>{offer.addOn.lead}</strong> {offer.addOn.rest}</span></p>}
    </div>
  );
}

/**
 * What every package holds, in a box of its own that does not line up with
 * the cards, then the packages side by side, each starting with `note`.
 */
export function Packages({ shared, note, unit, packages }) {
  return (
    <>
      <div className={styles.shared}><h3>Included in every package</h3><Ticks items={shared} /></div>
      <div className={styles.grid}>{packages.map((offer) => <Package key={offer.name} offer={offer} shared={shared} note={note} unit={unit} />)}</div>
    </>
  );
}
