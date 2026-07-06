import type { Metadata } from "next";
import "./globals.css";
import { GoogleAnalytics } from "@/lib/analytics";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "Fold — Free Online PDF Tools",
  description:
    "Merge, split, compress, and convert PDFs right in your browser. Nothing is uploaded — your documents stay 100% private. Free to use, no signup required.",
  keywords: [
    "pdf merger", "compress pdf", "split pdf", "pdf tools",
    "free pdf editor", "online pdf compressor", "pdf to jpg",
    "merge pdf free", "pdf compressor", "extract pdf pages",
  ],
  openGraph: {
    title: "Fold — Free Online PDF Tools",
    description:
      "Merge, split, compress, and convert PDFs right in your browser. 100% private, no uploads.",
    type: "website",
    images: [
      {
        url: "https://zgy518.github.io/fold/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Fold — Privacy-First PDF Toolkit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fold — Free Online PDF Tools",
    description:
      "Merge, split, compress, and convert PDFs right in your browser. 100% private.",
    images: ["https://zgy518.github.io/fold/og-image.svg"],
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://zgy518.github.io/fold",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Fold",
              description:
                "Free online PDF toolkit. Merge, split, compress, and convert PDFs right in your browser.",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Any",
              url: "https://zgy518.github.io/fold/",
              offers: {
                "@type": "Offer",
                price: "9.99",
                priceCurrency: "USD",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full">
        {children}
        <GoogleAnalytics />
        <Analytics />
      </body>
    </html>
  );
}
