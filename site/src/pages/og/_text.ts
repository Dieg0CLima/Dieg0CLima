// Text to SVG <path> for the Open Graph images, from the site's own woff2 files.
// librsvg would otherwise pick whatever fonts the build machine has (or none), so nothing here uses <text>.
import { create, type Font } from 'fontkitten';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** The Astro project (site/): the nearest folder up from this module with astro.config.mjs.
 *  Walking up works both from src/ in dev and from the bundled chunk under dist/ in a build,
 *  whatever directory the build was started from. */
export const ROOT = (() => {
  for (let dir = dirname(fileURLToPath(import.meta.url)); ; dir = dirname(dir)) {
    if (existsSync(join(dir, 'astro.config.mjs'))) return dir;
    if (dirname(dir) === dir) throw new Error(`OG image: no astro.config.mjs above ${fileURLToPath(import.meta.url)}`);
  }
})();
const FONT_DIR = join(ROOT, 'public/fonts');
const FILES = {
  sans400: 'ibm-plex-sans-latin-400-normal.woff2',
  sans600: 'ibm-plex-sans-latin-600-normal.woff2',
  sans700: 'ibm-plex-sans-latin-700-normal.woff2',
  mono400: 'ibm-plex-mono-latin-400-normal.woff2',
} as const;
export type FontName = keyof typeof FILES;

const cache = new Map<FontName, Font>();
function font(name: FontName): Font {
  let f = cache.get(name);
  if (!f) {
    f = create(readFileSync(join(FONT_DIR, FILES[name]))) as Font;
    cache.set(name, f);
  }
  return f;
}

/** Glyphs of a string; fails the build on a character the font lacks, so a missing glyph never ships as a box. */
function glyphs(text: string, name: FontName) {
  const g = font(name).glyphsForString(text);
  const missing = [...text].filter((_, i) => g[i]?.id === 0);
  if (missing.length) throw new Error(`OG image: ${FILES[name]} has no glyph for ${JSON.stringify(missing.join(''))} in ${JSON.stringify(text)}`);
  return g;
}

export function measure(text: string, name: FontName, size: number): number {
  const f = font(name);
  return (glyphs(text, name).reduce((w, g) => w + g.advanceWidth, 0) * size) / f.unitsPerEm;
}

/** One line of text as a <path>, left edge at x, baseline at y. */
export function textPath(text: string, name: FontName, size: number, x: number, y: number, fill: string): string {
  const f = font(name);
  const s = size / f.unitsPerEm;
  let pen = 0;
  const d: string[] = [];
  for (const g of glyphs(text, name)) {
    const p = g.path.toSVG();
    if (p) d.push(`<path transform="translate(${pen} 0)" d="${p}"/>`);
    pen += g.advanceWidth;
  }
  return `<g fill="${fill}" transform="translate(${x} ${y}) scale(${s} ${-s})">${d.join('')}</g>`;
}

/** Greedy word wrap to maxWidth; returns null when it needs more than maxLines lines. */
export function wrap(text: string, name: FontName, size: number, maxWidth: number, maxLines: number): string[] | null {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (line && measure(next, name, size) > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines.length <= maxLines && lines.every((l) => measure(l, name, size) <= maxWidth) ? lines : null;
}

/** The largest size, from sizes (descending), at which text fits in maxWidth × maxLines. */
export function fit(text: string, name: FontName, sizes: number[], maxWidth: number, maxLines: number) {
  for (const size of sizes) {
    const lines = wrap(text, name, size, maxWidth, maxLines);
    if (lines) return { size, lines };
  }
  throw new Error(`OG image: ${JSON.stringify(text)} does not fit in ${maxLines} lines of ${maxWidth}px`);
}
