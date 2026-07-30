# Magic UI Beams, Neon Glow & Canvas Particles Guide

> **Skill Module**: `liquid-glass / magicui-beams-and-canvas-particles`  
> **Source**: Magic UI (`magicui.design`)  

This module provides implementations of Magic UI's **Border Beam**, **Neon Gradient Card**, and **HTML5 Canvas Particle Backgrounds** combined with liquid glassmorphism.

---

## 💫 1. Magic UI Border Beam (`BorderBeam.tsx`)

The Border Beam creates an animated light beam that travels continuously around the border path of a glass container using CSS keyframes and masking.

```tsx
import React from "react";
import { cn } from "@/lib/utils";

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  borderWidth?: number;
  anchor?: number;
  colorFrom?: string;
  colorTo?: string;
  delay?: number;
}

export const BorderBeam = ({
  className,
  size = 200,
  duration = 15,
  anchor = 90,
  borderWidth = 1.5,
  colorFrom = "#06b6d4",
  colorTo = "#a855f7",
  delay = 0,
}: BorderBeamProps) => {
  return (
    <div
      style={
        {
          "--size": size,
          "--duration": duration,
          "--anchor": anchor,
          "--border-width": borderWidth,
          "--color-from": colorFrom,
          "--color-to": colorTo,
          "--delay": delay,
        } as React.CSSProperties
      }
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent]",
        "![mask-clip:padding-box,border-box] ![mask-composite:intersect] [mask:linear-gradient(transparent,transparent),linear-gradient(white,white)]",
        "after:absolute after:aspect-square after:w-[calc(var(--size)*1px)] after:animate-border-beam after:[animation-delay:calc(var(--delay)*1s)] after:[background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)] after:[offset-anchor:calc(var(--anchor)*1%)_50%] after:[offset-path:rect(0_auto_auto_0_round_calc(var(--size)*1px))]",
        className
      )}
    />
  );
};
```

### CSS Keyframes (`index.css`)
```css
@keyframes border-beam {
  100% {
    offset-distance: 100%;
  }
}

.animate-border-beam {
  animation: border-beam calc(var(--duration) * 1s) infinite linear;
}
```

---

## 🚨 2. Neon Gradient Glass Card (`NeonGradientCard.tsx`)

Combines a multi-layered neon ambient backdrop blur with a liquid glass surface container.

```tsx
import React from "react";
import { cn } from "@/lib/utils";

export const NeonGradientCard = ({
  children,
  className,
  neonColor = "#06b6d4",
}: {
  children: React.ReactNode;
  className?: string;
  neonColor?: string;
}) => {
  return (
    <div className="relative group">
      {/* Multi-layered Neon Ambient Glow */}
      <div
        style={{ background: neonColor }}
        className="absolute -inset-1 rounded-3xl opacity-60 blur-xl group-hover:opacity-100 transition-opacity duration-500 -z-10"
      />
      
      {/* Liquid Glass Shell */}
      <div
        className={cn(
          "relative rounded-3xl border border-white/20 bg-slate-900/80 p-8 backdrop-blur-2xl shadow-2xl overflow-hidden",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
};
```

---

## ✨ 3. HTML5 Canvas Particles under Glass (`GlassParticlesContainer.tsx`)

Runs a lightweight HTML5 Canvas particle system underneath a frosted glass overlay.

```tsx
import React, { useEffect, useRef } from "react";

export const GlassParticlesContainer = ({ children }: { children: React.ReactNode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number; alpha: number }> = [];

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${p.alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="relative rounded-3xl border border-white/20 bg-slate-950/70 p-8 backdrop-blur-2xl shadow-2xl overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none -z-10" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};
```
