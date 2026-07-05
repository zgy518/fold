import Link from "next/link";
import type { ToolLandingConfig } from "@/lib/tool-landing-data";

interface ToolLandingPageProps {
  config: ToolLandingConfig;
}

export function ToolLandingPage({ config }: ToolLandingPageProps) {
  const appUrl = `/?tab=${config.slug}`;

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <svg className="h-6 w-6 text-indigo-500" viewBox="0 0 24 24" fill="none" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
            <span className="text-lg font-bold text-zinc-900">Fold</span>
          </Link>
          <Link href="/privacy" className="text-sm text-zinc-500 hover:text-zinc-700 transition-colors">
            Privacy
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white border-b border-zinc-200">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:py-20 text-center sm:px-6">
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 mb-4">
            {config.hero.badge}
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
            {config.hero.heading}
          </h1>
          <p className="mt-4 text-lg text-zinc-500 max-w-xl mx-auto">
            {config.hero.subheading}
          </p>
          <Link
            href={appUrl}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white
              transition-all duration-200 hover:bg-indigo-600 active:scale-[0.98]"
          >
            Try it now — free
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-zinc-900 text-center">How it works</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {config.howItWorks.map((step, i) => (
            <div key={i} className="rounded-xl border border-zinc-200 bg-white p-5 text-center">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-600 mb-3">
                {i + 1}
              </span>
              <h3 className="text-sm font-semibold text-zinc-900">{step.title}</h3>
              <p className="mt-1 text-xs text-zinc-500">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-y border-zinc-200 py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-zinc-900 text-center">Features</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {config.features.map((feat, i) => (
              <div key={i} className="flex gap-3 rounded-xl border border-zinc-200 p-4">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-50">
                  <svg className="h-3 w-3 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900">{feat.title}</h3>
                  <p className="mt-0.5 text-xs text-zinc-500">{feat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-zinc-900 text-center">Frequently Asked Questions</h2>
        <div className="mt-8 space-y-3">
          {config.faqs.map((faq, i) => (
            <details key={i} className="group rounded-xl border border-zinc-200 bg-white">
              <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-sm font-medium text-zinc-900 select-none">
                {faq.question}
                <svg className="h-4 w-4 flex-shrink-0 text-zinc-400 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-zinc-600">{faq.answer}</div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-indigo-50 border-t border-indigo-100 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-zinc-900">Ready to get started?</h2>
          <p className="mt-2 text-zinc-600">
            Free to use. No signup. No uploads. 100% private.
          </p>
          <Link
            href={appUrl}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white
              transition-all duration-200 hover:bg-indigo-600 active:scale-[0.98]"
          >
            Open Fold — free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white py-6">
        <div className="mx-auto max-w-3xl px-4 text-center text-xs text-zinc-400 sm:px-6">
          &copy; {new Date().getFullYear()} Fold. All processing happens in your browser.
        </div>
      </footer>

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: config.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
