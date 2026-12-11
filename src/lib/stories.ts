import { getCollection, type CollectionEntry } from 'astro:content';

export type Story = CollectionEntry<'stories'>;

// `STORIES=review` also shows the stories still waiting for a yes, for a
// private look. The published site never sets it.
const showsReview = process.env.STORIES === 'review';
const isShown = ({ data }: Story) => data.status === 'published' || showsReview;
const newestFirst = (a: Story, b: Story) => +b.data.published - +a.data.published;

export const listStories = async () =>
  (await getCollection('stories', isShown)).sort(newestFirst);

export const storyPath = (story: Story) => `/stories/${story.id}/`;

const WORDS_A_MINUTE = 230;
export const readingMinutes = (text = '') =>
  Math.max(1, Math.round(text.split(/\s+/).length / WORDS_A_MINUTE));
