import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '@/config';

export type Story = CollectionEntry<'stories'>;

// `STORIES=review` also shows the stories still waiting for a yes, for a
// private look. The published site never sets it.
const showsReview = process.env.STORIES === 'review';
const isReal = ({ data }: Story) => data.status === 'published' || (showsReview && data.status === 'review');
const newestFirst = (a: Story, b: Story) => +b.data.published - +a.data.published;

export const isSample = (story: Story) => story.data.status === 'sample';

// The stories of real people: what feeds and answer engines are given.
export const listRealStories = async () => (await getCollection('stories', isReal)).sort(newestFirst);

// What the pages draw. Samples hold the place until the first real story, and
// never appear on a launched site.
export const listStories = async () => {
  const real = await listRealStories();
  if (real.length || site.isLaunched) return real;

  return (await getCollection('stories', isSample)).sort(newestFirst);
};

export const storyPath = (story: Story) => `/stories/${story.id}/`;

export const toCard = (story: Story) => ({
  href: storyPath(story), title: story.data.title, summary: story.data.summary,
  person: story.data.person.name, role: story.data.person.role, isSample: isSample(story), photo: story.data.photo,
});
