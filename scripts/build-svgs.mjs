#!/usr/bin/env node
/**
 * Build every profile SVG in assets/ from templates + design tokens.
 *
 *   node scripts/build-svgs.mjs                 # render all pieces from data/stats.json
 *   node scripts/build-svgs.mjs --fetch-stats   # refresh data/stats.json from the GitHub API, then render
 *   node scripts/build-svgs.mjs --only stats,languages
 *
 * --fetch-stats needs GITHUB_TOKEN and the login from --user or GITHUB_REPOSITORY_OWNER.
 *
 * No dependencies (Node >= 20). Output is deterministic: same inputs, same bytes.
 * The SVGs contain no JavaScript: animation is CSS (plus one SMIL motion path),
 * and all of it is switched off by `prefers-reduced-motion: reduce`.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets');
const STATS_FILE = join(ROOT, 'data', 'stats.json');
const AVATAR_FILE = join(ROOT, 'assets-src', 'avatar-256.jpg');

// ─── Tokens (IBM Carbon g100 / white) ──────────────────────────────────────────

const THEMES = {
  dark: {
    bg0: '#000000', bg1: '#161616', layer: '#262626', border: '#393939', grid: '#262626',
    primary: '#0f62fe', accent: '#4589ff', link: '#78a9ff', deep: '#0043ce',
    text: '#ffffff', text2: '#c6c6c6', text3: '#8d8d8d', success: '#42be65',
    glow: 0.3, gridOpacity: 0.7,
    ramp: ['#0f62fe', '#4589ff', '#78a9ff', '#a6c8ff', '#d0e2ff', '#6f6f6f'],
  },
  light: {
    bg0: '#ffffff', bg1: '#f4f4f4', layer: '#e8e8e8', border: '#c6c6c6', grid: '#e0e0e0',
    primary: '#0f62fe', accent: '#0f62fe', link: '#0043ce', deep: '#0043ce',
    text: '#161616', text2: '#525252', text3: '#525252', success: '#198038',
    glow: 0.1, gridOpacity: 0.8,
    ramp: ['#0043ce', '#0f62fe', '#4589ff', '#78a9ff', '#a6c8ff', '#8d8d8d'],
  },
};

const SANS = "'IBM Plex Sans','Segoe UI',Roboto,Arial,sans-serif";
const MONO = "'IBM Plex Mono','JetBrains Mono',Consolas,monospace";
// Conservative average glyph widths (em) so text fits even with wide fallbacks (DejaVu).
const W_SANS = 0.6;
const W_SANS_BOLD = 0.66;
const W_MONO = 0.61;

// ─── Content (from the profile brief only) ─────────────────────────────────────

const PROFILE = {
  name: 'Diego Costa Lima',
  login: 'Dieg0CLima',
  location: 'Brasília, DF, Brazil',
  tagline: 'Full Stack Developer · Network & Telecom Software',
  support: ['I build software that runs internet service providers:', 'from SNMP on the OLT to the screen in the NOC.'],
  techLine: 'Elixir · Ruby · TypeScript · Vue',
  closing: 'If the ONT is online and the tests are green, the coffee is well deserved.',
};

const PIPELINE = [
  { step: 'SOURCE', title: 'OLT / ONT', sub: 'GPON · SNMP' },
  { step: 'COLLECT', title: 'Elixir/OTP + Oban', sub: 'provisioning · telemetry' },
  { step: 'MONITOR', title: 'Zabbix', sub: 'live status · traffic' },
  { step: 'SERVE', title: 'Rails', sub: 'APIs · multi-tenant' },
  { step: 'OPERATE', title: 'NOC map', sub: 'Vue 3 + TypeScript' },
];

const DOMAINS = [
  { title: 'GPON / OLT management', desc: 'Multi-vendor ONT provisioning, OLT/ONT telemetry over SNMP, fiber plant maps and audited changes with RBAC and LDAP login.', stack: 'Elixir/OTP · Phoenix · Oban · PostgreSQL · Vue 3 + Carbon · Leaflet' },
  { title: 'NOC & monitoring', desc: 'Topology map editor on Zabbix with live status, traffic and KMZ/KML import; per-contract interface graphs; a Zabbix browser extension.', stack: 'Rails · Vue 3 + TypeScript · Zabbix API · Sidekiq · Redis' },
  { title: 'DNS for ISPs', desc: 'Recursive and authoritative DNS with RPZ filtering: a central control plane plus a local appliance per site, shipped as Docker images.', stack: 'Rails · FastAPI · Knot · BIND · Vue 3 · React · Docker' },
  { title: 'RADIUS & network ops', desc: 'ISP management on FreeRADIUS (auth, accounting, billing) and a config backup engine with compliance checks and firmware inventory.', stack: 'Rails API · Vue.js · FreeRADIUS · Rust' },
  { title: 'Business platforms', desc: 'NF-e issuing API with a layered design, a B2G sales CRM (110 requirements, 12 modules), a multi-tenant municipal portal and an ISP integration hub.', stack: 'Rails 8 · Pundit · AASM · GoodJob · Hotwire · React · TanStack' },
  { title: 'Computer vision at the edge', desc: 'License plate recognition for Brazilian plates running on edge devices, with a worker pipeline and a local UI.', stack: 'Python · YOLO (Ultralytics) · OpenCV · fast-alpr' },
  { title: 'Websites & landing pages', desc: 'Institutional sites and landing pages with a focus on performance and accessibility.', stack: 'Astro · Nuxt · Tailwind CSS' },
  { title: 'Side projects', desc: 'A GitHub → Discord notification bot and an RPG prototype in Godot 4. Questbound has its own strip below.', stack: 'TypeScript · Fastify · BullMQ · Godot' },
];

const STACK = [
  { label: 'Languages', items: ['Ruby', 'Elixir', 'TypeScript', 'JavaScript', 'Python', 'Rust', 'Shell'] },
  { label: 'Frameworks', items: ['Ruby on Rails', 'Phoenix', 'FastAPI', 'Flask', 'Fastify', 'Vue.js', 'Nuxt', 'React', 'Astro', 'Vite', 'Tailwind CSS', 'IBM Carbon', 'Leaflet', 'Tauri', 'Godot', 'OpenCV'] },
  { label: 'Data & infra', items: ['PostgreSQL', 'Redis', 'Sidekiq', 'Oban', 'Docker', 'Nginx', 'Caddy', 'GitHub Actions'] },
  { label: 'Network', items: ['GPON', 'OLT/ONT', 'SNMP', 'Zabbix', 'Knot DNS', 'Knot Resolver', 'BIND', 'RPZ', 'FreeRADIUS'] },
];

const TERMINAL = [
  ['cmd', 'whoami'],
  ['out', [['Diego Costa Lima', 'text'], [' · Brasília, Brazil · Full Stack · Network & Telecom', 'text2']]],
  ['gap'],
  ['cmd', 'cat focus.txt'],
  ['out', [['▸ Network & Telecom  ', 'link'], ['GPON/OLT provisioning over SNMP, Zabbix, DNS and RADIUS', 'text2']]],
  ['out', [['▸ Backend            ', 'link'], ['Ruby on Rails APIs and Elixir/OTP services on PostgreSQL', 'text2']]],
  ['out', [['▸ Frontend           ', 'link'], ['Vue 3 + TypeScript, Nuxt, React and design systems', 'text2']]],
  ['out', [['▸ Delivery           ', 'link'], ['Docker, one-command production installers, GitHub Actions', 'text2']]],
  ['gap'],
  ['cmd', 'cat principles.txt'],
  ['out', [['01 ', 'accent'], ['Never fabricate data: an honest empty state beats a fake number.', 'text2']]],
  ['out', [['02 ', 'accent'], ['Scalable by default: pagination, queues and indexes from day one.', 'text2']]],
  ['out', [['03 ', 'accent'], ['Architecture decisions become ADRs, not hallway memory.', 'text2']]],
  ['out', [['04 ', 'accent'], ['Validate against real equipment, not just a green test.', 'text2']]],
  ['gap'],
  ['prompt'],
];

// ─── Helpers ───────────────────────────────────────────────────────────────────

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const n = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/\.?0+$/, ''));
const textWidth = (s, size, factor = W_SANS) => [...s].length * size * factor;

function wrap(text, maxWidth, size, factor = W_SANS) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && textWidth(next, size, factor) > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function assertFits(piece, label, width, max) {
  if (width > max) throw new Error(`${piece}: "${label}" estimated ${Math.round(width)}px > ${max}px`);
}

// WCAG relative luminance contrast
function contrast(a, b) {
  const lum = (hex) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

function checkContrast() {
  for (const [name, t] of Object.entries(THEMES)) {
    for (const bg of ['bg0', 'bg1', 'layer']) {
      // success (status lights, footer) only ever sits on the page background, never on a card layer
      for (const fg of bg === 'layer' ? ['text', 'text2', 'text3', 'link'] : ['text', 'text2', 'text3', 'link', 'success']) {
        const c = contrast(t[fg], t[bg]);
        if (c < 4.5) throw new Error(`contrast ${name}: ${fg} ${t[fg]} on ${bg} ${t[bg]} = ${c.toFixed(2)} < 4.5`);
      }
    }
  }
  // the dark terminal always renders on its own #161616 surface
  for (const fg of ['text', 'text2', 'text3', 'link', 'accent', 'success']) {
    const c = contrast(THEMES.dark[fg], '#161616');
    if (c < 4.5) throw new Error(`contrast terminal: ${fg} = ${c.toFixed(2)}`);
  }
}

const MOTION_CSS = `
    .flow { stroke-dasharray: 6 10; animation: dash 3s linear infinite; }
    .pulse { animation: pulse 2.4s ease-in-out infinite; }
    .d1 { animation-delay: .8s; } .d2 { animation-delay: 1.6s; }
    @keyframes dash { to { stroke-dashoffset: -32; } }
    @keyframes pulse { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
    @media (prefers-reduced-motion: reduce) {
      .flow, .pulse { animation: none; }
      .packet { display: none; }
    }`;

/** Common SVG frame: background gradient, grid, optional glow, rounded clip. */
function frame({ id, w, h, t, title, desc, body, css = '', glow = null, grid = 32, radius = 12, plain = false }) {
  const bg = plain
    ? ''
    : `
    <rect width="${w}" height="${h}" fill="url(#${id}-bg)"/>
    <rect width="${w}" height="${h}" fill="url(#${id}-grid)" opacity="${t.gridOpacity}"/>${glow ? `
    <rect width="${w}" height="${h}" fill="url(#${id}-glow)"/>` : ''}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}-title ${id}-desc">
  <title id="${id}-title">${esc(title)}</title>
  <desc id="${id}-desc">${esc(desc)}</desc>
  <defs>
    <linearGradient id="${id}-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${t.bg0}"/>
      <stop offset="1" stop-color="${t.bg1}"/>
    </linearGradient>
    <pattern id="${id}-grid" width="${grid}" height="${grid}" patternUnits="userSpaceOnUse">
      <path d="M${grid} 0H0V${grid}" fill="none" stroke="${t.grid}" stroke-width="1"/>
    </pattern>${glow ? `
    <radialGradient id="${id}-glow" cx="${glow[0]}" cy="${glow[1]}" r="${glow[2]}">
      <stop offset="0" stop-color="${t.primary}" stop-opacity="${t.glow}"/>
      <stop offset="1" stop-color="${t.primary}" stop-opacity="0"/>
    </radialGradient>` : ''}
    <clipPath id="${id}-clip"><rect width="${w}" height="${h}" rx="${radius}"/></clipPath>
  </defs>
  <style>
    .s { font-family: ${SANS}; }
    .m { font-family: ${MONO}; }${css}
  </style>
  <g clip-path="url(#${id}-clip)">${bg}
${body}
  </g>
</svg>
`;
}

