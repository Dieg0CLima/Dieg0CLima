// 1200×630 Open Graph images, JPEG, one per case study and language (/og/<slug>-<locale>.jpg)
// plus /og/default-<locale>.jpg. All text is drawn as paths from public/fonts (see _text.ts).
import type { APIRoute, GetStaticPaths, ImageMetadata, InferGetStaticPropsType } from 'astro';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { allWork, cardLabel, type Work } from '../../lib/work';
import { LOCALES, type Locale } from '../../i18n/config';
import { t } from '../../i18n/ui';
import { fit, measure, textPath } from './_text';

export const getStaticPaths = (async () => {
  const perLocale = await Promise.all(
    LOCALES.map(async (l) => [
      { params: { slug: `default-${l}` }, props: { locale: l as Locale, work: undefined as Work | undefined } },
      ...(await allWork(l)).map((w) => ({ params: { slug: `${w.data.slug}-${l}` }, props: { locale: l as Locale, work: w as Work | undefined } })),
    ]),
  );
  return perLocale.flat();
}) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

const W = 1200;
const H = 630;
const SITE = 'diegoclima.com.br';
const C = { bg: '#161616', grid: '#262626', border: '#393939', bar: '#262626', accent: '#0f62fe', link: '#78a9ff', ok: '#42be65', text: '#ffffff', text2: '#c6c6c6' };

// npm scripts run in site/
const ROOT = process.cwd();
const assets = import.meta.glob<{ default: ImageMetadata }>('/src/assets/work/*/*.webp', { eager: true });

/** Source file of a content image: match its emitted src against the asset glob. */
function sourceOf(img: ImageMetadata): string {
  const hit = Object.entries(assets).find(([, m]) => m.default.src === img.src);
  if (!hit) throw new Error(`cover not found in src/assets/work: ${img.src}`);
  return join(ROOT, hit[0]);
}

const grid = Array.from({ length: 40 }, (_, i) => `<path d="M${i * 32} 0V${H}M0 ${i * 32}H${W}" stroke="${C.grid}"/>`).join('');
const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${C.bg}"/>${grid}${body}</svg>`;

/** Title lines from the top baseline down. */
const block = (lines: string[], size: number, x: number, top: number, lead = 1.15) =>
  lines.map((l, i) => textPath(l, 'sans700', size, x, top + size + i * size * lead, C.text)).join('');

/** "Diego Costa Lima" and the domain, bottom left: the same signature on every image. */
const signature = (x: number) =>
  `<rect x="${x}" y="514" width="4" height="72" fill="${C.accent}"/>` +
  textPath('Diego Costa Lima', 'sans600', 30, x + 24, 546, C.link) +
  textPath(SITE, 'mono400', 22, x + 24, 582, C.text2);

/** The fiber line of the typographic card cover (TypeCover.astro), for cases without screenshots. */
function fiber(nodes: number, tech: string, y: number) {
  const x0 = 60;
  const x1 = W - 60 - 14;
  const step = (x1 - x0) / nodes;
  const rects = Array.from({ length: nodes }, (_, i) => `<rect x="${(x0 + i * step).toFixed(1)}" y="${y - 10}" width="20" height="20" fill="${C.bar}" stroke="${C.link}" stroke-width="2"/>`).join('');
  return (
    `<path d="M${x0} ${y}H${x1}" stroke="${C.accent}" stroke-width="3"/>${rects}` +
    `<circle cx="${x1 + 4}" cy="${y}" r="10" fill="${C.ok}"/>` +
    textPath(tech, 'mono400', 22, W - 60 - measure(tech, 'mono400', 22), y - 28, C.text2)
  );
}

async function defaultImage(locale: Locale) {
  // one line if it fits, else break at the " · " between role and focus
  const text = t(locale).hero.tagline;
  const tagline = measure(text, 'sans600', 32) <= 640 ? { size: 32, lines: [text] } : { size: 32, lines: text.split(' · ').map((l, i, a) => (i < a.length - 1 ? `${l} ·` : l)) };
  if (tagline.lines.some((l) => measure(l, 'sans600', 32) > 640)) throw new Error(`OG image: tagline too wide: ${text}`);
  const avatar = await sharp(await readFile(join(ROOT, 'src/assets/avatar.jpg'))).resize(360, 360).toBuffer();
  const body =
    `<rect x="60" y="60" width="4" height="${110 + tagline.lines.length * tagline.size * 1.25}" fill="${C.accent}"/>` +
    textPath('Diego Costa Lima', 'sans700', 64, 88, 124, C.text) +
    tagline.lines.map((l, i) => textPath(l, 'sans600', tagline.size, 88, 184 + i * tagline.size * 1.25, C.link)).join('') +
    textPath(SITE, 'mono400', 26, 60, 560, C.text2) +
    `<rect x="777" y="207" width="366" height="366" fill="${C.accent}"/>`;
  return sharp(Buffer.from(svg(body))).composite([{ input: avatar, left: 780, top: 210 }]);
}

async function caseImage(work: Work) {
  const d = work.data;
  const label = textPath(cardLabel(work).toUpperCase(), 'mono400', 20, 60, 92, C.ok);

  if (!d.cover) {
    const title = fit(d.title, 'sans700', [64, 58, 52, 46, 40], W - 120, 3);
    const nodes = 2 + ((d.order - 1) % 3); // same as coverNodes() in lib/work
    return sharp(Buffer.from(svg(label + block(title.lines, title.size, 60, 124) + fiber(nodes, d.stack[0], 446) + signature(60))));
  }

  // screenshot in a window frame on the right, bleeding off the right edge
  const fx = 600;
  const fy = 96;
  const shotW = W - fx - 1;
  const shotH = H - fy - 28 - 1;
  const shot = await sharp(await readFile(sourceOf(d.cover)))
    // tall enough to fill the frame, and at least 760px wide so the UI keeps a readable scale
    .resize(Math.max(760, Math.ceil((shotH * d.cover.width) / d.cover.height)))
    .extract({ left: 0, top: 0, width: shotW, height: shotH })
    .toBuffer();
  const frame =
    `<rect x="${fx}" y="${fy}" width="${W - fx + 2}" height="${H - fy + 2}" fill="${C.bar}" stroke="${C.border}" stroke-width="2"/>` +
    [0, 1, 2].map((i) => `<circle cx="${fx + 18 + i * 16}" cy="${fy + 14}" r="4" fill="${C.border}"/>`).join('');
  const title = fit(d.title, 'sans700', [52, 48, 44, 40, 36, 34], fx - 60 - 40, 5);
  return sharp(Buffer.from(svg(label + block(title.lines, title.size, 60, 124) + frame + signature(60)))).composite([
    { input: shot, left: fx + 1, top: fy + 28 },
  ]);
}

export const GET: APIRoute<Props> = async ({ props }) => {
  const img = props.work ? await caseImage(props.work) : await defaultImage(props.locale);
  const jpg = await img.flatten({ background: C.bg }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  if (jpg.length > 200 * 1024) throw new Error(`OG image over 200 KB (${jpg.length} bytes): ${props.work?.data.slug ?? 'default'}-${props.locale}`);
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
