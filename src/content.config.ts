import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  news: defineCollection({
    loader: glob({
      pattern: '**/[^_]*.md',
      base: './src/content/news',
      generateId: ({ entry }) => entry.replace(/\.md$/, ''),
    }),
    schema: z.object({
      title: z.string(),
      pubDate: z.date(),
      description: z.string(),
      draft: z.boolean().optional(),
    }),
  }),
};
