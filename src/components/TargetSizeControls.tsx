"use client";

import { useState } from "react";
import { formatFileSize } from "@/lib/format";

interface TargetSizeControlsProps {
  originalSize: number;
  onCompress: (targetBytes: number) => void;
  isProcessing: boolean;
}

const PRESETS_KB = [100, 200, 500, 1024];

export function TargetSizeControls({
  originalSize,
  onCompress,
  isProcessing,
}: TargetSizeControlsProps) {
  const [value, setValue] = useState("500");
  const [unit, setUnit] = useState<"KB" | "MB">("KB");

  const targetBytes =
    unit === "KB"
      ? Math.round(parseFloat(value) * 1024) || 0
      : Math.round(parseFloat(value) * 1024 * 1024) || 0;

  const canCompress = targetBytes > 0;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-5">
      <h3 className="text-sm font-semibold text-zinc-900">
        Target file size
      </h3>

      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS_KB.map((kb) => (
          <button
            key={kb}
            type="button"
            onClick={() => {
              setValue(String(kb));
              setUnit("KB");
            }}
            disabled={isProcessing}
            className={`rounded-xl px-3 py-1.5 text-sm font-medium transition-all duration-150 border ${
              value === String(kb) && unit === "KB"
                ? "bg-indigo-100 text-indigo-700 border-indigo-200"
                : "bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {kb >= 1024 ? "1 MB" : `${kb} KB`}
          </button>
        ))}
      </div>

      {/* Custom input */}
      <div>
        <label className="block text-xs font-medium text-zinc-600 mb-1.5">
          Custom size
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            min={1}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={isProcessing}
            placeholder="500"
            className="flex-1 rounded-xl border border-zinc-300 px-3 py-2 text-sm text-zinc-900
              placeholder:text-zinc-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100
              disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <div className="flex rounded-xl border border-zinc-300 overflow-hidden">
            {(["KB", "MB"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                disabled={isProcessing}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  unit === u
                    ? "bg-indigo-500 text-white"
                    : "bg-white text-zinc-600 hover:bg-zinc-50"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
        {targetBytes > 0 && (
          <p className="mt-1 text-xs text-zinc-400">
            = {formatFileSize(targetBytes)}
          </p>
        )}
      </div>

      {/* Size hint */}
      <div className="flex items-center justify-between text-xs text-zinc-500 bg-zinc-50 rounded-xl px-3 py-2">
        <span>Original size</span>
        <span className="font-medium text-zinc-700 tabular-nums">
          {formatFileSize(originalSize)}
        </span>
      </div>

      {/* Health check: if target is larger than original, warn */}
      {targetBytes >= originalSize && targetBytes > 0 && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-700">
          Target is larger than the original file. No compression needed.
        </div>
      )}

      <button
        onClick={() => canCompress && onCompress(targetBytes)}
        disabled={isProcessing || !canCompress}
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
            Compressing...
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
                d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m6 4.125l2.25 2.25m0 0l2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
              />
            </svg>
            Compress to target
          </>
        )}
      </button>
    </div>
  );
}
