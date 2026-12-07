import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per case study: src/content/work/<slug>/index.md plus its screenshots.
const work = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/work',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(170),
      category: z.enum(['Network & Telecom', 'Business platforms', 'Websites', 'Side projects']),
      role: z.string(),
      period: z.string(),
      // client is only rendered when showClient is true, so a name can be hidden without deleting it
      client: z.string().nullable().default(null),
      showClient: z.boolean().default(false),
      status: z.string().nullable().default(null),
      url: z.url().nullable().default(null),
      stack: z.array(z.string()).min(1),
      highlights: z.array(z.string()).default([]),
      order: z.number().default(100),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      gallery: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional(), mobile: z.boolean().default(false) }))
        .default([]),
    }),
});

export const collections = { work };
