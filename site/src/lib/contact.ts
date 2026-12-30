// Contact channels: the single source for the home Contact section and the footer.
// A channel set to null is not rendered anywhere. Never put a placeholder URL or number here.
import type { SimpleIcon } from 'simple-icons';
import { siGithub, siWhatsapp } from 'simple-icons';

export const CONTACT = {
  /** public address, approved by Diego for publication */
  email: 'diegocliimaa4@gmail.com',
  github: 'https://github.com/Dieg0CLima',
  /** full profile URL, e.g. https://www.linkedin.com/in/<handle>/ */
  linkedin: 'https://www.linkedin.com/in/dieg0clima/' as string | null,
  /** international number, digits only (country code first), e.g. 55 + area code + number */
  whatsapp: '5561991029424' as string | null,
} as const;

export type ChannelKind = 'email' | 'github' | 'linkedin' | 'whatsapp';

export interface Channel {
  kind: ChannelKind;
  /** brand name, the same in every language; e-mail has none (its name comes from ui.contact.email) */
  brand?: string;
  href: string;
  /** what the visitor reads: the address, profile path or number */
  text: string;
  /** monochrome logo (Simple Icons) or one of the site's neutral glyphs: LinkedIn's logo is not in
      Simple Icons (dropped at the brand's request), so it gets a generic profile card, not a look-alike mark */
  icon?: Pick<SimpleIcon, 'path'>;
}

/** neutral envelope outline on Simple Icons' 24×24 grid, filled like the brand logos */
const MAIL: Pick<SimpleIcon, 'path'> = {
  path: 'M2 4h20v16H2zM3.5 5.5v13h17v-13zM3.5 5.5 12 12.5l8.5-7h-2.36L12 10.56 5.86 5.5z',
};

/** neutral profile card (portrait and text lines) in the same frame as MAIL; not the LinkedIn mark */
const PROFILE: Pick<SimpleIcon, 'path'> = {
  path: 'M2 4h20v16H2zM3.5 5.5v13h17v-13zM10.5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM5 16.5c0-2 1.6-3.2 3.5-3.2s3.5 1.2 3.5 3.2zM14 9h5v1.5h-5zM14 12h5v1.5h-5zM14 15h3.5v1.5H14z',
};

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/** +55 61 91234-5678 for Brazilian mobile numbers; otherwise +<digits> */
const phone = (digits: string) => {
  const m = digits.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `+55 ${m[1]} ${m[2]}-${m[3]}` : `+${digits}`;
};

/** opens the WhatsApp conversation with a greeting already typed; falls back to e-mail with no number */
export const talkHref = (message: string) =>
  CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}` : `mailto:${CONTACT.email}`;

/** the channels that are filled in, the most direct first */
export const channels = (message: string): Channel[] => {
  const list: (Channel | null)[] = [
    CONTACT.whatsapp ? { kind: 'whatsapp', brand: 'WhatsApp', href: talkHref(message), text: phone(CONTACT.whatsapp), icon: siWhatsapp } : null,
    { kind: 'email', href: `mailto:${CONTACT.email}`, text: CONTACT.email, icon: MAIL },
    { kind: 'github', brand: 'GitHub', href: CONTACT.github, text: bare(CONTACT.github), icon: siGithub },
    CONTACT.linkedin ? { kind: 'linkedin', brand: 'LinkedIn', href: CONTACT.linkedin, text: bare(CONTACT.linkedin), icon: PROFILE } : null,
  ];
  return list.filter((c): c is Channel => c !== null);
};
