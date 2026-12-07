import type { CollectionEntry } from 'astro:content';

export const CATEGORIES = ['Network & Telecom', 'Business platforms', 'Websites', 'Side projects'] as const;

export function sortWork(list: CollectionEntry<'work'>[]) {
  return [...list].sort(
    (a, b) =>
      CATEGORIES.indexOf(a.data.category) - CATEGORIES.indexOf(b.data.category) ||
      a.data.order - b.data.order ||
      a.data.title.localeCompare(b.data.title),
  );
}
