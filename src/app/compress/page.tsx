import type { Metadata } from "next";
import type { ToolLandingConfig } from "@/lib/tool-landing-data";
import { ToolLandingPage } from "@/components/ToolLandingPage";

const config: ToolLandingConfig = {
  title: "Compress PDF — Reduce File Size Online Free | Fold",
  description:
    "Compress PDF files online for free. Quality slider or exact target size — get the file size you need. No uploads, 100% private.",
  slug: "compress",
  hero: {
    badge: "PDF Compress",
    heading: "Compress PDFs to any size",
    subheading:
      "Shrink your PDFs with a simple quality slider, or set an exact target file size — Fold will hit it within 5% using smart binary search.",
  },
  howItWorks: [
    {
      title: "Upload your PDF",
      description: "Drop a PDF into Fold — all processing stays on your device.",
    },
    {
      title: "Choose your method",
      description: "Pick quality mode for simple compression, or target size mode to hit an exact file size.",
    },
    {
      title: "Download",
      description: "Get your compressed PDF instantly — see before/after size comparison.",
    },
  ],
  features: [
    {
      title: "Smart target size",
      description: "Need exactly 500KB? Fold uses binary search to hit your target within 5% — a feature no other free tool offers.",
    },
    {
      title: "Quality presets",
      description: "Quick-select Maximum, Balanced, or High compression with a single click.",
    },
    {
      title: "Advanced settings",
      description: "Fine-tune render resolution (1x–3x) for the perfect balance of quality and size.",
    },
    {
      title: "Before/after comparison",
      description: "See exactly how much space you saved with a clear percentage reduction display.",
    },
  ],
  faqs: [
    {
      question: "How does the target size compression work?",
      answer:
        "Fold uses a binary search algorithm (like a smarter version of \"guess the number\"). It tests different quality levels, measuring the output size each time, and narrows in on the quality that hits your target. It tries up to 12 iterations and gets within 5% of your requested size.",
    },
    {
      question: "Will compression reduce the quality of my PDF?",
      answer:
        "Yes — compression works by re-encoding the PDF's visual content at a lower quality. You control this tradeoff with the quality slider (10-100). At 80+ quality, the difference is barely noticeable. The preview helps you find the right balance.",
    },
    {
      question: "What's the difference between quality mode and target size mode?",
      answer:
        "Quality mode lets you pick a compression level (like 50% quality) and see how small it gets. Target size mode lets you specify the exact file size you want (e.g., 200KB), and Fold automatically finds the right quality to hit that target.",
    },
    {
      question: "Is my PDF uploaded to a server for compression?",
      answer:
        "No. All compression happens in your browser. Fold renders your PDF to canvas elements, re-encodes them at your chosen quality, and assembles a new PDF — all locally.",
    },
  ],
};

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
  openGraph: {
    title: config.title,
    description: config.description,
    type: "website",
  },
  alternates: {
    canonical: "https://zgy518.github.io/fold/compress",
  },
};

export default function CompressPage() {
  return <ToolLandingPage config={config} />;
}
