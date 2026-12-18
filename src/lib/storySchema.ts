import type { Story } from './stories';
import { storyPath } from './stories';
import { refs, url } from './schema';

// Who the story is about, linked to their own pages so engines can tell
// which person and which business it is.
const personOf = ({ person }: Story['data']) => ({
  '@type': 'Person',
  name: person.name,
  jobTitle: person.role,
  sameAs: [person.linkedin, person.website].filter(Boolean),
  ...(person.company && {
    worksFor: { '@type': 'Organization', name: person.company, url: person.website },
  }),
});

const iso = (date: Date) => date.toISOString().slice(0, 10);

// A story as an Article: published by Visible, about the person.
export const storySchema = (story: Story) => ({
  '@type': 'Article',
  '@id': url(`${storyPath(story)}#article`),
  headline: story.data.title,
  description: story.data.summary,
  image: url(`/og/stories/${story.id}.png`),
  datePublished: iso(story.data.published),
  dateModified: iso(story.data.updated ?? story.data.published),
  articleSection: 'Stories',
  keywords: story.data.topics.join(', '),
  ...(story.data.fullStory && { isBasedOn: story.data.fullStory }),
  mainEntityOfPage: url(storyPath(story)),
  author: refs.organization,
  publisher: refs.organization,
  about: personOf(story.data),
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
