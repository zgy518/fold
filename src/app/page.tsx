"use client";

import { useState, useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import type {
  ToolTab,
  MergeItem,
  SplitResultItem,
  CompressMode,
  ConvertDirection,
  ImageFormat,
} from "@/types";
import { generateId, isValidPdfType, formatFileSize, reductionPercent } from "@/lib/format";
import { mergePdfs } from "@/lib/merge";
import { splitPdf } from "@/lib/split";
import type { CompressResult } from "@/lib/compress";
import type { CompressTargetResult } from "@/lib/compress-target";
import { Header } from "@/components/Header";
import { ToolTabs } from "@/components/ToolTabs";
import { UploadZone } from "@/components/UploadZone";
import { MergeList } from "@/components/MergeList";
import { DownloadButton } from "@/components/DownloadButton";
import { SplitControls } from "@/components/SplitControls";
import { CompressControls } from "@/components/CompressControls";
import { TargetSizeControls } from "@/components/TargetSizeControls";
import { ConvertControls } from "@/components/ConvertControls";
import { Paywall } from "@/components/Paywall";
import { getRemainingFree, incrementUsage, isFreeLimitReached } from "@/lib/storage";

const PagePreview = dynamic(
  () => import("@/components/PagePreview").then((m) => ({ default: m.PagePreview })),
  { ssr: false }
);

export default function Home() {
  const [activeTab, setActiveTab] = useState<ToolTab>("merge");

  // Read ?tab= query param on mount for deep linking from SEO landing pages
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (tab && ["merge", "split", "compress", "convert"].includes(tab)) {
      setActiveTab(tab as ToolTab);
    }
  }, []);

  // --- Merge state ---
  const [mergeItems, setMergeItems] = useState<MergeItem[]>([]);
  const [isMerging, setIsMerging] = useState(false);
  const [mergeResult, setMergeResult] = useState<Blob | null>(null);
  const [mergeResultName, setMergeResultName] = useState("");

  // --- Split state ---
  const [splitFile, setSplitFile] = useState<File | null>(null);
  const [splitPageCount, setSplitPageCount] = useState(0);
  const [splitSelectedPages, setSplitSelectedPages] = useState<Set<number>>(
    new Set()
  );
  const [isSplitting, setIsSplitting] = useState(false);
  const [splitResults, setSplitResults] = useState<SplitResultItem[]>([]);

  // --- Compress state ---
  const [compressFile, setCompressFile] = useState<File | null>(null);
  const [compressMode, setCompressMode] = useState<CompressMode>("quality");
  const [compressQuality, setCompressQuality] = useState(50);
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressResult, setCompressResult] = useState<CompressResult | null>(
    null
  );
  const [targetResult, setTargetResult] =
    useState<CompressTargetResult | null>(null);

  // --- Convert state ---
  const [convertDirection, setConvertDirection] =
    useState<ConvertDirection>("pdf-to-image");
  const [convertPdfFile, setConvertPdfFile] = useState<File | null>(null);
  const [convertImageFiles, setConvertImageFiles] = useState<File[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [convertImageResults, setConvertImageResults] = useState<
    { blob: Blob; name: string }[]
  >([]);
  const [convertPdfResult, setConvertPdfResult] = useState<Blob | null>(null);

  // --- Paywall state ---
  const [showPaywall, setShowPaywall] = useState(false);
  const [remainingFree, setRemainingFree] = useState(15);

  /** Check usage before an operation. Returns true if allowed. */
  const consumeUsage = useCallback((): boolean => {
    const remaining = getRemainingFree();
    setRemainingFree(remaining);
    if (isFreeLimitReached()) {
      setShowPaywall(true);
      return false;
    }
    incrementUsage();
    setRemainingFree(Math.max(0, remaining - 1));
    return true;
  }, []);

  const handlePaywallClose = useCallback(() => {
    setShowPaywall(false);
    // Refresh remaining count
    setRemainingFree(getRemainingFree());
  }, []);

  const hasFiles =
    mergeItems.length > 0 ||
    splitFile !== null ||
    compressFile !== null ||
    convertPdfFile !== null ||
    convertImageFiles.length > 0;
  const isProcessing =
    isMerging || isSplitting || isCompressing || isConverting;

  // ─── Merge handlers ──────────────────────────────────────────

  const handleMergeFilesSelected = useCallback(
    async (files: File[]) => {
      const validFiles = files.filter(isValidPdfType);
      if (validFiles.length === 0) return;

      const newItems: MergeItem[] = validFiles.map((file, index) => ({
        id: generateId(),
        file,
        name: file.name.replace(/\.pdf$/i, ""),
        pageCount: 0,
        order: mergeItems.length + index,
      }));

      setMergeItems((prev) => [...prev, ...newItems]);
    },
    [mergeItems.length]
  );

  const handleReorder = useCallback((reordered: MergeItem[]) => {
    setMergeItems(reordered);
  }, []);

  const handleRemoveMerge = useCallback((id: string) => {
    setMergeItems((prev) => prev.filter((item) => item.id !== id));
    setMergeResult(null);
  }, []);

  const handleMerge = useCallback(async () => {
    if (mergeItems.length < 2) return;
    if (!consumeUsage()) return;
    setIsMerging(true);
    try {
      const files = mergeItems.map((item) => item.file);
      const merged = await mergePdfs(files);
      const blob = new Blob([merged as unknown as BlobPart], {
        type: "application/pdf",
      });
      setMergeResult(blob);
      setMergeResultName(
        mergeItems.length === 2
          ? `${mergeItems[0].name}-${mergeItems[1].name}-merged.pdf`
          : "merged.pdf"
      );
    } catch (err) {
      console.error("Merge failed:", err);
    } finally {
      setIsMerging(false);
    }
  }, [mergeItems]);

  // ─── Split handlers ──────────────────────────────────────────

  const handleSplitFileSelected = useCallback(
    (files: File[]) => {
      const validFiles = files.filter(isValidPdfType);
      if (validFiles.length === 0) return;
      // Split works with a single file
      setSplitFile(validFiles[0]);
      setSplitSelectedPages(new Set());
      setSplitResults([]);
    },
    []
  );

  const handlePageCountReady = useCallback(
    (count: number) => {
      setSplitPageCount(count);
      // Default: select all pages
      setSplitSelectedPages(new Set(Array.from({ length: count }, (_, i) => i + 1)));
    },
    []
  );

  const handleTogglePage = useCallback(
    (pageNum: number) => {
      setSplitSelectedPages((prev) => {
        const next = new Set(prev);
        if (pageNum === -1) {
          // Deselect all
          next.clear();
        } else if (pageNum === -2) {
          // Select all
          for (let i = 1; i <= splitPageCount; i++) {
            next.add(i);
          }
        } else if (next.has(pageNum)) {
          next.delete(pageNum);
        } else {
          next.add(pageNum);
        }
        return next;
      });
      setSplitResults([]);
    },
    [splitPageCount]
  );

  const handleSplit = useCallback(
    async (option: "all" | string) => {
      if (!splitFile) return;
      if (!consumeUsage()) return;
      setIsSplitting(true);
      try {
        let results: SplitResultItem[];
        if (option === "all") {
          results = await splitPdf(splitFile, "all");
        } else {
          results = await splitPdf(splitFile, option);
        }
        setSplitResults(results);
      } catch (err) {
        console.error("Split failed:", err);
      } finally {
        setIsSplitting(false);
      }
    },
    [splitFile]
  );

  const handleResetSplit = useCallback(() => {
    setSplitFile(null);
    setSplitPageCount(0);
    setSplitSelectedPages(new Set());
    setSplitResults([]);
  }, []);

  // ─── Compress handlers ──────────────────────────────────────

  const handleCompressFileSelected = useCallback(
    (files: File[]) => {
      const validFiles = files.filter(isValidPdfType);
      if (validFiles.length === 0) return;
      setCompressFile(validFiles[0]);
      setCompressResult(null);
    },
    []
  );

  const handleCompress = useCallback(
    async (quality: number) => {
      if (!compressFile) return;
      if (!consumeUsage()) return;
      setIsCompressing(true);
      setCompressQuality(quality);
      setCompressMode("quality");
      setTargetResult(null);
      try {
        const { compressPdf } = await import("@/lib/compress");
        const result = await compressPdf(compressFile, quality);
        setCompressResult(result);
      } catch (err) {
        console.error("Compress failed:", err);
      } finally {
        setIsCompressing(false);
      }
    },
    [compressFile]
  );

  const handleTargetCompress = useCallback(
    async (targetBytes: number) => {
      if (!compressFile) return;
      if (!consumeUsage()) return;
      setIsCompressing(true);
      setCompressMode("target");
      setCompressResult(null);
      try {
        const { compressToTargetSize } = await import(
          "@/lib/compress-target"
        );
        const result = await compressToTargetSize(compressFile, targetBytes);
        setTargetResult(result);
      } catch (err) {
        console.error("Target compress failed:", err);
      } finally {
        setIsCompressing(false);
      }
    },
    [compressFile]
  );

  const handleResetCompress = useCallback(() => {
    setCompressFile(null);
    setCompressResult(null);
    setTargetResult(null);
    setCompressMode("quality");
  }, []);

  // ─── Convert handlers ────────────────────────────────────────

  const handleConvertPdfFileSelected = useCallback(
    (files: File[]) => {
      const validFiles = files.filter(isValidPdfType);
      if (validFiles.length === 0) return;
      setConvertDirection("pdf-to-image");
      setConvertPdfFile(validFiles[0]);
      setConvertImageResults([]);
    },
    []
  );

  const handleConvertImageFilesSelected = useCallback(
    (files: File[]) => {
      const validFiles = files.filter(
        (f) =>
          f.type.startsWith("image/") ||
          /\.(png|jpe?g|webp|bmp|gif)$/i.test(f.name)
      );
      if (validFiles.length === 0) return;
      setConvertDirection("image-to-pdf");
      setConvertImageFiles((prev) => [...prev, ...validFiles]);
      setConvertPdfResult(null);
    },
    []
  );

  const handleConvertPdfToImages = useCallback(
    async (format: ImageFormat, quality: number) => {
      if (!convertPdfFile) return;
      if (!consumeUsage()) return;
      setIsConverting(true);
      try {
        const { pdfToImages } = await import("@/lib/convert");
        const result = await pdfToImages(convertPdfFile, format, quality);
        setConvertImageResults(result.blobs);
      } catch (err) {
        console.error("PDF to images failed:", err);
      } finally {
        setIsConverting(false);
      }
    },
    [convertPdfFile]
  );

  const handleConvertImagesToPdf = useCallback(async () => {
    if (convertImageFiles.length === 0) return;
    if (!consumeUsage()) return;
    setIsConverting(true);
    try {
      const { imagesToPdf } = await import("@/lib/convert");
      const result = await imagesToPdf(convertImageFiles);
      setConvertPdfResult(result.blob);
    } catch (err) {
      console.error("Images to PDF failed:", err);
    } finally {
      setIsConverting(false);
    }
  }, [convertImageFiles]);

  const handleResetConvert = useCallback(() => {
    setConvertPdfFile(null);
    setConvertImageFiles([]);
    setConvertImageResults([]);
    setConvertPdfResult(null);
  }, []);

  const handleRemoveImageFile = useCallback((index: number) => {
    setConvertImageFiles((prev) => prev.filter((_, i) => i !== index));
    setConvertPdfResult(null);
  }, []);

  // ─── Tab switch ──────────────────────────────────────────────

  const handleTabChange = useCallback((tab: ToolTab) => {
    setActiveTab(tab);
  }, []);

  // ─── Render helpers ──────────────────────────────────────────

  const canMerge = mergeItems.length >= 2;
  const isMergeTab = activeTab === "merge";
  const isSplitTab = activeTab === "split";
  const isCompressTab = activeTab === "compress";
  const isConvertTab = activeTab === "convert";

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <Header
        onUpgradeClick={() => setShowPaywall(true)}
        remainingFree={remainingFree}
      />

      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
          {/* Hero */}
          {!hasFiles && (
            <div className="mb-10 text-center">
              <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
                Fold your PDFs
              </h1>
              <p className="mt-3 text-lg text-zinc-500">
                Merge, split, compress, and convert PDFs right in your browser.
                <br />
                Nothing is uploaded — your documents stay private.
              </p>
            </div>
          )}

          {/* Tool tabs */}
          <div className="mb-6">
            <ToolTabs activeTab={activeTab} onTabChange={handleTabChange} />
          </div>

          {/* ─── MERGE TAB ─────────────────────────────────── */}
          {isMergeTab && (
            <>
              {/* Upload zone */}
              <div className="mb-6">
                <UploadZone
                  onFilesSelected={handleMergeFilesSelected}
                  disabled={isProcessing}
                  accept=".pdf,application/pdf"
                  label="Drop PDF files here or click to browse"
                />
              </div>

              {/* Merge list */}
              {mergeItems.length > 0 && (
                <div className="mb-6">
                  <MergeList
                    items={mergeItems}
                    onReorder={handleReorder}
                    onRemove={handleRemoveMerge}
                    disabled={isProcessing}
                  />
                </div>
              )}

              {/* Merge button */}
              {canMerge && !mergeResult && (
                <div className="mb-6 text-center">
                  <button
                    onClick={handleMerge}
                    disabled={isMerging}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white
                      transition-all duration-200 hover:bg-indigo-600 active:scale-[0.98]
                      disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isMerging ? (
                      <>
                        <svg
                          className="h-4 w-4 animate-spin"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        Merging...
                      </>
                    ) : (
                      <>
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-10.5h10.5a2.25 2.25 0 012.25 2.25v1.5a2.25 2.25 0 01-2.25 2.25H6.75a2.25 2.25 0 01-2.25-2.25v-1.5A2.25 2.25 0 016.75 9z"
                          />
                        </svg>
                        Merge {mergeItems.length} PDFs
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Download */}
              {mergeResult && (
                <DownloadButton blob={mergeResult} filename={mergeResultName} />
              )}
            </>
          )}

          {/* ─── SPLIT TAB ─────────────────────────────────── */}
          {isSplitTab && (
            <>
              {/* Upload zone (single file) */}
              {!splitFile && (
                <div className="mb-6">
                  <UploadZone
                    onFilesSelected={handleSplitFileSelected}
                    disabled={isProcessing}
                    accept=".pdf,application/pdf"
                    label="Drop a PDF file here to split"
                  />
                </div>
              )}

              {/* Page preview */}
              {splitFile && (
                <>
                  {/* File info bar */}
                  <div className="mb-4 flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <svg
                        className="h-5 w-5 flex-shrink-0 text-red-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                        />
                      </svg>
                      <span className="text-sm font-medium text-zinc-700 truncate">
                        {splitFile.name}
                      </span>
                      {splitPageCount > 0 && (
                        <span className="text-xs text-zinc-400">
                          ({splitPageCount} pages)
                        </span>
                      )}
                    </div>
                    <button
                      onClick={handleResetSplit}
                      disabled={isProcessing}
                      className="ml-3 flex-shrink-0 text-xs text-zinc-400 hover:text-zinc-600 transition-colors"
                    >
                      Remove
                    </button>
                  </div>

                  {/* No results yet: show preview + controls */}
                  {splitResults.length === 0 && (
                    <>
                      <div className="mb-6">
                        <PagePreview
                          file={splitFile}
                          onPageCountReady={handlePageCountReady}
                          selectedPages={splitSelectedPages}
                          onTogglePage={handleTogglePage}
                          disabled={isProcessing}
                        />
                      </div>

                      {splitPageCount > 0 && (
                        <div className="mb-6">
                          <SplitControls
                            pageCount={splitPageCount}
                            onSplit={handleSplit}
                            isProcessing={isSplitting}
                          />
                        </div>
                      )}
                    </>
                  )}

                  {/* Results */}
                  {splitResults.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-zinc-700">
                          {splitResults.length} file{splitResults.length !== 1 ? "s" : ""} ready
                        </span>
                        <button
                          onClick={handleResetSplit}
                          className="text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                        >
                          Split another PDF
                        </button>
                      </div>

                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                        {splitResults.length === 1 ? (
                          <DownloadButton
                            blob={splitResults[0].blob}
                            filename={splitResults[0].name}
                          />
                        ) : (
                          <SplitDownloadList results={splitResults} />
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* ─── COMPRESS TAB ──────────────────────────────── */}
          {isCompressTab && (
            <>
              {!compressFile && (
                <div className="mb-6">
                  <UploadZone
                    onFilesSelected={handleCompressFileSelected}
                    disabled={isProcessing}
                    accept=".pdf,application/pdf"
                    label="Drop a PDF file here to compress"
                  />
                </div>
              )}

              {compressFile && (
                <>
                  {/* File info bar */}
                  <div className="mb-4 flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <svg
                        className="h-5 w-5 flex-shrink-0 text-red-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                        />
                      </svg>
                      <span className="text-sm font-medium text-zinc-700 truncate">
                        {compressFile.name}
                      </span>
                    </div>
                    <button
                      onClick={handleResetCompress}
                      disabled={isProcessing}
                      className="ml-3 flex-shrink-0 text-xs text-zinc-400 hover:text-zinc-600 transition-colors"
                    >
                      Remove
                    </button>
                  </div>

                  {/* Mode switcher + controls (before result) */}
                  {!compressResult && !targetResult && (
                    <div className="mb-6 space-y-4">
                      {/* Mode toggle */}
                      <div className="flex gap-2">
                        {(["quality", "target"] as CompressMode[]).map(
                          (mode) => (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => {
                                setCompressMode(mode);
                                setCompressQuality(50);
                              }}
                              disabled={isCompressing}
                              className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-150 border ${
                                compressMode === mode
                                  ? "bg-indigo-100 text-indigo-700 border-indigo-200"
                                  : "bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100"
                              }`}
                            >
                              {mode === "quality"
                                ? "Quality"
                                : "Target size"}
                            </button>
                          )
                        )}
                      </div>

                      {compressMode === "quality" ? (
                        <CompressControls
                          originalSize={compressFile.size}
                          onCompress={handleCompress}
                          isProcessing={isCompressing}
                        />
                      ) : (
                        <TargetSizeControls
                          originalSize={compressFile.size}
                          onCompress={handleTargetCompress}
                          isProcessing={isCompressing}
                        />
                      )}
                    </div>
                  )}

                  {/* Result: quality mode */}
                  {compressResult && compressMode === "quality" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-zinc-700">
                          Compression complete
                        </span>
                        <button
                          onClick={handleResetCompress}
                          className="text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                        >
                          Compress another file
                        </button>
                      </div>

                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="rounded-xl bg-white border border-zinc-200 p-3 text-center">
                            <div className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider mb-1">
                              Original
                            </div>
                            <div className="text-lg font-bold text-zinc-700 tabular-nums">
                              {formatFileSize(compressResult.originalSize)}
                            </div>
                          </div>
                          <div className="rounded-xl bg-white border border-emerald-200 p-3 text-center">
                            <div className="text-[10px] font-medium text-emerald-500 uppercase tracking-wider mb-1">
                              Compressed
                            </div>
                            <div className="text-lg font-bold text-emerald-600 tabular-nums">
                              {formatFileSize(compressResult.compressedSize)}
                            </div>
                          </div>
                        </div>

                        <div className="mb-4 flex items-center justify-center">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                            <svg
                              className="h-3.5 w-3.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18"
                              />
                            </svg>
                            {reductionPercent(
                              compressResult.originalSize,
                              compressResult.compressedSize
                            )}
                            % smaller
                          </span>
                        </div>

                        <div className="mb-4 text-center text-xs text-zinc-400">
                          Compressed at {compressQuality}% quality
                        </div>

                        <DownloadButton
                          blob={compressResult.blob}
                          filename={compressFile.name.replace(
                            /\.pdf$/i,
                            "-compressed.pdf"
                          )}
                        />
                      </div>
                    </div>
                  )}

                  {/* Result: target size mode */}
                  {targetResult && compressMode === "target" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-zinc-700">
                          Compression complete
                        </span>
                        <button
                          onClick={handleResetCompress}
                          className="text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                        >
                          Compress another file
                        </button>
                      </div>

                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                        {/* Three-column comparison */}
                        <div className="grid grid-cols-3 gap-3 mb-4">
                          <div className="rounded-xl bg-white border border-zinc-200 p-3 text-center">
                            <div className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider mb-1">
                              Original
                            </div>
                            <div className="text-sm font-bold text-zinc-700 tabular-nums">
                              {formatFileSize(targetResult.originalSize)}
                            </div>
                          </div>
                          <div className="rounded-xl bg-white border border-indigo-200 p-3 text-center">
                            <div className="text-[10px] font-medium text-indigo-400 uppercase tracking-wider mb-1">
                              Target
                            </div>
                            <div className="text-sm font-bold text-indigo-600 tabular-nums">
                              {formatFileSize(targetResult.targetSize)}
                            </div>
                          </div>
                          <div className="rounded-xl bg-white border border-emerald-200 p-3 text-center">
                            <div className="text-[10px] font-medium text-emerald-500 uppercase tracking-wider mb-1">
                              Result
                            </div>
                            <div className="text-sm font-bold text-emerald-600 tabular-nums">
                              {formatFileSize(targetResult.compressedSize)}
                            </div>
                          </div>
                        </div>

                        {/* Status badge */}
                        <div className="mb-4 flex items-center justify-center gap-2">
                          {targetResult.withinTolerance ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                              <svg
                                className="h-3.5 w-3.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              Within 5% of target
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                              Best possible result
                            </span>
                          )}
                        </div>

                        {/* Metadata */}
                        <div className="mb-4 text-center text-xs text-zinc-400 space-x-4">
                          <span>{targetResult.iterations} iteration{targetResult.iterations !== 1 ? "s" : ""}</span>
                          <span>Quality: {targetResult.quality}%</span>
                        </div>

                        <DownloadButton
                          blob={targetResult.blob}
                          filename={compressFile.name.replace(
                            /\.pdf$/i,
                            "-compressed.pdf"
                          )}
                        />
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* ─── CONVERT TAB ──────────────────────────────── */}
          {isConvertTab && (
            <>
              {/* Upload (no files yet) */}
              {!convertPdfFile && convertImageFiles.length === 0 && (
                <div className="mb-6 space-y-4">
                  {/* Direction toggle */}
                  <div className="flex gap-2">
                    {(["pdf-to-image", "image-to-pdf"] as ConvertDirection[]).map(
                      (d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => {
                            setConvertDirection(d);
                            setConvertPdfFile(null);
                            setConvertImageFiles([]);
                            setConvertImageResults([]);
                            setConvertPdfResult(null);
                          }}
                          className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-150 border ${
                            convertDirection === d
                              ? "bg-indigo-100 text-indigo-700 border-indigo-200"
                              : "bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100"
                          }`}
                        >
                          {d === "pdf-to-image" ? "PDF → Images" : "Images → PDF"}
                        </button>
                      )
                    )}
                  </div>

                  {convertDirection === "pdf-to-image" ? (
                    <UploadZone
                      onFilesSelected={handleConvertPdfFileSelected}
                      disabled={isProcessing}
                      accept=".pdf,application/pdf"
                      label="Drop a PDF to convert to images"
                    />
                  ) : (
                    <UploadZone
                      onFilesSelected={handleConvertImageFilesSelected}
                      disabled={isProcessing}
                      accept="image/*"
                      label="Drop images to combine into a PDF"
                      filter={(f) =>
                        f.type.startsWith("image/") ||
                        /\.(png|jpe?g|webp|bmp|gif)$/i.test(f.name)
                      }
                    />
                  )}
                </div>
              )}

              {/* File bar + controls after upload */}
              {(convertPdfFile || convertImageFiles.length > 0) && (
                <>
                  {/* PDF→Image: file bar */}
                  {convertPdfFile && !convertImageResults.length && !convertPdfResult && (
                    <div className="mb-4 flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <svg
                          className="h-5 w-5 flex-shrink-0 text-red-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                          />
                        </svg>
                        <span className="text-sm font-medium text-zinc-700 truncate">
                          {convertPdfFile.name}
                        </span>
                      </div>
                      <button
                        onClick={handleResetConvert}
                        disabled={isProcessing}
                        className="ml-3 flex-shrink-0 text-xs text-zinc-400 hover:text-zinc-600 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  {/* Image→PDF: image list */}
                  {convertImageFiles.length > 0 && !convertPdfResult && (
                    <div className="mb-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-zinc-700">
                          {convertImageFiles.length} image{convertImageFiles.length !== 1 ? "s" : ""}
                        </span>
                        {!isProcessing && (
                          <button
                            onClick={() => setConvertImageFiles([])}
                            className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors"
                          >
                            Clear all
                          </button>
                        )}
                      </div>
                      <div className="max-h-48 overflow-y-auto space-y-1">
                        {convertImageFiles.map((f, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2"
                          >
                            <span className="text-xs text-zinc-400 w-5 tabular-nums">
                              {i + 1}
                            </span>
                            <span className="text-sm text-zinc-700 truncate flex-1">
                              {f.name}
                            </span>
                            {!isProcessing && (
                              <button
                                onClick={() => handleRemoveImageFile(i)}
                                className="text-xs text-zinc-400 hover:text-red-500 transition-colors"
                              >
                                ✕
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Controls (no results yet) */}
                  {!convertImageResults.length && !convertPdfResult && (
                    <div className="mb-6">
                      <ConvertControls
                        direction={convertDirection}
                        onDirectionChange={(d) => {
                          setConvertDirection(d);
                          setConvertPdfFile(null);
                          setConvertImageFiles([]);
                          setConvertImageResults([]);
                          setConvertPdfResult(null);
                        }}
                        onConvertPdfToImages={handleConvertPdfToImages}
                        onConvertImagesToPdf={handleConvertImagesToPdf}
                        isProcessing={isConverting}
                        canConvert={
                          convertDirection === "pdf-to-image"
                            ? convertPdfFile !== null
                            : convertImageFiles.length > 0
                        }
                      />
                    </div>
                  )}

                  {/* Results: PDF→Images */}
                  {convertImageResults.length > 0 && (
                    <ConvertImageResults
                      results={convertImageResults}
                      onReset={handleResetConvert}
                    />
                  )}

                  {/* Results: Images→PDF */}
                  {convertPdfResult && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-zinc-700">
                          PDF ready
                        </span>
                        <button
                          onClick={handleResetConvert}
                          className="text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                        >
                          Convert more
                        </button>
                      </div>
                      <DownloadButton
                        blob={convertPdfResult}
                        filename="images-to-pdf.pdf"
                      />
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* ─── PLACEHOLDER ──────────────────────────────── */}
          {!isMergeTab && !isSplitTab && !isCompressTab && !isConvertTab && !hasFiles && (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center">
              <svg
                className="mx-auto h-10 w-10 text-zinc-300"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
                />
              </svg>
              <p className="mt-4 text-sm font-medium text-zinc-500">
                Convert — coming soon
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                This feature is under development.
              </p>
            </div>
          )}

          {/* Features (only on empty state) */}
          {!hasFiles && (
            <div className="mt-20 grid gap-6 sm:grid-cols-3">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 mx-auto">
                  <svg
                    className="h-5 w-5 text-indigo-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                    />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-zinc-900">
                  100% Private
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  All processing in your browser. Documents never uploaded.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 mx-auto">
                  <svg
                    className="h-5 w-5 text-emerald-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                    />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-zinc-900">
                  No File Limits
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  Process large PDFs with no upload size restrictions. Your
                  device handles it.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 mx-auto">
                  <svg
                    className="h-5 w-5 text-amber-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                    />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-zinc-900">
                  Instant Processing
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  No waiting for uploads or downloads. Everything happens
                  locally, instantly.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-zinc-200 bg-white py-6">
        <div className="mx-auto max-w-6xl px-4 text-center text-xs text-zinc-400 sm:px-6">
          &copy; {new Date().getFullYear()} Fold. All processing happens in your
          browser.
        </div>
      </footer>

      <Paywall
        isOpen={showPaywall}
        onClose={handlePaywallClose}
        remaining={remainingFree}
      />
    </div>
  );
}

/** Internal component for listing multiple split result downloads + ZIP all */
function SplitDownloadList({ results }: { results: SplitResultItem[] }) {
  const [zipping, setZipping] = useState(false);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const handleDownloadAll = useCallback(async () => {
    if (zipBlob) return; // already prepared
    setZipping(true);
    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      for (const r of results) {
        zip.file(r.name, r.blob);
      }
      const zipped = await zip.generateAsync({ type: "blob" });
      setZipBlob(zipped);
    } catch (err) {
      console.error("ZIP failed:", err);
    } finally {
      setZipping(false);
    }
  }, [results, zipBlob]);

  return (
    <div className="space-y-3">
      {/* Individual downloads */}
      <div className="max-h-64 overflow-y-auto space-y-2">
        {results.map((r, i) => {
          const url = URL.createObjectURL(r.blob);
          return (
            <a
              key={i}
              href={url}
              download={r.name}
              className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2
                text-sm text-zinc-700 hover:bg-emerald-50 transition-colors"
            >
              <svg
                className="h-4 w-4 flex-shrink-0 text-emerald-500"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                />
              </svg>
              <span className="truncate flex-1">{r.name}</span>
              <svg
                className="h-4 w-4 flex-shrink-0 text-zinc-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
              </svg>
            </a>
          );
        })}
      </div>

      {/* Download all as ZIP */}
      <div className="pt-3 border-t border-emerald-200">
        {zipBlob ? (
          <DownloadButton blob={zipBlob} filename="split-pages.zip" />
        ) : (
          <button
            onClick={handleDownloadAll}
            disabled={zipping}
            className="w-full rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white
              transition-all duration-200 hover:bg-emerald-600 active:scale-[0.98]
              disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
          >
            {zipping ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Creating ZIP...
              </>
            ) : (
              <>
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                  />
                </svg>
                Download all as ZIP
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

/** List downloadable images from PDF→Image conversion, plus ZIP all */
function ConvertImageResults({
  results,
  onReset,
}: {
  results: { blob: Blob; name: string }[];
  onReset: () => void;
}) {
  const [zipping, setZipping] = useState(false);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const handleDownloadAll = useCallback(async () => {
    if (zipBlob) return;
    setZipping(true);
    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      for (const r of results) {
        zip.file(r.name, r.blob);
      }
      const zipped = await zip.generateAsync({ type: "blob" });
      setZipBlob(zipped);
    } catch (err) {
      console.error("ZIP failed:", err);
    } finally {
      setZipping(false);
    }
  }, [results, zipBlob]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-700">
          {results.length} image{results.length !== 1 ? "s" : ""} ready
        </span>
        <button
          onClick={onReset}
          className="text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
        >
          Convert another file
        </button>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 space-y-3">
        {/* Individual downloads */}
        <div className="max-h-64 overflow-y-auto space-y-2">
          {results.map((r, i) => {
            const url = URL.createObjectURL(r.blob);
            return (
              <a
                key={i}
                href={url}
                download={r.name}
                className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2
                  text-sm text-zinc-700 hover:bg-emerald-50 transition-colors"
              >
                <svg
                  className="h-4 w-4 flex-shrink-0 text-emerald-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z"
                  />
                </svg>
                <span className="truncate flex-1">{r.name}</span>
                <svg
                  className="h-4 w-4 flex-shrink-0 text-zinc-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                  />
                </svg>
              </a>
            );
          })}
        </div>

        {/* Download all as ZIP */}
        <div className="pt-3 border-t border-emerald-200">
          {zipBlob ? (
            <DownloadButton blob={zipBlob} filename="images.zip" />
          ) : (
            <button
              onClick={handleDownloadAll}
              disabled={zipping}
              className="w-full rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white
                transition-all duration-200 hover:bg-emerald-600 active:scale-[0.98]
                disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
            >
              {zipping ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Creating ZIP...
                </>
              ) : (
                <>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                  Download all as ZIP
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
