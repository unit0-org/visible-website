import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { card } from '@/data/socialCard';

const face = (weight: number) => readFileSync(join(process.cwd(), card.fontFile.replace('{weight}', String(weight))));
const box = (style: object, children: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

// A 1200×630 card: a title over the site's name, in the theme's colours.
export async function drawCard({ title, label }: { title: string; label: string }) {
  const frame = { width: 1200, height: 630, padding: 72, flexDirection: 'column', justifyContent: 'space-between', background: card.background, color: card.ink };
  const tree = box(frame, [
    box({ width: 120, height: 12, background: card.accent }, ''),
    box({ fontSize: title.length > 60 ? 56 : 68, fontWeight: card.weight, lineHeight: 1.12 }, title),
    box({ fontSize: 30, fontWeight: 500, color: card.accent }, label),
  ]);
  const fonts = ([500, card.weight] as const).map((weight) => ({ name: 'Face', data: face(weight), weight }));
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });

  return new Uint8Array(new Resvg(svg).render().asPng());
}
