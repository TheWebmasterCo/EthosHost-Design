/**
 * How the homepage hands a visitor over to Ethos Builder. This is the only file that
 * knows about the builder.
 *
 * Until PUBLIC_BUILDER_URL is set when the site is built, the builder counts as closed:
 * nothing is sent anywhere, and the page says so.
 *
 * Once it is set, "Build my site" opens   <PUBLIC_BUILDER_URL>/#start=<JSON, URI-encoded>
 * The part after # never reaches a server log. The builder reads it, fills in its own
 * box and clears it from the address. A picked file can't travel this way, so only its
 * name does, and the builder asks for it again.
 */
export interface Start {
  /** What they do, in their own words. */
  words: string;
  /** A site or design they pointed at. */
  link?: string;
  /** True when the link is their own site, false when it is one they like the feel of. */
  own?: boolean;
  /** Name of a file they picked. The file itself is not sent. */
  file?: string;
}

const builder = (import.meta.env.PUBLIC_BUILDER_URL ?? '').replace(/\/+$/, '');

export const builderOpen = builder !== '';
export const signInUrl = builderOpen ? `${builder}/login` : '';
/** The builder takes this many characters. */
export const MAX_WORDS = 4000;

export const handOff = (start: Start) => `${builder}/#start=${encodeURIComponent(JSON.stringify(start))}`;

/** "mysite.com" is how people write it. Returns '' when it can't be a web address. */
export function cleanLink(typed: string): string {
  const text = typed.trim();
  if (!text) return '';
  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes('.') ? url.href : '';
  } catch {
    return '';
  }
}

/** Any section can put something in the start box without knowing where the box is. */
export const START_EVENT = 'ethos:start';
export const putInBox = (detail: Partial<Start>) => document.dispatchEvent(new CustomEvent(START_EVENT, { detail }));

/** The quiet button in the box for people who already have a design, or a site they like. */
export const SHOW = 'Show a design or site';
