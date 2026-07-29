# Motion (Framer Motion v12) Skill Guide

> **Skill Name**: motion-animation  
> **Package**: `motion` (v12.x+)  
> **Target Environment**: React 19, TypeScript, Vite, Modern Browsers  

---

## 📌 Executive Summary

**Motion** (formerly Framer Motion) is the production-ready motion library for React and JavaScript. It powers smooth 60fps/120fps declarative animations, layout transitions (FLIP), physics-based springs, gesture controls (hover, tap, drag), scroll-linked effects, and unmounting exit animations (`AnimatePresence`).

This skill equips Antigravity AI agents and developers with total mastery over `motion` to create state-of-the-art UI/UX across web applications.

---

## 📁 Skill Modules & Sub-Docs

| Module | Description | Location |
| :--- | :--- | :--- |
| 🚀 **Core Concepts** | Declarative animation, variants, transitions, spring physics, keyframes, SVG paths | [`core-concepts.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/motion/core-concepts.md) |
| 🖐️ **Gestures & Micro-interactions** | Hover, tap, drag, focus states, and viewport scroll-in triggers | [`gestures-and-interactions.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/motion/gestures-and-interactions.md) |
| 🔀 **Layout & Presence** | `AnimatePresence` exit transitions, FLIP `layout` prop, shared `layoutId` elements | [`layout-and-presence.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/motion/layout-and-presence.md) |
| 📜 **Scroll & Motion Values** | `useScroll`, `useTransform`, `useSpring`, progress bars, parallax, low-level motion values | [`scroll-and-hooks.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/motion/scroll-and-hooks.md) |
| ⚡ **Performance & Best Practices** | GPU acceleration, reduced motion compliance, React 19 integration, animation presets | [`performance-and-patterns.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/motion/performance-and-patterns.md) |

---

## ⚡ Quickstart Cheat Sheet

### 1. Basic Component Animation
```tsx
import { motion } from "motion/react"; // or import { motion } from "motion/react" depending on entry point

export const FadeCard = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);
```

### 2. Interactive Button with Physics Spring
```tsx
import { motion } from "motion/react";

export const ActionButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <motion.button
    whileHover={{ scale: 1.04, boxShadow: "0px 10px 20px rgba(0,0,0,0.15)" }}
    whileTap={{ scale: 0.96 }}
    transition={{ type: "spring", stiffness: 400, damping: 17 }}
    onClick={onClick}
    className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-medium"
  >
    {label}
  </motion.button>
);
```

### 3. Exit Animation with `AnimatePresence`
```tsx
import { motion, AnimatePresence } from "motion/react";

export const Modal = ({ isOpen, onClose, children }: { isOpen: boolean; onClose: () => void; children: React.ReactNode }) => (
  <AnimatePresence mode="wait">
    {isOpen && (
      <motion.div
        key="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          key="modal-content"
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white p-6 rounded-2xl shadow-2xl max-w-lg w-full"
        >
          {children}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
```

---

## 🛠️ Architectural Best Practices

1. **Prefer GPU Properties**: Always animate `transform` (`x`, `y`, `z`, `scale`, `rotate`) and `opacity`. Avoid animating layout-triggering properties like `width`, `height`, `margin`, or `padding` directly; use the `layout` prop for layout shifts.
2. **Use Variants for Complex States**: Decouple animation definitions from JSX to improve readability, reusability, and parent-child staggering.
3. **Respect Reduced Motion**: Always account for user accessibility preferences using `useReducedMotion()` or CSS `@media (prefers-reduced-motion: reduce)`.
4. **Unique Keys in AnimatePresence**: Ensure child components wrapped inside `<AnimatePresence>` have explicit, unique `key` props so Motion can accurately track exit transitions.

---

## 💡 Integration Checklist for Projects

- [x] Package `motion` installed via `npm install motion`
- [x] Preset library created at [`src/utils/motion-presets.ts`](file:///c:/Users/DELL/Downloads/shamba%20link/src/utils/motion-presets.ts)
- [x] Sub-skills documented in [`skills/motion/`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/motion/)
- [x] Verified build compatibility (`npm run lint` / `npm run build`)
