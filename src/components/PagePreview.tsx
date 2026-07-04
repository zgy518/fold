"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

interface PagePreviewProps {
  file: File;
  onPageCountReady?: (count: number) => void;
  selectedPages: Set<number>;
  onTogglePage: (pageNum: number) => void;
  disabled?: boolean;
}

export function PagePreview({
  file,
  onPageCountReady,
  selectedPages,
  onTogglePage,
  disabled = false,
}: PagePreviewProps) {
  const [pages, setPages] = useState<{ num: number; dataUrl: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef(false);

  useEffect(() => {
    abortRef.current = false;
    setLoading(true);
    setError(null);
    setPages([]);

    const renderPages = async () => {
      try {
        const arrayBuffer = await file.arrayBuffer();
        if (abortRef.current) return;

        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        if (abortRef.current) return;

        const totalPages = pdf.numPages;
        onPageCountReady?.(totalPages);

        // Render all pages at thumbnail size
        const thumbnails: { num: number; dataUrl: string }[] = [];
        for (let i = 1; i <= totalPages; i++) {
          if (abortRef.current) return;
          const page = await pdf.getPage(i);
          // Scale to ~120px wide
          const viewport = page.getViewport({ scale: 1 });
          const scale = 120 / viewport.width;
          const scaledViewport = page.getViewport({ scale });

          const canvas = document.createElement("canvas");
          canvas.width = scaledViewport.width;
          canvas.height = scaledViewport.height;
          const ctx = canvas.getContext("2d");
          if (!ctx) continue;

          await page
            .render({
              canvasContext: ctx,
              viewport: scaledViewport,
              canvas,
            })
            .promise;
          thumbnails.push({ num: i, dataUrl: canvas.toDataURL() });
        }

        if (!abortRef.current) {
          setPages(thumbnails);
          setLoading(false);
        }
      } catch (err) {
        if (!abortRef.current) {
          setError("Failed to render PDF preview");
          setLoading(false);
        }
      }
    };

    renderPages();

    return () => {
      abortRef.current = true;
    };
  }, [file, onPageCountReady]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <svg
          className="h-6 w-6 animate-spin text-indigo-500"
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
        <span className="ml-3 text-sm text-zinc-500">Loading preview...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-sm text-red-600">{error}</p>
      </div>
    );
  }

  const allSelected = pages.length > 0 && selectedPages.size === pages.length;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-700">
          {pages.length} pages — select pages to extract
        </span>
        <button
          type="button"
          onClick={() => {
            if (allSelected) {
              onTogglePage(-1); // special signal to deselect all
            } else {
              onTogglePage(-2); // special signal to select all
            }
          }}
          disabled={disabled}
          className="text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          {allSelected ? "Deselect all" : "Select all"}
        </button>
      </div>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
        {pages.map((page) => {
          const isSelected = selectedPages.has(page.num);
          return (
            <button
              key={page.num}
              type="button"
              disabled={disabled}
              onClick={() => onTogglePage(page.num)}
              className={`group relative rounded-lg border-2 overflow-hidden transition-all duration-150 ${
                isSelected
                  ? "border-indigo-500 ring-2 ring-indigo-200"
                  : "border-zinc-200 hover:border-zinc-300"
              } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
            >
              <img
                src={page.dataUrl}
                alt={`Page ${page.num}`}
                className="w-full h-auto"
                loading="lazy"
              />
              <div
                className={`absolute bottom-0 left-0 right-0 px-1.5 py-0.5 text-center text-xs font-medium transition-colors ${
                  isSelected
                    ? "bg-indigo-500 text-white"
                    : "bg-zinc-100 text-zinc-600 group-hover:bg-zinc-200"
                }`}
              >
                {page.num}
              </div>
              {isSelected && (
                <div className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500">
                  <svg
                    className="h-3 w-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={3}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
