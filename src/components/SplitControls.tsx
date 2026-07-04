"use client";

import { useState } from "react";

interface SplitControlsProps {
  pageCount: number;
  onSplit: (option: "all" | string) => void;
  isProcessing: boolean;
}

export function SplitControls({
  pageCount,
  onSplit,
  isProcessing,
}: SplitControlsProps) {
  const [mode, setMode] = useState<"all" | "custom">("all");
  const [customRange, setCustomRange] = useState("");

  const handleSplit = () => {
    if (mode === "all") {
      onSplit("all");
    } else {
      const trimmed = customRange.trim();
      if (trimmed) {
        onSplit(trimmed);
      }
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5">
      <h3 className="text-sm font-semibold text-zinc-900 mb-4">
        Split options
      </h3>

      {/* Mode selector */}
      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => setMode("all")}
          className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-150 ${
            mode === "all"
              ? "bg-indigo-100 text-indigo-700 border border-indigo-200"
              : "bg-zinc-100 text-zinc-600 border border-zinc-200 hover:bg-zinc-200"
          }`}
        >
          Each page separately
        </button>
        <button
          type="button"
          onClick={() => setMode("custom")}
          className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-150 ${
            mode === "custom"
              ? "bg-indigo-100 text-indigo-700 border border-indigo-200"
              : "bg-zinc-100 text-zinc-600 border border-zinc-200 hover:bg-zinc-200"
          }`}
        >
          Custom ranges
        </button>
      </div>

      {/* Custom range input */}
      {mode === "custom" && (
        <div className="mb-4">
          <label className="block text-xs font-medium text-zinc-600 mb-1.5">
            Page ranges (e.g. 1-3,5,7-9)
          </label>
          <input
            type="text"
            value={customRange}
            onChange={(e) => setCustomRange(e.target.value)}
            placeholder={`1-${pageCount}`}
            disabled={isProcessing}
            className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm text-zinc-900
              placeholder:text-zinc-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100
              disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <p className="mt-1 text-xs text-zinc-400">
            Each comma-separated group becomes a separate PDF
          </p>
        </div>
      )}

      {/* Split button */}
      <button
        onClick={handleSplit}
        disabled={isProcessing || (mode === "custom" && !customRange.trim())}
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
            Splitting...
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
            Split PDF
          </>
        )}
      </button>
    </div>
  );
}
