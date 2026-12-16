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

/** How far up the tiers a package is: `level` of `of` bars filled. */
function Level({ level, of }) {
  return <span className={styles.level} aria-hidden="true">{Array.from({ length: of }, (_, i) => <i key={i} className={i < level ? styles.on : ''} />)}</span>;
}

/** One package: its level and price by its name, then what it adds to `builds`. */
function Package({ offer, builds, level, of }) {
  return (
    <div className={`${styles.card} ${offer.isFeatured ? styles.featured : ''}`}>
      <p className={styles.meta}><Level level={level} of={of} />{offer.meta}</p>
      <div className={styles.head}><h3>{offer.name}</h3><strong className={styles.price}>{inDollars(offer.price)}</strong></div>
      <p className={styles.sub}>{offer.sub} {offer.terms ?? 'Paid once'}.</p>
      {builds && <p className={styles.builds}>{builds}</p>}
      <Ticks items={offer.includes} />
    </div>
  );
}

/**
 * What every package holds, said once, then the packages side by side, each
 * from what the one before gives (`tierBuilds(name)`); `isFeatured` stands out.
 */
export function Packages({ shared, packages, tierBuilds }) {
  return (
    <>
      <div className={styles.shared}><h3>In every package</h3><Ticks items={shared} className={styles.row} /></div>
      <div className={styles.grid}>{packages.map((offer, i) => <Package key={offer.name} offer={offer} builds={i ? tierBuilds(packages[i - 1].name) : null} level={i + 1} of={packages.length} />)}</div>
    </>
  );
}
