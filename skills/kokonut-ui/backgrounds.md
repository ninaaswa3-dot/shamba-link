# Kokonut UI Backgrounds Module

> **Module**: Hero & Canvas Backgrounds  
> **Skill**: `kokonut-ui`  
> **Component Location**: [`src/components/kokonutui/`](file:///c:/Users/DELL/Downloads/shamba%20link/src/components/kokonutui/)  

---

## 1. Flow Field (`flow-field.tsx`)

A high-performance HTML5 Canvas particle flow field background with noise-driven streams of glowing light, customizable color themes, and particle density controls.

### Visual Preview & Features:
- Particle flow simulation driven by 2D Simplex/Perlin noise vector fields
- Multi-color glow themes (Emerald green, Cyan, Violet, Gold, Neon Pink)
- Mouse interaction force field (particles react to cursor movement)
- Fully responsive canvas resolution scaling

### Code Implementation:
```tsx
import FlowField from "@/components/kokonutui/flow-field";

export const FlowFieldHero = () => (
  <div className="relative w-full h-[600px] overflow-hidden bg-slate-950 flex items-center justify-center">
    <FlowField
      color="#10b981"
      particleCount={800}
      speed={0.8}
      trailLength={12}
    />
    <div className="relative z-10 text-center text-white px-6">
      <h1 className="text-5xl font-bold tracking-tight">Shamba Link Next-Gen Platform</h1>
      <p className="mt-4 text-slate-300 max-w-xl mx-auto">
        Empowering farmers and buyers with AI-driven market intelligence.
      </p>
    </div>
  </div>
);
```

---

## 2. Beams Background (`beams-background.tsx`)

An ambient hero section background featuring animated glowing light beams crossing modern dark or light backgrounds.

### Code Implementation:
```tsx
import BeamsBackground from "@/components/kokonutui/beams-background";

export const HeroBeamsSection = () => (
  <BeamsBackground className="py-24">
    <div className="text-center max-w-3xl mx-auto px-4">
      <h2 className="text-4xl font-extrabold text-white">Smart Agricultural Escrow</h2>
      <p className="mt-4 text-emerald-100">Verified transactions backed by automated proof of delivery.</p>
    </div>
  </BeamsBackground>
);
```

---

## 3. Background Paths (`background-paths.tsx`)

An elegant SVG vector stroke path background that animates dynamic curved paths behind hero text.

### Code Implementation:
```tsx
import BackgroundPaths from "@/components/kokonutui/background-paths";

export const LandingPaths = () => (
  <div className="relative bg-slate-900 min-h-screen">
    <BackgroundPaths title="Direct Farm-to-Market Trade" />
  </div>
);
```

---

## 4. Shape Hero (`shape-hero.tsx`)

Floating 3D glass geometric shapes (cubes, spheres, toruses) that subtly drift with spring physics and cursor motion.

### Code Implementation:
```tsx
import ShapeHero from "@/components/kokonutui/shape-hero";

export const GeometricHero = () => (
  <ShapeHero
    badge="New Version 2.0"
    title="Agricultural Marketplace Reimagined"
    description="Connect directly with verified produce suppliers across Kenya."
  />
);
```
