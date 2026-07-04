"use client";

import { useState } from "react";
import { LicenseInput } from "./LicenseInput";

interface PaywallProps {
  isOpen: boolean;
  onClose: () => void;
  remaining: number;
}

export function Paywall({ isOpen, onClose, remaining }: PaywallProps) {
  const [showLicenseInput, setShowLicenseInput] = useState(false);

  if (!isOpen) return null;

  if (showLicenseInput) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
        <LicenseInput
          onSuccess={() => {
            setShowLicenseInput(false);
            onClose();
          }}
          onCancel={() => setShowLicenseInput(false)}
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
        {/* Icon */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50">
          <svg
            className="h-7 w-7 text-indigo-500"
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

        <h2 className="text-center text-xl font-bold text-zinc-900">
          {remaining <= 0 ? "You've hit the free limit" : "Almost there!"}
        </h2>

        <p className="mt-2 text-center text-sm text-zinc-600">
          {remaining <= 0
            ? "You've used all 15 free operations for today. Upgrade to unlock unlimited access."
            : `${remaining} free operation${remaining === 1 ? "" : "s"} left today.`}
        </p>

        {/* Pricing card */}
        <div className="mt-6 rounded-xl border-2 border-indigo-500 bg-indigo-50/50 p-5 text-center">
          <p className="text-sm font-medium text-zinc-600">Lifetime Access</p>
          <p className="mt-1 text-4xl font-bold text-zinc-900">
            $9<span className="text-lg text-zinc-500">.99</span>
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            One-time payment. No subscription.
          </p>

          <ul className="mt-4 space-y-2 text-left text-sm text-zinc-600">
            <li className="flex items-center gap-2">
              <span className="text-emerald-500">✓</span> Unlimited PDF operations
            </li>
            <li className="flex items-center gap-2">
              <span className="text-emerald-500">✓</span> Merge, split, compress & convert
            </li>
            <li className="flex items-center gap-2">
              <span className="text-emerald-500">✓</span> Target file size compression
            </li>
            <li className="flex items-center gap-2">
              <span className="text-emerald-500">✓</span> All future features included
            </li>
          </ul>

          {/* PayPal purchase button */}
          <a
            href="https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=18800492787%40163.com&item_name=Fold+Pro+-+Lifetime&amount=9.99&currency_code=USD&no_shipping=1&return=https%3A%2F%2Fzgy518.github.io%2Ffold%2Fthank-you"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0070ba] py-3 text-sm font-semibold text-white hover:bg-[#003087] transition-colors"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797H8.447c-.522 0-.966.38-1.05.895l-1.07 6.782a.641.641 0 0 1-.633.544h-2.126a.641.641 0 0 1-.633-.74l1.14-7.223Z" />
            </svg>
            Buy with PayPal — $9.99
          </a>

          <p className="mt-3 text-center text-xs text-zinc-400">
            Secure payment via PayPal. You&apos;ll get your license key instantly after payment.
          </p>
        </div>

        {/* Already have a key */}
        <button
          onClick={() => setShowLicenseInput(true)}
          className="mt-4 w-full text-center text-sm text-zinc-500 hover:text-indigo-600 transition-colors"
        >
          Already have a license key? Enter it here
        </button>

        {/* Close */}
        <button
          onClick={onClose}
          className="mt-3 w-full text-center text-xs text-zinc-400 hover:text-zinc-600 transition-colors"
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}
