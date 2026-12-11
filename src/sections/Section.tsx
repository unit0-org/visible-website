import type { ComponentChildren } from 'preact';
import { Container } from '@unit0-org/ui-web/layout/Container';
import { OutboundTags } from '@unit0-org/ui-web/atoms/OutboundTags';
import { Eyebrow } from '@unit0-org/ui-web/atoms/Eyebrow';
import { outbound } from '@/data/outbound';
import styles from './Section.module.css';

interface Props {
  id?: string;
  tone?: 'plain' | 'alt' | 'dark';
  eyebrow?: string;
  title?: string;
  intro?: string;
  highlight?: string;
  size?: 'wide' | 'narrow';
  children?: ComponentChildren;
}

/**
 * One band of a page: `tone` is plain, alt or dark; `eyebrow` and `title`
 * head it; `highlight` is the one line to remember, marked under `intro`. Links inside that leave the site are UTM-tagged.
 */
export function Section({ id, tone = 'plain', eyebrow, title, intro, highlight, size, children }: Props) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]}`}>
      <Container size={size}>
        <OutboundTags {...outbound}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {title && <h2 className={styles.title}>{title}</h2>}
          {intro && <p className={styles.intro}>{intro}</p>}
          {highlight && <p className={styles.highlight}><mark>{highlight}</mark></p>}
          {children}
        </OutboundTags>
      </Container>
    </section>
  );
}
