import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { LOCALES } from './i18n/config';

export const CATEGORIES = ['Network & Telecom', 'Business platforms', 'Websites', 'Side projects'] as const;

const work = defineCollection({
  // one file per locale: src/content/work/<locale>/<slug>.md, id "<locale>/<slug>"
  loader: glob({ pattern: '*/*.md', base: './src/content/work', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string(),
      locale: z.enum(LOCALES),
      category: z.enum(CATEGORIES),
      summary: z.string(),
      role: z.string(),
      /** "YYYY-MM – YYYY-MM", or "YYYY-MM – present" while the project is ongoing (see Facts.astro) */
      period: z.string().regex(/^\d{4}-(0[1-9]|1[0-2]) – (\d{4}-(0[1-9]|1[0-2])|present)$/, 'period: "YYYY-MM – YYYY-MM" or "YYYY-MM – present"'),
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
