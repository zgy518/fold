import { PDFDocument } from "pdf-lib";

export interface CompressResult {
  blob: Blob;
  originalSize: number;
  compressedSize: number;
}

/**
 * Compress a PDF by rasterizing each page and re-encoding as JPEG.
 *
 * @param file      — Source PDF file
 * @param quality   — 10–100, maps to JPEG quality 0.1–1.0
 * @param scale     — Render scale (default 2 = 144 DPI equivalent)
 */
export async function compressPdf(
  file: File,
  quality: number,
  scale: number = 2
): Promise<CompressResult> {
  const originalSize = file.size;

  // Lazy-load pdfjs-dist so the SSR build never touches it
  const pdfjsLib = await import("pdfjs-dist");
  pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const totalPages = pdf.numPages;

  const jpegQuality = quality / 100;

  const newDoc = await PDFDocument.create();

  for (let i = 1; i <= totalPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext("2d")!;

    await page
      .render({ canvasContext: ctx, viewport: viewport, canvas })
      .promise;

    // Convert canvas to JPEG with target quality
    const jpegBlob = await new Promise<Blob>((resolve) => {
      canvas.toBlob((b) => resolve(b!), "image/jpeg", jpegQuality);
    });

    const jpegBytes = await jpegBlob.arrayBuffer();
    const embeddedImage = await newDoc.embedJpg(jpegBytes);

    const newPage = newDoc.addPage([viewport.width, viewport.height]);
    newPage.drawImage(embeddedImage, {
      x: 0,
      y: 0,
      width: viewport.width,
      height: viewport.height,
    });
  }

  const pdfBytes = await newDoc.save({ useObjectStreams: true });
  const blob = new Blob([pdfBytes as unknown as BlobPart], {
    type: "application/pdf",
  });

  return {
    blob,
    originalSize,
    compressedSize: blob.size,
  };
}
