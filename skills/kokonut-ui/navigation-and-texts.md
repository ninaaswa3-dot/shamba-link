# Kokonut UI Navigation & Text Effects Module

> **Module**: Navbars, Tabs, Toolbars & Dynamic Typography  
> **Skill**: `kokonut-ui`  
> **Component Location**: [`src/components/kokonutui/`](file:///c:/Users/DELL/Downloads/shamba%20link/src/components/kokonutui/)  

---

## 1. Morphic Navbar (`morphic-navbar.tsx`)

A floating pill navbar component with glassmorphism, blur effects, and smooth layout spring transitions for active navigation items.

```tsx
import MorphicNavbar from "@/components/kokonutui/morphic-navbar";

export const HeaderNavigation = () => (
  <MorphicNavbar />
);
```

---

## 2. Smooth Tab (`smooth-tab.tsx`)

A tab navigation component with animated spring pill indicators and responsive container sizing.

```tsx
import SmoothTab from "@/components/kokonutui/smooth-tab";

export const FilterTabs = () => (
  <SmoothTab />
);
```

---

## 3. Glitch Text (`glitch-text.tsx`)

A cyberpunk-inspired RGB split text glitch animation component.

```tsx
import GlitchText from "@/components/kokonutui/glitch-text";

export const HeroGlitchHeading = () => (
  <GlitchText text="FUTURE OF AGRICULTURE" className="text-4xl font-black text-emerald-400" />
);
```

---

## 4. Typewriter (`type-writer.tsx`)

A multi-phrase typewriter animation with typing speed, deletion delay, and blinking cursor.

```tsx
import TypeWriter from "@/components/kokonutui/type-writer";

export const DynamicSubheading = () => (
  <TypeWriter
    text={["Fresh Vegetables", "Organic Fruits", "Livestock Marketplace", "Smart Escrow"]}
    speed={80}
    className="text-2xl font-semibold text-emerald-600"
  />
);
```

---

## 5. Shimmer Text (`shimmer-text.tsx`)

A glowing metallic light streak animation that sweeps horizontally across text headings.

```tsx
import ShimmerText from "@/components/kokonutui/shimmer-text";

export const ShimmerBadge = () => (
  <ShimmerText text="⚡ Powered by AI & Supabase Vault" />
);
```
