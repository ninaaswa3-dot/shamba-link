# Motion Core Concepts Guide

> **Module**: Core Concepts & Declarative Animations  
> **Skill**: `motion-animation`  

---

## 1. The `motion` Factory Component

`motion` provides HTML and SVG primitive elements wrapped with animation capabilities (e.g., `motion.div`, `motion.span`, `motion.button`, `motion.svg`, `motion.path`).

```tsx
import { motion } from "motion/react";

// Standard HTML element turned into a motion component
<motion.div animate={{ x: 100 }}>Move right by 100px</motion.div>
```

---

## 2. Animation Props Anatomy

| Prop | Type | Purpose |
| :--- | :--- | :--- |
| `initial` | `Target \| VariantLabels \| boolean` | Starting animation state when element mounts. Set to `false` to disable mount animation. |
| `animate` | `Target \| VariantLabels` | Target state to animate toward. Updates automatically on prop changes. |
| `exit` | `Target \| VariantLabels` | State to animate to when element unmounts (requires `<AnimatePresence>`). |
| `transition` | `Transition` | Easing curves, duration, delay, spring physics, or staggered child timing. |
| `variants` | `Variants` | Object dictionary mapping named animation states. |

```tsx
<motion.div
  initial={{ opacity: 0, y: -20, scale: 0.95 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  exit={{ opacity: 0, y: 20, scale: 0.95 }}
  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
/>
```

---

## 3. The Variants Pattern

Variants decouple animation logic from components, enabling clean, readable code and automatic parent-child orchestration.

```tsx
import { motion, Variants } from "motion/react";

// Define container variant with child staggering
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

// Define child item variant
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 350, damping: 25 },
  },
};

export const StaggeredList = ({ items }: { items: string[] }) => (
  <motion.ul
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    className="space-y-2"
  >
    {items.map((item, index) => (
      <motion.li key={index} variants={itemVariants} className="p-3 bg-slate-100 rounded-lg">
        {item}
      </motion.li>
    ))}
  </motion.ul>
);
```

---

## 4. Transition Configurations & Physics

### A. Spring Physics (Natural & Organic)
Spring animations feel alive because they react dynamically without arbitrary duration lock-in.

```tsx
<motion.div
  animate={{ scale: 1.1 }}
  transition={{
    type: "spring",
    stiffness: 300, // Higher = stiffer, faster snap back (default: 100)
    damping: 20,    // Higher = less oscillation/bounce (default: 10)
    mass: 1,        // Higher = heavier feel, slower inertia (default: 1)
  }}
/>
```

### B. Tween Easing (Precise Timing)
Used for structured timing or UI components like dropdowns and accordions.

```tsx
<motion.div
  animate={{ opacity: 1, x: 0 }}
  transition={{
    type: "tween",
    duration: 0.4,
    ease: "easeOut", // "linear", "easeIn", "easeInOut", or cubic-bezier array [0.25, 0.1, 0.25, 1]
  }}
/>
```

---

## 5. Keyframes & Sequences

Pass an array of values to create multi-step keyframe sequences.

```tsx
<motion.div
  animate={{
    scale: [1, 1.2, 0.9, 1],
    rotate: [0, 10, -10, 0],
    borderRadius: ["20%", "50%", "50%", "20%"],
  }}
  transition={{
    duration: 1.2,
    ease: "easeInOut",
    times: [0, 0.3, 0.7, 1], // Normalized timeline keyframes
    repeat: Infinity,
    repeatType: "reverse", // "loop" | "reverse" | "mirror"
  }}
/>
```

---

## 6. SVG Path Animations

Motion makes animating SVG paths effortless using `pathLength`, `pathOffset`, and `pathIndex`.

```tsx
import { motion } from "motion/react";

export const CheckmarkIcon = () => (
  <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <motion.path
      d="M5 13l4 4L19 7"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
```
