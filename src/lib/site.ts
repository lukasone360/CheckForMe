const DEFAULT_SITE_URL = "https://checkforme.vercel.app";

/** Latest content date. Individual pages use src/content/page-dates.ts. */
export const CONTENT_UPDATED = "2026-12-16";

/** Publisher shown in JSON-LD and the site footer. Not a personal byline. */
export const PUBLISHER_NAME = "Pixie Ventures";
export const PUBLISHER_PATH = "/about";

/**
 * Personal byline. Leave AUTHOR_NAME blank until the real name is known.
 * A blank name renders no byline and omits author from JSON-LD.
 */
export const AUTHOR_NAME = "";
export const AUTHOR_ROLE = "";
export const AUTHOR_BIO = "";
/** Optional profile URL. A visible byline links here, or to /about when this is blank. */
export const AUTHOR_LINK = "";

export function authorName(): string {
  return AUTHOR_NAME.trim();
}

/** Public inbox. NEXT_PUBLIC_CONTACT_EMAIL overrides this when set. */
export const DEFAULT_CONTACT_EMAIL = "hello@checkforme.org";

export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return (raw && raw.length > 0 ? raw : DEFAULT_SITE_URL).replace(/\/$/, "");
}

export function contactEmail(): string {
  const raw = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  return raw && raw.length > 0 ? raw : DEFAULT_CONTACT_EMAIL;
}

export function contactEmailLabel(): string {
  return contactEmail();
}

export function formatContentDate(iso: string): string {
  const [year, month, day] = iso.split("-").map((part) => Number(part));
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function contentUpdatedLabel(): string {
  return formatContentDate(CONTENT_UPDATED);
}

export const site = {
  name: "CheckForMe",
  get url() {
    return siteUrl();
  },
  title: "CheckForMe – Find hidden text in an assignment",
  description:
    "Find white text, tiny text, invisible characters, and hidden formatting in homework files. Comments and file details are shown too. PDF and DOCX scans run in your browser — files never leave your device.",
  get contactEmail() {
    return contactEmail();
  },
};
