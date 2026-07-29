---
name: liquid-glass
description: Comprehensive skill guide for implementing Premium Liquid Glass UI & Glassmorphism Animation Effects (Ein UI / Shadcn Ecosystem) with Tailwind CSS, CSS backdrop filters, gradient glow layers, and Framer Motion.
---

# Premium Liquid Glass Animation Effect Skill Guide

> **Skill Name**: `liquid-glass`  
> **Source Library**: Ein UI (`ui.eindev.ir`) & Shadcn Registry Ecosystem (`@einui`)  
> **Core Tech**: React 18/19, TypeScript, Tailwind CSS (v3/v4), Framer Motion / Motion, Lucide Icons  
> **Reference Documentation**: [Ein UI Installation Docs](https://ui.eindev.ir/docs/installation)  

---

## 📌 Executive Summary

The **Liquid Glass Animation Effect** (Ein UI design system) brings modern, sleek glassmorphism, dynamic fluid lighting, multi-layered backdrop blurs, ambient radial glows, and interactive motion effects into React and Next.js applications. Compatible with Shadcn UI and Tailwind CSS, it offers production-ready components and custom styling patterns to create wowed, state-of-the-art visual experiences.

This skill equips developers and AI coding agents with complete guidelines, installation patterns, design tokens, CSS variable configurations, and copy-paste component templates for implementing liquid glass effects flawlessly.

---

## 📁 Skill Modules & Sub-Docs

| Module | Description | File Link |
| :--- | :--- | :--- |
| 🚀 **Installation & Setup** | CLI commands (`@einui` registry), manual installation, `components.json` setup, and dependencies | [`installation-and-setup.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/installation-and-setup.md) |
| 🎨 **Theming & Glass Effects** | CSS variables, backdrop blur levels, glow pulse keyframes, color schemes (Ocean, Aurora, Forest), and dark mode | [`theming-and-glass-effects.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/theming-and-glass-effects.md) |
| 🧩 **Component Recipes** | Production components: `GlassCard`, `GlassButton`, `GlassInput`, `GlassDialog`, `GlassTabs`, `GlassDock`, etc. | [`components-guide.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/components-guide.md) |
| ⚡ **Motion & Animations** | Combining liquid glass with Framer Motion spring physics, hover glows, and exit transitions | [`motion-and-animations.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/motion-and-animations.md) |

---

## ⚡ Quickstart Cheat Sheet

### 1. Add Registry Namespace (`components.json`)
```json
{
  "registries": {
    "@einui": "https://ui.eindev.ir/r/{name}.json"
  }
}
```

### 2. Install Components via CLI
```bash
# Single component
npx shadcn@latest add @einui/glass-card

# Multiple components
npx shadcn@latest add @einui/glass-button @einui/glass-input @einui/glass-tabs
```

### 3. Core Liquid Glass Utility CSS (`globals.css`)
```css
@layer utilities {
  .liquid-glass {
    position: relative;
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  }

  .liquid-glass-glow {
    position: relative;
  }

  .liquid-glass-glow::before {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    background: linear-gradient(135deg, rgba(6, 182, 212, 0.3), rgba(147, 51, 234, 0.3));
    filter: blur(12px);
    opacity: 0.7;
    z-index: -1;
    transition: opacity 0.3s ease;
  }
}
```

### 4. Basic Liquid Glass Card Component (`React + Framer Motion`)
```tsx
import React from "react";
import { motion } from "framer-motion";

export const GlassCard = ({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) => (
  <motion.div
    whileHover={{ y: -4, scale: 1.01 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="relative group rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.37)] overflow-hidden"
  >
    {/* Ambient Glow */}
    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
    
    {/* Specular Highlight Overlay */}
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />

    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    {description && <p className="text-sm text-white/70 mb-4">{description}</p>}
    <div className="relative z-10">{children}</div>
  </motion.div>
);
```

---

## 🛠️ Design Principles & Rules

1. **Layered Depth**: Glassmorphism requires contrast behind the glass. Always place liquid glass cards over rich dark gradient backgrounds or ambient glowing orbs.
2. **Specular Top Highlight**: Use `bg-gradient-to-b from-white/20 to-transparent` or pseudo-elements to simulate natural light reflecting off curved glass edges.
3. **Subtle Borders**: Always use semi-transparent white/cyan borders (`border-white/20` or `border-cyan-500/30`) to give high definition to glass edges.
4. **GPU Performance**: Rely on `backdrop-filter: blur()` and hardware-accelerated transforms (`translate3d`, `opacity`, `scale`).

---

## 🔗 Related Resources

- [Official Documentation](https://ui.eindev.ir/docs/installation)
- [Installation Guide](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/installation-and-setup.md)
- [Theming & Customization](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/theming-and-glass-effects.md)
- [Component Recipes](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/components-guide.md)
- [Motion & Animation Integrations](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/motion-and-animations.md)
