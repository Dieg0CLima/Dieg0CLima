export const LOCALES = ['pt-br', 'en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'pt-br';

/** BCP 47 tag for <html lang> and hreflang */
export const HTML_LANG: Record<Locale, string> = { 'pt-br': 'pt-BR', en: 'en-US', es: 'es' };
export const OG_LOCALE: Record<Locale, string> = { 'pt-br': 'pt_BR', en: 'en_US', es: 'es_419' };
/** short label in the switcher and the language's own name */
export const LOCALE_LABEL: Record<Locale, { short: string; name: string }> = {
  'pt-br': { short: 'PT', name: 'Português (Brasil)' },
  en: { short: 'EN', name: 'English (US)' },
  es: { short: 'ES', name: 'Español' },
};

/** "/work/olt-system/" -> "/en/work/olt-system/" (default locale has no prefix) */
export function localePath(locale: Locale, path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return locale === DEFAULT_LOCALE ? p : `/${locale}${p}`;
}

export const isLocale = (v: unknown): v is Locale => LOCALES.includes(v as Locale);
