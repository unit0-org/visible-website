import { site } from '@/config';
import { drawCard } from '@/lib/socialCard';
import { listStories } from '@/lib/stories';

// The picture a shared link shows: one for the site, one per story.
export async function getStaticPaths() {
  const stories = await listStories();

  return [
    { params: { path: 'site' }, props: { title: site.description, label: site.name } },
    ...stories.map((story) => ({
      params: { path: `stories/${story.id}` },
      props: { title: story.data.title, label: `${site.name} · ${story.data.person.name}` },
    })),
  ];
}

export const GET = async ({ props }: { props: { title: string; label: string } }) =>
  new Response(await drawCard(props), { headers: { 'Content-Type': 'image/png' } });
