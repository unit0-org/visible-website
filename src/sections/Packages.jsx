import { CheckList } from '@unit0-org/ui-web/molecules/CheckList';
import { OfferCard } from '@unit0-org/ui-web/molecules/OfferCard';
import { Investment } from '@unit0-org/ui-web/organisms/Investment';
import styles from './Packages.module.css';

const inDollars = (price) => `$${price.toLocaleString('en-CA')}`;

/** One offer: what it holds, then its price. */
export function Offer({ offer, terms, children }) {
  return (
    <OfferCard meta={offer.meta} title={offer.name} sub={offer.sub}>
      <CheckList items={offer.includes} gapBelow />
      <Investment label="Price" price={{ amount: inDollars(offer.price), unit: 'CAD + GST' }} terms={terms} />
      {children}
    </OfferCard>
  );
}

/** The packages, side by side on a wide screen. */
export function Packages({ packages }) {
  return (
    <div className={styles.grid}>
      {packages.map((offer) => <Offer key={offer.name} offer={offer} terms={offer.terms ?? 'Paid once'} />)}
    </div>
  );
}
