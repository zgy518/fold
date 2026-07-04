import { PDFDocument } from "pdf-lib";

export interface PdfToImageResult {
  blobs: { blob: Blob; name: string }[];
}

export interface ImageToPdfResult {
  blob: Blob;
}

const MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
};

/**
 * Convert each page of a PDF to an image (PNG / JPG / WebP).
 */
export async function pdfToImages(
  file: File,
  format: string,
  quality: number = 0.9,
  scale: number = 2
): Promise<PdfToImageResult> {
  const pdfjsLib = await import("pdfjs-dist");
  pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const totalPages = pdf.numPages;
  const baseName = file.name.replace(/\.pdf$/i, "");
  const mimeType = MIME[format] || "image/png";

  const blobs: { blob: Blob; name: string }[] = [];

  for (let i = 1; i <= totalPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext("2d")!;

    await page.render({ canvasContext: ctx, viewport, canvas }).promise;

    const blob = await new Promise<Blob>((resolve) => {
      canvas.toBlob(
        (b) => resolve(b!),
        mimeType,
        format === "png" ? undefined : quality
      );
    });

    const ext = format === "jpg" ? "jpg" : format;
    blobs.push({
      blob,
      name: `${baseName}-p${String(i).padStart(2, "0")}.${ext}`,
    });
  }

  return { blobs };
}

/**
 * Combine multiple images into a single PDF.
 * Each image gets its own page, sized to fit the image.
 */
export async function imagesToPdf(files: File[]): Promise<ImageToPdfResult> {
  const newDoc = await PDFDocument.create();

  for (const file of files) {
    const arrayBuffer = await file.arrayBuffer();
    const ext = file.name.split(".").pop()?.toLowerCase();
    let image;

    if (ext === "png") {
      image = await newDoc.embedPng(arrayBuffer);
    } else {
      // pdf-lib can embed JPEG; for other formats try JPEG first
      image = await newDoc.embedJpg(arrayBuffer);
    }

    // Use image's natural dimensions at 72 DPI
    const page = newDoc.addPage([image.width, image.height]);
    page.drawImage(image, {
      x: 0,
      y: 0,
      width: image.width,
      height: image.height,
    });
  }

  const pdfBytes = await newDoc.save({ useObjectStreams: true });
  const blob = new Blob([pdfBytes as unknown as BlobPart], {
    type: "application/pdf",
  });

  return { blob };
}
