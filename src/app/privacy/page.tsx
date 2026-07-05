import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Fold PDF Tools",
  description: "Fold processes all your PDF files entirely in your browser. Nothing is ever uploaded to any server.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
        <Link href="/" className="mb-8 inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Fold
        </a>

        <h1 className="text-3xl font-bold text-zinc-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-zinc-500">Last updated: July 4, 2026</p>

        <div className="mt-8 space-y-6 text-sm text-zinc-700">
          <section>
            <h2 className="text-lg font-semibold text-zinc-900">100% Local Processing</h2>
            <p className="mt-2">
              All PDF processing — merging, splitting, compressing, converting — happens entirely within your web browser.
              Your files are <strong>never uploaded</strong> to any server. You can verify this by opening your browser&apos;s
              Developer Tools (Network tab) while using Fold — you will see no file upload requests.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">No Data Collection</h2>
            <p className="mt-2">
              We do not collect, store, or process any personal data. We do not use cookies for tracking purposes.
              We do not require account registration. Your documents remain exclusively on your device.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">Analytics</h2>
            <p className="mt-2">
              We use Google Analytics to understand anonymous, aggregated usage patterns (e.g., which tools are most popular).
              No document content or personal information is ever sent to analytics services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">License Keys</h2>
            <p className="mt-2">
              If you purchase a license key, the key is stored locally in your browser&apos;s localStorage.
              It is never sent to any server. Payment processing is handled by PayPal.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900">Contact</h2>
            <p className="mt-2">
              For questions about this privacy policy, contact:{" "}
              <a href="mailto:18800492787@163.com" className="text-indigo-600 hover:text-indigo-700">
                18800492787@163.com
              </Link>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
