import { guideCatalog, type GuideHref } from "./guide-catalog";
import { pageDate } from "./page-dates";

export type GuideGroupEntry = {
  href: string;
  title: string;
  description: string;
  updated: string;
};

export type GuideGroup = {
  id: string;
  title: string;
  entries: GuideGroupEntry[];
};

function fromGuide(href: GuideHref): GuideGroupEntry {
  const guide = guideCatalog.find((item) => item.href === href);
  if (!guide) throw new Error(`Missing guide ${href}`);
  return {
    href: guide.href,
    title: guide.label,
    description: guide.summary,
    updated: pageDate(guide.href).updated,
  };
}

export const guideGroups: GuideGroup[] = [
  {
    id: "homework",
    title: "Homework and assignments",
    entries: [
      fromGuide("/check-assignment-for-hidden-ai-prompt"),
      fromGuide("/canvas-assignment-hidden-text"),
      fromGuide("/turnitin-hidden-text"),
    ],
  },
  {
    id: "pdf",
    title: "PDF",
    entries: [
      fromGuide("/detect-white-text-in-pdf"),
      {
        href: "/pdf-metadata-checker",
        title: "PDF metadata checker",
        description: "Every Info field and any XMP packet, read in the browser.",
        updated: pageDate("/pdf-metadata-checker").updated,
      },
    ],
  },
  {
    id: "word",
    title: "Word and other files",
    entries: [fromGuide("/detect-hidden-text-in-word")],
  },
  {
    id: "resume",
    title: "Résumé / HR",
    entries: [
      fromGuide("/check-resume-for-hidden-ai-prompt"),
      fromGuide("/does-resume-prompt-injection-work"),
      fromGuide("/white-text-in-resume"),
    ],
  },
  {
    id: "invisible",
    title: "Invisible characters",
    entries: [fromGuide("/invisible-character-detector")],
  },
  {
    id: "updates",
    title: "Examples, news, and updates",
    entries: [
      {
        href: "/examples",
        title: "Hidden-text examples",
        description: "Sample files, with a picture of the page and a picture of the scan.",
        updated: pageDate("/examples").updated,
      },
      {
        href: "/ai-traps-in-the-news",
        title: "AI traps in the news",
        description: "A dated log of public reports, each linked to its source.",
        updated: pageDate("/ai-traps-in-the-news").updated,
      },
      {
        href: "/changelog",
        title: "What’s new",
        description: "What changed on the site, with the date of each change.",
        updated: pageDate("/changelog").updated,
      },
    ],
  },
];
