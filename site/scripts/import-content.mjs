#!/usr/bin/env node
// Generates src/content/work/<slug>.md and copies screenshots to src/assets/work/<slug>/
// from the design handoff (content/case-studies.json + assets/screenshots).
// Text is copied as is: the copy was verified against the code, do not edit it here.
//
// usage: node scripts/import-content.mjs [handoff-dir]
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const candidates = [process.argv[2], '../docs/design', '../portfolio-design-handoff'].filter(Boolean);
const handoff = candidates.map((p) => resolve(root, p)).find((p) => existsSync(join(p, 'content/case-studies.json')));
if (!handoff) {
  console.error(`case-studies.json not found in: ${candidates.join(', ')}`);
  process.exit(1);
}

const cases = JSON.parse(readFileSync(join(handoff, 'content/case-studies.json'), 'utf8'));
const contentDir = join(root, 'src/content/work');
const assetsDir = join(root, 'src/assets/work');
rmSync(contentDir, { recursive: true, force: true });
rmSync(assetsDir, { recursive: true, force: true });
mkdirSync(contentDir, { recursive: true });

const q = (v) => JSON.stringify(v); // JSON strings are valid YAML scalars
const img = (file) => {
  const [slug, name] = file.split('/');
  const dst = join(assetsDir, slug, name);
  mkdirSync(dirname(dst), { recursive: true });
  copyFileSync(join(handoff, 'assets/screenshots', file), dst);
  return `../../assets/work/${slug}/${name}`;
};

cases.forEach((c, i) => {
  const fm = [
    `title: ${q(c.title)}`,
    `slug: ${q(c.slug)}`,
    `category: ${q(c.cat)}`,
    `summary: ${q(c.summary)}`,
    `role: ${q(c.role)}`,
    `period: ${q(c.period)}`,
  ];
  if (c.client) fm.push(`client: ${q(c.client)}`);
  if (c.status) fm.push(`status: ${q(c.status)}`);
  if (c.live) fm.push(`live: ${q(c.live)}`);
  fm.push(`stack: [${c.stack.map(q).join(', ')}]`);
  fm.push(`featured: ${c.featured === 'yes'}`);
  fm.push(`order: ${i + 1}`);
  if (c.cover) fm.push(`cover: ${q(img(c.cover))}`);
  fm.push('highlights:', ...c.hl.map((h) => `  - ${q(h)}`));
  if (c.screens.length) {
    fm.push('screens:');
    for (const s of c.screens) {
      fm.push(`  - file: ${q(img(s.file))}`, `    caption: ${q(s.caption)}`);
      if (s.mobile) fm.push('    mobile: true');
    }
  } else {
    fm.push('screens: []');
  }
  // sections are #### in the brief; on the page they sit right under the h1, so they become ## (markup only, text untouched)
  const body = c.body_md.trim().replace(/^#### /gm, '## ');
  writeFileSync(join(contentDir, `${c.slug}.md`), `---\n${fm.join('\n')}\n---\n${body}\n`);
});
console.log(`imported ${cases.length} case studies from ${handoff}`);
