"use client";

import { formatFileSize } from "@/lib/format";

interface DownloadButtonProps {
  blob: Blob;
  filename: string;
}

export function DownloadButton({ blob, filename }: DownloadButtonProps) {
  const url = URL.createObjectURL(blob);

  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
      <div className="mb-3 flex items-center justify-center gap-2 text-emerald-700">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-sm font-semibold">Ready!</span>
        <span className="text-xs text-emerald-600">
          ({formatFileSize(blob.size)})
        </span>
      </div>
      <a
        href={url}
        download={filename}
        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white
          transition-all duration-200 hover:bg-emerald-600 active:scale-[0.98]"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
        </svg>
        Download {filename}
      </a>
    </div>
  );
}
