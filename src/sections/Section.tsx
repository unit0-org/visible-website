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
  layout?: 'stacked' | 'row' | 'split';
  isTight?: boolean;
  isStill?: boolean;
  children?: ComponentChildren;
}

/**
 * One band of a page: `tone` is plain, alt or dark; `eyebrow` and `title`
 * head it, and `highlight` is the words of the title to mark (one a page).
 * On a wide screen every band fits one fold:
 * `layout` row puts the intro beside the title, split the heading beside the
 * content.
 * `isTight` drops the space above, right under a page's first fold; `isStill`
 * keeps the title's highlight from being drawn again and again.
 * Links inside that leave the site are UTM-tagged.
 */
export function Section({ id, tone = 'plain', eyebrow, title, intro, highlight, size, layout = 'stacked', isTight, isStill, children }: Props) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]} ${styles[layout] ?? ''} ${isTight ? styles.tight : ''}`}>
      <Container size={size}>
        <OutboundTags {...outbound}>
          <div className={styles.body}>
            <div className={styles.head}>
              {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
              {title && <h2 className={styles.title}><MarkedText text={title} mark={highlight} isStill={isStill} /></h2>}
              {intro && <p className={styles.intro}>{intro}</p>}
            </div>
            <div>{children}</div>
          </div>
        </OutboundTags>
      </Container>
    </section>
  );
}
