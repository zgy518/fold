import { PDFDocument } from "pdf-lib";

/**
 * Parse a page range string like "1-3,5,7-9" into an array of 1-indexed page numbers.
 * Returns null if the input is invalid.
 */
export function parsePageRanges(
  input: string,
  totalPages: number
): number[] | null {
  const trimmed = input.replace(/\s/g, "");
  if (!trimmed) return null;

  const pages = new Set<number>();
  const parts = trimmed.split(",");

  for (const part of parts) {
    if (part.includes("-")) {
      const [startStr, endStr] = part.split("-");
      const start = parseInt(startStr, 10);
      const end = parseInt(endStr, 10);
      if (isNaN(start) || isNaN(end) || start < 1 || end > totalPages || start > end) {
        return null;
      }
      for (let i = start; i <= end; i++) {
        pages.add(i);
      }
    } else {
      const n = parseInt(part, 10);
      if (isNaN(n) || n < 1 || n > totalPages) {
        return null;
      }
      pages.add(n);
    }
  }

  if (pages.size === 0) return null;
  return Array.from(pages).sort((a, b) => a - b);
}

export interface SplitResult {
  blob: Blob;
  name: string;
}

/**
 * Split a PDF by page ranges.
 * Each page range ("1-3" or "5") becomes its own output PDF.
 * If ranges is "all", every page becomes a separate PDF.
 */
export async function splitPdf(
  file: File,
  option: "all" | string
): Promise<SplitResult[]> {
  const arrayBuffer = await file.arrayBuffer();
  const sourceDoc = await PDFDocument.load(arrayBuffer, {
    ignoreEncryption: true,
  });
  const totalPages = sourceDoc.getPageCount();
  const baseName = file.name.replace(/\.pdf$/i, "");

  if (totalPages === 0) return [];

  let ranges: number[][];

  if (option === "all") {
    // Each page as its own PDF
    ranges = Array.from({ length: totalPages }, (_, i) => [i]);
  } else {
    const parsed = parsePageRanges(option, totalPages);
    if (!parsed) {
      throw new Error(`Invalid page range: "${option}"`);
    }
    // Each comma-separated group is one output PDF
    const groups = option.replace(/\s/g, "").split(",");
    ranges = [];
    for (const group of groups) {
      const pages = parsePageRanges(group, totalPages);
      if (pages) ranges.push(pages);
    }
  }

  const results: SplitResult[] = [];

  for (const pages of ranges) {
    const newDoc = await PDFDocument.create();
    // pages are 1-indexed from parsePageRanges, convert to 0-indexed
    const zeroIndexed = pages.map((p) => p - 1);
    const copied = await newDoc.copyPages(sourceDoc, zeroIndexed);
    for (const page of copied) {
      newDoc.addPage(page);
    }

    const pdfBytes = await newDoc.save();
    const label =
      pages.length === 1
        ? `p${pages[0]}`
        : `p${pages[0]}-${pages[pages.length - 1]}`;
    const blob = new Blob([pdfBytes as unknown as BlobPart], {
      type: "application/pdf",
    });
    results.push({
      blob,
      name: `${baseName}-${label}.pdf`,
    });
  }

  return results;
}
