export type ChangelogEntry = {
  date: string;
  title: string;
  body: string;
};

/** Newest first. Dates are the commit dates, not guesses. */
export const changelogEntries: ChangelogEntry[] = [
  {
    date: "2026-12-16",
    title: "Examples, news, and a guides index",
    body: "Added the [examples gallery](/examples), [AI traps in the news](/ai-traps-in-the-news), this changelog, and the [guides index](/guides). Guide pages now show a visible trail and a last-updated date. The old trojan-horse homework URL redirects to the assignment guide.",
  },
  {
    date: "2026-12-16",
    title: "The scan warns only on text that is actually hidden",
    body: "Warnings are white or near-white text on a light background, type smaller than 2 points, transparent text, text that is not painted, text off the page or covered, invisible characters, and Word’s hidden formatting. Comments, image descriptions, form fields, tracked changes, and file details are shown so you can read them, and they do not change the result.",
  },
  {
    date: "2026-11-26",
    title: "Plain-language privacy, terms, and ad disclosure",
    body: "Rewrote the public ads notice and the legal pages in everyday language. The [privacy policy](/privacy) and [terms](/terms) are the pages that changed.",
  },
  {
    date: "2026-11-25",
    title: "checkforme.org became the canonical host",
    body: "The public site address became checkforme.org. Visits to the old Vercel host redirect there. This shipped with the mode update the same day.",
  },
  {
    date: "2026-11-25",
    title: "Résumé and document modes, plus a PDF metadata check",
    body: "Added the [résumé checker](/resume-checker), the [document checker](/document-checker), and the [PDF metadata checker](/pdf-metadata-checker), with guides on résumé prompts, white text in a résumé, and Turnitin’s public notes on hidden text.",
  },
  {
    date: "2026-11-25",
    title: "Guides, About, Contact, and a sample file",
    body: "Published the first guides, the [about](/about) and [contact](/contact) pages, and the built-in sample homework file on the checker.",
  },
  {
    date: "2026-11-25",
    title: "CheckForMe launched",
    body: "The first public version scanned a PDF, a Word file, or pasted text in the browser for hidden text. Files were not uploaded.",
  },
];

export const latestChangelog = changelogEntries.slice(0, 3);
