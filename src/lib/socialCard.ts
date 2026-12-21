import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { card } from '@/data/socialCard';

const face = (weight: number) => readFileSync(join(process.cwd(), card.fontFile.replace('{weight}', String(weight))));
const box = (style: object, children: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

// A story's preview: the photo at the top of the story. A landscape one fills
// the 1200×630 frame; a portrait one shows whole and uncropped, full height,
// over a blurred, darkened copy of itself.
export async function drawPhoto(path: string) {
  const { width = 0, height = 0 } = await sharp(path).metadata();
  if (width > height) return new Uint8Array(await sharp(path).resize(1200, 630, { fit: 'cover', position: 'north' }).jpeg({ quality: 85, mozjpeg: true }).toBuffer());
  const backdrop = await sharp(path).resize(1200, 630, { fit: 'cover' }).blur(40).modulate({ brightness: 0.8 }).toBuffer();
  const photo = await sharp(path).resize({ height: 630 }).toBuffer();
  return new Uint8Array(await sharp(backdrop).composite([{ input: photo, gravity: 'center' }]).jpeg({ quality: 85, mozjpeg: true }).toBuffer());
}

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
