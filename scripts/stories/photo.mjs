// `pnpm stories:photo <picture> <id>`: the person's photo, cropped and sized
// like every other story's (720×900, 4:5, face kept in frame), saved as
// src/assets/photos/heroes/<id>.jpg.
import sharp from 'sharp';

const [input, id] = process.argv.slice(2);
if (!input || !/^[a-z0-9-]+$/.test(id ?? '')) {
  console.error('Usage: pnpm stories:photo <picture> <id>   (id: lowercase-with-hyphens)');
  process.exit(1);
}

const out = `src/assets/photos/heroes/${id}.jpg`;
await sharp(input).rotate()
  .resize(720, 900, { fit: 'cover', position: sharp.strategy.attention })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(out);
console.log(`Saved ${out}; in stories.json: "../assets/photos/heroes/${id}.jpg"`);
