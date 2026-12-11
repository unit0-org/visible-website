import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per story, written by `pnpm stories:pull` from Google Docs.
const stories = defineCollection({
  loader: glob({ base: './src/content/stories', pattern: '*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().max(70),
    summary: z.string().min(70).max(160),
    // `published` needs the person's yes; `review` is never on the live site.
    status: z.enum(['review', 'published']),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topics: z.array(z.string()).default([]),
    person: z.object({
      name: z.string(),
      role: z.string(),
      company: z.string().optional(),
      website: z.url().optional(),
      linkedin: z.url().optional(),
    }),
    photo: image().optional(),
    photoAlt: z.string().optional(),
    source: z.string().optional(),
  }),
});

export const collections = { stories };