const heading = (t, x, y, label, sub) => `    <rect x="${x}" y="${y - 20}" width="5" height="26" fill="${t.primary}"/>
    <text class="s" x="${x + 18}" y="${y}" fill="${t.text}" font-size="22" font-weight="600">${esc(label)}</text>${sub ? `
    <text class="s" x="${x + 18}" y="${y + 24}" fill="${t.text2}" font-size="14">${esc(sub)}</text>` : ''}`;

/** A pill-shaped chip. Returns { svg, w }. */
function chip(t, x, y, label, { size = 13, h = 28, pad = 12, strong = false } = {}) {
  const w = Math.round(textWidth(label, size) + pad * 2);
  const svg = `    <g data-fit="1">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${strong ? t.primary : t.layer}" stroke="${strong ? t.primary : t.border}"/>
      <text class="s" x="${n(x + w / 2)}" y="${n(y + h / 2 + size * 0.36)}" fill="${strong ? '#ffffff' : t.text}" font-size="${size}" text-anchor="middle">${esc(label)}</text>
    </g>`;
  return { svg, w };
}

/** Lay chips out left to right, wrapping inside [x0, x1]. Returns { svg, bottom }. */
function chipRow(t, items, x0, x1, y0, opts = {}) {
  const h = opts.h ?? 28;
  const gap = opts.gap ?? 8;
  let x = x0;
  let y = y0;
  const out = [];
  for (const label of items) {
    const { w } = chip(t, 0, 0, label, opts);
    if (x > x0 && x + w > x1) {
      x = x0;
      y += h + gap;
    }
    out.push(chip(t, x, y, label, opts).svg);
    x += w + gap;
  }
  return { svg: out.join('\n'), bottom: y + h };
}

