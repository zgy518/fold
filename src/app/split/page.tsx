import type { Metadata } from "next";
import type { ToolLandingConfig } from "@/lib/tool-landing-data";
import { ToolLandingPage } from "@/components/ToolLandingPage";

const config: ToolLandingConfig = {
  title: "Split PDF — Extract Pages Online Free | Fold",
  description:
    "Split PDF files online for free. Extract specific pages, split by range, or separate every page. No uploads — 100% private and secure.",
  slug: "split",
  hero: {
    badge: "PDF Split",
    heading: "Split PDF files for free",
    subheading:
      "Extract specific pages or split your PDF into multiple files. Select exactly which pages you want — all in your browser.",
  },
  howItWorks: [
    {
      title: "Choose a PDF",
      description: "Drop your PDF into Fold — it stays on your device, never uploaded.",
    },
    {
      title: "Select pages",
      description: "Click the pages you want to extract, or enter a page range like 1-3,5,7-9.",
    },
    {
      title: "Download",
      description: "Download individual files or grab everything as a ZIP archive.",
    },
  ],
  features: [
    {
      title: "Visual page picker",
      description: "See thumbnail previews of every page — pick and choose exactly what you need.",
    },
    {
      title: "Custom ranges",
      description: "Use ranges like \"2-5,8,11-15\" to extract exactly the pages you want in one operation.",
    },
    {
      title: "ZIP batch download",
      description: "Splitting into multiple files? Download them all at once as a convenient ZIP archive.",
    },
    {
      title: "Every page option",
      description: "Need each page as a separate PDF? One click splits your entire document into individual files.",
    },
  ],
  faqs: [
    {
      question: "How do I extract specific pages from a PDF?",
      answer:
        "Upload your PDF to Fold, and you'll see thumbnail previews of every page. Click to select the pages you want, then click Split. You can also type a page range directly, like \"3-7\" or \"1,3,5\".",
    },
    {
      question: "Is my PDF uploaded anywhere?",
      answer:
        "No. Fold runs entirely in your browser. Your PDF is processed locally using JavaScript — no data is ever sent to any server.",
    },
    {
      question: "Can I split a PDF and download as separate files?",
      answer:
        "Yes. Fold gives you individual downloads for each split file, plus a \"Download all as ZIP\" option to grab everything at once.",
    },
    {
      question: "Does splitting reduce PDF quality?",
      answer:
        "No. Fold extracts pages as-is using the pdf-lib library — there is no re-encoding or quality loss.",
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
    canonical: "https://zgy518.github.io/fold/split",
  },
};

export default function SplitPage() {
  return <ToolLandingPage config={config} />;
}
