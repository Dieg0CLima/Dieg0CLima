#!/usr/bin/env node
// Generates src/content/work/<locale>/<slug>.md for pt-br, en and es.
//
// Sources (content-src/):
//   case-studies.en.json      English source copy (from the design handoff, verified against the code)
//   case-studies.<locale>.json  translations keyed by slug: title, summary, role, client, status, hl,
//                               captions {file: caption}, body_md. Everything else comes from English.
// Screenshots live in src/assets/work/<slug>/ and are referenced, not copied.
// Text is copied as is: change the JSON, not the generated .md files.
//
// usage: node scripts/import-content.mjs
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = (f) => JSON.parse(readFileSync(join(root, 'content-src', f), 'utf8'));
const LOCALES = ['pt-br', 'en', 'es'];

const base = src('case-studies.en.json');
const contentDir = join(root, 'src/content/work');
rmSync(contentDir, { recursive: true, force: true });

const q = (v) => JSON.stringify(v); // JSON strings are valid YAML scalars
const problems = [];
const img = (file) => {
  if (!existsSync(join(root, 'src/assets/work', file))) problems.push(`missing image src/assets/work/${file}`);
  return `../../../assets/work/${file}`;
};

for (const locale of LOCALES) {
  const tr = locale === 'en' ? null : src(`case-studies.${locale}.json`);
  mkdirSync(join(contentDir, locale), { recursive: true });
  base.forEach((c, i) => {
    const x = tr ? tr[c.slug] : null;
    if (tr && !x) problems.push(`${locale}: no translation for ${c.slug}`);
    const pick = (k) => (x && x[k] !== undefined ? x[k] : c[k]);
    const caption = (s) => {
      const v = x?.captions?.[s.file];
      if (x && !v) problems.push(`${locale}/${c.slug}: no caption for ${s.file}`);
      return v ?? s.caption;
    };
    const hl = pick('hl');
    if (hl.length !== c.hl.length) problems.push(`${locale}/${c.slug}: highlights count differs`);

    const fm = [
      `title: ${q(pick('title'))}`,
      `slug: ${q(c.slug)}`,
      `locale: ${q(locale)}`,
      `category: ${q(c.cat)}`,
      `summary: ${q(pick('summary'))}`,
      `role: ${q(pick('role'))}`,
      `period: ${q(c.period)}`,
    ];
    if (c.client) fm.push(`client: ${q(pick('client'))}`);
    if (c.status) fm.push(`status: ${q(pick('status'))}`);
    if (c.live) fm.push(`live: ${q(c.live)}`);
    fm.push(`stack: [${c.stack.map(q).join(', ')}]`);
    fm.push(`featured: ${c.featured === 'yes'}`);
    fm.push(`order: ${i + 1}`);
    if (c.cover) fm.push(`cover: ${q(img(c.cover))}`);
    fm.push('highlights:', ...hl.map((h) => `  - ${q(h)}`));
    if (c.screens.length) {
      fm.push('screens:');
      for (const s of c.screens) {
        fm.push(`  - file: ${q(img(s.file))}`, `    caption: ${q(caption(s))}`);
        if (s.mobile) fm.push('    mobile: true');
      }
    } else {
      fm.push('screens: []');
    }
    // sections are #### in the source; on the page they sit right under the h1, so they become ## (markup only)
    const body = pick('body_md').trim().replace(/^#### /gm, '## ');
    writeFileSync(join(contentDir, locale, `${c.slug}.md`), `---\n${fm.join('\n')}\n---\n${body}\n`);
  });
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`imported ${base.length} case studies x ${LOCALES.length} locales`);
