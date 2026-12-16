import type { Finding, FindingType, Severity } from "./types";

export type CategoryId = "hidden-text" | "tiny" | "invisible" | "comments" | "metadata";

export type CategoryTone = "warning" | "info";

export type CategoryDefinition = {
  id: CategoryId;
  label: string;
  tone: CategoryTone;
  types: FindingType[];
};

/** Results list these five. Warning rows affect the score. Note rows do not. */
export const CATEGORIES: CategoryDefinition[] = [
  {
    id: "hidden-text",
    label: "White & hidden text",
    tone: "warning",
    types: ["white-text", "transparent", "invisible-render", "off-page", "covered", "hidden-formatting"],
  },
  {
    id: "tiny",
    label: "Tiny fonts",
    tone: "warning",
    types: ["tiny-font"],
  },
  {
    id: "invisible",
    label: "Invisible characters",
    tone: "warning",
    types: ["zero-width", "bidi"],
  },
  {
    id: "comments",
    label: "Comments & notes",
    tone: "info",
    types: ["comment", "alt-text", "form-field", "tracked-change"],
  },
  {
    id: "metadata",
    label: "File details",
    tone: "info",
    types: ["metadata"],
  },
];

export type CategoryGroup = {
  id: CategoryId;
  label: string;
  tone: CategoryTone;
  findings: Finding[];
};

const SEVERITY_PENALTY: Record<Severity, number> = { high: 22, medium: 12, low: 6 };

export function groupFindings(findings: Finding[], order?: readonly CategoryId[]): CategoryGroup[] {
  const rank = new Map((order ?? CATEGORIES.map((category) => category.id)).map((id, index) => [id, index]));
  const ordered = [...CATEGORIES].sort((a, b) => (rank.get(a.id) ?? 100) - (rank.get(b.id) ?? 100));
  return ordered.map((category) => ({
    id: category.id,
    label: category.label,
    tone: category.tone,
    findings: findings.filter((finding) => category.types.includes(finding.type)),
  }));
}

/** 100 is clean. Only hidden-text warnings pull the score down. Notes do not. */
export function safetyScore(findings: Finding[]): number {
  const penalty = findings.reduce((sum, finding) => {
    if (finding.role !== "warning") return sum;
    return sum + SEVERITY_PENALTY[finding.severity];
  }, 0);
  return Math.max(0, Math.min(100, 100 - penalty));
}

export function scoreTone(score: number): "good" | "warn" | "bad" {
  if (score >= 85) return "good";
  if (score >= 50) return "warn";
  return "bad";
}
