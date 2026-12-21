import { site } from '@/config';
import { drawCard, drawPhoto } from '@/lib/socialCard';
import { listStories } from '@/lib/stories';

// The picture a shared link shows: a card for the site, and for a story the
// first photo in it, the wide one when it has one, else the photo on its card
// (the card again for a story without either).
export async function getStaticPaths() {
  const stories = await listStories();

  return [
    { params: { path: 'site' }, props: { title: site.description, label: site.name } },
    ...stories.map((story) => ({
      params: { path: `stories/${story.id}` },
      // `fsPath`: where the photo is on disk, which Astro keeps on every image it imports.
      props: { title: story.data.title, label: `${site.name} · ${story.data.person.name}`, photo: ((story.data.wide ?? story.data.photo)?.src as { fsPath?: string } | undefined)?.fsPath },
    })),
  ];
}

export const GET = async ({ props }: { props: { title: string; label: string; photo?: string } }) =>
  new Response(props.photo ? await drawPhoto(props.photo) : await drawCard(props), { headers: { 'Content-Type': 'image/jpeg' } });
