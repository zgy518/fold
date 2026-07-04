"use client";

import { useState } from "react";
import { formatFileSize } from "@/lib/format";

interface CompressControlsProps {
  originalSize: number;
  onCompress: (quality: number) => void;
  isProcessing: boolean;
}

const PRESETS = [
  { label: "Maximum", value: 20, desc: "Smallest file" },
  { label: "Balanced", value: 50, desc: "Good trade-off" },
  { label: "High", value: 80, desc: "Best quality" },
];

export function CompressControls({
  originalSize,
  onCompress,
  isProcessing,
}: CompressControlsProps) {
  const [quality, setQuality] = useState(50);
  const [scale, setScale] = useState(2);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-5">
      <h3 className="text-sm font-semibold text-zinc-900">
        Compression settings
      </h3>

      {/* Quality slider */}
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
          <span className="text-[10px] text-zinc-400">Maximum compression</span>
          <span className="text-[10px] text-zinc-400">Best quality</span>
        </div>
      </div>

      {/* Presets */}
      <div className="flex gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => setQuality(p.value)}
            disabled={isProcessing}
            className={`flex-1 rounded-xl px-3 py-2 text-center transition-all duration-150 border ${
              quality === p.value
                ? "bg-indigo-100 text-indigo-700 border-indigo-200"
                : "bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <div className="text-xs font-semibold">{p.label}</div>
            <div className="text-[10px] opacity-70">{p.desc}</div>
          </button>
        ))}
      </div>

      {/* Render scale (advanced) */}
      <details className="group">
        <summary className="text-xs text-zinc-400 cursor-pointer hover:text-zinc-500 select-none">
          Advanced settings
        </summary>
        <div className="mt-3 p-3 rounded-xl bg-zinc-50 border border-zinc-200">
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium text-zinc-600">
              Render resolution
            </label>
            <span className="text-xs text-zinc-500">{scale}x</span>
          </div>
          <input
            type="range"
            min={1}
            max={3}
            step={0.5}
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            disabled={isProcessing}
            className="w-full h-1.5 bg-zinc-200 rounded-full appearance-none cursor-pointer
              accent-indigo-500 disabled:opacity-50"
          />
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-zinc-400">Smaller file</span>
            <span className="text-[10px] text-zinc-400">Sharper output</span>
          </div>
        </div>
      </details>

      {/* Original size hint */}
      <div className="flex items-center justify-between text-xs text-zinc-500 bg-zinc-50 rounded-xl px-3 py-2">
        <span>Original size</span>
        <span className="font-medium text-zinc-700 tabular-nums">
          {formatFileSize(originalSize)}
        </span>
      </div>

      {/* Compress button */}
      <button
        onClick={() => onCompress(quality)}
        disabled={isProcessing}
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
            Compress PDF
          </>
        )}
      </button>
    </div>
  );
}
