export type ToolTab = "merge" | "split" | "compress" | "convert";

export type CompressMode = "quality" | "target";

export type ConvertDirection = "pdf-to-image" | "image-to-pdf";

export type ImageFormat = "png" | "jpg" | "webp";

export interface PdfFile {
  id: string;
  file: File;
  name: string;
  pageCount: number;
  status: "idle" | "processing" | "done" | "error";
  error?: string;
}

export interface MergeItem {
  id: string;
  file: File;
  name: string;
  pageCount: number;
  order: number;
}

export interface PdfResult {
  blob: Blob;
  originalSize: number;
  compressedSize: number;
  quality?: number;
}

export interface PagePreviewData {
  pageNumber: number;
  dataUrl: string;
}

export interface SplitItem {
  id: string;
  file: File;
  name: string;
  pageCount: number;
  selectedPages: Set<number>;
}

export interface SplitResultItem {
  blob: Blob;
  name: string;
}
