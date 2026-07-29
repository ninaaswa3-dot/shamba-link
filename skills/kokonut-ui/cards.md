# Kokonut UI Cards & Layouts Module

> **Module**: Cards, Bento Grids & 3D Interactive Elements  
> **Skill**: `kokonut-ui`  
> **Component Location**: [`src/components/kokonutui/`](file:///c:/Users/DELL/Downloads/shamba%20link/src/components/kokonutui/)  

---

## 1. Bento Grid (`bento-grid.tsx`)

A modern multi-column Bento box layout component featuring glassmorphism, glowing borders, staggered entrance, and dynamic feature cards.

```tsx
import BentoGrid from "@/components/kokonutui/bento-grid";

export const FeatureBento = () => (
  <div className="py-12 bg-slate-950 px-4">
    <BentoGrid />
  </div>
);
```

---

## 2. Liquid Glass Card (`liquid-glass-card.tsx`)

An ultra-premium glassmorphic card component with realistic light refraction shaders, glossy specular highlights, and fluid hover reflections.

```tsx
import LiquidGlassCard from "@/components/kokonutui/liquid-glass-card";

export const PremiumProduceCard = () => (
  <LiquidGlassCard
    title="Grade A Organic Avocados"
    subtitle="2,500 KG Available • Nakuru County"
    price="KES 120 / KG"
  />
);
```

---

## 3. Mouse Effect Card (`mouse-effect-card.tsx`)

A 3D perspective tilt card that responds dynamically to cursor movements with interactive radial spotlight lighting.

```tsx
import MouseEffectCard from "@/components/kokonutui/mouse-effect-card";

export const InteractiveCard = () => (
  <MouseEffectCard
    title="Verified Logistics Fleet"
    description="Track temperature-controlled refrigerated trucks in real-time."
  />
);
```

---

## 4. Card Flip (`card-flip.tsx`)

A 3D double-sided card that flips 180 degrees seamlessly to reveal back details upon user interaction.

```tsx
import CardFlip from "@/components/kokonutui/card-flip";

export const EscrowDetailsCard = () => (
  <CardFlip
    frontTitle="Smart Contract Escrow"
    frontSubtitle="Click to view release criteria"
    backTitle="Escrow Verification Terms"
    backContent="Payment is locked in Supabase Vault until digital signature of delivery receipt."
  />
);
```

---

## 5. Spotlight Cards (`spotlight-cards.tsx`)

A grid of feature cards equipped with cursor spotlight gradient borders.

```tsx
import SpotlightCards from "@/components/kokonutui/spotlight-cards";

export const ServicesGrid = () => (
  <SpotlightCards />
);
```
