import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const CATEGORIES = ['Network & Telecom', 'Business platforms', 'Websites', 'Side projects'] as const;

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string(),
      category: z.enum(CATEGORIES),
      summary: z.string(),
      role: z.string(),
      period: z.string(),
      client: z.string().optional(),
      status: z.string().optional(),
      live: z.url().optional(),
      stack: z.array(z.string()).min(1),
      featured: z.boolean().default(false),
      order: z.number().int(),
      cover: image().optional(),
      highlights: z.array(z.string()),
      screens: z.array(z.object({ file: image(), caption: z.string(), mobile: z.boolean().default(false) })).default([]),
    }),
});

export const collections = { work };
