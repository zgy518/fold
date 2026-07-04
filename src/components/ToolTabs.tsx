"use client";

import type { ToolTab } from "@/types";

interface ToolTabsProps {
  activeTab: ToolTab;
  onTabChange: (tab: ToolTab) => void;
}

const tabs: { key: ToolTab; label: string; icon: string }[] = [
  { key: "merge", label: "Merge", icon: "📄" },
  { key: "split", label: "Split", icon: "✂️" },
  { key: "compress", label: "Compress", icon: "📦" },
  { key: "convert", label: "Convert", icon: "🔄" },
];

export function ToolTabs({ activeTab, onTabChange }: ToolTabsProps) {
  return (
    <div className="flex rounded-xl bg-white border border-zinc-200 p-1 gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
            activeTab === tab.key
              ? "bg-indigo-500 text-white shadow-sm"
              : "text-zinc-600 hover:text-zinc-900"
          }`}
        >
          <span className="mr-1.5">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
