import type { Story } from './stories';
import { storyPath } from './stories';
import { site } from '@/config';
import { refs, url } from './schema';

// Who the story is about, linked to their own pages so engines can tell
// which person and which business it is.
const personOf = ({ person }: Story['data'], image?: string) => ({
  '@type': 'Person',
  name: person.name,
  ...(image && { image }),
  jobTitle: person.role,
  sameAs: [person.linkedin, person.website].filter(Boolean),
  ...(person.company && {
    worksFor: { '@type': 'Organization', name: person.company, url: person.website },
  }),
});

const iso = (date: Date) => date.toISOString().slice(0, 10);

// A story as an Article: written by Enosh, published by Visible, about the
// person. `photos` are the person's pictures as the page serves them.
export const storySchema = (story: Story, photos: string[] = []) => ({
  '@type': 'Article',
  '@id': url(`${storyPath(story)}#article`),
  headline: story.data.title,
  description: story.data.summary,
  image: [url(`/og/stories/${story.id}.jpg`), ...photos.map((photo) => url(photo))],
  datePublished: iso(story.data.published),
  dateModified: iso(story.data.updated ?? story.data.published),
  inLanguage: site.locale,
  articleSection: 'Stories',
  ...(story.data.topics.length && { keywords: story.data.topics.join(', ') }),
  ...(story.data.fullStory && { isBasedOn: story.data.fullStory }),
  mainEntityOfPage: url(storyPath(story)),
  isPartOf: { '@id': url('/#website') },
  author: refs.owner,
  publisher: refs.organization,
  about: personOf(story.data, photos.length ? url(photos[photos.length - 1]) : undefined),
});

export const storyListSchema = (stories: Story[]) => ({
  '@type': 'CollectionPage',
  url: url('/stories/'),
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: stories.map((story, i) => ({
      '@type': 'ListItem', position: i + 1, url: url(storyPath(story)), name: story.data.title,
    })),
  },
});
