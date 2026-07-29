# Kokonut UI Buttons Module

> **Module**: Interactive & Micro-animated Buttons  
> **Skill**: `kokonut-ui`  
> **Component Location**: [`src/components/kokonutui/`](file:///c:/Users/DELL/Downloads/shamba%20link/src/components/kokonutui/)  

---

## 1. Attract Button (`attract-button.tsx`)

A magnetic button component that smoothly calculates cursor proximity and pulls its background and icon toward the user's mouse cursor.

```tsx
import AttractButton from "@/components/kokonutui/attract-button";

export const MagneticCTA = () => (
  <AttractButton onClick={() => alert("Order Placed!")}>
    <span>Place Produce Order</span>
  </AttractButton>
);
```

---

## 2. Particle Button (`particle-button.tsx`)

A button that spawns an explosive particle canvas effect on click.

```tsx
import ParticleButton from "@/components/kokonutui/particle-button";

export const ConfettiCTA = () => (
  <ParticleButton onClick={() => console.log("Success!")}>
    Celebrate Purchase 🎉
  </ParticleButton>
);
```

---

## 3. Hold Button (`hold-button.tsx`)

A safety button requiring the user to press and hold for 1.5s to confirm high-risk actions (e.g. canceling orders, deleting listings, transferring funds).

```tsx
import HoldButton from "@/components/kokonutui/hold-button";

export const ConfirmEscrowRelease = () => (
  <HoldButton onComplete={() => console.log("Escrow Funds Released")}>
    Hold to Release KES 450,000 Escrow
  </HoldButton>
);
```

---

## 4. Gradient Button (`gradient-button.tsx`)

A button featuring an animated glowing gradient border with fluid shine animations.

```tsx
import GradientButton from "@/components/kokonutui/gradient-button";

export const GlowingButton = () => (
  <GradientButton>
    Explore Marketplace
  </GradientButton>
);
```

---

## 5. Switch Button (`switch-button.tsx`)

An animated toggle switch with morphing icons and spring physics transitions.

```tsx
import SwitchButton from "@/components/kokonutui/switch-button";
import { useState } from "react";

export const ThemeToggle = () => {
  const [enabled, setEnabled] = useState(false);

  return <SwitchButton checked={enabled} onChange={setEnabled} label="Dark Mode" />;
};
```
