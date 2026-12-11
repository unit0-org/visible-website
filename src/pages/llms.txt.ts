import { llms } from '@/data/llms';
import { site } from '@/config';
import { url } from '@/lib/schema';
import { listRealStories, storyPath } from '@/lib/stories';

const line = (name: string, path: string, about: string) => `- [${name}](${url(path)}): ${about}`;

// The site in plain words, for answer engines.
export const GET = async () => {
  const stories = (await listRealStories()).map((story) => line(story.data.title, storyPath(story), story.data.summary));
  const pages = llms.pages.map(({ name, path, about }) => line(name, path, about));

  return new Response([`# ${site.name}`, `> ${site.description}`, llms.facts.join('\n'), '## Pages', ...pages,
    ...(stories.length ? ['## Stories', ...stories] : [])].join('\n\n').replace(/\n\n- /g, '\n- '));
};
