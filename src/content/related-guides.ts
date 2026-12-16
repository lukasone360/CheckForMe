import type { GuideHref } from "./guide-catalog";

/** Three or four guides that share a topic. No two lists are the same. */
export const relatedGuides: Record<GuideHref, readonly GuideHref[]> = {
  "/check-assignment-for-hidden-ai-prompt": [
    "/detect-white-text-in-pdf",
    "/canvas-assignment-hidden-text",
    "/detect-hidden-text-in-word",
    "/turnitin-hidden-text",
  ],
  "/detect-white-text-in-pdf": [
    "/check-assignment-for-hidden-ai-prompt",
    "/invisible-character-detector",
    "/detect-hidden-text-in-word",
    "/white-text-in-resume",
  ],
  "/canvas-assignment-hidden-text": [
    "/check-assignment-for-hidden-ai-prompt",
    "/detect-hidden-text-in-word",
    "/detect-white-text-in-pdf",
  ],
  "/detect-hidden-text-in-word": [
    "/canvas-assignment-hidden-text",
    "/check-assignment-for-hidden-ai-prompt",
    "/invisible-character-detector",
    "/detect-white-text-in-pdf",
  ],
  "/invisible-character-detector": [
    "/detect-white-text-in-pdf",
    "/detect-hidden-text-in-word",
    "/check-assignment-for-hidden-ai-prompt",
  ],
  "/check-resume-for-hidden-ai-prompt": [
    "/white-text-in-resume",
    "/does-resume-prompt-injection-work",
    "/detect-white-text-in-pdf",
  ],
  "/does-resume-prompt-injection-work": [
    "/white-text-in-resume",
    "/check-resume-for-hidden-ai-prompt",
    "/turnitin-hidden-text",
  ],
  "/white-text-in-resume": [
    "/check-resume-for-hidden-ai-prompt",
    "/does-resume-prompt-injection-work",
    "/detect-white-text-in-pdf",
  ],
  "/turnitin-hidden-text": [
    "/check-assignment-for-hidden-ai-prompt",
    "/detect-white-text-in-pdf",
    "/white-text-in-resume",
    "/canvas-assignment-hidden-text",
  ],
};
