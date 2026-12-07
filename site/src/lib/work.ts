import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES } from '../content.config';

export type Work = CollectionEntry<'work'>;
export { CATEGORIES };

export async function allWork(): Promise<Work[]> {
  return (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
}

export const categoryId = (c: string) => c.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** "Network & Telecom · MCD Telecom" */
export const cardLabel = (w: Work) => [w.data.category, w.data.client].filter(Boolean).join(' · ');

/** Number of nodes in the typographic cover diagram: 2–4, derived from the global order (matches the design). */
export const coverNodes = (w: Work) => 2 + ((w.data.order - 1) % 3);

export const hostOf = (url: string) => new URL(url).host;
