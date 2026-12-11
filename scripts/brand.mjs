// `pnpm brand`: draws a wordmark, favicon and icons from the site's name and
// the social card's colours. For a client who has no logo file yet; their own
// logo replaces public/logo.svg and src/data/logo.ts.
import { readFileSync, writeFileSync } from 'node:fs';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../src/config.ts';
import { card } from '../src/data/socialCard.ts';

const fonts = [{ name: 'Face', weight: card.weight, data: readFileSync(card.fontFile.replace('{weight}', String(card.weight))) }];
const text = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

const height = 32;
const width = Math.ceil(site.name.length * 20.5);
const word = text({ width, height, alignItems: 'center', fontSize: 28, color: card.background }, site.name);
writeFileSync('public/logo.svg', await satori(word, { width, height, fonts }));

const tile = (size, radius) => satori(
  text({ width: size, height: size, borderRadius: radius, alignItems: 'center', justifyContent: 'center',
    background: card.background, color: card.accent, fontSize: size * 0.62 }, site.name[0]),
  { width: size, height: size, fonts });

writeFileSync('public/favicon.svg', await tile(64, 14));
await sharp(Buffer.from(await tile(180, 0))).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(await tile(512, 0))).png().toFile('public/logo.png');
const LOGO = 'src/data/logo.ts';
writeFileSync(LOGO, readFileSync(LOGO, 'utf8').replace(/width: \d+/, `width: ${width}`));
console.log(`Drew the ${site.name} wordmark: ${width}×${height}.`);
