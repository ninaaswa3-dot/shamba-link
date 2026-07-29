# ShambaLink Design System — Market Ledger Edition (Phase 1 Refined)

## 1. Overview & Brand Philosophy

ShambaLink is the practical, trustworthy bridge between Kenyan farmers and consumers. The design system retains and enhances the signature **White-Green Organic Farm Canvas (`#EBF3EC`)** inspired by Kenyan land topography, high-contrast market ledgers, and low-bandwidth mobile usability.

---

## 2. Color Palette & Token Hierarchy

### Core Brand Colors
- **Emerald Green (Agricultural Primary)**: `#10b981` (Base), `#059669` (Dark/Hover), `#047857` (Deep Accent)
- **Warm Amber / Terracotta (Harvest Secondary)**: `#f59e0b` (Base), `#d97706` (Accent), `#B54A32` → `#E3A857` (Grain Silo Gradient)
- **Farm Canvas Background**: `#EBF3EC` (Base), `#ffffff` (Elevated Cards), `#0F172A` (Text Primary), `#475569` (Text Muted)

### Light Glass & Border Tokens
- `--glass-bg`: `rgba(255, 255, 255, 0.94)`
- `--glass-border`: `rgba(16, 185, 129, 0.22)`
- `--glass-border-strong`: `rgba(16, 185, 129, 0.4)`
- `--shadow-glass-float`: `0 20px 48px -8px rgba(16, 185, 129, 0.22)`
- `--shadow-ledger`: `0 4px 16px -2px rgba(15, 23, 42, 0.04), 0 1px 3px rgba(16, 185, 129, 0.1)`

---

## 3. Typography Pairings

1. **Display & Brand Headers (`.font-display`)**: `Fraunces`
   - Used for app wordmark ("ShambaLink"), landing hero titles, and major section headers.
2. **Body & Interface (`.font-sans`)**: `Outfit` / `Inter`
   - Used for primary navigation, labels, descriptions, and buttons.
3. **Data, Prices & Coordinates (`.font-mono`)**: `IBM Plex Mono`
   - Used for prices (`KES 150/kg`), GPS coordinates, timestamps, vector clocks, and escrow contract IDs.

---

## 4. Key Component Classes

- **`.ledger-card`**: High-contrast light card with 1px emerald border (`rgba(16, 185, 129, 0.22)`) and subtle elevation shadow.
- **`.agri-glass-card`**: Ultra-smooth glass surface (`rgba(255, 255, 255, 0.94)`) with 24px blur and elevated hover lift.
- **`.price-tag`**: Monospace price badge with light emerald tint background and border.
- **`.fresh-input`**: Precision input field with emerald outline on focus.
- **`.field-badge`**: Soft category tag with backdrop blur.
- **`.farmer-tag`**: High-contrast verified farmer indicator tag.
- **`.glass-glow-button`**: Tactile gradient button with active press feedback (`scale(0.98)`).

---

## 5. Accessibility & Low-Bandwidth Overrides

- **High Sunlight Legibility**: Enforced high-contrast text `#0F172A` over `#ffffff` and `#EBF3EC`.
- **44px Minimum Touch Targets**: Mobile buttons and interactive elements enforce 44px touch height on small viewports (`max-width: 768px`).
- **`prefers-reduced-motion`**: Disables fluid keyframe animations for users requesting reduced motion.
