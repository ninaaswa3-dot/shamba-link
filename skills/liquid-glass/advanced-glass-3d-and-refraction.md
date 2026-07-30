# Advanced 3D Spatial Tilt & Caustic Light Refraction Guide

> **Skill Module**: `liquid-glass / advanced-glass-3d-and-refraction`  

This module covers 3D spatial perspective tilt physics, caustic liquid light refractions, multi-layered specular reflections, and cross-browser mobile performance fallbacks.

---

## 🔮 1. 3D Spatial Perspective Mechanics

To achieve authentic 3D spatial depth, card containers must execute 3D rotation (`rotateX`, `rotateY`) inside a parent element with CSS `perspective: 1000px`. Child elements within the card can be offset along the Z-axis (`transform: translateZ(30px)`) to create depth parallax.

```
       Parent Viewport (perspective: 1000px)
       ┌──────────────────────────────────────────────┐
       │                                              │
       │   ┌──────────────────────────────────────┐   │
       │   │  Glass Card (rotateX, rotateY)       │   │
       │   │   ┌──────────────────────────────┐   │   │
       │   │   │ Content Layer                │   │   │
       │   │   │ (translateZ: 30px)           │   │   │
       │   │   └──────────────────────────────┘   │   │
       │   └──────────────────────────────────────┘   │
       └──────────────────────────────────────────────┘
```

### Complete Component Example
```tsx
import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "motion/react";

export const Glass3DRefractionCard = ({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring configuration
  const spring = { stiffness: 350, damping: 25 };
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [12, -12]), spring);
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-12, 12]), spring);

  // Dynamic light gradient offset
  const lightX = useTransform(mouseX, [-150, 150], [0, 100]);
  const lightY = useTransform(mouseY, [-150, 150], [0, 100]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="inline-block">
      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative group rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-2xl shadow-[0_24px_50px_rgba(0,0,0,0.45)] overflow-hidden cursor-pointer"
      >
        {/* Specular Light Reflection Overlay */}
        <motion.div
          style={{
            background: `radial-gradient(circle at ${lightX.get()}% ${lightY.get()}%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.05) 50%, transparent 80%)`,
          }}
          className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300 opacity-60 group-hover:opacity-100"
        />

        {/* Content Parallax Layer (Elevated on Z-Axis) */}
        <div style={{ transform: "translateZ(35px)" }} className="relative z-10 space-y-3">
          <h3 className="text-2xl font-black text-white tracking-tight">{title}</h3>
          {subtitle && <p className="text-sm font-semibold text-white/70">{subtitle}</p>}
          <div>{children}</div>
        </div>
      </motion.div>
    </div>
  );
};
```

---

## 🌊 2. Caustic Fluid Light Refractions

Caustics describe the optical refraction pattern created when light passes through a curved liquid glass surface.

### CSS Caustic Gradient Pulse Animation (`index.css`)
```css
@keyframes caustic-pulse {
  0% {
    transform: rotate(0deg) scale(1);
    opacity: 0.4;
  }
  50% {
    transform: rotate(180deg) scale(1.15);
    opacity: 0.7;
  }
  100% {
    transform: rotate(360deg) scale(1);
    opacity: 0.4;
  }
}

.caustic-light-layer {
  position: absolute;
  inset: -50%;
  background: conic-gradient(
    from 0deg,
    rgba(6, 182, 212, 0.25),
    rgba(147, 51, 234, 0.25),
    rgba(16, 185, 129, 0.25),
    rgba(6, 182, 212, 0.25)
  );
  filter: blur(40px);
  animation: caustic-pulse 14s infinite linear;
  pointer-events: none;
  z-index: -10;
}
```

---

## 📱 3. Mobile Performance & Low-End Fallbacks

Some low-end mobile devices or older browsers struggle to render heavy `backdrop-filter: blur(20px)` operations at 60fps.

### CSS `@supports` Fallback Directive (`index.css`)
```css
/* Legacy & Low-Power Mobile Browser Fallback */
@supports not (backdrop-filter: blur(1px)) {
  .liquid-glass-2k,
  .glass-preset-frosted,
  .glass-preset-crystal {
    background: rgba(15, 23, 42, 0.95) !important;
    border: 1px solid rgba(255, 255, 255, 0.2) !important;
  }
}
```

### Motion Reduced Motion Compliance
```tsx
import { useReducedMotion } from "motion/react";

export const AccessibleGlassCard = ({ children }: { children: React.ReactNode }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={
        shouldReduceMotion
          ? "rounded-2xl border border-white/20 bg-slate-900/90 p-6"
          : "liquid-glass-2k rounded-2xl p-6 transition-all"
      }
    >
      {children}
    </div>
  );
};
```
