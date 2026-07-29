# Motion Scroll & Hooks Guide

> **Module**: Scroll Animations, Motion Values & Dynamic Hooks  
> **Skill**: `motion-animation`  

---

## 1. Scroll Progress & `useScroll()`

The `useScroll` hook tracks global window scroll position or targeted container scroll metrics.

```tsx
import { motion, useScroll, useSpring } from "motion/react";

export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  
  // Smooth out raw scroll value with a spring
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1.5 bg-emerald-500 origin-left z-50 shadow-md"
    />
  );
};
```

---

## 2. Parallax Effects with `useTransform()`

Map input values (like scroll percentage `0` to `1`) into transform values (like `y` translation `-100px` to `100px` or opacity `0` to `1`).

```tsx
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export const ParallaxHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"], // Target scroll range
  });

  // Transform scroll progress to vertical translation & opacity
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  return (
    <div ref={containerRef} className="relative h-[80vh] overflow-hidden bg-slate-900 flex items-center justify-center">
      {/* Background Image Parallax */}
      <motion.img
        style={{ scale: scaleBg }}
        src="/hero-farm.jpg"
        alt="Shamba Hero"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />

      {/* Foreground Hero Text */}
      <motion.div style={{ y: yText, opacity: opacityText }} className="relative z-10 text-center px-4">
        <h1 className="text-5xl font-extrabold text-white tracking-tight">Digital Farming, Simplified.</h1>
        <p className="mt-4 text-xl text-slate-200 max-w-2xl mx-auto">
          Connecting local produce growers directly to verified wholesale buyers.
        </p>
      </motion.div>
    </div>
  );
};
```

---

## 3. Low-Level Performance with `useMotionValue`

Motion values bypass React component re-renders completely, updating DOM styles directly via the engine.

```tsx
import { motion, useMotionValue, useTransform } from "motion/react";

export const CardTilt = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse offsets to degrees of tilt rotation
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="w-80 h-48 bg-gradient-to-br from-emerald-600 to-teal-800 rounded-2xl p-6 text-white shadow-2xl flex flex-col justify-between cursor-pointer"
    >
      <div className="font-bold text-lg">Shamba Link Gold Pass</div>
      <div className="text-sm opacity-80">Hover over to tilt in 3D space</div>
    </motion.div>
  );
};
```
