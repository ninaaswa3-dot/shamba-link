# Kokonut UI Component Library Skill Guide

> **Skill Name**: `kokonut-ui`  
> **Source**: [Kokonut UI Open Source Library](https://kokonutui.com)  
> **Target Environment**: React 19, TypeScript, Tailwind CSS, Motion v12, Lucide Icons  
> **Local Component Root**: [`src/components/kokonutui/`](file:///c:/Users/DELL/Downloads/shamba%20link/src/components/kokonutui/)  

---

## 📌 Executive Summary

**Kokonut UI** is a collection of 50+ cutting-edge, open-source React & Motion UI components. Built with Tailwind CSS, Lucide icons, and Motion physics, it provides futuristic canvas backgrounds, AI prompt bars, glassmorphic cards, 3D interactive tilt cards, morphic navigation bars, dynamic text effects, and particle action buttons.

This skill equips Antigravity AI agents and developers with the complete design library, copy-paste React code, and usage instructions for every Kokonut UI component installed in the codebase.

---

## 📁 Skill Modules & Category Guides

| Module | Components Included | Location |
| :--- | :--- | :--- |
| 🌌 **Backgrounds** | Flow Field, Beams Background, Background Paths, Shape Hero | [`backgrounds.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/kokonut-ui/backgrounds.md) |
| 🔘 **Buttons** | Attract Button, Gradient Button, Hold Button, Particle Button, Switch Button, Social Button, Command Button, Slide Text Button, V0 Button | [`buttons.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/kokonut-ui/buttons.md) |
| 🃏 **Cards & Layouts** | Bento Grid, Liquid Glass Card, Apple Activity Card, Card Flip, Card Stack, Carousel Cards, Currency Transfer, Mouse Effect Card, Spotlight Cards, Tweet Card | [`cards.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/kokonut-ui/cards.md) |
| 🤖 **AI & Inputs** | Action Search Bar, AI Input Search, AI Voice, AI Loading, AI Prompt Bar, Avatar Picker, File Upload, Team Selector | [`inputs-and-ai.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/kokonut-ui/inputs-and-ai.md) |
| 🧩 **Navigation & Text** | Morphic Navbar, Profile Dropdown, Smooth Drawer, Smooth Tab, Toolbar, Dynamic Text, Glitch Text, Matrix Text, Scroll Text, Shimmer Text, Sliced Text, Swoosh Text, Typewriter | [`navigation-and-texts.md`](file:///c:/Users/DELL/Downloads/shamba%20link/skills/kokonut-ui/navigation-and-texts.md) |

---

## ⚡ Component Catalog Quick Index

### 1. Hero Backgrounds
- **Flow Field** (`flow-field.tsx`): Canvas particle flow field with perlin noise streams, glowing themes, and interactive particle density.
- **Beams Background** (`beams-background.tsx`): Ambient animated glowing light beams with gradient mesh.
- **Background Paths** (`background-paths.tsx`): Dynamic SVG path stroke animation background for landing hero sections.
- **Shape Hero** (`shape-hero.tsx`): Geometric floating 3D glass shapes with spring physics.

### 2. Interactive Buttons
- **Attract Button** (`attract-button.tsx`): Magnetic attraction button that pulls toward the mouse cursor.
- **Particle Button** (`particle-button.tsx`): Bursting particle confetti explosion on click.
- **Hold Button** (`hold-button.tsx`): Long-press / hold to confirm action with radial fill progress.
- **Gradient Button** (`gradient-button.tsx`): Animated glowing gradient border with fluid shine.
- **Switch Button** (`switch-button.tsx`): Morphing toggle switch with spring physics.

### 3. Glassmorphic & 3D Cards
- **Liquid Glass Card** (`liquid-glass-card.tsx`): Realistic fluid glassmorphism with refraction shaders and glossy hover reflections.
- **Bento Grid** (`bento-grid.tsx`): Multi-column feature showcase with staggered entry, hover illumination, and dynamic badges.
- **Mouse Effect Card** (`mouse-effect-card.tsx`): 3D cursor tilt card with localized spotlight illumination.
- **Card Flip** (`card-flip.tsx`): Smooth 180-degree 3D card flip transition on click or hover.
- **Card Stack** (`card-stack.tsx`): Swipeable/expandable card stack for notifications or testimonials.

### 4. AI Controls & Search Bars
- **AI Prompt Bar** (`ai-prompt.tsx`): Modern ChatGPT/Claude-style prompt input with model selectors, attachment chips, and voice visualizer.
- **Action Search Bar** (`action-search-bar.tsx`): Command palette / search bar with instant keyboard shortcuts and filtering.
- **AI Voice Visualizer** (`ai-voice.tsx`): Animated audio frequency wave visualizer for voice search or assistants.

### 5. Navigation & Typography
- **Morphic Navbar** (`morphic-navbar.tsx`): Floating pill navbar with shared `layoutId` active tab indicator.
- **Smooth Tab** (`smooth-tab.tsx`): Fluid tab switcher with animated slide indicator.
- **Glitch Text** (`glitch-text.tsx`): Cyberpunk RGB split glitch text animation on hover/mount.
- **Typewriter** (`type-writer.tsx`): Multi-string sequential typing animation with cursor blink.

---

## 🛠️ Local Installation & Import Pattern

All Kokonut UI components are installed under `@/components/kokonutui/` or `src/components/kokonutui/`.

```tsx
// Example Import Pattern in Shamba Link
import FlowField from "@/components/kokonutui/flow-field";
import LiquidGlassCard from "@/components/kokonutui/liquid-glass-card";
import { MorphicNavbar } from "@/components/kokonutui/morphic-navbar";
import AIInputSearch from "@/components/kokonutui/ai-input-search";
```
