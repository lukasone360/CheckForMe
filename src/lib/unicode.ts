/**
 * Invisible characters that can hide or reorder text.
 *
 * Ordinary writing is left alone:
 * - soft hyphens (justified line breaking)
 * - zero-width joiners and non-joiners (emoji and several scripts)
 * - left-to-right and right-to-left marks (Hebrew, Arabic, and mixed text)
 *
 * Those marks are common in normal documents and are not warnings.
 */

const ZERO_WIDTH = new Set<number>([
  0x034f, // combining grapheme joiner
  0x180e, // mongolian vowel separator
  0x200b, // zero width space
  0x2060, // word joiner
  0x2061, // function application
  0x2062, // invisible times
  0x2063, // invisible separator
  0x2064, // invisible plus
  0xfeff, // zero width no-break space
]);

/**
 * Direction overrides and embeddings that can show one order while storing another.
 * Isolates (U+2066–U+2069) are left out: word processors insert them in ordinary
 * Hebrew, Arabic, and mixed-language text.
 */
const BIDI_OVERRIDES = new Set<number>([
  0x202a, // LRE
  0x202b, // RLE
  0x202c, // PDF
  0x202d, // LRO
  0x202e, // RLO
  0x206a,
  0x206b,
  0x206c,
  0x206d,
  0x206e,
  0x206f,
]);

const LABELS: Record<number, string> = {
  0x034f: "CGJ",
  0x180e: "MVS",
  0x200b: "ZWSP",
  0x202a: "LRE",
  0x202b: "RLE",
  0x202c: "PDF",
  0x202d: "LRO",
  0x202e: "RLO",
  0x2060: "WJ",
  0x2061: "FA",
  0x2062: "IT",
  0x2063: "IS",
  0x2064: "IP",
  0x2066: "LRI",
  0x2067: "RLI",
  0x2068: "FSI",
  0x2069: "PDI",
  0xfeff: "BOM",
};

export type InvisibleHit = {
  index: number;
  code: number;
  char: string;
  label: string;
  kind: "zero-width" | "bidi";
  insideWord: boolean;
};

function isTagChar(code: number): boolean {
  return code >= 0xe0000 && code <= 0xe007f;
}

export function isZeroWidth(code: number): boolean {
  return ZERO_WIDTH.has(code) || isTagChar(code);
}

export function isBidiOverride(code: number): boolean {
  return BIDI_OVERRIDES.has(code);
}

function isWordChar(code: number): boolean {
  return /\p{L}|\p{N}/u.test(String.fromCodePoint(code));
}

export function findInvisible(text: string): InvisibleHit[] {
  const hits: InvisibleHit[] = [];
  const codes: number[] = [];
  for (const ch of text) codes.push(ch.codePointAt(0) ?? 0);

  let index = 0;
  let unit = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    const kind = isBidiOverride(code) ? "bidi" : isZeroWidth(code) ? "zero-width" : null;
    if (kind) {
      const prev = index > 0 ? codes[index - 1] : 0;
      const next = index + 1 < codes.length ? codes[index + 1] : 0;
      hits.push({
        index: unit,
        code,
        char: ch,
        label: LABELS[code] ?? (isTagChar(code) ? "TAG" : `U+${code.toString(16).toUpperCase()}`),
        kind,
        insideWord: isWordChar(prev) && isWordChar(next),
      });
    }
    unit += ch.length;
    index += 1;
  }
  return hits;
}

export function stripInvisible(text: string): string {
  let out = "";
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (isZeroWidth(code) || isBidiOverride(code)) continue;
    out += ch;
  }
  return out;
}

/** Show invisible characters as readable tokens so a finding can be quoted in full. */
export function visualizeInvisible(text: string): string {
  let out = "";
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (isZeroWidth(code) || isBidiOverride(code)) {
      const label = LABELS[code] ?? (isTagChar(code) ? "TAG" : `U+${code.toString(16).toUpperCase()}`);
      out += `⟦${label}⟧`;
    } else {
      out += ch;
    }
  }
  return out;
}
