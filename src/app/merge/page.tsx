import type { Metadata } from "next";
import type { ToolLandingConfig } from "@/lib/tool-landing-data";
import { ToolLandingPage } from "@/components/ToolLandingPage";

const config: ToolLandingConfig = {
  title: "Merge PDF — Free Online PDF Merger | Fold",
  description:
    "Merge multiple PDF files online for free. Drag and drop, reorder pages, and download a single merged PDF. No uploads — 100% private and secure.",
  slug: "merge",
  hero: {
    badge: "PDF Merge",
    heading: "Merge PDF files for free",
    subheading:
      "Combine multiple PDFs into a single document right in your browser. No uploads, no signup — just drag, drop, and merge.",
  },
  howItWorks: [
    {
      title: "Upload files",
      description: "Drag and drop your PDFs into the browser window — no files are sent to any server.",
    },
    {
      title: "Arrange order",
      description: "Drag to reorder your PDFs so they appear in the exact sequence you want.",
    },
    {
      title: "Download merged",
      description: "Click merge and download your combined PDF instantly.",
    },
  ],
  features: [
    {
      title: "Unlimited files",
      description: "Merge as many PDFs as you want in one go — no file count limits.",
    },
    {
      title: "Preserves quality",
      description: "Your PDFs are merged with full fidelity — no quality loss, no watermark.",
    },
    {
      title: "Reorder freely",
      description: "Drag and drop to reorder pages before merging. Full control over the final output.",
    },
    {
      title: "100% private",
      description: "All processing happens in your browser. Your documents never leave your device.",
    },
  ],
  faqs: [
    {
      question: "Is it really free to merge PDFs?",
      answer:
        "Yes! You can merge up to 15 files per day for free. For unlimited merging, upgrade to Fold Pro with a one-time payment of $9.99.",
    },
    {
      question: "Are my files uploaded to a server?",
      answer:
        "No. Fold processes everything locally in your browser using WebAssembly and JavaScript. Your files never leave your device — you can verify this by checking the Network tab in your browser's Developer Tools.",
    },
    {
      question: "What's the maximum file size I can merge?",
      answer:
        "There is no hard limit — Fold works with whatever your device's memory can handle. Most modern computers can easily merge PDFs up to 100MB or more.",
    },
    {
      question: "Can I merge password-protected PDFs?",
      answer:
        "Currently Fold works with unprotected PDFs. If you need to merge password-protected files, unlock them first using your PDF reader, then merge with Fold.",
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
    canonical: "https://zgy518.github.io/fold/merge",
  },
};

export default function MergePage() {
  return <ToolLandingPage config={config} />;
}
