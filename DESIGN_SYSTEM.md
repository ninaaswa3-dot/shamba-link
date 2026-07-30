# ShambaLink Design System — Market Ledger Edition (Phase 3: Frosty Liquid Glass & WebGL Refraction)

## 1. Overview & Brand Philosophy

ShambaLink is the practical, trustworthy bridge between Kenyan farmers and consumers. The design system retains and enhances the signature **White-Green Organic Farm Canvas (`#EBF3EC`)** inspired by Kenyan land topography, high-contrast market ledgers, and low-bandwidth mobile usability, now synthesized with **Frosty Liquid Glassmorphism 3.0**, **Aceternity 3D Card spatial perspective**, **Magic UI Border Beams**, and **HTML5/WebGL canvas particle refractions**.

---

## 2. Color Palette & Token Hierarchy

### Core Brand Colors
- **Emerald Green (Agricultural Primary)**: `#10b981` (Base), `#059669` (Dark/Hover), `#047857` (Deep Accent)
- **Warm Amber / Terracotta (Harvest Secondary)**: `#f59e0b` (Base), `#d97706` (Accent), `#B54A32` → `#E3A857` (Grain Silo Gradient)
- **Farm Canvas Background**: `#EBF3EC` (Base), `#ffffff` (Elevated Cards), `#0F172A` (Text Primary), `#475569` (Text Muted)

### Light Frost Glass & Border Tokens
- `--glass-bg`: `rgba(255, 255, 255, 0.94)`
- `--glass-border`: `rgba(16, 185, 129, 0.28)`
- `--glass-border-strong`: `rgba(16, 185, 129, 0.45)`
- `--frost-blur-level`: `blur(32px) saturate(220%)`
- `--shadow-glass-float`: `0 24px 54px -10px rgba(16, 185, 129, 0.25)`
- `--shadow-ledger`: `0 6px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 6px rgba(16, 185, 129, 0.12)`

---

## 3. Typography Pairings

1. **Display & Brand Headers (`.font-display`)**: `Plus Jakarta Sans` / `Fraunces`
   - Used for app wordmark ("ShambaLink"), landing hero titles, and major section headers.
2. **Body & Interface (`.font-sans`)**: `Plus Jakarta Sans` / `Outfit` / `Inter`
   - Used for primary navigation, labels, descriptions, and buttons.
3. **Data, Prices & Coordinates (`.font-mono`)**: `IBM Plex Mono`
   - Used for prices (`KES 150/kg`), GPS coordinates, timestamps, vector clocks, and escrow contract IDs.

---

## 4. Key Component Classes & Skill Modules

- **`CardContainer` / `CardItem` (`3d-card.tsx`)**: Aceternity 3D spatial tilt container with `translateZ` depth layer parallax.
- **`GlareCard` (`glare-card.tsx`)**: Specular glare reflection overlay that tracks mouse movements across ultra-frosted liquid glass.
- **`WobbleCard` (`wobble-card.tsx`)**: Multi-gradient spring-physics wobble card container.
- **`BorderBeam` (`border-beam.tsx`)**: Continuous traveling gradient border beam path.
- **`NeonGradientCard` (`neon-gradient-card.tsx`)**: Ambient glowing backlight under frosted liquid glass shell.
- **`GlassParticlesContainer` (`glass-particles.tsx`)**: Floating HTML5 Canvas particles under frosted glass.
- **`.frost-glass-card`**: Ultra-smooth glass surface (`rgba(255, 255, 255, 0.94)`) with 32px blur and specular rim highlights.
- **`.price-tag`**: Monospace price badge with light emerald tint background and border.
- **`.glass-glow-button`**: Tactile gradient button with active press feedback (`scale(0.98)`).

---

## 5. Accessibility & Low-Bandwidth Overrides

- **High Sunlight Legibility**: Enforced high-contrast text `#0F172A` over `#ffffff` and `#EBF3EC`.
- **44px Minimum Touch Targets**: Mobile buttons and interactive elements enforce 44px touch height on small viewports (`max-width: 768px`).
- **`prefers-reduced-motion`**: Disables fluid keyframe animations for users requesting reduced motion.

