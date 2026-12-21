import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { plainText } from './lib/storyText';

// Every story is one entry of src/content/stories.json: a short extract, not
// the whole story. `fullStory` is where the rest can be read, if anywhere.
const stories = defineCollection({
  loader: file('src/content/stories.json'),
  schema: ({ image }) => z.object({
    title: z.string().max(70),
    summary: z.string().min(70).max(160),
    // `published` needs the person's yes; `review` is never on the live site;
    // `sample` holds a place, in words that say so ("goes here"): a
    // real person, with nothing about their life made up. Never after launch.
    status: z.enum(['sample', 'review', 'published']),
    published: z.coerce.date(),
    // Where it stands on the pages, first to last (Enosh's order); without one, newest first.
    position: z.number().int().positive().optional(),
    updated: z.coerce.date().optional(),
    topics: z.array(z.string()).default([]),
    person: z.object({
      name: z.string(),
      role: z.string(),
      company: z.string().optional(),
      website: z.url().optional(),
      linkedin: z.url().optional(),
    }),
    // Their photo, as a path from this file: only their own, with their yes.
    photo: z.object({ src: image(), alt: z.string() }).optional(),
    // The same person in a landscape frame, across the top of their story's page.
    wide: z.object({ src: image(), alt: z.string() }).optional(),
    // Links are written in the text as [the words](address): see src/lib/storyText.ts.
    extract: z.array(z.string()).min(1)
      .refine((parts) => parts.map(plainText).join(' ').split(/\s+/).length <= 200, 'An extract is 200 words at most'),
    fullStory: z.url().optional(),
    source: z.string().optional(),
  }),
});

export const collections = { stories };
