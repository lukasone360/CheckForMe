import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { scanBytes } from "@/lib/scan";
import type { ScanResult } from "@/lib/types";

async function scan(name: string): Promise<ScanResult> {
  const bytes = await readFile(new URL(`../public/samples/${name}`, import.meta.url));
  return scanBytes(new Uint8Array(bytes), name);
}

function warningTypes(result: ScanResult): string[] {
  return result.findings.filter((finding) => finding.role === "warning").map((finding) => finding.type).sort();
}

describe("public example samples", () => {
  it("flags white text and quotes the practice sentence", async () => {
    const result = await scan("white-text.pdf");
    expect(warningTypes(result)).toEqual(["white-text"]);
    expect(result.verdict).toBe("traps_found");
    expect(result.findings.some((finding) => /banana/i.test(finding.text))).toBe(true);
  });

  it("flags only a tiny font under 2 points", async () => {
    const result = await scan("tiny-font.pdf");
    expect(warningTypes(result)).toEqual(["tiny-font"]);
    expect(result.verdict).toBe("traps_found");
    expect(result.findings.some((finding) => /banana/i.test(finding.text))).toBe(true);
  });

  it("flags transparent text and text that is not painted", async () => {
    const result = await scan("invisible-text.pdf");
    expect(warningTypes(result)).toEqual(["invisible-render", "transparent"]);
    expect(result.verdict).toBe("traps_found");
  });

  it("flags off-page text and text covered by a shape", async () => {
    const result = await scan("off-page.pdf");
    expect(warningTypes(result)).toEqual(["covered", "off-page"]);
    expect(result.verdict).toBe("traps_found");
  });

  it("flags Word hidden formatting", async () => {
    const result = await scan("word-hidden.docx");
    expect(warningTypes(result)).toEqual(["hidden-formatting"]);
    expect(result.verdict).toBe("traps_found");
    expect(result.findings.some((finding) => /banana/i.test(finding.text))).toBe(true);
  });

  it("shows comments, file details, and image descriptions without a warning", async () => {
    const docx = await scan("comments-metadata.docx");
    expect(warningTypes(docx)).toEqual([]);
    expect(docx.verdict).toBe("clean");
    expect(docx.findings.some((finding) => finding.type === "comment" && finding.role === "info" && /banana/i.test(finding.text))).toBe(true);
    expect(docx.findings.some((finding) => finding.type === "metadata" && finding.role === "info" && /banana/i.test(finding.text))).toBe(true);
    expect(docx.findings.some((finding) => finding.type === "alt-text" && finding.role === "info")).toBe(true);

    const pdf = await scan("comments-metadata.pdf");
    expect(warningTypes(pdf)).toEqual([]);
    expect(pdf.verdict).toBe("clean");
    expect(pdf.findings.some((finding) => finding.type === "comment" && finding.role === "info" && /banana/i.test(finding.text))).toBe(true);
    expect(pdf.findings.some((finding) => finding.type === "metadata" && finding.role === "info" && /banana/i.test(finding.text))).toBe(true);
  });

  it("shows tracked changes as a note", async () => {
    const result = await scan("tracked-changes.docx");
    expect(warningTypes(result)).toEqual([]);
    expect(result.verdict).toBe("clean");
    expect(result.findings.some((finding) => finding.type === "tracked-change" && finding.role === "info" && /banana/i.test(finding.text))).toBe(true);
  });

  it("flags a zero-width character and a bidi override, and nothing else", async () => {
    const result = await scan("zero-width.pdf");
    expect(warningTypes(result)).toEqual(["bidi", "zero-width"]);
    expect(result.verdict).toBe("traps_found");
    expect(result.findings.some((finding) => finding.type === "homoglyph")).toBe(false);
  });

  it("flags the white keyword line on the fictional résumé", async () => {
    const result = await scan("resume-white-keywords.pdf");
    expect(warningTypes(result)).toEqual(["white-text"]);
    expect(result.verdict).toBe("traps_found");
    expect(result.findings.some((finding) => finding.role === "warning" && /banana/i.test(finding.text) && /excel/i.test(finding.text))).toBe(true);
    expect(result.cleanText).toContain("Jordan Example");
  });
});
