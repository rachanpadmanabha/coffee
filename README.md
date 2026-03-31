# Coorg Coffee - "From Mist to Cup"

A cinematic, scroll-driven storytelling website celebrating single-estate shade-grown coffee from Kodagu (Coorg), Karnataka - nestled in India's Western Ghats at 1,000 metres above sea level.

Built as an immersive digital experience that traces the journey of a coffee cherry from seedling to cup, through six generations of craft.

---

## Table of Contents

- [Overview](#overview)
- [Live Sections](#live-sections)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Design System](#design-system)
- [Animation Architecture](#animation-architecture)
- [Accessibility](#accessibility)
- [Asset Inventory](#asset-inventory)
- [Scripts](#scripts)
- [License](#license)

---

## Overview

Coorg Coffee is a single-page React application that uses scroll-driven animations, parallax imagery, and rich typography to tell the story of a family-run coffee estate in India's Western Ghats. The site is entirely front-end - no backend, no CMS - designed as a premium brand showcase.

**Key highlights:**

- Cinematic parallax hero with a Ken Burns zoom effect
- Horizontal-scroll story panels on desktop
- 7-stage illustrated journey timeline from seed to cup
- Interactive tabbed processing methods (Washed / Natural / Honey)
- Photo gallery with keyboard-navigable lightbox
- Brew guide cards for Pour Over, French Press, and Espresso
- Animated stat counters triggered on scroll
- Film-grain texture overlay for analog warmth
- Full `prefers-reduced-motion` support
- Responsive from mobile to ultrawide

---

## Live Sections

| # | Section | Component | Description |
|---|---------|-----------|-------------|
| 0 | **Loader** | `Loader` | Lottie coffee animation with staggered "COORG" letter reveal; skippable, shown only on first visit (persisted via `localStorage`) |
| 1 | **Hero** | `Hero` | Full-viewport parallax image of misty Western Ghats sunrise, animated headline, altitude / rainfall / latitude counters |
| 2 | **Origin Story** | `Story` | Four horizontal-scroll panels covering Geography, The Farm, Varietals, and Legacy - pinned scroll on desktop, stacked on mobile |
| 3 | **Journey** | `Journey` | Seven-stage vertical timeline (Planting → Growing → Harvest → Pulping → Sun Drying → Milling → Roasting) with alternating layout and an animated progress line |
| 4 | **Terroir** | `Terroir` | Parallax plantation background with three glassmorphism stat cards (Altitude, Rainfall, Shade Cover) |
| 5 | **Gallery** | `Gallery` | Masonry-style photo grid (12 images) with hover captions and a full-screen lightbox with keyboard navigation |
| 6 | **Process** | `Process` | Tabbed interface comparing Washed, Natural, and Honey processing methods - each with step cards, timeline, flavor profile, and grind recommendation |
| 7 | **Stats** | `Stats` | Animated counters for estate metrics (2 Acres, 1,200+ Trees, 500kg Yield, 6th Generation) with a background Lottie animation |
| 8 | **Sustainability** | `Sustainability` | Four practice cards (Shade-Grown, Zero Pesticides, Water Recycling, Wildlife Corridor) alongside an aerial estate image |
| 9 | **Brew Guide** | `Brew` | Three detailed recipe cards (Pour Over, French Press, Espresso) with ratio/temp/time specs, step-by-step instructions, and tasting notes |
| 10 | **Footer** | `Footer` | Closing quote, Lottie animation, navigation links, location info, and copyright |

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | React 19 | UI rendering |
| **Language** | TypeScript 5.9 | Type safety |
| **Build** | Vite 7 | Dev server & bundling |
| **Styling** | Tailwind CSS 3.4 | Utility-first CSS |
| **Scroll Animations** | GSAP 3 + ScrollTrigger | Parallax, pinned scrolls, scrub animations |
| **UI Animations** | Framer Motion 12 | Enter/exit transitions, hover effects, staggered reveals |
| **Icons** | Lucide React | Consistent icon set |
| **Lottie** | @lottiefiles/dotlottie-react | Animated illustrations (loader, stats, footer) |
| **Routing** | React Router DOM 7 | (Available, not actively used for SPA navigation) |
| **CSS Processing** | PostCSS + Autoprefixer | Vendor prefixes |

---

## Project Structure

```
coffee/
├── public/
├── src/
│   ├── assets/              # PNG images, Lottie files, GIFs
│   ├── components/
│   │   ├── ui/
│   │   │   ├── AnimatedCounter.tsx   # GSAP-driven number counter
│   │   │   ├── Lightbox.tsx          # Full-screen image viewer (dialog)
│   │   │   ├── LottiePlayer.tsx      # Viewport-aware Lottie wrapper
│   │   │   └── ParallaxImage.tsx     # Reusable GSAP parallax image
│   │   ├── Loader.tsx        # First-visit Lottie intro
│   │   ├── Navbar.tsx        # Sticky nav + mobile fullscreen menu
│   │   ├── Hero.tsx          # Parallax hero with Ken Burns
│   │   ├── Story.tsx         # Horizontal-scroll origin panels
│   │   ├── Journey.tsx       # 7-stage vertical timeline
│   │   ├── Terroir.tsx       # Terroir cards + parallax bg
│   │   ├── Gallery.tsx       # Masonry grid + lightbox
│   │   ├── Process.tsx       # Tabbed processing methods
│   │   ├── Stats.tsx         # Animated stat counters
│   │   ├── Sustainability.tsx # Sustainability practices
│   │   ├── Brew.tsx          # Brew guide recipe cards
│   │   └── Footer.tsx        # Footer with Lottie + nav
│   ├── hooks/
│   │   ├── useReducedMotion.ts  # prefers-reduced-motion listener
│   │   └── useInView.ts         # IntersectionObserver hook
│   ├── App.tsx               # Root layout & section composition
│   ├── main.tsx              # React DOM entry
│   └── index.css             # Global styles, Tailwind layers, grain overlay
├── tailwind.config.js        # Custom colors, fonts, animations
├── vite.config.ts            # Vite + React plugin + .lottie asset support
├── tsconfig.json
├── postcss.config.js
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** or any compatible package manager

### Install & Run

```bash
# Clone the repository
git clone <repository-url>
cd coffee

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The site will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview   # Preview the production build locally
```

---

## Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `soil` | `#1C1208` | Primary background - deep earth brown |
| `bark` | `#3B2212` | Section alternates, secondary backgrounds |
| `cherry` | `#8B2500` | CTA buttons, accent highlights |
| `parchment` | `#F5ECD7` | Primary text, headings |
| `mist` | `#D4C9B0` | Secondary/muted text |
| `leaf` | `#3D5A2A` | Sustainability icons, nature accents |
| `gold` | `#C9922A` | Labels, stat numbers, section tags |
| `steam` | `rgba(245,236,215,0.06)` | Glassmorphism tint |

### Typography

| Role | Font | Weight | Usage |
|------|------|--------|-------|
| **Display** | Cormorant Garamond | 300–700, italic | Headlines, pull quotes, nav brand |
| **Body** | DM Sans | 100–1000 | Body text, labels, buttons |

### Responsive Scale

Font sizes use `clamp()` for fluid scaling:

- `display-xl`: `clamp(3rem, 8vw, 7rem)` - Hero headline
- `display-lg`: `clamp(2.5rem, 6vw, 5rem)` - Section titles
- `display-md`: `clamp(2rem, 4vw, 3.5rem)` - Sub-section titles
- `stat`: `clamp(2.5rem, 6vw, 5rem)` - Stat counters

---

## Animation Architecture

The site uses a two-library animation strategy:

### GSAP + ScrollTrigger

Used for scroll-linked animations that require precise scrub control:

- **Hero parallax**: Image shifts down at 25% while content fades up on scroll
- **Horizontal scroll** (Story): Entire panel track translates horizontally, pinned to viewport
- **Journey timeline**: Progress line fills from top to bottom as the user scrolls through stages
- **Terroir parallax**: Background image drifts at a slower rate than foreground content
- **Gallery batch reveal**: Items stagger-animate in batches as they enter the viewport

### Framer Motion

Used for enter/exit transitions, hover micro-interactions, and staggered reveals:

- **Loader**: `AnimatePresence` for smooth fade-out on completion
- **Navbar**: Slide-in on mount, mobile menu fade transitions
- **Hero headline**: Word-by-word staggered entrance
- **Terroir cards**: Spring-based enter animations triggered by `useInView`
- **Process tabs**: `AnimatePresence` with `mode="wait"` for cross-fade tab switching
- **Brew cards**: Hover lift with golden glow box-shadow
- **CTA buttons**: Scale on hover/tap with pulsing glow ring

### Custom Hooks

| Hook | Purpose |
|------|---------|
| `useReducedMotion` | Listens to `prefers-reduced-motion` media query; all animation components check this before running |
| `useInView` | Wraps `IntersectionObserver` with configurable threshold and `once` mode; triggers enter animations |

### Reusable UI Components

| Component | Purpose |
|-----------|---------|
| `AnimatedCounter` | GSAP-tweened number that counts from 0 to target when scrolled into view |
| `ParallaxImage` | Drop-in image with configurable GSAP scroll parallax speed |
| `LottiePlayer` | Viewport-aware `.lottie` player that pauses when off-screen |
| `Lightbox` | Native `<dialog>`-based full-screen image viewer with keyboard arrow navigation |

---

## Accessibility

- All animations respect `prefers-reduced-motion` - animations are disabled entirely when the user has reduced motion enabled
- Semantic HTML: `<section>`, `<nav>`, `<main>`, `<footer>`, `<dialog>`
- ARIA attributes: `aria-label` on interactive elements, `aria-hidden` on decorative elements, `role="tablist"` / `role="tab"` / `role="tabpanel"` on the Process section
- Keyboard navigation: Lightbox supports arrow keys, all interactive elements are focusable
- Image `alt` text: Every image has a descriptive alt attribute
- Skip-loader button for first-visit animation
- `loading="lazy"` and `decoding="async"` on below-fold images

---

## Asset Inventory

### Images (PNG)

| Filename | Subject | Used In |
|----------|---------|---------|
| `coffee3.png` | Misty mountain sunrise | Hero (main) |
| `coffee4.png` | Aerial estate house | Story, Sustainability |
| `coffee178o.png` | Cherries on branch | Journey (Stage 2), Story |
| `coffee8.png` | Hands picking cherries | Journey (Stage 3), Gallery |
| `coffee7.png` | Beans in water | Journey (Stage 4) |
| `coffee6.png` | Sun-drying beds | Journey (Stage 5) |
| `erg.png` | Grinder/roaster machine | Journey (Stage 6) |
| `fwefwrf.png` | Steaming espresso cup | Journey (Stage 7) |
| `hwlrkhgl.png` | Green unprocessed cherries | Journey (Stage 1) |
| `uhluhwrg.png` | Shade plantation sunlight | Terroir, Story |
| `coffe1.png` | Roasted beans texture | Gallery, Stats bg |
| `coffee2.png` | Coffee cherries (dark bg) | Gallery |
| `coffee5.png` | Roasting machine | Gallery |
| `ergf.png` | Parchment beans pile | Gallery |
| `fawef.png` | Brass scoop with beans | Gallery |
| `ljhbwlrgfb.png` | Red cherries close-up | Gallery |
| `ljknr.png` | Ground coffee + steam | Gallery |
| `offwe84.png` | Hands sorting cherries | Gallery |
| `stehes.png` | Basket of harvested cherries | Gallery |
| `weth.png` | Hands holding basket | Story, Gallery |
| `3h2rbfkhjb.png` | Barista latte art | Brew section |

### Lottie Animations

| File | Usage |
|------|-------|
| `Recreating Shingo Suzuki's Coffee Loader.lottie` | First-visit loader screen |
| `coffee_break.lottie` | Stats section background |
| `Coffee love.lottie` | Footer decorative animation |

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check with `tsc` then build for production |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Serve the production build locally |

---

## License

Private project. All images and content are proprietary to the Coorg Coffee Estate.
