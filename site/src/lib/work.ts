import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES } from '../content.config';
import type { Locale } from '../i18n/config';
import { t } from '../i18n/ui';

export type Work = CollectionEntry<'work'>;
export { CATEGORIES };

export async function allWork(locale: Locale): Promise<Work[]> {
  return (await getCollection('work', (w) => w.data.locale === locale)).sort((a, b) => a.data.order - b.data.order);
}

/** stable anchor ids, the same in every language */
export const categoryId = (c: string) => c.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** "Redes e Telecom · MCD Telecom" */
export const cardLabel = (w: Work) => [t(w.data.locale).categories[w.data.category], w.data.client].filter(Boolean).join(' · ');

/** Number of nodes in the typographic cover diagram: 2–4, derived from the global order (matches the design). */
export const coverNodes = (w: Work) => 2 + ((w.data.order - 1) % 3);

export const hostOf = (url: string) => new URL(url).host;
