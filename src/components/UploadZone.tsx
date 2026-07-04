"use client";

import { useState, useRef, useCallback, type DragEvent } from "react";
import { isValidPdfType } from "@/lib/format";

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
  accept?: string;
  label?: string;
  filter?: (file: File) => boolean;
}

export function UploadZone({
  onFilesSelected,
  disabled = false,
  accept = ".pdf,application/pdf",
  label = "Drop PDF files here or click to browse",
  filter = isValidPdfType,
}: UploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFiles = useCallback(
    (files: FileList | File[]) => {
      const fileArray = Array.from(files).filter(filter);
      if (fileArray.length > 0) {
        onFilesSelected(fileArray);
      }
    },
    [onFilesSelected]
  );

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      if (!disabled) {
        processFiles(e.dataTransfer.files);
      }
    },
    [disabled, processFiles]
  );

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files);
      e.target.value = "";
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-150 ${
        isDragOver
          ? "border-indigo-400 bg-indigo-50/50"
          : disabled
            ? "border-zinc-200 bg-zinc-50 cursor-not-allowed opacity-50"
            : "border-zinc-300 bg-white hover:border-indigo-400 hover:bg-zinc-50"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple
        onChange={handleChange}
        disabled={disabled}
        className="hidden"
      />
      <div className="flex flex-col items-center gap-2">
        <svg
          className={`h-8 w-8 ${isDragOver ? "text-indigo-500" : "text-zinc-400"}`}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
          />
        </svg>
        <p className="text-sm font-medium text-zinc-600">{label}</p>
        <p className="text-xs text-zinc-400">PDF files only</p>
      </div>
    </div>
  );
}
