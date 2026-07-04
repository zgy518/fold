import type { Metadata } from "next";
import type { ToolLandingConfig } from "@/lib/tool-landing-data";
import { ToolLandingPage } from "@/components/ToolLandingPage";

const config: ToolLandingConfig = {
  title: "Convert PDF to JPG/PNG/WebP — Free Online Converter | Fold",
  description:
    "Convert PDF pages to images (PNG, JPG, WebP) or combine multiple images into a PDF. Free, no uploads, 100% private browser-based conversion.",
  slug: "convert",
  hero: {
    badge: "PDF Convert",
    heading: "Convert PDFs and images",
    subheading:
      "Turn PDF pages into high-quality images (PNG, JPG, WebP) or combine multiple images into a single PDF — all in your browser.",
  },
  howItWorks: [
    {
      title: "Choose direction",
      description: "Select PDF → Images to extract pages, or Images → PDF to create a document from pictures.",
    },
    {
      title: "Pick format",
      description: "For PDF → Images, choose PNG (lossless), JPG (smaller), or WebP (best compression).",
    },
    {
      title: "Download",
      description: "Get individual files or a ZIP bundle — all processed locally on your device.",
    },
  ],
  features: [
    {
      title: "PDF to images",
      description: "Extract every page from a PDF as a separate image file. Great for sharing specific pages.",
    },
    {
      title: "Images to PDF",
      description: "Combine multiple photos, scans, or screenshots into a single searchable PDF document.",
    },
    {
      title: "Three formats",
      description: "Export as PNG (lossless, best for text), JPG (small files), or WebP (modern balance).",
    },
    {
      title: "Quality control",
      description: "Adjust JPG and WebP quality from 10-100% to balance file size and visual clarity.",
    },
  ],
  faqs: [
    {
      question: "What image formats can I convert PDF pages to?",
      answer:
        "Fold supports three formats: PNG (lossless, ideal for text and graphics), JPG (smaller file size, good for photos), and WebP (modern format with excellent compression). Pick the one that fits your needs.",
    },
    {
      question: "Can I convert images back to PDF?",
      answer:
        "Yes! Upload your images (PNG, JPG, WebP, BMP, GIF) and Fold will create a PDF with each image on its own page. The PDF page size matches the image dimensions.",
    },
    {
      question: "Does conversion affect image quality?",
      answer:
        "PNG exports are lossless — no quality loss. JPG and WebP let you control the quality with a slider (10-100%). At 80%+, the difference is barely visible while files are significantly smaller.",
    },
    {
      question: "Are my files uploaded to a server during conversion?",
      answer:
        "No. All conversion happens in your browser using Canvas API and pdf-lib. Your files are never sent anywhere — you can work completely offline and your data stays private.",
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
    canonical: "https://zgy518.github.io/fold/convert",
  },
};

export default function ConvertPage() {
  return <ToolLandingPage config={config} />;
}
