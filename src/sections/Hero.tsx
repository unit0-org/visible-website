import type { ComponentChildren } from 'preact';
import { LinkButton } from '@unit0-org/ui-web/atoms/LinkButton';
import { Eyebrow } from '@unit0-org/ui-web/atoms/Eyebrow';
import { Lede } from '@unit0-org/ui-web/atoms/Lede';
import { PageTitle } from '@unit0-org/ui-web/atoms/PageTitle';
import { Container } from '@unit0-org/ui-web/layout/Container';
import { MarkedText } from './MarkedText';
import { TypedAccent } from './TypedAccent';
import styles from './Hero.module.css';

interface Props {
  eyebrow?: string;
  title: string;
  accent?: string;
  highlight?: string;
  lede: string;
  actions?: { href: string; label: string }[];
  note?: string;
  hasWideSide?: boolean;
  isOneFold?: boolean;
  isTyped?: boolean;
  isTight?: boolean;
  isStill?: boolean;
  children?: ComponentChildren;
}

/**
 * The first fold: the promise, one line of proof or detail, and at most two
 * actions ([{ href, label }]). `children` sits beside it (a form, a photo);
 * `hasWideSide` gives it more than half, for a wall of photos; `isOneFold`
 * centres the two and starts right under the bar, so both show at once.
 * `accent` is the title's last words, `highlight` words inside it to mark;
 * `isTyped` types the accent out and leaves a cursor after it; `isTight`
 * keeps little space under it, for a page whose content follows at once;
 * `isStill` keeps the highlight from being drawn again and again.
 */
export function Hero({ eyebrow, title, accent, highlight, lede, actions = [], note, hasWideSide, isOneFold, isTyped, isTight, isStill, children }: Props) {
  const split = [styles.split, hasWideSide && styles.wide, isOneFold && styles.oneFold].filter(Boolean).join(' ');

  return (
    <section className={`${styles.hero} ${isTight ? styles.tight : ''} ${isStill ? styles.still : ''}`}>
      <Container className={children ? split : undefined}>
        <div className={styles.copy}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <PageTitle><span className={styles.first}><MarkedText text={title} mark={highlight} /></span> {accent && (isTyped
            ? <TypedAccent text={accent} className={`${styles.accent} ${styles.typing}`} />
            : <span className={styles.accent}>{accent}</span>)}</PageTitle>
          <Lede>{lede}</Lede>
          <div className={styles.actions}>
            {actions.map(({ href, label }, i) => (
              <LinkButton key={href} href={href} size="lg" tone={i ? 'secondary' : 'primary'}>{label}</LinkButton>
            ))}
          </div>
          {note && <p className={styles.note}>{note}</p>}
        </div>
        {children && <div className={styles.side}>{children}</div>}
      </Container>
    </section>
  );
}