function topology(t, ox, oy, s = 1) {
  // OLT -> splitter -> 3 splitters -> 5 ONTs
  const P = (x, y) => `${n(ox + x * s)} ${n(oy + y * s)}`;
  const C = (x, y, r, extra) => `<circle cx="${n(ox + x * s)}" cy="${n(oy + y * s)}" r="${n(r * s)}"${extra}/>`;
  return `    <g fill="none" stroke="${t.deep}" stroke-width="2" opacity="0.9">
      <path d="M${P(40, 100)} H${n(ox + 120 * s)}"/>
      <path d="M${P(120, 100)} L${P(200, 40)}"/><path d="M${P(120, 100)} L${P(200, 100)}"/><path d="M${P(120, 100)} L${P(200, 160)}"/>
      <path d="M${P(200, 40)} L${P(290, 15)}"/><path d="M${P(200, 40)} L${P(290, 60)}"/>
      <path d="M${P(200, 100)} L${P(290, 100)}"/>
      <path d="M${P(200, 160)} L${P(290, 140)}"/><path d="M${P(200, 160)} L${P(290, 185)}"/>
    </g>
    <g fill="none" stroke="${t.accent}" stroke-width="2" class="flow">
      <path d="M${P(40, 100)} H${n(ox + 120 * s)} L${P(200, 40)} L${P(290, 15)}"/>
      <path d="M${P(40, 100)} H${n(ox + 120 * s)} L${P(200, 160)} L${P(290, 185)}"/>
      <path d="M${P(40, 100)} H${n(ox + 120 * s)} L${P(200, 100)} L${P(290, 100)}"/>
    </g>
    <rect x="${n(ox + 8 * s)}" y="${n(oy + 78 * s)}" width="${n(36 * s)}" height="${n(44 * s)}" rx="4" fill="${t.primary}"/>
    <rect x="${n(ox + 15 * s)}" y="${n(oy + 89 * s)}" width="${n(22 * s)}" height="3" fill="#ffffff"/>
    <rect x="${n(ox + 15 * s)}" y="${n(oy + 98 * s)}" width="${n(22 * s)}" height="3" fill="#ffffff"/>
    <rect x="${n(ox + 15 * s)}" y="${n(oy + 107 * s)}" width="${n(22 * s)}" height="3" fill="#ffffff"/>
    <g fill="${t.bg1}" stroke="${t.accent}" stroke-width="2">
      ${C(120, 100, 8, '')}
      ${C(200, 40, 7, '')}${C(200, 100, 7, '')}${C(200, 160, 7, '')}
    </g>
    <g fill="${t.link}">
      ${C(290, 15, 6, ' class="pulse"')}
      ${C(290, 60, 6, ' class="pulse d1"')}
      ${C(290, 100, 6, ' class="pulse d2"')}
      ${C(290, 140, 6, ' class="pulse"')}
      ${C(290, 185, 6, ' class="pulse d1"')}
    </g>`;
}

// ─── Pieces ────────────────────────────────────────────────────────────────────

