import type { ComponentChildren } from 'preact';
import { Container } from '@unit0-org/ui-web/layout/Container';
import { OutboundTags } from '@unit0-org/ui-web/atoms/OutboundTags';
import { Eyebrow } from '@unit0-org/ui-web/atoms/Eyebrow';
import { outbound } from '@/data/outbound';
import { MarkedText } from './MarkedText';
import styles from './Section.module.css';

interface Props {
  id?: string;
  tone?: 'plain' | 'alt' | 'dark';
  eyebrow?: string;
  title?: string;
  intro?: string;
  highlight?: string;
  size?: 'wide' | 'narrow';
  isSplit?: boolean;
  children?: ComponentChildren;
}

/**
 * One band of a page: `tone` is plain, alt or dark; `eyebrow` and `title`
 * head it, and `highlight` is the words of the title to mark (one a page).
 * `isSplit` puts the heading beside the content, so a tall one fits a fold.
 * Links inside that leave the site are UTM-tagged.
 */
export function Section({ id, tone = 'plain', eyebrow, title, intro, highlight, size, isSplit, children }: Props) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]} ${isSplit ? styles.split : ''}`}>
      <Container size={size}>
        <OutboundTags {...outbound}>
          <div className={styles.body}>
            <div>
              {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
              {title && <h2 className={styles.title}><MarkedText text={title} mark={highlight} /></h2>}
              {intro && <p className={styles.intro}>{intro}</p>}
            </div>
            <div>{children}</div>
          </div>
        </OutboundTags>
      </Container>
    </section>
  );
}
