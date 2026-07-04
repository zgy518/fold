"use client";

import { useState } from "react";
import type { ConvertDirection, ImageFormat } from "@/types";

interface ConvertControlsProps {
  direction: ConvertDirection;
  onDirectionChange: (d: ConvertDirection) => void;
  onConvertPdfToImages: (format: ImageFormat, quality: number) => void;
  onConvertImagesToPdf: () => void;
  isProcessing: boolean;
  canConvert: boolean; // whether there are files to convert
}

const FORMATS: { value: ImageFormat; label: string; ext: string }[] = [
  { value: "png", label: "PNG", ext: ".png" },
  { value: "jpg", label: "JPG", ext: ".jpg" },
  { value: "webp", label: "WebP", ext: ".webp" },
];

export function ConvertControls({
  direction,
  onDirectionChange,
  onConvertPdfToImages,
  onConvertImagesToPdf,
  isProcessing,
  canConvert,
}: ConvertControlsProps) {
  const [format, setFormat] = useState<ImageFormat>("png");
  const [quality, setQuality] = useState(80);

  const handleConvert = () => {
    if (direction === "pdf-to-image") {
      onConvertPdfToImages(format, quality / 100);
    } else {
      onConvertImagesToPdf();
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-5">
      {/* Direction toggle */}
      <div className="flex gap-2">
        {(["pdf-to-image", "image-to-pdf"] as ConvertDirection[]).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => onDirectionChange(d)}
            disabled={isProcessing}
            className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-150 border ${
              direction === d
                ? "bg-indigo-100 text-indigo-700 border-indigo-200"
                : "bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100"
            }`}
          >
            {d === "pdf-to-image" ? "PDF → Images" : "Images → PDF"}
          </button>
        ))}
      </div>

      {/* Settings for PDF → Images */}
      {direction === "pdf-to-image" && (
        <>
          {/* Format selector */}
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-2">
              Output format
            </label>
            <div className="flex gap-2">
              {FORMATS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFormat(f.value)}
                  disabled={isProcessing}
                  className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-150 border ${
                    format === f.value
                      ? "bg-indigo-100 text-indigo-700 border-indigo-200"
                      : "bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quality slider (hidden for PNG) */}
          {format !== "png" && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-zinc-600">
                  Quality
                </label>
                <span className="text-sm font-semibold text-indigo-600 tabular-nums">
                  {quality}%
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                disabled={isProcessing}
                className="w-full h-2 bg-zinc-200 rounded-full appearance-none cursor-pointer
                  accent-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <div className="flex justify-between mt-1">
                <span className="text-[10px] text-zinc-400">Smaller file</span>
                <span className="text-[10px] text-zinc-400">Better quality</span>
              </div>
            </div>
          )}

          {format === "png" && (
            <p className="text-xs text-zinc-400 bg-zinc-50 rounded-xl px-3 py-2">
              PNG is lossless — no quality adjustment needed. Best for text and
              graphics.
            </p>
          )}
        </>
      )}

      {/* Help text for Images → PDF */}
      {direction === "image-to-pdf" && (
        <p className="text-xs text-zinc-400 bg-zinc-50 rounded-xl px-3 py-2">
          Each image will become a full page in the PDF, sized to fit the image
          dimensions.
        </p>
      )}

      {/* Convert button */}
      <button
        onClick={handleConvert}
        disabled={isProcessing || !canConvert}
        className="w-full rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white
          transition-all duration-200 hover:bg-indigo-600 active:scale-[0.98]
          disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
      >
        {isProcessing ? (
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
            Converting...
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
                d="M7.5 7.5h-.75A2.25 2.25 0 004.5 9.75v7.5a2.25 2.25 0 002.25 2.25h7.5a2.25 2.25 0 002.25-2.25v-7.5a2.25 2.25 0 00-2.25-2.25h-.75m-6 3.75l3-3m0 0l3 3m-3-3v11.25"
              />
            </svg>
            Convert
          </>
        )}
      </button>
    </div>
  );
}
