"use client";

import Link from "next/link";
import { hasValidLicense } from "@/lib/storage";

interface HeaderProps {
  onUpgradeClick?: () => void;
  remainingFree: number;
}

export function Header({ onUpgradeClick, remainingFree }: HeaderProps) {
  const licensed = hasValidLicense();

  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <svg className="h-6 w-6 text-indigo-500" viewBox="0 0 24 24" fill="none" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
          <span className="text-lg font-bold text-zinc-900">Fold</span>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          {licensed ? (
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              Pro
            </span>
          ) : (
            <span className="text-xs text-zinc-400">
              {remainingFree} free left today
            </span>
          )}
          <Link
            href="/privacy"
            className="text-zinc-500 transition-colors hover:text-zinc-700"
          >
            Privacy
          </Link>
          {onUpgradeClick && !licensed && (
            <button
              onClick={onUpgradeClick}
              className="rounded-lg bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-indigo-600 active:scale-[0.98]"
            >
              Upgrade
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
