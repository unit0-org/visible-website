import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { card } from '@/data/socialCard';

const face = (weight: number) => readFileSync(join(process.cwd(), card.fontFile.replace('{weight}', String(weight))));
const box = (style: object, children: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

// A story's preview: the photo on its card, cropped to 1200×630 from the top, as the card shows it.
export const drawPhoto = async (path: string) =>
  new Uint8Array(await sharp(path).resize({ width: 1200, height: 630, fit: 'cover', position: 'north' }).jpeg({ quality: 85, mozjpeg: true }).toBuffer());

// A 1200×630 card: a title over the site's name, in the theme's colours.
export async function drawCard({ title, label }: { title: string; label: string }) {
  const size = title.length > 60 ? 56 : 68;
  const text = box({ flex: 1, padding: 72, flexDirection: 'column', justifyContent: 'space-between' }, [
    box({ width: 120, height: 12, background: card.accent }, ''),
    box({ fontSize: size, fontWeight: card.weight, lineHeight: 1.12 }, title),
    box({ fontSize: 30, fontWeight: 500, color: card.accent }, label),
  ]);
  const frame = { width: 1200, height: 630, background: card.background, color: card.ink };
  const tree = box(frame, [text]);
  const fonts = ([500, card.weight] as const).map((weight) => ({ name: 'Face', data: face(weight), weight }));
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });

  // A JPEG: a photo in a PNG would weigh several times as much.
  return new Uint8Array(await sharp(new Resvg(svg).render().asPng()).jpeg({ quality: 85, mozjpeg: true }).toBuffer());
}
