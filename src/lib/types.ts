export type RGB = [number, number, number];

export type Severity = "high" | "medium" | "low";

export type Verdict = "clean" | "suspicious" | "traps_found";

export type FileType = "pdf" | "docx" | "text";

/** Where a span of text lives in the file. */
export type SourceKind =
  | "body"
  | "header"
  | "footer"
  | "comment"
  | "footnote"
  | "endnote"
  | "metadata"
  | "alt"
  | "form"
  | "textbox"
  | "annotation"
  | "deleted";

export type FindingType =
  | "white-text"
  | "tiny-font"
  | "transparent"
  | "invisible-render"
  | "off-page"
  | "covered"
  | "hidden-formatting"
  | "zero-width"
  | "bidi"
  | "comment"
  | "metadata"
  | "alt-text"
  | "form-field"
  | "tracked-change";

/** Warnings change the score. Notes are listed so the text can be read, and they do not. */
export type FindingRole = "warning" | "info";

export type TextRun = {
  text: string;
  source: SourceKind;
  location: string;
  page?: number;
  /** Painted color, channels 0–1. Omitted for plain text. */
  color?: RGB;
  /** Surface behind the text. White when a color is known and no fill is set. */
  background?: RGB;
  /**
   * An image sits behind the text, so the page color is not known.
   * White letters on that image are not treated as hidden.
   */
  backgroundUnknown?: boolean;
  /** Opacity of the painted text, 0–1. */
  opacity?: number;
  fontSizePt?: number;
  /** PDF Tr operator. Modes 3 and 7 paint nothing. */
  renderMode?: number;
  /** Word hidden/vanish formatting, when set. */
  hiddenFormatting?: string;
  offPage?: boolean;
  /** A later shape or image covers this text. */
  coverKind?: "shape";
  /** Joins with neighboring runs on the same line or paragraph. */
  blockId?: string;
  /** Inserted before this run when rebuilding text. */
  spacerBefore?: "" | " " | "\n";
};

export type Finding = {
  id: string;
  type: FindingType;
  role: FindingRole;
  severity: Severity;
  title: string;
  description: string;
  /** Full text from the file, with invisible characters marked. */
  text: string;
  location: string;
  page?: number;
};

export type TranscriptSegment = {
  text: string;
  kind: "plain" | "hidden";
};

export type ScanResult = {
  verdict: Verdict;
  verdictTitle: string;
  verdictDetail: string;
  findings: Finding[];
  /** Visible wording with concealed runs removed and invisible characters stripped. */
  cleanText: string;
  segments: TranscriptSegment[];
  fileName: string;
  fileType: FileType;
  pageCount?: number;
};

export type ExtractedDocument = {
  fileName: string;
  fileType: FileType;
  pageCount?: number;
  runs: TextRun[];
};

export class ScanError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ScanError";
  }
}
