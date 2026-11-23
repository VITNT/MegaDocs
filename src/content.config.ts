import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const ap = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ap' }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    icon: z.string(),
    order: z.number(),
    color: z.enum(['green', 'purple', 'blue', 'peach']),
    summary: z.string(),
  }),
});

export const collections = { ap };
