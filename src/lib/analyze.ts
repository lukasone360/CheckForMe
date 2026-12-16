import { blendOver, formatRgb, isNearWhite, WHITE } from "./color";
import type {
  ExtractedDocument,
  Finding,
  FindingRole,
  FindingType,
  ScanResult,
  Severity,
  TextRun,
  TranscriptSegment,
  Verdict,
} from "./types";
import { findInvisible, stripInvisible, visualizeInvisible } from "./unicode";

/**
 * Text smaller than 2 points is not readable on the page.
 * Footnotes, captions, and superscripts are larger than that, so they are not flagged.
 */
export const TINY_FONT_PT = 2;

const WARNING_TYPES = new Set<FindingType>([
  "white-text",
  "tiny-font",
  "transparent",
  "invisible-render",
  "off-page",
  "covered",
  "hidden-formatting",
  "zero-width",
  "bidi",
]);

const SEVERITY_RANK: Record<Severity, number> = { high: 0, medium: 1, low: 2 };

type Assessment = {
  concealed: boolean;
  findings: Finding[];
};

function quote(text: string): string {
  return visualizeInvisible(text)
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function makeFinding(
  partial: Omit<Finding, "id" | "role"> & { id?: string; role?: FindingRole },
  index: number,
): Finding {
  const role = partial.role ?? (WARNING_TYPES.has(partial.type) ? "warning" : "info");
  return {
    id: partial.id ?? `${partial.type}-${index}`,
    type: partial.type,
    role,
    severity: partial.severity,
    title: partial.title,
    description: partial.description,
    text: partial.text,
    location: partial.location,
    page: partial.page,
  };
}

function assessRun(run: TextRun): Assessment {
  const findings: Array<Omit<Finding, "id" | "role"> & { role?: FindingRole }> = [];
  let concealed = false;
  const text = run.text ?? "";
  const hasWords = stripInvisible(text).trim().length > 0;
  const background = run.background ?? WHITE;

  if (run.hiddenFormatting && hasWords) {
    concealed = true;
    findings.push({
      type: "hidden-formatting",
      role: "warning",
      severity: "high",
      title: "Text marked hidden in Word",
      description: `Word marked this text as hidden (${run.hiddenFormatting}), so it does not show on the page but stays in the file.`,
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  const renderMode = run.renderMode ?? 0;
  if ((renderMode === 3 || renderMode === 7) && hasWords) {
    concealed = true;
    findings.push({
      type: "invisible-render",
      role: "warning",
      severity: "high",
      title: "Text that is not painted",
      description: "This text is stored in the PDF but is not painted on the page.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  const opacity = run.opacity ?? 1;
  if (run.color && opacity <= 0.04 && hasWords) {
    concealed = true;
    findings.push({
      type: "transparent",
      role: "warning",
      severity: "high",
      title: "Transparent text",
      description: "This text is drawn so faintly that it does not show on the page.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  } else if (
    run.color &&
    hasWords &&
    !run.backgroundUnknown &&
    renderMode !== 3 &&
    renderMode !== 7 &&
    opacity > 0.04
  ) {
    const painted = blendOver(run.color, background, opacity);
    if (isNearWhite(painted) && isNearWhite(background)) {
      concealed = true;
      findings.push({
        type: "white-text",
        role: "warning",
        severity: "high",
        title: "White or near-white text",
        description: `These letters are ${formatRgb(painted)} on a ${formatRgb(background)} background, so they disappear on the page. White text on a dark background is not flagged.`,
        text: quote(text),
        location: run.location,
        page: run.page,
      });
    }
  }

  if (run.fontSizePt != null && run.fontSizePt < TINY_FONT_PT && hasWords) {
    concealed = true;
    findings.push({
      type: "tiny-font",
      role: "warning",
      severity: "high",
      title: "Tiny font",
      description: `This text is ${run.fontSizePt.toFixed(2)} pt. Anything smaller than ${TINY_FONT_PT} pt is too small to read on the page.`,
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  if (run.offPage && hasWords) {
    concealed = true;
    findings.push({
      type: "off-page",
      role: "warning",
      severity: "high",
      title: "Text positioned off the page",
      description:
        "This text sits well outside the page, past the space used for headers and print bleed, so it is not visible when the page is read.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  if (run.coverKind === "shape" && hasWords) {
    concealed = true;
    findings.push({
      type: "covered",
      role: "warning",
      severity: "high",
      title: "Text hidden behind a shape or image",
      description: "A shape or image is painted over this text, covering it on the page.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  const invisible = findInvisible(text);
  const bidi = invisible.filter((hit) => hit.kind === "bidi");
  const zeroWidth = invisible.filter((hit) => hit.kind === "zero-width");

  if (bidi.length > 0) {
    findings.push({
      type: "bidi",
      role: "warning",
      severity: "high",
      title: "Bidirectional override characters",
      description:
        "Direction override characters can show one order of letters while the stored text is different. The quote marks each one.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  if (zeroWidth.length > 0) {
    const inside = zeroWidth.some((hit) => hit.insideWord);
    findings.push({
      type: "zero-width",
      role: "warning",
      severity: inside || zeroWidth.length >= 3 ? "high" : "medium",
      title: "Invisible characters",
      description: inside
        ? "Invisible characters sit inside a word. The quote marks each one so you can read the stored text."
        : "Invisible characters are mixed into this text. The quote marks each one so you can read the stored text.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  if ((run.source === "annotation" || run.source === "comment") && hasWords) {
    findings.push({
      type: "comment",
      role: "info",
      severity: "low",
      title: run.source === "annotation" ? "Note stored in the PDF" : "Comment stored in the file",
      description: "This note is stored in the file. It is shown so you can read it, and it does not change the result.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  if (run.source === "metadata" && hasWords) {
    findings.push({
      type: "metadata",
      role: "info",
      severity: "low",
      title: "Text in document details",
      description: "This text is in the file properties, not on the page. It is shown so you can read it, and it does not change the result.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  if (run.source === "alt" && hasWords) {
    findings.push({
      type: "alt-text",
      role: "info",
      severity: "low",
      title: "Image description",
      description: "This description is stored with an image. It is not printed on the page, and it does not change the result.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  if (run.source === "form" && hasWords) {
    findings.push({
      type: "form-field",
      role: "info",
      severity: "low",
      title: "Text stored in a form field",
      description: "This text is stored in a form field. It is shown so you can read it, and it does not change the result.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  if (run.source === "deleted" && hasWords) {
    findings.push({
      type: "tracked-change",
      role: "info",
      severity: "low",
      title: "Deleted text still stored in the file",
      description: "This text was removed with track changes and is still stored in the file. It does not change the result.",
      text: quote(text),
      location: run.location,
      page: run.page,
    });
  }

  return {
    concealed,
    findings: findings.map((finding, index) => makeFinding(finding, index)),
  };
}

/** How a run should be rewritten when building a cleaned file. */
export function planRunCleanup(run: TextRun): { action: "keep" | "drop" | "rewrite"; text: string } {
  const assessment = assessRun(run);
  if (assessment.concealed) return { action: "drop", text: "" };
  const rewritten = stripInvisible(run.text);
  const trimmed = rewritten.trim();
  if (!trimmed) return { action: "drop", text: "" };
  if (rewritten !== run.text) return { action: "rewrite", text: trimmed };
  return { action: "keep", text: run.text };
}

function dedupeFindings(findings: Finding[]): Finding[] {
  const seen = new Set<string>();
  const unique: Finding[] = [];
  for (const finding of findings) {
    const key = `${finding.type}|${finding.location}|${finding.text}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(finding);
  }
  unique.sort((a, b) => {
    if (a.role !== b.role) return a.role === "warning" ? -1 : 1;
    const severity = SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity];
    if (severity !== 0) return severity;
    return a.location.localeCompare(b.location);
  });
  return unique.map((finding, index) => ({ ...finding, id: `${finding.type}-${index + 1}` }));
}

export function warningFindings(findings: Finding[]): Finding[] {
  return findings.filter((finding) => finding.role === "warning");
}

export function decideVerdict(findings: Finding[]): Verdict {
  return warningFindings(findings).length > 0 ? "traps_found" : "clean";
}

function verdictCopy(verdict: Verdict, count: number): { title: string; detail: string } {
  if (verdict === "clean") {
    return {
      title: "No hidden text",
      detail:
        "No hidden text turned up in this scan. Comments and file details, if any, are listed separately and do not change the result.",
    };
  }
  return {
    title: "Hidden text found",
    detail:
      count === 1
        ? "One piece of hidden text was found. The quote below is the full text, so you can read it yourself."
        : `${count} pieces of hidden text were found. Each quote is the full text, so you can read it yourself.`,
  };
}

const TRANSCRIPT_SOURCES = new Set(["body", "header", "footer", "footnote", "endnote", "textbox"]);

function pushSegment(segments: TranscriptSegment[], kind: TranscriptSegment["kind"], text: string) {
  if (!text) return;
  const previous = segments[segments.length - 1];
  if (previous && previous.kind === kind) {
    previous.text += text;
    return;
  }
  segments.push({ text, kind });
}

function segmentsFromRun(run: TextRun, assessment: Assessment): TranscriptSegment[] {
  if (!TRANSCRIPT_SOURCES.has(run.source)) return [];
  const text = run.text;
  if (!text) return [];
  if (assessment.concealed) {
    if (!text.trim() && findInvisible(text).length === 0) return [];
    return [{ text, kind: "hidden" }];
  }
  return [{ text, kind: "plain" }];
}

function joinClean(runs: Array<{ run: TextRun; assessment: Assessment }>): string {
  let clean = "";
  for (const { run, assessment } of runs) {
    if (assessment.concealed) continue;
    if (!TRANSCRIPT_SOURCES.has(run.source)) continue;
    const piece = stripInvisible(run.text).trim();
    if (!piece) continue;
    if (!clean) {
      clean = piece;
      continue;
    }
    const spacer = run.spacerBefore === "\n" || run.blockId == null ? "\n" : run.spacerBefore || " ";
    if (spacer === "\n") {
      clean += `\n${piece}`;
    } else if (clean.endsWith(" ") || clean.endsWith("\n") || piece.startsWith(" ")) {
      clean += piece;
    } else if (spacer === " ") {
      clean += ` ${piece}`;
    } else {
      clean += piece;
    }
  }
  return clean
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function analyzeDocument(doc: ExtractedDocument): ScanResult {
  const assessed = doc.runs.map((run) => ({ run, assessment: assessRun(run) }));
  const findings = dedupeFindings(assessed.flatMap((item) => item.assessment.findings));
  const warnings = warningFindings(findings);
  const verdict = warnings.length > 0 ? "traps_found" : "clean";
  const copy = verdictCopy(verdict, warnings.length);

  const segments: TranscriptSegment[] = [];
  let lastBlock: string | undefined;
  assessed.forEach(({ run, assessment }, index) => {
    const parts = segmentsFromRun(run, assessment);
    if (parts.length === 0) return;
    if (segments.length > 0) {
      const spacer =
        run.spacerBefore ?? (run.blockId && run.blockId === lastBlock ? " " : index === 0 ? "" : "\n");
      if (spacer) pushSegment(segments, "plain", spacer);
    }
    for (const part of parts) pushSegment(segments, part.kind, part.text);
    lastBlock = run.blockId;
  });

  return {
    verdict,
    verdictTitle: copy.title,
    verdictDetail: copy.detail,
    findings,
    cleanText: joinClean(assessed),
    segments,
    fileName: doc.fileName,
    fileType: doc.fileType,
    pageCount: doc.pageCount,
  };
}