function banner(t, theme) {
  const avatar = readFileSync(AVATAR_FILE).toString('base64');
  const tx = 300;
  const maxText = 872 - tx;
  assertFits('banner', PROFILE.name, textWidth(PROFILE.name, 50, W_SANS_BOLD), maxText);
  assertFits('banner', PROFILE.tagline, textWidth(PROFILE.tagline, 19), maxText);
  PROFILE.support.forEach((l) => assertFits('banner', l, textWidth(l, 15), maxText));
  const body = `${topology(t, 888, 60, 0.9)}
    <defs><clipPath id="banner-avatar"><circle cx="150" cy="150" r="88"/></clipPath></defs>
    <circle cx="150" cy="150" r="94" fill="none" stroke="${t.primary}" stroke-width="3"/>
    <image x="62" y="62" width="176" height="176" clip-path="url(#banner-avatar)" preserveAspectRatio="xMidYMid slice" href="data:image/jpeg;base64,${avatar}"/>
    <circle cx="216" cy="216" r="12" fill="${t.bg1}"/>
    <circle cx="216" cy="216" r="8" fill="${t.success}" class="pulse"/>
    <g data-fit="1">
      <rect x="${tx - 24}" y="64" width="${872 - tx + 24}" height="200" fill="none"/>
      <rect x="${tx - 24}" y="72" width="5" height="186" fill="${t.primary}"/>
      <text class="m" x="${tx}" y="90" fill="${t.link}" font-size="16">~/brasilia-df $ whoami</text>
      <text class="s" x="${tx - 2}" y="142" fill="${t.text}" font-size="50" font-weight="600">${esc(PROFILE.name)}</text>
      <text class="s" x="${tx}" y="176" fill="${t.text2}" font-size="19">${esc(PROFILE.tagline)}</text>
      <text class="s" x="${tx}" y="208" fill="${t.text2}" font-size="15">${esc(PROFILE.support[0])}</text>
      <text class="s" x="${tx}" y="228" fill="${t.text2}" font-size="15">${esc(PROFILE.support[1])}</text>
      <text class="m" x="${tx}" y="254" fill="${t.text3}" font-size="13">${esc(PROFILE.techLine)}  ·  ${esc(PROFILE.location)}</text>
    </g>`;
  return frame({
    id: 'banner', w: 1200, h: 300, t, glow: [0.85, 0.45, 0.45], css: MOTION_CSS,
    title: `${PROFILE.name}: ${PROFILE.tagline}`,
    desc: `${theme === 'dark' ? 'Dark' : 'Light'} banner with a painted avatar of a penguin typing on an old computer, the name ${PROFILE.name}, the tagline "${PROFILE.tagline}", the line "${PROFILE.support.join(' ')}", and a blue fiber topology from an OLT through splitters to five ONTs.`,
    body,
  });
}

function pipeline(t, theme) {
  const bw = 208, bh = 116, gap = 20, x0 = 40, y0 = 112, cy = y0 + bh / 2;
  const boxes = PIPELINE.map((p, i) => {
    const x = x0 + i * (bw + gap);
    assertFits('pipeline', p.title, textWidth(p.title, 15, W_SANS_BOLD), bw - 28);
    assertFits('pipeline', p.sub, textWidth(p.sub, 12.5), bw - 28);
    const last = i === PIPELINE.length - 1;
    return `    <g data-fit="1">
      <rect x="${x}" y="${y0}" width="${bw}" height="${bh}" rx="8" fill="${t.layer}" stroke="${last ? t.primary : t.border}" stroke-width="${last ? 2 : 1}"/>
      <rect x="${x}" y="${y0 + 14}" width="4" height="22" fill="${t.primary}"/>
      <text class="m" x="${x + 16}" y="${y0 + 30}" fill="${t.link}" font-size="11">${String(i + 1).padStart(2, '0')} · ${p.step}</text>
      <text class="s" x="${x + 16}" y="${y0 + 66}" fill="${t.text}" font-size="15" font-weight="600">${esc(p.title)}</text>
      <text class="s" x="${x + 16}" y="${y0 + 92}" fill="${t.text2}" font-size="12.5">${esc(p.sub)}</text>
    </g>`;
  }).join('\n');
  const links = PIPELINE.slice(1).map((_, i) => {
    const xa = x0 + (i + 1) * (bw + gap) - gap;
    const xb = xa + gap;
    return `    <path d="M${xa} ${cy} H${xb - 6}" stroke="${t.deep}" stroke-width="2" fill="none"/>
    <path d="M${xa} ${cy} H${xb - 6}" stroke="${t.accent}" stroke-width="2" fill="none" class="flow"/>
    <path d="M${xb - 8} ${cy - 5} L${xb - 1} ${cy} L${xb - 8} ${cy + 5}" fill="none" stroke="${t.accent}" stroke-width="2"/>`;
  }).join('\n');
  const pathLen = x0 + 4 * (bw + gap) + bw / 2;
  const body = `${heading(t, 40, 56, 'From the OLT to the NOC', 'The path most of my work lives on: from the fiber to the operator\'s screen.')}
    <path id="pipe-route" d="M${x0 + bw / 2} ${cy} H${pathLen}" fill="none"/>
    <path d="M${x0 + bw / 2} ${cy} H${pathLen}" stroke="${t.border}" stroke-width="1" fill="none"/>
${links}
    <circle r="5" fill="${t.link}" class="packet"><animateMotion dur="6s" repeatCount="indefinite"><mpath href="#pipe-route"/></animateMotion></circle>
${boxes}
    <text class="m" x="40" y="${y0 + bh + 40}" fill="${t.text3}" font-size="12">gpon → snmp → oban → zabbix → rails api → vue map</text>`;
  return frame({
    id: 'pipeline', w: 1200, h: 300, t, glow: [0.5, 0.6, 0.6], css: MOTION_CSS,
    title: 'Pipeline from the OLT to the NOC',
    desc: `${theme === 'dark' ? 'Dark' : 'Light'} diagram of five connected stages: ${PIPELINE.map((p) => `${p.title} (${p.sub})`).join(', then ')}.`,
    body,
  });
}

