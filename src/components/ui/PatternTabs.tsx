"use client";

import React, { useState } from "react";
import { DataGridPattern } from "@/components/patterns";

/**
 * PatternTabs
 *
 * Tab component with DataGrid SVG pattern on the active tab.
 * Each tab shows the circuit pattern as a subtle indicator of selection.
 */

interface Tab {
  id: string;
  label: string;
}

interface PatternTabsProps {
  tabs: Tab[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
}

export default function PatternTabs({
  tabs,
  activeTab: controlledActive,
  onTabChange,
  className = "",
}: PatternTabsProps) {
  const [internalActive, setInternalActive] = useState(tabs[0]?.id ?? "");
  const activeId = controlledActive ?? internalActive;

  const handleClick = (id: string) => {
    setInternalActive(id);
    onTabChange?.(id);
  };

  return (
    <div
      role="tablist"
      className={`inline-flex gap-1 rounded-xl bg-primary-pale/60 dark:bg-ink/40 p-1 ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => handleClick(tab.id)}
            className={`
              relative overflow-hidden
              px-4 py-2 rounded-lg text-sm font-medium
              transition-all duration-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1
              cursor-pointer select-none
              ${
                isActive
                  ? "bg-white dark:bg-ink-2 text-primary shadow-sm"
                  : "text-muted hover:text-primary hover:bg-white/50 dark:hover:bg-ink/30"
              }
            `}
          >
            {/* Pattern overlay on active tab */}
            {isActive && (
              <span className="absolute inset-0 animate-fadeIn">
                <DataGridPattern
                  color="var(--color-primary)"
                  opacity={0.06}
                  scale={0.5}
                />
              </span>
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
