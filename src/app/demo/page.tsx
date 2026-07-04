import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fold — Privacy-First PDF Toolkit | Product Hunt Demo",
  description:
    "Try Fold — a free, browser-based PDF toolkit that processes files entirely on your device. Merge, split, compress, and convert PDFs with zero uploads.",
};

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      {/* Header */}
      <header className="border-b border-indigo-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <svg className="h-6 w-6 text-indigo-500" viewBox="0 0 24 24" fill="none" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
            <span className="text-lg font-bold text-zinc-900">Fold</span>
          </div>
          <a
            href="/"
            className="rounded-lg bg-indigo-500 px-4 py-1.5 text-sm font-semibold text-white hover:bg-indigo-600 transition-colors"
          >
            Open App →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-32">
        <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-600 mb-4">
          🚀 Now on Product Hunt
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl">
          Your PDFs. Your device.
          <br />
          <span className="text-indigo-500">Zero uploads.</span>
        </h1>
        <p className="mt-6 text-lg text-zinc-500 max-w-2xl mx-auto">
          Fold is a free, privacy-first PDF toolkit that runs entirely in your browser.
          Merge, split, compress, and convert PDFs — nothing ever leaves your computer.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-8 py-3.5 text-base font-semibold text-white
              transition-all duration-200 hover:bg-indigo-600 active:scale-[0.98] shadow-lg shadow-indigo-500/25"
          >
            Try Fold Now — Free
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Tools grid */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              title: "Merge PDFs",
              desc: "Combine multiple PDFs. Drag, reorder, and download in seconds.",
              icon: (
                <svg className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-10.5h10.5a2.25 2.25 0 012.25 2.25v1.5a2.25 2.25 0 01-2.25 2.25H6.75a2.25 2.25 0 01-2.25-2.25v-1.5A2.25 2.25 0 016.75 9z" />
                </svg>
              ),
            },
            {
              title: "Split PDFs",
              desc: "Extract pages with visual preview. Custom ranges or one-click per-page split.",
              icon: (
                <svg className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              ),
            },
            {
              title: "Compress PDFs",
              desc: "Quality slider or exact target size — Fold's binary search hits within 5%.",
              icon: (
                <svg className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
                </svg>
              ),
            },
            {
              title: "Convert",
              desc: "PDF ↔ Images. PNG, JPG, WebP. Convert in either direction, locally.",
              icon: (
                <svg className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z" />
                </svg>
              ),
            },
          ].map((tool) => (
            <div key={tool.title} className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
                {tool.icon}
              </div>
              <h3 className="text-base font-semibold text-zinc-900">{tool.title}</h3>
              <p className="mt-1 text-sm text-zinc-500">{tool.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* USP section */}
      <section className="border-t border-zinc-200 bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-zinc-900 text-center">Why Fold?</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3 text-center">
            <div>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50">
                <svg className="h-6 w-6 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-zinc-900">100% Private</h3>
              <p className="mt-1 text-xs text-zinc-500">Everything runs in your browser. Zero server uploads. Ever.</p>
            </div>
            <div>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50">
                <svg className="h-6 w-6 text-amber-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-zinc-900">Instant</h3>
              <p className="mt-1 text-xs text-zinc-500">No upload/download wait. Local processing is faster.</p>
            </div>
            <div>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50">
                <svg className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-zinc-900">Free or $9.99 lifetime</h3>
              <p className="mt-1 text-xs text-zinc-500">15 free operations daily. One-time payment for unlimited.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-b from-indigo-500 to-indigo-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-white">Try Fold today</h2>
          <p className="mt-2 text-indigo-100">Free. Private. No signup required.</p>
          <a
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-600
              transition-all duration-200 hover:bg-indigo-50 active:scale-[0.98] shadow-lg"
          >
            Open Fold
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white py-6">
        <div className="mx-auto max-w-4xl px-4 text-center text-xs text-zinc-400 sm:px-6">
          &copy; {new Date().getFullYear()} Fold. Built by <a href="https://github.com/zgy518" className="text-indigo-500 hover:text-indigo-600">@zgy518</a>. All processing happens in your browser.
        </div>
      </footer>
    </div>
  );
}
