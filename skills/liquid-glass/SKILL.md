---
name: liquid-glass
description: Master skill guide for Next-Gen Glassmorphism 3.0, WebGL Refraction Shaders, TypeUI CLI patterns, Aceternity UI 3D Cards & Glare Effects, Magic UI Border Beams & Canvas Particles, and Cursor AI system rules.
---

# Ultimate Liquid Glass, WebGL Refraction & 3D Visual Effects Skill Guide (v3.0)

> **Skill Name**: `liquid-glass`  
> **Ecosystem Integration**: TypeUI CLI (`typeui.sh`), Aceternity UI (`ui.aceternity.com`), Magic UI (`magicui.design`), Cursor Directory (`cursor.directory`)  
> **Core Tech**: React 18/19, TypeScript, Tailwind CSS (v3/v4), Framer Motion / Motion 12, Three.js, WebGL GLSL Shaders  

---

## 📌 Executive Summary

The **Liquid Glass & WebGL Refraction Skill 3.0** synthesizes cutting-edge visual design patterns into a unified skill guide. It combines:
- **TypeUI**: Pure CSS glassmorphism, multi-layered backdrop saturations, and specular top light reflections.
- **Aceternity UI**: 3D spatial perspective tilt (`CardContainer`, `CardItem` with `translateZ`), Glare reflection flares, and Wobble spring physics.
- **Magic UI**: Continuous Border Beam gradient paths, Neon Backlight cards, and HTML5 Canvas particle systems.
- **WebGL & Shaders**: Real-time fluid displacement, chromatic aberration glass refraction, and Cursor `.cursorrules` AI instructions.

---

## 📁 Skill Modules & Sub-Docs

| Module | Description | File Link |
| :--- | :--- | :--- |
| 🚀 **Installation & Setup** | CLI commands (`@einui` registry), manual setup, `components.json`, dependencies | [`installation-and-setup.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/installation-and-setup.md) |
| 🎨 **Theming & Glass Effects** | Tailwind v4 `@theme` variables, backdrop blur levels, noise textures (`feTurbulence`), glass presets (Frosted, Crystal, Chrome) | [`theming-and-glass-effects.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/theming-and-glass-effects.md) |
| 🧩 **Component Recipes** | Production components: `GlassCard`, `GlassButton`, `GlassInput`, `GlassDialog`, `GlassPillNavbar`, `GlassNeumorphicBadge`, `LiquidGlassMetricsWidget` | [`components-guide.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/components-guide.md) |
| ⚡ **Motion & Animations** | Motion 12 spring-physics tilt controls, hover glows, exit transitions, and scroll-linked blurs | [`motion-and-animations.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/motion-and-animations.md) |
| 🔮 **3D Tilt & Refraction** | Spatial 3D tilt, cursor-following specular shimmers, SVG noise filters, and mobile fallbacks | [`advanced-glass-3d-and-refraction.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/advanced-glass-3d-and-refraction.md) |
| 🎴 **Aceternity 3D Cards & Glare** | **[NEW]** `CardContainer`, `CardItem` depth parallax, dynamic Glare Card flares, and Wobble cards | [`aceternity-3d-cards-and-glare.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/aceternity-3d-cards-and-glare.md) |
| 🌟 **Magic UI Beams & Canvas** | **[NEW]** Border Beam continuous gradient path travel, Neon Backlights, and Canvas particles | [`magicui-beams-and-canvas-particles.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/magicui-beams-and-canvas-particles.md) |
| 🧪 **WebGL Shaders & Cursor Rules** | **[NEW]** GLSL chromatic aberration shaders, Three.js fluid displacement canvas, and `.cursorrules` prompts | [`webgl-refraction-and-shaders.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/liquid-glass/webgl-refraction-and-shaders.md) |

---

## ⚡ Quickstart Cheat Sheet

### 1. Aceternity-Style 3D Perspective Card System
```tsx
import { CardContainer, CardBody, CardItem } from "@/skills/liquid-glass/aceternity-3d-cards";

export const HeroProductCard = () => (
  <CardContainer className="inter-var">
    <CardBody className="bg-slate-900/70 border border-white/20 backdrop-blur-2xl rounded-3xl p-8 w-auto sm:w-[30rem] h-auto">
      <CardItem translateZ="50" className="text-xl font-bold text-white">
        Liquid Glass 3.0
      </CardItem>
      <CardItem translateZ="100" className="w-full mt-4">
        <img src="/hero-glass.jpg" className="h-60 w-full object-cover rounded-xl" alt="3D Glass" />
      </CardItem>
    </CardBody>
  </CardContainer>
);
```

### 2. Magic UI Border Beam Animation (`index.css`)
```css
@keyframes border-beam {
  100% {
    offset-distance: 100%;
  }
}

.border-beam-path {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid transparent;
  mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
}
```

---

## 🛠️ Architectural Guardrails

1. **Depth Layering (`translateZ`)**: Use explicit `translateZ(...)` values on child items within 3D card containers to create distinct spatial parallax layers on hover.
2. **GPU & Memory Optimization**: For HTML5 Canvas particles and Three.js WebGL shaders, always clean up animation frames (`cancelAnimationFrame`) and dispose of geometries/textures on component unmount (`useEffect` return cleanup).
3. **Cursor System Prompts**: Always enforce GPU transforms (`translate3d`, `scale`, `opacity`) and `@supports` fallbacks when generating visual component code.
