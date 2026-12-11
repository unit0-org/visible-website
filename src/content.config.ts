import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

// Every story is one entry of src/content/stories.json: a short extract, not
// the whole story. `fullStory` is where the rest can be read, if anywhere.
const stories = defineCollection({
  loader: file('src/content/stories.json'),
  schema: z.object({
    title: z.string().max(70),
    summary: z.string().min(70).max(160),
    // `published` needs the person's yes; `review` is never on the live site;
    // `sample` is an invented person, shown as one, and never after launch.
    status: z.enum(['sample', 'review', 'published']),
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
    extract: z.array(z.string()).min(1)
      .refine((parts) => parts.join(' ').split(/\s+/).length <= 200, 'An extract is 200 words at most'),
    fullStory: z.url().optional(),
    source: z.string().optional(),
  }),
});

export const collections = { stories };
