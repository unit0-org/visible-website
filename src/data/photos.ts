// Enosh's own photos of the owners he works with (Drive, PHOTOSHOOTS).
// Names are the folders' names. A person who says no is taken out here, and
// their files from src/assets/photos/.
import type { ImageMetadata } from 'astro';

type Files = Record<string, { default: ImageMetadata }>;
const talkFiles: Files = import.meta.glob('../assets/photos/talks/*.jpg', { eager: true });
const selfieFiles: Files = import.meta.glob('../assets/photos/selfies/*.jpg', { eager: true });
const headerFiles: Files = import.meta.glob('../assets/photos/header/*.jpg', { eager: true });
const header = (name: string) => headerFiles[`../assets/photos/header/${name}.jpg`].default;
const talk = (name: string) => talkFiles[`../assets/photos/talks/${name}.jpg`].default;

export interface Photo { src: ImageMetadata; alt: string; name?: string }

// The fold's wall: Enosh's picks from "Header grid", cropped so every face is
// centred and the same size. The story pages keep their own photos (heroes/).
export const heroes: Photo[] = [
  { name: 'Margaret', src: header('margaret'), alt: 'Margaret smiling softly at a table, in front of a yellow wall' },
  { name: 'Jason', src: header('jason'), alt: 'Jason smiling, arms crossed, in a grey suit against a blue wall' },
  { name: 'Kevin', src: header('kevin'), alt: 'Kevin smiling, arms crossed, in front of a brick wall' },
  { name: 'Sanjay', src: header('sanjay'), alt: 'Sanjay laughing, arms crossed, in a café doorway' },
  { name: 'Alicja', src: header('alicja'), alt: 'Alicja smiling at a table in front of a bar' },
  { name: 'Dianeris', src: header('dianeris'), alt: 'Dianeris smiling, in a houndstooth top, in a warm-lit room' },
  { name: 'Andrew', src: header('andrew'), alt: 'Andrew laughing, in sunglasses and a light grey jacket' },
];

const enoshFiles: Files = import.meta.glob('../assets/photos/enosh/*.jpg', { eager: true });
export const enosh: Photo = {
  src: enoshFiles['../assets/photos/enosh/portrait.jpg'].default, alt: 'Enosh smiling by a café window, hands clasped on the table',
};

export const talks = {
  dianeris: { src: talk('dianeris'), alt: 'Enosh interviewing Dianeris in a bright room full of plants' },
  jason: { src: talk('jason'), alt: 'Enosh and Jason laughing over coffee and an open notebook' },
  andrew: { src: talk('andrew'), alt: 'Enosh smiling across the table from Andrew, notebook open' },
  workshop: { src: talk('workshop'), alt: 'Alicja talking with her hands across a café table from Enosh' },
  listening: { src: talk('listening'), alt: 'Enosh listening across a café table, in black and white' },
} satisfies Record<string, Photo>;

const roomFiles: Files = import.meta.glob('../assets/photos/story-room/*.jpg', { eager: true });
// The webinar of 18 November 2026, names blurred (Enosh's request).
export const webinar: Photo = {
  src: roomFiles['../assets/photos/story-room/webinar.jpg'].default, alt: 'Nine people smiling and waving on a Zoom call, Enosh in the middle',
};

// The first one is drawn large, and links to its post (met.photoLink in home.ts).
// Enosh's order (Heroes folder, numbered 1-12), each square centred between the two faces.
export const selfies = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12']
  .map((name) => selfieFiles[`../assets/photos/selfies/${name}.jpg`].default);
