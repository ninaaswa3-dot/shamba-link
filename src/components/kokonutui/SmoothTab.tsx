import type { LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { cn } from "../../lib/utils";

// MIT License - @dorianbaffier (KokonutUI)

export interface TabItem {
  id: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
  content?: React.ReactNode;
  cardContent?: React.ReactNode;
  color?: string;
}

export interface SmoothTabProps {
  items: TabItem[];
  defaultTabId?: string;
  className?: string;
}

export default function SmoothTab({ items, defaultTabId, className }: SmoothTabProps) {
  const [activeTab, setActiveTab] = React.useState<string>(defaultTabId ?? items[0]?.id);

  const activeContent = items.find((item) => item.id === activeTab)?.content;

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveTab(id);
    }
  };

  return (
    <div className={cn("w-full max-w-3xl mx-auto space-y-6", className)}>
      <div
        className="flex w-full bg-emerald-50/80 backdrop-blur-md border border-emerald-200/60 rounded-xl p-1.5"
        role="tablist"
      >
        {items.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, tab.id)}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              className={cn(
                "relative z-10 flex-1 flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50",
                isActive
                  ? "text-emerald-700 font-bold"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="smoothTabIndicator"
                  className="absolute inset-0 bg-white rounded-lg shadow-md shadow-emerald-500/10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  style={{ zIndex: -1 }}
                />
              )}
              {tab.icon && <tab.icon className="h-4 w-4" />}
              <span>{tab.title}</span>
            </button>
          );
        })}
      </div>

      <div className="relative overflow-hidden w-full">
        <AnimatePresence mode="wait">
          {activeContent && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.3 }}
              id={`panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              className="w-full"
            >
              {activeContent}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
