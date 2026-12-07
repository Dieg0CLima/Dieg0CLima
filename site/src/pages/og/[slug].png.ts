// 1200×630 Open Graph images: one per case study cover, plus /og/default-<locale>.png.
import type { APIRoute, GetStaticPaths, ImageMetadata, InferGetStaticPropsType } from 'astro';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { allWork } from '../../lib/work';
import { LOCALES, type Locale } from '../../i18n/config';
import { t } from '../../i18n/ui';

export const getStaticPaths = (async () => {
  const work = await allWork('en'); // covers are the same in every language
  return [
    ...LOCALES.map((l) => ({ params: { slug: `default-${l}` }, props: { cover: undefined, locale: l as Locale } })),
    ...work.filter((w) => w.data.cover).map((w) => ({ params: { slug: w.data.slug }, props: { cover: w.data.cover, locale: undefined } })),
  ];
}) satisfies GetStaticPaths;

const root = new URL('../../../', import.meta.url);
const assets = import.meta.glob<{ default: ImageMetadata }>('/src/assets/work/*/*.webp', { eager: true });

/** Source file of a content image: match its emitted src against the asset glob. */
function sourceOf(img: ImageMetadata): string {
  const hit = Object.entries(assets).find(([, m]) => m.default.src === img.src);
  if (!hit) throw new Error(`cover not found in src/assets/work: ${img.src}`);
  return fileURLToPath(new URL(`.${hit[0]}`, root));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ params, props }) => {
  let png: Buffer;
  if (!props.cover) {
    const tagline = t(props.locale!).hero.tagline.replace(/&/g, '&amp;');
    const avatar = await sharp(await readFile(fileURLToPath(new URL('src/assets/avatar.jpg', root)))).resize(360, 360).toBuffer();
    const grid = Array.from({ length: 40 }, (_, i) => `<path d="M${i * 32} 0V630M0 ${i * 32}H1200" stroke="#262626"/>`).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <rect width="1200" height="630" fill="#161616"/>${grid}
      <rect x="60" y="60" width="4" height="150" fill="#0f62fe"/>
      <text x="88" y="120" font-family="IBM Plex Sans, DejaVu Sans, sans-serif" font-size="64" font-weight="700" fill="#ffffff">Diego Costa Lima</text>
      <text x="88" y="180" font-family="IBM Plex Sans, DejaVu Sans, sans-serif" font-size="32" font-weight="600" fill="#78a9ff">${tagline}</text>
      <text x="60" y="560" font-family="IBM Plex Mono, DejaVu Sans Mono, monospace" font-size="26" fill="#c6c6c6">diegoclima.com.br</text>
      <rect x="777" y="207" width="366" height="366" fill="#0f62fe"/>
    </svg>`;
    png = await sharp(Buffer.from(svg)).composite([{ input: avatar, left: 780, top: 210 }]).png().toBuffer();
  } else {
    png = await sharp(await readFile(sourceOf(props.cover!)))
      .resize(1200, 630, { fit: 'cover', position: 'top' })
      .png({ compressionLevel: 9 })
      .toBuffer();
  }
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