function terminal() {
  const t = THEMES.dark;
  const W = 920, H = 436, X0 = 28, Y0 = 74, LH = 22, CW = 8.43;
  const PROMPT = 'diego@brasilia:~$ ';
  const prompt = `<tspan fill="${t.success}">diego@brasilia</tspan><tspan fill="${t.text3}">:</tspan><tspan fill="${t.accent}">~</tspan>`;
  const out = [];
  const plain = [];
  let time = 0.6;
  let y = Y0;
  for (const [kind, val] of TERMINAL) {
    if (kind === 'gap') { y += LH; continue; }
    if (kind === 'cmd') {
      const dur = +(val.length * 0.07).toFixed(2);
      const cx = X0 + CW * PROMPT.length;
      const cw = +(val.length * CW + 4).toFixed(1);
      out.push(`    <g class="ln" style="animation-delay:${time.toFixed(2)}s"><text class="m" x="${X0}" y="${y}">${prompt}<tspan fill="${t.text}">$ ${esc(val)}</tspan></text></g>`);
      out.push(`    <rect class="cover" x="${cx.toFixed(1)}" y="${y - 16}" width="${cw}" height="21" fill="#161616" style="--w:${cw}px;animation-delay:${time.toFixed(2)}s;animation-duration:${dur}s;animation-timing-function:steps(${val.length})"/>`);
      plain.push(`$ ${val}`);
      time += dur + 0.35;
    } else if (kind === 'out') {
      const spans = val.map(([s, c]) => `<tspan fill="${t[c]}">${esc(s)}</tspan>`).join('');
      const line = val.map(([s]) => s).join('');
      assertFits('terminal', line, line.length * W_MONO * 14 + X0, W - 16);
      out.push(`    <g class="ln" style="animation-delay:${time.toFixed(2)}s"><text class="m" x="${X0}" y="${y}" xml:space="preserve">${spans}</text></g>`);
      plain.push(line);
      time += 0.18;
    } else if (kind === 'prompt') {
      out.push(`    <g class="ln" style="animation-delay:${time.toFixed(2)}s"><text class="m" x="${X0}" y="${y}">${prompt}<tspan fill="${t.text}">$</tspan></text><rect class="cursor" x="${(X0 + CW * PROMPT.length).toFixed(1)}" y="${y - 14}" width="9" height="18" fill="${t.accent}"/></g>`);
    }
    y += LH;
  }
  const css = `
    text { font-size: 14px; }
    .ln { opacity: 0; animation: show .01s linear forwards; }
    .cover { animation-name: type; animation-fill-mode: both; }
    .cursor { animation: blink 1s step-end infinite; }
    @keyframes show { to { opacity: 1; } }
    @keyframes type { from { transform: translateX(0); } to { transform: translateX(var(--w)); } }
    @keyframes blink { 50% { opacity: 0; } }
    @media (prefers-reduced-motion: reduce) {
      .ln { animation: none; opacity: 1; }
      .cover { display: none; }
      .cursor { animation: none; }
    }`;
  const body = `    <rect width="${W}" height="${H}" fill="#161616"/>
    <rect width="${W}" height="36" fill="${t.layer}"/>
    <rect y="36" width="${W}" height="1" fill="${t.border}"/>
    <circle cx="22" cy="18" r="6" fill="#da1e28"/>
    <circle cx="42" cy="18" r="6" fill="#f1c21b"/>
    <circle cx="62" cy="18" r="6" fill="#24a148"/>
    <text class="m" x="${W / 2}" y="23" text-anchor="middle" fill="${t.text3}" style="font-size:13px">diego@brasilia: ~</text>
    <rect x="0" y="36" width="3" height="${H - 36}" fill="${t.primary}"/>
${out.join('\n')}`;
  return frame({
    id: 'terminal', w: W, h: H, t, css, radius: 10, plain: true,
    title: 'Terminal: whoami, focus areas and engineering principles of Diego Costa Lima',
    desc: `Animated dark terminal window that types three commands and prints their output: ${plain.join(' / ')}`,
    body,
  });
}

function domains(t, theme) {
  const cols = 4, cw = 265, ch = 256, gx = 20, gy = 18, x0 = 40, y0 = 98;
  const cards = DOMAINS.map((d, i) => {
    const x = x0 + (i % cols) * (cw + gx);
    const y = y0 + Math.floor(i / cols) * (ch + gy);
    const inner = cw - 36;
    const title = wrap(d.title, inner, 16, W_SANS_BOLD);
    const desc = wrap(d.desc, inner, 12.5);
    const stack = wrap(d.stack, inner, 11.5, W_MONO);
    const descTop = y + 78 + (title.length - 1) * 20;
    const stackTop = y + ch - 18 - (stack.length - 1) * 16;
    const descBottom = descTop + (desc.length - 1) * 18;
    if (descBottom > stackTop - 26) throw new Error(`domains: "${d.title}" description overlaps stack (${desc.length} lines)`);
    return `    <g data-fit="1">
      <rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="8" fill="${t.layer}" stroke="${t.border}"/>
      <rect x="${x}" y="${y}" width="${cw}" height="4" rx="2" fill="${t.primary}"/>
      <text class="m" x="${x + 18}" y="${y + 28}" fill="${t.link}" font-size="12">${String(i + 1).padStart(2, '0')}</text>
${title.map((l, k) => `      <text class="s" x="${x + 18}" y="${y + 52 + k * 20}" fill="${t.text}" font-size="16" font-weight="600">${esc(l)}</text>`).join('\n')}
${desc.map((l, k) => `      <text class="s" x="${x + 18}" y="${descTop + k * 18}" fill="${t.text2}" font-size="12.5">${esc(l)}</text>`).join('\n')}
      <path d="M${x + 18} ${stackTop - 18} H${x + cw - 18}" stroke="${t.border}"/>
${stack.map((l, k) => `      <text class="m" x="${x + 18}" y="${stackTop + k * 16}" fill="${t.text3}" font-size="11.5">${esc(l)}</text>`).join('\n')}
    </g>`;
  }).join('\n');
  const body = `${heading(t, 40, 50, 'Experience by domain', 'Mostly private work for clients and products, so it is described here instead of linked.')}
${cards}`;
  return frame({
    id: 'domains', w: 1200, h: 640, t, grid: 32,
    title: 'Experience by domain',
    desc: `${theme === 'dark' ? 'Dark' : 'Light'} grid of eight cards. ${DOMAINS.map((d, i) => `${i + 1}. ${d.title}: ${d.desc} Stack: ${d.stack}.`).join(' ')}`,
    body,
  });
}

