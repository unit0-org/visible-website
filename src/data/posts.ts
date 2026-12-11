// Two public posts by Dianeris Posada, before and after working with Enosh.
// Their first words exactly as posted, and the counts LinkedIn showed on
// 11 December 2026: read them again before changing the date in the note.
import type { ImageMetadata } from 'astro';
import before from '../assets/photos/posts/before.jpg';
import beforeFace from '../assets/photos/posts/before-face.jpg';
import after from '../assets/photos/posts/after.jpg';
import afterFace from '../assets/photos/posts/after-face.jpg';

export interface Post {
  label: string; author: string; date: string; text: string; href: string;
  photo: { src: ImageMetadata; alt: string }; face: ImageMetadata;
  reactions: number; comments: number;
}

const author = 'Dianeris Posada';
const POSTS = 'https://www.linkedin.com/posts/dianeris-posada_';

export const posts: { before: Post; after: Post; note: string } = {
  before: {
    label: 'Before', author, date: 'March 2025',
    text: 'The day my mother was diagnosed with cancer was the day I began questioning everything I thought I knew about health.',
    href: `${POSTS}specializednutrition-healthcoach-iin-activity-7302500544844025856-aGit`,
    photo: { src: before, alt: 'Dianeris in a black top, leaning on a marble wall' }, face: beforeFace,
    reactions: 16, comments: 1,
  },
  after: {
    label: 'After', author, date: 'October 2026',
    text: 'I arrived in Canada at 40 with $2,000 in my pocket and my 9 year old son.',
    href: `${POSTS}vitalhealing-specializednutrition-healthcoach-activity-7521586932469002240-_ff0`,
    photo: { src: after, alt: 'Dianeris in a white suit on a sofa, surrounded by plants' }, face: afterFace,
    reactions: 53, comments: 21,
  },
  note: 'Two real posts. Numbers from LinkedIn on December 11, 2026. They show one person’s posts, not a promise for yours.',
};
