# Liquid Glass Installation & Setup Guide

> **Skill Module**: `liquid-glass / installation-and-setup`  
> **Source Link**: [Ein UI Docs - Installation](https://ui.eindev.ir/docs/installation)  

---

## 📌 Overview

This document details all methods for installing and configuring the **Premium Liquid Glass Component Library** in React, Next.js (App Router / Pages Router), and Vite projects.

---

## 📋 Prerequisites

Before installing liquid glass components, ensure your project meets the following requirements:

- **React**: `^18.0.0` or `^19.0.0`
- **Tailwind CSS**: `v3.x` or `v4.x`
- **Shadcn UI**: Initialized (`npx shadcn@latest init`)
- **Framer Motion / Motion**: Installed (`npm install framer-motion` or `npm install motion`)
- **Lucide Icons**: Installed (`npm install lucide-react`)

---

## 🚀 Installation Methods

### Method 1: Using Shadcn CLI with `@einui` Namespace (Recommended)

#### Step 1: Configure `components.json`
Add the `@einui` registry to your project's `components.json`:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/app/globals.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui"
  },
  "registries": {
    "@einui": "https://ui.eindev.ir/r/{name}.json"
  }
}
```

#### Step 2: Install Liquid Glass Components via CLI

```bash
# Install individual components
npx shadcn@latest add @einui/glass-card
npx shadcn@latest add @einui/glass-button
npx shadcn@latest add @einui/glass-input
npx shadcn@latest add @einui/glass-dialog
npx shadcn@latest add @einui/glass-tabs
npx shadcn@latest add @einui/glass-badge

# Install multiple components in one command
npx shadcn@latest add @einui/glass-card @einui/glass-button @einui/glass-input @einui/glass-tabs
```

---

### Method 2: Manual Installation & Tailored Utility Setup

If you prefer to manually configure Liquid Glass without using the Shadcn CLI registry, follow these steps:

#### 1. Install Core Dependencies
```bash
npm install clsx tailwind-merge framer-motion lucide-react
```

#### 2. Create Utility Helper (`src/lib/utils.ts`)
```ts
import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

#### 3. Update `tailwind.config.js` / Tailwind v4 `@theme`
For Tailwind v3 (`tailwind.config.js`):
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        glass: {
          bg: "rgba(255, 255, 255, 0.05)",
          border: "rgba(255, 255, 255, 0.12)",
          highlight: "rgba(255, 255, 255, 0.2)"
        }
      },
      backdropBlur: {
        xs: "2px",
        "2xl": "40px"
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" }
        }
      },
      animation: {
        "glow-pulse": "glow-pulse 3s ease-in-out infinite"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};
```

For Tailwind v4 (`globals.css`):
```css
@import "tailwindcss";

@theme {
  --color-glass-bg: rgba(255, 255, 255, 0.05);
  --color-glass-border: rgba(255, 255, 255, 0.15);
  --color-glass-highlight: rgba(255, 255, 255, 0.25);
  
  --animate-glow-pulse: glow-pulse 3s ease-in-out infinite;
  
  @keyframes glow-pulse {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 0.85; }
  }
}
```

---

## 🛠️ Verification & Testing

Verify that your installation is working correctly by rendering a simple test component:

```tsx
import { GlassCard } from "@/components/ui/glass-card";

export default function GlassTestPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <GlassCard title="Liquid Glass Initialized">
        <p className="text-white/80">If you see this blurred card with glowing edges, installation is complete!</p>
      </GlassCard>
    </div>
  );
}
```