function stack(t, theme) {
  let y = 92;
  const rows = STACK.map((g, gi) => {
    const label = `    <text class="m" x="40" y="${y + 19}" fill="${t.text3}" font-size="12" letter-spacing="1">${esc(g.label.toUpperCase())}</text>`;
    const { svg, bottom } = chipRow(t, g.items, 200, 1160, y, { strong: gi === 0 });
    const block = `${label}\n${svg}`;
    y = bottom + 18;
    return block;
  }).join('\n');
  if (y - 18 > 330 - 20) throw new Error(`stack: content height ${y} does not fit 330`);
  const body = `${heading(t, 40, 50, 'Tech stack', null)}
${rows}`;
  return frame({
    id: 'stack', w: 1200, h: 330, t,
    title: 'Tech stack',
    desc: `${theme === 'dark' ? 'Dark' : 'Light'} panel of technology chips grouped by row. ${STACK.map((g) => `${g.label}: ${g.items.join(', ')}.`).join(' ')}`,
    body,
  });
}

function questbound(t, theme) {
  // simple d20: hexagon + inner triangle
  const cx = 110, cy = 100, r = 62;
  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = Math.PI / 6 + (i * Math.PI) / 3;
    return `${n(+(cx + r * Math.cos(a)).toFixed(2))} ${n(+(cy + r * Math.sin(a)).toFixed(2))}`;
  });
  const tri = [[cx, cy - 34], [cx - 30, cy + 20], [cx + 30, cy + 20]].map(([a, b]) => `${a} ${b}`);
  const hexGrid = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 9; col++) {
      const hx = 820 + col * 42 + (row % 2) * 21;
      const hy = 20 + row * 38;
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = Math.PI / 6 + (i * Math.PI) / 3;
        return `${n(+(hx + 22 * Math.cos(a)).toFixed(2))},${n(+(hy + 22 * Math.sin(a)).toFixed(2))}`;
      }).join(' ');
      hexGrid.push(`<polygon points="${pts}"/>`);
    }
  }
  const { svg: chips } = chipRow(t, ['Rust', 'Tauri', 'Vue 3', 'TypeScript'], 220, 640, 140, { size: 12, h: 26 });
  const { svg: mods } = chipRow(t, ['Tormenta20', 'Cairn'], 866, 1160, 146, { size: 12, h: 26, strong: true });
  const descLine = 'A modular, plugin-first, offline-first virtual tabletop for RPGs.';
  assertFits('questbound', descLine, textWidth(descLine, 15), 832 - 220);
  const body = `    <g fill="none" stroke="${t.border}" stroke-width="1" opacity="0.8">${hexGrid.join('')}</g>
    <polygon points="${hex.join(' ')}" fill="${t.layer}" stroke="${t.primary}" stroke-width="3"/>
    <polygon points="${tri.join(' ')}" fill="none" stroke="${t.accent}" stroke-width="2"/>
    <path d="M${hex[0]} L${tri[2]} M${hex[1]} L${tri[1]} M${hex[1]} L${tri[2]} M${hex[2]} L${tri[1]} M${hex[3]} L${tri[1]} M${hex[3]} L${tri[0]} M${hex[4]} L${tri[0]} M${hex[5]} L${tri[0]} M${hex[5]} L${tri[2]}" stroke="${t.accent}" stroke-width="1.5" opacity="0.7"/>
    <text class="s" x="${cx}" y="${cy + 12}" fill="${t.text}" font-size="20" font-weight="700" text-anchor="middle">20</text>
    <text class="m" x="220" y="48" fill="${t.link}" font-size="12" letter-spacing="1">SIDE PROJECT</text>
    <text class="s" x="218" y="88" fill="${t.text}" font-size="34" font-weight="700">Questbound</text>
    <text class="s" x="220" y="118" fill="${t.text2}" font-size="15">${esc(descLine)}</text>
${chips}
    <rect x="852" y="112" width="316" height="72" rx="8" fill="${t.bg1}" stroke="${t.border}"/>
    <text class="m" x="866" y="134" fill="${t.text3}" font-size="11" letter-spacing="1">SYSTEM MODULES</text>
${mods}`;
  return frame({
    id: 'questbound', w: 1200, h: 200, t, glow: [0.1, 0.5, 0.35],
    title: 'Questbound, a side project',
    desc: `${theme === 'dark' ? 'Dark' : 'Light'} strip with a twenty-sided die and a hex map: Questbound, ${descLine.replace(/^A /, 'a ')} Built with Rust, Tauri, Vue 3 and TypeScript, with system modules for Tormenta20 and Cairn.`,
    body,
  });
}

function separator(t, theme) {
  const body = `    <path d="M0 30 H1200" stroke="${t.border}" stroke-width="1"/>
    <path d="M120 30 H1080" stroke="${t.accent}" stroke-width="2" class="flow" opacity="0.9"/>
    <rect x="592" y="22" width="16" height="16" transform="rotate(45 600 30)" fill="${t.bg1}" stroke="${t.primary}" stroke-width="2"/>
    <circle cx="120" cy="30" r="5" fill="${t.primary}"/>
    <circle cx="360" cy="30" r="4" fill="${t.link}" class="pulse"/>
    <circle cx="840" cy="30" r="4" fill="${t.link}" class="pulse d1"/>
    <circle cx="1080" cy="30" r="5" fill="${t.primary}"/>`;
  return frame({
    id: 'separator', w: 1200, h: 60, t, css: MOTION_CSS, plain: true, radius: 0,
    title: 'Section divider',
    desc: `${theme === 'dark' ? 'Dark' : 'Light'} divider drawn as a fiber line with a splitter in the middle and pulsing nodes.`,
    body,
  });
}

