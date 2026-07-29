# Motion Performance & Architectural Patterns Guide

> **Module**: Performance, Accessibility, React 19 Integration & Presets  
> **Skill**: `motion-animation`  

---

## 1. Performance Optimization Rules

To achieve consistent 60fps / 120fps animations across all desktop and mobile browsers:

1. **Only Animate Composite-Only Properties**:
   - ✅ `transform` (`x`, `y`, `z`, `scale`, `scaleX`, `scaleY`, `rotate`, `rotateX`, `rotateY`, `skew`)
   - ✅ `opacity`
   - ❌ Avoid animating `width`, `height`, `top`, `left`, `margin`, `padding` directly. Use the `layout` prop instead.
2. **Promote Layers Wisely**:
   - Motion automatically handles `will-change: transform` during active animations.
3. **Use Variants**:
   - Avoid creating new inline object instances inside JSX render loops (`animate={{ opacity: 1 }}`). Define variants outside components or use `useMemo`.

---

## 2. Accessibility (a11y) & Reduced Motion

Many users experience motion sickness or discomfort from fast screen transitions. Always respect the system `prefers-reduced-motion` setting.

```tsx
import { motion, useReducedMotion } from "motion/react";

export const AccessibleCard = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.1 : 0.4 }}
      className="p-6 bg-white rounded-xl shadow-sm"
    >
      <h4 className="font-bold text-slate-800">Accessibility Compliant Component</h4>
    </motion.div>
  );
};
```

---

## 3. Shamba Link Shared Motion Presets Library

To ensure animation consistency across the entire Shamba Link application, export pre-defined variants from `src/utils/motion-presets.ts`.

### Preset Definitions:
- `fadeIn`: Simple opacity fade
- `fadeInUp`: Smooth enter from bottom
- `scaleUp`: Pop in from center
- `staggerContainer`: List parent container stagger controller
- `staggerItem`: Child item variant for staggered lists
- `springButton`: Standard button hover/tap micro-interaction

```tsx
// Example Usage in Shamba Link Component
import { motion } from "motion/react";
import { fadeInUp, staggerContainer, staggerItem, springButton } from "@/utils/motion-presets";

export const FarmerMarketGrid = ({ produceList }: { produceList: any[] }) => (
  <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-3 gap-6">
    {produceList.map((item) => (
      <motion.div key={item.id} variants={staggerItem} {...springButton} className="p-4 bg-white rounded-2xl border shadow-sm">
        <h4 className="font-bold text-emerald-800">{item.name}</h4>
        <p className="text-slate-600">{item.price}</p>
      </motion.div>
    ))}
  </motion.div>
);
```

---

## 4. Troubleshooting & FAQ

| Problem | Cause | Solution |
| :--- | :--- | :--- |
| **Exit animation not triggering** | Component missing `<AnimatePresence>` or missing `key` prop | Wrap conditional renders in `<AnimatePresence>` and add explicit `key="unique-id"`. |
| **Layout animation jumping / distorting text** | Inner text scaling during FLIP transform | Add `layout="position"` to text elements inside a `layout` container so text repositions without stretching. |
| **Console warning on React 19** | Imprecise prop names or legacy imports | Import from `"motion/react"` instead of `"framer-motion"`. |
