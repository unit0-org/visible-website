// Two public posts by Dianeris Posada, before and after working with Enosh.
// Their first words exactly as posted, and the counts LinkedIn showed on
// 11 December 2026. `kinds` are the reactions LinkedIn draws on each.
import type { ImageMetadata } from 'astro';
import before from '../assets/photos/posts/before.jpg';
import beforeFace from '../assets/photos/posts/before-face.jpg';
import after from '../assets/photos/posts/after.jpg';
import afterFace from '../assets/photos/posts/after-face.jpg';

export interface Post {
  label: string; author: string; date: string; text: string; href: string;
  photo: { src: ImageMetadata; alt: string }; face: ImageMetadata;
  kinds: ('like' | 'love' | 'support')[]; reactions: number; comments: number;
  isCommentsCircled?: boolean;
}

const author = 'Dianeris Posada';
const POSTS = 'https://www.linkedin.com/posts/dianeris-posada_';

export const posts: { before: Post; after: Post } = {
  before: {
    label: 'Before', author, date: 'March 2025',
    text: 'The day my mother was diagnosed with cancer was the day I began questioning everything I thought I knew about health.\n\nIn 2020, my life took a turn I never expected.',
    href: `${POSTS}specializednutrition-healthcoach-iin-activity-7302500544844025856-aGit`,
    photo: { src: before, alt: 'Dianeris in a black top, leaning on a marble wall' }, face: beforeFace,
    kinds: ['like', 'love'], reactions: 12, comments: 1,
  },
  after: {
    label: 'After', author, date: 'October 2026',
    text: 'I arrived in Canada at 40 with $2,000 in my pocket and my 9 year old son.\nI didn\'t have any network, nor local credentials that meant anything here. And I worked 4 jobs at once, studied supply chain management on weeknights and weekends, and rebuilt my career from nothing while raising my son on my own.',
    href: `${POSTS}vitalhealing-specializednutrition-healthcoach-activity-7521586932469002240-_ff0`,
    photo: { src: after, alt: 'Dianeris in a white suit on a sofa, surrounded by plants' }, face: afterFace,
    kinds: ['like', 'love', 'support'], reactions: 53, comments: 21, isCommentsCircled: true,
  },
};
