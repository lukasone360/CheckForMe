export type PageDate = { published: string; updated: string };

/**
 * Real publish and last-edit dates from git history.
 * November 25, 2026 is the launch and the guide batches.
 * November 26, 2026 is the privacy and ads copy.
 * December 16, 2026 is the hidden-text scanner change and this content batch.
 */
export const pageDates = {
  "/": { published: "2026-11-25", updated: "2026-12-16" },
  "/resume-checker": { published: "2026-11-25", updated: "2026-12-16" },
  "/document-checker": { published: "2026-11-25", updated: "2026-12-16" },
  "/pdf-metadata-checker": { published: "2026-11-25", updated: "2026-12-16" },
  "/faq": { published: "2026-11-25", updated: "2026-12-16" },
  "/about": { published: "2026-11-25", updated: "2026-12-16" },
  "/contact": { published: "2026-11-25", updated: "2026-12-16" },
  "/privacy": { published: "2026-11-25", updated: "2026-11-26" },
  "/terms": { published: "2026-11-25", updated: "2026-12-16" },
  "/check-assignment-for-hidden-ai-prompt": { published: "2026-11-25", updated: "2026-12-16" },
  "/detect-white-text-in-pdf": { published: "2026-11-25", updated: "2026-12-16" },
  "/canvas-assignment-hidden-text": { published: "2026-11-25", updated: "2026-12-16" },
  "/detect-hidden-text-in-word": { published: "2026-11-25", updated: "2026-12-16" },
  "/invisible-character-detector": { published: "2026-11-25", updated: "2026-12-16" },
  "/check-resume-for-hidden-ai-prompt": { published: "2026-11-25", updated: "2026-12-16" },
  "/does-resume-prompt-injection-work": { published: "2026-11-25", updated: "2026-12-16" },
  "/white-text-in-resume": { published: "2026-11-25", updated: "2026-12-16" },
  "/turnitin-hidden-text": { published: "2026-11-25", updated: "2026-12-16" },
  "/examples": { published: "2026-12-16", updated: "2026-12-16" },
  "/ai-traps-in-the-news": { published: "2026-12-16", updated: "2026-12-16" },
  "/changelog": { published: "2026-12-16", updated: "2026-12-16" },
  "/guides": { published: "2026-12-16", updated: "2026-12-16" },
} as const satisfies Record<string, PageDate>;

export type DatedPath = keyof typeof pageDates;

export function pageDate(path: string): PageDate {
  const found = pageDates[path as DatedPath];
  if (!found) throw new Error(`Missing page date for ${path}`);
  return found;
}
