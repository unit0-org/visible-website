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
      // `fsPath`: where the photo is on disk, which Astro keeps on every image it imports.
      props: { title: story.data.title, label: `${site.name} · ${story.data.person.name}`, photo: (story.data.photo?.src as { fsPath?: string } | undefined)?.fsPath },
    })),
  ];
}

export const GET = async ({ props }: { props: { title: string; label: string; photo?: string } }) =>
  new Response(await drawCard(props), { headers: { 'Content-Type': 'image/jpeg' } });