function footer(t, theme) {
  assertFits('footer', PROFILE.closing, textWidth(PROFILE.closing, 19), 1200 - 2 * 170);
  const status = [['ONT', 'online'], ['tests', 'passing'], ['coffee', 'deserved']];
  const css = `${MOTION_CSS}
    .steam { animation: rise 3s ease-in-out infinite; }
    .steam.d1 { animation-delay: 1s; }
    @keyframes rise { 0% { opacity: 0; transform: translateY(6px); } 50% { opacity: .9; } 100% { opacity: 0; transform: translateY(-8px); } }
    @media (prefers-reduced-motion: reduce) { .steam { animation: none; opacity: .7; } }`;
  const body = `    <g transform="translate(70 58)">
      <path class="steam" d="M22 8 C16 0 28 -6 22 -14" fill="none" stroke="${t.text3}" stroke-width="2" stroke-linecap="round"/>
      <path class="steam d1" d="M38 8 C32 0 44 -6 38 -14" fill="none" stroke="${t.text3}" stroke-width="2" stroke-linecap="round"/>
      <path d="M4 18 H56 V58 C56 70 46 78 34 78 H26 C14 78 4 70 4 58 Z" fill="${t.primary}"/>
      <path d="M56 28 H64 C72 28 74 48 64 50 H56" fill="none" stroke="${t.primary}" stroke-width="5"/>
      <path d="M0 86 H64" stroke="${t.border}" stroke-width="3" stroke-linecap="round"/>
    </g>
    <text class="s" x="600" y="92" fill="${t.text}" font-size="19" text-anchor="middle">${esc(PROFILE.closing)}</text>
${(() => {
    const widths = status.map(([k, v]) => 12 + textWidth(`${k} ${v}`, 13, W_MONO));
    const gapX = 36;
    let x = 600 - (widths.reduce((a, w) => a + w, 0) + gapX * (status.length - 1)) / 2;
    return status.map(([k, v], i) => { const cx = Math.round(x); x += widths[i] + gapX; return [k, v, i, cx]; });
  })().map(([k, v, i, x]) => {
    return `    <circle cx="${x}" cy="128" r="5" fill="${t.success}" class="pulse${i ? ` d${i}` : ''}"/>
    <text class="m" x="${x + 12}" y="132" fill="${t.text2}" font-size="13">${k} <tspan fill="${t.success}">${v}</tspan></text>`;
  }).join('\n')}
    <text class="m" x="600" y="176" fill="${t.text3}" font-size="12" text-anchor="middle">${esc(PROFILE.name)} · ${esc(PROFILE.location)} · github.com/${PROFILE.login}</text>`;
  return frame({
    id: 'footer', w: 1200, h: 200, t, css, glow: [0.5, 0.4, 0.5],
    title: 'Footer',
    desc: `${theme === 'dark' ? 'Dark' : 'Light'} footer with a steaming coffee mug, the sentence "${PROFILE.closing}", status lights reading ONT online, tests passing, coffee deserved, and the line ${PROFILE.name}, ${PROFILE.location}, github.com/${PROFILE.login}.`,
    body,
  });
}

// ─── Stats ─────────────────────────────────────────────────────────────────────

const fmt = (v) => v.toLocaleString('en-US');

function rank(s) {
  // github-readme-stats formula (MIT, anuraghazra)
  const exp = (x) => 1 - 2 ** -x;
  const log = (x) => x / (1 + x);
  const w = [
    [2, exp(s.commits / 250)], [3, exp(s.pullRequests / 50)], [1, exp(s.issues / 25)],
    [1, exp(s.reviews / 2)], [4, log(s.stars / 50)], [1, log(s.followers / 10)],
  ];
  const total = w.reduce((a, [k]) => a + k, 0);
  const pct = (1 - w.reduce((a, [k, v]) => a + k * v, 0) / total) * 100;
  const levels = [[1, 'S'], [12.5, 'A+'], [25, 'A'], [37.5, 'A-'], [50, 'B+'], [62.5, 'B'], [75, 'B-'], [87.5, 'C+'], [100, 'C']];
  return { level: levels.find(([th]) => pct <= th)[1], pct };
}

function statsCard(t, theme, s) {
  const { level, pct } = rank(s);
  const rows = [
    ['Commits (last year)', s.commits],
    ['Public pull requests', s.pullRequests],
    ['Public issues', s.issues],
    ['Stars earned', s.stars],
  ];
  const r = 46, cx = 392, cy = 116, circ = 2 * Math.PI * r;
  const body = `${heading(t, 24, 44, 'GitHub activity', null)}
${rows.map(([label, v], i) => `    <text class="s" x="42" y="${88 + i * 28}" fill="${t.text2}" font-size="14">${esc(label)}</text>
    <text class="m" x="300" y="${88 + i * 28}" fill="${t.text}" font-size="14" font-weight="600" text-anchor="end">${fmt(v)}</text>`).join('\n')}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${t.layer}" stroke-width="8"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${t.primary}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(circ * (1 - pct / 100)).toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>
    <text class="s" x="${cx}" y="${cy + 10}" fill="${t.text}" font-size="28" font-weight="700" text-anchor="middle">${level}</text>
    <text class="s" x="${cx}" y="${cy + 72}" fill="${t.text3}" font-size="12" text-anchor="middle">rank</text>`;
  return frame({
    id: 'stats', w: 480, h: 200, t, grid: 24, radius: 10,
    title: `GitHub activity of ${s.login}`,
    desc: `${rows.map(([l, v]) => `${l}: ${fmt(v)}`).join(', ')}. Rank ${level}.`,
    body,
  });
}

