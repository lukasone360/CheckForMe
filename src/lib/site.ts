const DEFAULT_SITE_URL = "https://checkforme.vercel.app";

/** Bump when public pages or legal copy change. Sitemap and legal pages read this. */
export const CONTENT_UPDATED = "2026-12-16";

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

export function contentUpdatedLabel(): string {
  const [year, month, day] = CONTENT_UPDATED.split("-").map((part) => Number(part));
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(Date.UTC(year, month - 1, day)));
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
