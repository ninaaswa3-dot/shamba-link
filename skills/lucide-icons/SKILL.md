---
name: lucide-icons
description: Comprehensive skill guide for Lucide Icons (lucide.dev) — modern, customizable, open-source SVG icon system for React, Next.js, Vite, and Tailwind CSS.
---

# Lucide Icons (lucide.dev) Skill Guide

> **Skill Name**: `lucide-icons`  
> **Package**: `lucide-react` (`v0.546.0+`)  
> **Source Website**: [Lucide.dev](https://lucide.dev)  
> **Target Environment**: React 18/19, TypeScript, Vite, Tailwind CSS (v3/v4)  

---

## 📌 Executive Summary

**Lucide** (`lucide.dev`) is the industry-standard open-source SVG icon library boasting 1,500+ beautifully crisp, pixel-perfect, accessible icons designed on a 24x24 grid. Built for high performance, tree-shaking, and seamless Tailwind CSS integration, Lucide powers modern UI/UX across web applications.

This skill equips Antigravity AI agents and developers with complete guidelines to import, style, animate, dynamically render, wrap, and optimize Lucide icons effortlessly across React & Next.js projects.

---

## 📁 Skill Modules & Sub-Docs

| Module | Description | File Link |
| :--- | :--- | :--- |
| 🚀 **React & Vite Integration** | Tree-shakable imports, dynamic string icon rendering, bundle size optimization | [`react-and-vite-integration.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/lucide-icons/react-and-vite-integration.md) |
| 📚 **Icon Catalog & Categories** | Categorized index of essential icons (Navigation, Commerce, Tech/AI, Media, Actions) | [`icon-catalog-and-categories.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/lucide-icons/icon-catalog-and-categories.md) |
| 🎨 **Styling & Animation** | Sizing presets, stroke-width tuning, Tailwind colors, spin/pulse/bounce animations | [`styling-and-animation.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/lucide-icons/styling-and-animation.md) |
| 🧩 **Wrapper & Helpers** | Production `Icon` component wrapper, badge icon containers, and button pairings | [`wrapper-and-helpers.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/lucide-icons/wrapper-and-helpers.md) |

---

## ⚡ Quickstart Cheat Sheet

### 1. Direct Named Imports (Recommended for Tree-Shaking)
```tsx
import { Sprout, ShoppingCart, ArrowRight, ShieldCheck, Cpu } from "lucide-react";

export function FeatureBadge() {
  return (
    <div className="flex items-center gap-2 text-emerald-400 font-semibold">
      <Sprout className="h-5 w-5 stroke-[2]" />
      <span>Verified Agricultural Produce</span>
    </div>
  );
}
```

### 2. Customizing Sizing, Stroke & Colors
```tsx
<ShoppingCart size={24} color="#10b981" strokeWidth={2.25} />
```

### 3. Combining with Tailwind CSS & Micro-Animations
```tsx
<ArrowRight className="h-4 w-4 text-cyan-400 group-hover:translate-x-1 transition-transform duration-200" />
```

---

## 🛠️ Best Practices & Guidelines

1. **Tree-Shaking Efficiency**: Always import individual named exports (`import { IconName } from "lucide-react"`). Avoid `import * as Icons from "lucide-react"` in bundle-sensitive code.
2. **Stroke Width Harmony**: Keep stroke widths consistent across UI components (e.g., `strokeWidth={2}` or `strokeWidth={1.75}` for subtle luxury interfaces).
3. **Accessibility First**: Always provide `aria-label` or `title` attributes when icons are interactive without accompanying text. Decorative icons alongside labels should have `aria-hidden="true"`.
4. **Button & Input Alignment**: Pair icons with `gap-2` or `gap-1.5` when rendering alongside text in buttons, inputs, and badges.

---

## 🔗 Related Resources

- [Official Lucide Website](https://lucide.dev)
- [Lucide Icon Search & Playground](https://lucide.dev/icons)
- [React & Vite Integration](file:///c:/Users/DELL/Downloads/shamba%20link/skills/lucide-icons/react-and-vite-integration.md)
- [Icon Catalog & Categories](file:///c:/Users/DELL/Downloads/shamba%20link/skills/lucide-icons/icon-catalog-and-categories.md)
- [Styling & Animation Guide](file:///c:/Users/DELL/Downloads/shamba%20link/skills/lucide-icons/styling-and-animation.md)
- [Wrapper & Helpers](file:///c:/Users/DELL/Downloads/shamba%20link/skills/lucide-icons/wrapper-and-helpers.md)
