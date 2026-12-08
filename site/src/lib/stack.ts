// The Stack section of the home page: one curated entry per technology, with its logo from
// Simple Icons (CC0, rendered inline at build time) and a link to its official site.
// Names are the same in every language. No logo stands in for another brand: an item that
// Simple Icons does not cover has none. Items that are not products link to their
// specification only when there is one unambiguous reference; otherwise they have no link.
import type { SimpleIcon } from 'simple-icons';
import {
  siAstro, siCaddy, siDocker, siElixir, siFastapi, siFastify, siFlask, siGithubactions, siGodotengine,
  siJavascript, siLeaflet, siNginx, siNuxt, siOpencv, siPhoenixframework, siPostgresql, siPython, siReact,
  siRedis, siRuby, siRubyonrails, siRust, siSidekiq, siTailwindcss, siTauri, siTypescript, siVite, siVuedotjs,
} from 'simple-icons';
import type { Dict } from '../i18n/ui';

export type Tone = 'primary' | 'link' | 'accent' | 'ok';

export interface StackItem {
  /** shown as is, in every language */
  name: string;
  /** official site, or the specification for a protocol/standard */
  href?: string;
  /** Simple Icons logo; none when the technology has no logo there */
  icon?: Pick<SimpleIcon, 'path' | 'hex'>;
}

export interface StackRow {
  key: keyof Dict['stack']['rows'];
  tone: Tone;
  items: readonly StackItem[];
}

export const STACK_ROWS: readonly StackRow[] = [
  {
    key: 'languages',
    tone: 'primary',
    items: [
      { name: 'Ruby', href: 'https://www.ruby-lang.org/', icon: siRuby },
      { name: 'Elixir', href: 'https://elixir-lang.org/', icon: siElixir },
      { name: 'TypeScript', href: 'https://www.typescriptlang.org/', icon: siTypescript },
      // the language's standard, ECMA-262, at Ecma International
      { name: 'JavaScript', href: 'https://ecma-international.org/publications-and-standards/standards/ecma-262/', icon: siJavascript },
      { name: 'Python', href: 'https://www.python.org/', icon: siPython },
      { name: 'Rust', href: 'https://www.rust-lang.org/', icon: siRust },
      // "Shell" in Simple Icons is Shell plc, the oil company; and no single official page fits shell scripting
      { name: 'Shell' },
    ],
  },
  {
    key: 'frameworks',
    tone: 'link',
    items: [
      { name: 'Ruby on Rails', href: 'https://rubyonrails.org/', icon: siRubyonrails },
      { name: 'Phoenix', href: 'https://www.phoenixframework.org/', icon: siPhoenixframework },
      { name: 'FastAPI', href: 'https://fastapi.tiangolo.com/', icon: siFastapi },
      { name: 'Flask', href: 'https://flask.palletsprojects.com/', icon: siFlask },
      { name: 'Fastify', href: 'https://fastify.dev/', icon: siFastify },
      { name: 'Vue.js', href: 'https://vuejs.org/', icon: siVuedotjs },
      { name: 'Nuxt', href: 'https://nuxt.com/', icon: siNuxt },
      { name: 'React', href: 'https://react.dev/', icon: siReact },
      { name: 'Astro', href: 'https://astro.build/', icon: siAstro },
      { name: 'Vite', href: 'https://vite.dev/', icon: siVite },
      { name: 'Tailwind CSS', href: 'https://tailwindcss.com/', icon: siTailwindcss },
      { name: 'IBM Carbon', href: 'https://carbondesignsystem.com/' },
      { name: 'Leaflet', href: 'https://leafletjs.com/', icon: siLeaflet },
      { name: 'Tauri', href: 'https://tauri.app/', icon: siTauri },
      { name: 'Godot', href: 'https://godotengine.org/', icon: siGodotengine },
      { name: 'OpenCV', href: 'https://opencv.org/', icon: siOpencv },
    ],
  },
  {
    key: 'data',
    tone: 'accent',
    items: [
      { name: 'PostgreSQL', href: 'https://www.postgresql.org/', icon: siPostgresql },
      { name: 'Redis', href: 'https://redis.io/', icon: siRedis },
      { name: 'Sidekiq', href: 'https://sidekiq.org/', icon: siSidekiq },
      // the open-source project's home (oban.pro is the commercial edition)
      { name: 'Oban', href: 'https://github.com/oban-bg/oban' },
      { name: 'Docker', href: 'https://www.docker.com/', icon: siDocker },
      { name: 'Nginx', href: 'https://nginx.org/', icon: siNginx },
      { name: 'Caddy', href: 'https://caddyserver.com/', icon: siCaddy },
      { name: 'GitHub Actions', href: 'https://github.com/features/actions', icon: siGithubactions },
    ],
  },
  {
    key: 'network',
    tone: 'ok',
    items: [
      // ITU-T G.984.1: GPON general characteristics
      { name: 'GPON', href: 'https://www.itu.int/rec/T-REC-G.984.1' },
      // roles inside GPON, not a standard of their own
      { name: 'OLT/ONT' },
      // RFC 3411: the SNMP management framework architecture (STD 62)
      { name: 'SNMP', href: 'https://www.rfc-editor.org/info/rfc3411' },
      { name: 'Zabbix', href: 'https://www.zabbix.com/' },
      { name: 'Knot DNS', href: 'https://www.knot-dns.cz/' },
      { name: 'Knot Resolver', href: 'https://www.knot-resolver.cz/' },
      { name: 'BIND', href: 'https://www.isc.org/bind/' },
      // DNS Response Policy Zones: the IETF draft is its only specification
      { name: 'RPZ', href: 'https://datatracker.ietf.org/doc/draft-vixie-dnsop-dns-rpz/' },
      { name: 'FreeRADIUS', href: 'https://www.freeradius.org/' },
    ],
  },
];

/** WCAG contrast ratio between two #rrggbb colors */
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.replace('#', '').slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** chip background on hover/focus (--layerH) in the dark and light themes, from global.css */
const HOVER_BG = ['#333333', '#dcdcdc'];

/** The brand color for hover/focus, only when it keeps >= 3:1 against the chip in both themes. */
export const brandColor = (icon?: StackItem['icon']): string | undefined =>
  icon && HOVER_BG.every((bg) => contrast(`#${icon.hex}`, bg) >= 3) ? `#${icon.hex}` : undefined;
