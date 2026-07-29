# Motion Layout & Presence Guide

> **Module**: Layout Animations (FLIP) & AnimatePresence  
> **Skill**: `motion-animation`  

---

## 1. `AnimatePresence` for Exit Animations

In React, when a component unmounts from the DOM tree, it disappears instantly. `<AnimatePresence>` allows React components to animate out before unmounting.

### Key Rules for `AnimatePresence`:
1. Direct children of `<AnimatePresence>` MUST have a unique `key` prop.
2. The child component MUST define an `exit` animation prop.

```tsx
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

export const NotificationToast = () => {
  const [toasts, setToasts] = useState([
    { id: 1, text: "New order received from AgriSupplier!" },
    { id: 2, text: "Payment confirmed for Maize Harvest." },
  ]);

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.85 }}
            layout // Smoothly slide remaining toasts up when one is removed
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="p-4 bg-emerald-900 text-white rounded-xl shadow-xl flex items-center justify-between min-w-[300px]"
          >
            <span>{toast.text}</span>
            <button onClick={() => removeToast(toast.id)} className="ml-4 font-bold opacity-75 hover:opacity-100">
              ✕
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
```

---

## 2. Dynamic FLIP Layout Animations (`layout`)

When flexbox, grid, width, height, or list sorting changes in React, standard DOM updates trigger instant layout jumps. Applying `layout` to `<motion.div>` uses the high-performance FLIP (First, Last, Invert, Play) technique to smoothly interpolate position and size changes without layout reflows.

```tsx
import { motion } from "motion/react";
import { useState } from "react";

export const ExpandableCard = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout // Automates FLIP calculation
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      onClick={() => setExpanded(!expanded)}
      className="p-6 bg-white border border-slate-200 rounded-2xl cursor-pointer overflow-hidden"
    >
      <motion.h3 layout="position" className="text-xl font-bold text-slate-800">
        Fertilizer Application Tips
      </motion.h3>
      
      {expanded && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mt-4 text-slate-600 leading-relaxed"
        >
          Optimal soil enrichment requires balanced nitrogen-phosphorus ratios. Apply early morning or late evening to prevent solar evaporation.
        </motion.p>
      )}
    </motion.div>
  );
};
```

---

## 3. Shared Element Transitions (`layoutId`)

Connect two separate elements across different React component trees or views. When one element unmounts and another mounts with the same `layoutId`, Motion morphs the element seamlessly between the two states.

### Tab Indicator Example:
```tsx
import { motion } from "motion/react";
import { useState } from "react";

const TABS = ["Overview", "Marketplace", "Analytics", "Settings"];

export const AnimatedTabs = () => {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl max-w-fit">
      {TABS.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative px-5 py-2.5 rounded-xl font-medium text-sm transition-colors ${
              isActive ? "text-emerald-950 font-semibold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="active-tab-pill" // Shared identifier morphs active background
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
                className="absolute inset-0 bg-white rounded-xl shadow-sm"
              />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        );
      })}
    </div>
  );
};
```
