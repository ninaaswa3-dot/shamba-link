# Liquid Glass Motion & Animation Integrations (v2.0)

> **Skill Module**: `liquid-glass / motion-and-animations`  

Combining Liquid Glass surfaces with Framer Motion / Motion 12 adds tactile spring physics, interactive spatial tilt, and smooth layout transitions.

---

## 🌀 1. Interactive 3D Cursor Tilt Physics

Use Motion values (`useMotionValue`, `useTransform`, `useSpring`) to map cursor relative coordinates into spatial 3D rotation (`rotateX`, `rotateY`).

```tsx
import React from "react";
import { motion, useMotionValue, useTransform, useSpring } from "motion/react";

export const Glass3DTiltWrapper = ({ children }: { children: React.ReactNode }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Map mouse offsets to degrees of 3D tilt
  const springConfig = { stiffness: 350, damping: 25 };
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-12, 12]), springConfig);

  // Dynamic light reflection shift
  const shineOpacity = useSpring(useTransform(mouseY, [-150, 150], [0.15, 0.45]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: "1000px" }}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative group rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        {/* Dynamic Specular Light Reflection */}
        <motion.div
          style={{ opacity: shineOpacity }}
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/30 via-white/5 to-transparent pointer-events-none"
        />

        <div style={{ transform: "translateZ(30px)" }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
};
```

---

## 🔀 2. AnimatePresence Exit Transitions & Modal Scaling

Ensure glass dialogs and floating popovers execute smooth backdrop opacity and scale transitions on mount and unmount:

```tsx
import React from "react";
import { motion, AnimatePresence } from "motion/react";

export const GlassModalContainer = ({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) => (
  <AnimatePresence mode="wait">
    {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop Blur */}
        <motion.div
          key="glass-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-xl"
        />

        {/* Modal Shell */}
        <motion.div
          key="glass-modal-shell"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="relative z-10 w-full max-w-lg rounded-3xl border border-white/20 bg-slate-900/80 p-7 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        >
          {children}
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);
```

---

## 📜 3. Scroll-Linked Glass Blur & Navbar Compacting

Dynamically adjust glass opacity and blur based on page scroll position using `useScroll` and `useTransform`:

```tsx
import React from "react";
import { motion, useScroll, useTransform } from "motion/react";

export const ScrollLinkedGlassHeader = ({ children }: { children: React.ReactNode }) => {
  const { scrollY } = useScroll();
  
  // Transform scroll pixels (0 to 100px) to dynamic glass properties
  const backdropBlur = useTransform(scrollY, [0, 100], ["blur(8px)", "blur(24px)"]);
  const borderOpacity = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 0.1)", "rgba(255, 255, 255, 0.25)"]);

  return (
    <motion.header
      style={{
        backdropFilter: backdropBlur,
        borderColor: borderOpacity,
      }}
      className="fixed top-0 inset-x-0 z-40 border-b bg-slate-950/40 p-4 transition-colors"
    >
      {children}
    </motion.header>
  );
};
```
