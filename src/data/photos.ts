// Enosh's own photos of the owners he works with (Drive, PHOTOSHOOTS).
// Names are the folders' names. A person who says no is taken out here, and
// their files from src/assets/photos/.
import type { ImageMetadata } from 'astro';

type Files = Record<string, { default: ImageMetadata }>;
const heroFiles: Files = import.meta.glob('../assets/photos/heroes/*.jpg', { eager: true });
const talkFiles: Files = import.meta.glob('../assets/photos/talks/*.jpg', { eager: true });
const selfieFiles: Files = import.meta.glob('../assets/photos/selfies/*.jpg', { eager: true });
const hero = (name: string) => heroFiles[`../assets/photos/heroes/${name}.jpg`].default;
const talk = (name: string) => talkFiles[`../assets/photos/talks/${name}.jpg`].default;

export interface Photo { src: ImageMetadata; alt: string; name?: string }

export const heroes: Photo[] = [
  { name: 'Sanjay', src: hero('sanjay'), alt: 'Sanjay smiling, arms crossed, in front of a bakery counter' },
  { name: 'Alicja', src: hero('alicja'), alt: 'Alicja smiling by the river' },
  { name: 'Jason', src: hero('jason'), alt: 'Jason smiling in a grey suit against a blue wall' },
  { name: 'Dianeris', src: hero('dianeris'), alt: 'Dianeris in a white suit on a sofa, with plants behind' },
  { name: 'Andrew', src: hero('andrew'), alt: 'Andrew laughing outside a café' },
  { name: 'Margeret', src: hero('margeret'), alt: 'Margeret talking at a café table' },
  { name: 'Kevin', src: hero('kevin'), alt: 'Kevin explaining something with both hands' },
];

const enoshFiles: Files = import.meta.glob('../assets/photos/enosh/*.jpg', { eager: true });
export const enosh: Photo = {
  src: enoshFiles['../assets/photos/enosh/portrait.jpg'].default, alt: 'Enosh at a café table, smiling and listening',
};

export const talks = {
  dianeris: { src: talk('dianeris'), alt: 'Enosh interviewing Dianeris in a bright room full of plants' },
  jason: { src: talk('jason'), alt: 'Enosh and Jason laughing over coffee and an open notebook' },
  andrew: { src: talk('andrew'), alt: 'Enosh smiling across the table from Andrew, notebook open' },
} satisfies Record<string, Photo>;

// The first one is drawn large, and links to its post (met.photoLink in home.ts).
export const selfies = ['06', '01', '10', '09', '14', '11', '02', '12', '15', '04', '08', '13']
  .map((name) => selfieFiles[`../assets/photos/selfies/${name}.jpg`].default);
