"use client";

import { useState, useRef, useCallback, type DragEvent } from "react";
import type { MergeItem } from "@/types";

interface MergeListProps {
  items: MergeItem[];
  onReorder: (items: MergeItem[]) => void;
  onRemove: (id: string) => void;
  disabled?: boolean;
}

export function MergeList({ items, onReorder, onRemove, disabled = false }: MergeListProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = useCallback((index: number) => {
    setDragIndex(index);
  }, []);

  const handleDragOver = useCallback((e: DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOverIndex(null);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent, dropIndex: number) => {
      e.preventDefault();
      if (dragIndex === null || dragIndex === dropIndex) {
        setDragIndex(null);
        setDragOverIndex(null);
        return;
      }

      const reordered = [...items];
      const [moved] = reordered.splice(dragIndex, 1);
      reordered.splice(dropIndex, 0, moved);
      onReorder(reordered);
      setDragIndex(null);
      setDragOverIndex(null);
    },
    [dragIndex, items, onReorder]
  );

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-zinc-600">
        {items.length} file{items.length !== 1 ? "s" : ""} selected — drag to reorder
      </p>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div
            key={item.id}
            draggable={!disabled}
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, index)}
            className={`flex items-center gap-3 rounded-xl border bg-white p-3 transition-all duration-150 ${
              dragOverIndex === index
                ? "border-indigo-400 shadow-md scale-[1.02]"
                : dragIndex === index
                  ? "border-zinc-300 opacity-50"
                  : "border-zinc-200"
            } ${disabled ? "cursor-default" : "cursor-grab active:cursor-grabbing"}`}
          >
            {/* Drag handle */}
            <div className="text-zinc-300">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 6h2v2H8V6zm6 0h2v2h-2V6zM8 11h2v2H8v-2zm6 0h2v2h-2v-2zm-6 5h2v2H8v-2zm6 0h2v2h-2v-2z" />
              </svg>
            </div>

            {/* Order number */}
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-600">
              {index + 1}
            </span>

            {/* File info */}
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-zinc-900">{item.name}</p>
              <p className="text-xs text-zinc-400">PDF</p>
            </div>

            {/* Remove button */}
            <button
              onClick={() => onRemove(item.id)}
              disabled={disabled}
              className="shrink-0 rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-500 transition-colors disabled:opacity-50"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
