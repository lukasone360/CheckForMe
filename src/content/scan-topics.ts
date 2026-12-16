import type { GuideHref } from "./guide-catalog";

/** Homepage “What the scan looks for” links. Every guide href appears at least once. */
export const scanTopics: { label: string; href: GuideHref }[] = [
  { label: "White and near-white text on a light background", href: "/detect-white-text-in-pdf" },
  { label: "Transparent text and PDF text that is not painted", href: "/detect-white-text-in-pdf" },
  { label: "Tiny fonts, smaller than 2 pt", href: "/detect-white-text-in-pdf" },
  { label: "Text placed off the page or covered by a shape", href: "/trojan-horse-prompt-homework" },
  { label: "Word hidden formatting", href: "/detect-hidden-text-in-word" },
  { label: "Zero-width characters and bidi overrides", href: "/invisible-character-detector" },
  { label: "Comments, image descriptions, and form fields", href: "/detect-hidden-text-in-word" },
  { label: "Deleted text still stored in tracked changes", href: "/detect-hidden-text-in-word" },
  { label: "Hidden text in a downloaded Canvas assignment", href: "/canvas-assignment-hidden-text" },
  { label: "Hidden text in a homework file", href: "/check-assignment-for-hidden-ai-prompt" },
  { label: "Hidden text in a résumé file", href: "/check-resume-for-hidden-ai-prompt" },
  { label: "Whether a hidden résumé prompt actually works", href: "/does-resume-prompt-injection-work" },
  { label: "White-font keyword stuffing on a résumé", href: "/white-text-in-resume" },
  { label: "Hidden text and what Turnitin documents publicly", href: "/turnitin-hidden-text" },
];
