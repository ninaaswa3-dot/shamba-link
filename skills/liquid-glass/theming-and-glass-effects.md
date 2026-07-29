# Liquid Glass Theming & Glass Effects Guide

> **Skill Module**: `liquid-glass / theming-and-glass-effects`  
> **Source Link**: [Ein UI Docs - Theming](https://ui.eindev.ir/docs/theming)  

---

## 📌 Design Tokens & CSS Variables

Ein UI Liquid Glass relies on CSS custom properties (variables) to maintain theme consistency and easily toggle transparency levels, glow colors, and text contrast.

### Global CSS Variables (`globals.css`)

```css
:root {
  /* Glass Surfaces */
  --glass-bg: rgba(255, 255, 255, 0.05);
  --glass-border: rgba(255, 255, 255, 0.12);
  --glass-highlight: rgba(255, 255, 255, 0.2);
  --glass-blur: 16px;

  /* Ambient Glow Gradients */
  --glow-cyan: rgba(6, 182, 212, 0.35);
  --glow-blue: rgba(59, 130, 246, 0.35);
  --glow-purple: rgba(147, 51, 234, 0.35);
  --glow-pink: rgba(236, 72, 153, 0.35);
  --glow-emerald: rgba(16, 185, 129, 0.35);

  /* Typography Colors */
  --text-primary: rgba(255, 255, 255, 0.95);
  --text-secondary: rgba(255, 255, 255, 0.70);
  --text-muted: rgba(255, 255, 255, 0.50);
}
```

---

## 💎 Transparency & Blur Presets

Adjust transparency levels and blur intensities depending on component hierarchy:

| Tier | Background | Blur | CSS Class | Ideal Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Glass Light** | `rgba(255, 255, 255, 0.02)` | `blur(12px)` | `.glass-light` | Background wrappers, subtle tooltips, secondary tags |
| **Glass Medium** | `rgba(255, 255, 255, 0.06)` | `blur(16px)` | `.glass-medium` | Cards, buttons, navigation bars, dropdowns |
| **Glass Solid** | `rgba(255, 255, 255, 0.12)` | `blur(24px)` | `.glass-solid` | Modals, dialog overlays, sidebars, active tabs |

### CSS Implementation Presets

```css
/* Light Translucency */
.glass-light {
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

/* Medium Translucency (Default) */
.glass-medium {
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

/* Opaque / High Contrast Translucency */
.glass-solid {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.25);
}
```

---

## 🎨 Curated Color Schemes

Use pre-configured color themes for ambient glow effects and liquid borders:

### 1. 🌊 Ocean Theme (Cyan + Blue)
```tsx
export const OceanGlow = () => (
  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/30 via-blue-500/30 to-purple-500/30 blur-xl opacity-70 -z-10" />
);
```

### 2. 🌌 Aurora Theme (Purple + Pink)
```tsx
export const AuroraGlow = () => (
  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-500/30 via-fuchsia-500/30 to-pink-500/30 blur-xl opacity-70 -z-10" />
);
```

### 3. 🌲 Forest Theme (Emerald + Teal)
```tsx
export const ForestGlow = () => (
  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-500/30 via-teal-500/30 to-cyan-500/30 blur-xl opacity-70 -z-10" />
);
```

### 4. 🌅 Sunset Theme (Amber + Rose)
```tsx
export const SunsetGlow = () => (
  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500/30 via-orange-500/30 to-rose-500/30 blur-xl opacity-70 -z-10" />
);
```

---

## 💡 Liquid Glass Specular & Reflection Effects

To create a **true liquid glass material effect**, apply double-layer pseudo elements:
1. **Outer Ambient Blur**: An oversized blurred gradient behind the card.
2. **Inner Specular Border**: A subtle top-down white linear gradient simulating light hitting glass.

```tsx
export const LiquidGlassWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="relative mb-8">
    {/* 1. Ambient Glow Backdrop */}
    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/30 via-blue-500/30 to-purple-500/30 blur-xl opacity-70 pointer-events-none" />

    {/* 2. Glass Surface Container */}
    <div className="relative rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.37)] 
      before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-b before:from-white/20 before:to-transparent before:pointer-events-none 
      after:absolute after:inset-px after:rounded-[calc(1rem-1px)] after:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] after:pointer-events-none"
    >
      <div className="relative z-10 p-6">
        {children}
      </div>
    </div>
  </div>
);
```
