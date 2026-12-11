import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '@/config';
import { storiesPage } from '@/data/stories';
import { listRealStories, storyPath } from '@/lib/stories';

export const GET = async (context: APIContext) => rss({
  title: `${site.name} stories`,
  description: storiesPage.description,
  site: context.site!,
  items: (await listRealStories()).map((story) => ({
    title: story.data.title,
    description: story.data.summary,
    pubDate: story.data.published,
    link: storyPath(story),
  })),
});
