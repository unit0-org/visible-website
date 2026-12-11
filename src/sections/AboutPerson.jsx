import { OutboundTags } from '@unit0-org/ui-web/atoms/OutboundTags';
import { Anchor } from '@unit0-org/ui-web/atoms/Anchor';
import { outbound } from '@/data/outbound';
import styles from './AboutPerson.module.css';

/**
 * Who the story is about, with plain followed links to their own pages: the
 * link they get is what makes linking back to the story a fair trade.
 */
export function AboutPerson({ person }) {
  const links = [
    { href: person.website, label: person.company || 'Website' },
    { href: person.linkedin, label: 'LinkedIn' },
  ].filter(({ href }) => href);

  return (
    <OutboundTags {...outbound}>
      <aside className={styles.card} aria-label={`About ${person.name}`}>
        <p className={styles.name}>{person.name}</p>
        <p className={styles.role}>{person.role}</p>
        <p className={styles.links}>
          {links.map(({ href, label }) => <Anchor key={href} href={href} external placement="story">{label}</Anchor>)}
        </p>
      </aside>
    </OutboundTags>
  );
}