function languagesCard(t, theme, s) {
  const total = s.languages.reduce((a, l) => a + l.size, 0);
  let body;
  let desc;
  if (!total) {
    body = `${heading(t, 24, 44, 'Languages', null)}
    <text class="s" x="42" y="110" fill="${t.text2}" font-size="14">No language data in public repositories.</text>`;
    desc = 'No languages found in public repositories.';
  } else {
    const sorted = [...s.languages].sort((a, b) => b.size - a.size || a.name.localeCompare(b.name));
    let shown = sorted.length > 6 ? sorted.slice(0, 5) : sorted;
    const rest = total - shown.reduce((a, l) => a + l.size, 0);
    if (rest > 0) shown = [...shown, { name: 'Other', size: rest }];
    const parts = shown.map((l) => ({ name: l.name, pct: (l.size / total) * 100 }));
    const label = (p) => (p < 1 ? '<1%' : `${Math.round(p)}%`);
    let x = 42;
    const bar = parts.map((p, i) => {
      const w = (396 * p.pct) / 100;
      const seg = `      <rect x="${x.toFixed(2)}" y="66" width="${(w + 0.5).toFixed(2)}" height="10" fill="${t.ramp[i % t.ramp.length]}"/>`;
      x += w;
      return seg;
    }).join('\n');
    const legend = parts.map((p, i) => {
      const lx = 42 + (i % 2) * 210, ly = 110 + Math.floor(i / 2) * 30;
      return `    <circle cx="${lx + 5}" cy="${ly - 5}" r="5" fill="${t.ramp[i % t.ramp.length]}"/>
    <text class="s" x="${lx + 18}" y="${ly}" fill="${t.text2}" font-size="14">${esc(p.name)}</text>
    <text class="m" x="${lx + 186}" y="${ly}" fill="${t.text}" font-size="13" text-anchor="end">${esc(label(p.pct))}</text>`;
    }).join('\n');
    body = `${heading(t, 24, 44, 'Languages', null)}
    <clipPath id="languages-bar"><rect x="42" y="66" width="396" height="10" rx="5"/></clipPath>
    <g clip-path="url(#languages-bar)">
${bar}
    </g>
${legend}`;
    desc = `Most used languages across public repositories, by code size: ${parts.map((p) => `${p.name} ${label(p.pct)}`).join(', ')}.`;
  }
  return frame({ id: 'languages', w: 480, h: 200, t, grid: 24, radius: 10, title: 'Most used languages', desc, body });
}

// ─── GitHub API ────────────────────────────────────────────────────────────────

async function fetchStats(login, token) {
  const gql = async (query, variables) => {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'profile-svg-builder' },
      body: JSON.stringify({ query, variables }),
    });
    const json = await res.json();
    if (!res.ok || json.errors) throw new Error(`GraphQL error: ${JSON.stringify(json.errors ?? json)}`);
    return json.data;
  };
  const head = await gql(`query($login: String!, $prs: String!, $issues: String!) {
    user(login: $login) {
      login
      followers { totalCount }
      contributionsCollection { totalCommitContributions totalPullRequestReviewContributions }
    }
    prs: search(query: $prs, type: ISSUE) { issueCount }
    issues: search(query: $issues, type: ISSUE) { issueCount }
  }`, { login, prs: `author:${login} is:pr is:public`, issues: `author:${login} is:issue is:public` });
  if (!head.user) throw new Error(`user ${login} not found`);

  const langs = new Map();
  let stars = 0;
  let cursor = null;
  do {
    const page = await gql(`query($login: String!, $cursor: String) {
      user(login: $login) {
        repositories(first: 100, after: $cursor, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
          pageInfo { hasNextPage endCursor }
          nodes { stargazerCount languages(first: 20, orderBy: { field: SIZE, direction: DESC }) { edges { size node { name } } } }
        }
      }
    }`, { login, cursor });
    const repos = page.user.repositories;
    for (const r of repos.nodes) {
      stars += r.stargazerCount;
      for (const e of r.languages.edges) langs.set(e.node.name, (langs.get(e.node.name) ?? 0) + e.size);
    }
    cursor = repos.pageInfo.hasNextPage ? repos.pageInfo.endCursor : null;
  } while (cursor);

  return {
    login: head.user.login,
    commits: head.user.contributionsCollection.totalCommitContributions,
    pullRequests: head.prs.issueCount,
    issues: head.issues.issueCount,
    stars,
    followers: head.user.followers.totalCount,
    reviews: head.user.contributionsCollection.totalPullRequestReviewContributions,
    languages: [...langs].map(([name, size]) => ({ name, size })).sort((a, b) => b.size - a.size || a.name.localeCompare(b.name)),
  };
}

// ─── Main ──────────────────────────────────────────────────────────────────────

function writeIfChanged(file, content) {
  let old = null;
  try { old = readFileSync(file, 'utf8'); } catch { /* new file */ }
  if (old === content) return false;
  writeFileSync(file, content);
  return true;
}

async function main() {
  const args = process.argv.slice(2);
  const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
  const only = opt('--only')?.split(',');

  checkContrast();

  if (args.includes('--fetch-stats')) {
    const token = process.env.GITHUB_TOKEN;
    const login = opt('--user') ?? process.env.GITHUB_REPOSITORY_OWNER;
    if (!token || !login) throw new Error('--fetch-stats needs GITHUB_TOKEN and --user or GITHUB_REPOSITORY_OWNER');
    const s = await fetchStats(login, token);
    mkdirSync(dirname(STATS_FILE), { recursive: true });
    writeIfChanged(STATS_FILE, `${JSON.stringify(s, null, 2)}\n`);
  }
  const stats = JSON.parse(readFileSync(STATS_FILE, 'utf8'));

  const pieces = {
    banner: (t, th) => banner(t, th),
    pipeline: (t, th) => pipeline(t, th),
    domains: (t, th) => domains(t, th),
    stack: (t, th) => stack(t, th),
    questbound: (t, th) => questbound(t, th),
    separator: (t, th) => separator(t, th),
    footer: (t, th) => footer(t, th),
    stats: (t, th) => statsCard(t, th, stats),
    languages: (t, th) => languagesCard(t, th, stats),
  };

  mkdirSync(OUT, { recursive: true });
  const changed = [];
  for (const [name, render] of Object.entries(pieces)) {
    if (only && !only.includes(name)) continue;
    for (const theme of ['dark', 'light']) {
      const file = `${name}-${theme}.svg`;
      if (writeIfChanged(join(OUT, file), render(THEMES[theme], theme))) changed.push(file);
    }
  }
  if (!only || only.includes('terminal')) {
    if (writeIfChanged(join(OUT, 'terminal.svg'), terminal())) changed.push('terminal.svg');
  }
  console.log(changed.length ? `changed: ${changed.join(', ')}` : 'no changes');
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
