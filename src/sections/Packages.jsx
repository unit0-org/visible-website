import { LinkButton } from '@unit0-org/ui-web/atoms/LinkButton';
import styles from './Packages.module.css';
import { WasPrice } from './WasPrice';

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

/**
 * One package: its level and length, its name over its price, then what it
 * holds. With `listsShared` it ticks what every package holds too; otherwise
 * `note` sums that up. An `addOn` is not included, so it gets a plus, not a
 * tick. `isFeatured` stands out. `action` labels its button, to `offer.href`.
 */
function Package({ offer, shared, note, unit, level, of, action }) {
  const items = offer.listsShared ? [...shared, ...offer.includes] : offer.includes;
  return (
    <div className={`${styles.card} ${offer.isFeatured ? styles.featured : ''}`}>
      <p className={styles.meta}><Level level={level} of={of} />{offer.meta}</p>
      <div className={styles.head}><h3>{offer.name}</h3><p><WasPrice offer={offer} className={styles.was} /><strong className={styles.price}>{inDollars(offer.price)}</strong> <span className={styles.unit}>{unit}</span></p></div>
      <p className={styles.sub}>{offer.sub} {offer.terms ?? 'Paid once'}.</p>
      {note && !offer.listsShared && <p className={styles.note}>{note}</p>}
      <Ticks items={items} />
      {offer.addOn && <p className={styles.addOn}><span><strong>{offer.addOn.lead}</strong> {offer.addOn.rest}</span></p>}
      <LinkButton href={offer.href} tone={offer.isFeatured ? 'primary' : 'secondary'} block className={styles.action}>{action}</LinkButton>
    </div>
  );
}

/**
 * What every package holds, in a box of its own that does not line up with
 * the cards, then the packages side by side, each starting with `note` and
 * showing how far up the tiers it is, with `action` to apply for it.
 */
export function Packages({ shared, note, unit, packages, action }) {
  return (
    <>
      <div className={styles.shared}><h3>Included in every package</h3><Ticks items={shared} /></div>
      <div className={styles.grid}>{packages.map((offer, i) => <Package key={offer.name} offer={offer} shared={shared} note={note} unit={unit} level={i + 1} of={packages.length} action={action} />)}</div>
    </>
  );
}
