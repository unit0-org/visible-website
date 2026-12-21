import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { owner, site } from '@/config';
import { url } from '@/lib/schema';
import { toParts } from '@/lib/storyText';
import { storiesPage } from '@/data/stories';
import { listRealStories, storyPath } from '@/lib/stories';

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const linked = (paragraph: string) => toParts(paragraph)
  .map(({ text, href }) => (href ? `<a href="${escape(url(href))}">${escape(text)}</a>` : escape(text))).join('');

export const GET = async (context: APIContext) => rss({
  title: `${site.name} stories`,
  description: storiesPage.description,
  site: context.site!,
  items: (await listRealStories()).map((story) => ({
    title: story.data.title,
    description: story.data.summary,
    pubDate: story.data.published,
    link: storyPath(story),
    author: `${site.email} (${owner.name})`,
    // The extract itself, and a link back to the story's page: what a reader or
    // an aggregator that republishes the feed shows, and links to.
    content: [...story.data.extract.map((paragraph) => `<p>${linked(paragraph)}</p>`),
      `<p><a href="${url(storyPath(story))}">${storiesPage.feedLinkLabel}</a></p>`].join(''),
  })),
});
