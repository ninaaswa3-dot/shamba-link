# Liquid Glass Motion & Animations Guide

> **Skill Module**: `liquid-glass / motion-and-animations`  
> **Source Link**: [Ein UI Motion Docs](https://ui.eindev.ir/docs)  

---

## 📌 Animation Philosophy

The key to **Liquid Glass Animations** is combining organic fluid physics (`framer-motion` springs) with backdrop filters and dynamic specular light positioning. 

---

## 🌊 1. Interactive Fluid Glass Card

Card with cursor-reactive dynamic glow position and floating spring animation:

```tsx
import React, { useState } from "react";
import { motion } from "framer-motion";

export const InteractiveGlassCard = ({ title, content }: { title: string; content: string }) => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl shadow-2xl overflow-hidden cursor-pointer group"
    >
      {/* Interactive Radial Light Spot */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}% ${mousePos.y}%, rgba(6, 182, 212, 0.25), transparent 80%)`,
        }}
      />

      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-white/70">{content}</p>
    </motion.div>
  );
};
```

---

## 🔀 2. Liquid Glass Tab Switcher with Shared Layout (`layoutId`)

Smooth fluid tab indicator sliding behind glass tabs:

```tsx
import React, { useState } from "react";
import { motion } from "framer-motion";

const tabs = ["Overview", "Features", "Analytics", "Settings"];

export const LiquidGlassTabs = () => {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="inline-flex items-center gap-1 rounded-xl p-1.5 bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="relative px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
          >
            {isActive && (
              <motion.div
                layoutId="liquid-active-pill"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
                className="absolute inset-0 rounded-lg bg-white/20 backdrop-blur-md border border-white/30 shadow-[0_2px_8px_rgba(0,0,0,0.2)]"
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

---

## 🚀 Performance Rules for Backdrop Filters

1. **Avoid Nesting Backdrop Filters**: Never put a `backdrop-blur` container inside another `backdrop-blur` container unless necessary, as browser composite layers will duplicate blur passes and lower FPS.
2. **GPU acceleration**: Ensure elements with backdrop-filter use `will-change: transform` or `transform: translateZ(0)` during heavy animations.
3. **Limit Filter Radius**: Keep `backdrop-filter: blur()` between `8px` and `24px`. Extremely high blur values (e.g. `100px`) degrade performance on low-end mobile devices.
