<div align="center">

# FORMA — Architecture & Interiors

**Thoughtful spaces. Timeless design.**

*A self-initiated architecture and interior design studio concept by [FortPixel](https://fortpixel.com/).*

![Next.js](https://img.shields.io/badge/Next.js-16.5.0-26241F?style=flat-square&logo=next.js&logoColor=F3EFE9)
![TypeScript](https://img.shields.io/badge/TypeScript-5-484936?style=flat-square&logo=typescript&logoColor=F3EFE9)
![Tailwind_CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-796854?style=flat-square&logo=tailwindcss&logoColor=F3EFE9)
![Motion](https://img.shields.io/badge/Motion-14.14.0-AA9784?style=flat-square)

<br />

<img src="public/images/hero/hero-desktop.webp" alt="FORMA — Architecture & Interiors Hero" width="100%" />

</div>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Design Philosophy](#design-philosophy)
- [Website Features](#website-features)
- [Featured Architectural Concepts](#featured-architectural-concepts)
- [Technology Stack](#technology-stack)
- [AI-Powered Creative Workflow](#ai-powered-creative-workflow)
- [Website Structure](#website-structure)
- [Project Architecture](#project-architecture)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Performance & Accessibility](#performance--accessibility)
- [Ownership & Attribution](#ownership--attribution)

---

## Project Overview

**FORMA — Architecture & Interiors** is an independent architecture and interior design studio concept exploring the relationship between space, material, light, and human experience.

Developed as a self-initiated portfolio project by **[FortPixel](https://fortpixel.com/)**, FORMA translates the calm, understated luxury of an editorial architecture publication into a modern interactive web experience.

> *Disclosure: FORMA is a fictional architecture studio concept created to showcase FortPixel's creative direction, editorial UI/UX design, and full-stack web development capabilities. Proposed live domain: `https://forma.fortpixel.com/` (not yet deployed).*

---

## Design Philosophy

The visual language pairs warm, monochromatic materiality with oversized editorial serif typography and generous negative space:

- **Architectural Minimalism**: Clean 12-column grids, thin horizontal rules, and restrained UI chrome.
- **Editorial Typography**: `Cormorant Garamond` for oversized display headlines and `Manrope` for crisp, readable body copy and uppercase editorial labels (`.label-editorial`).
- **Tactile Colour Palette** (from `src/app/globals.css`):
  - Warm Ivory: `#F3EFE9` (primary background)
  - Soft Sand: `#D6C5B1` (borders & subtle surfaces)
  - Natural Taupe: `#AA9784` (secondary accents & stage numbers)
  - Deep Earth: `#796854` (editorial labels & metadata)
  - Muted Olive: `#484936` (primary CTA pills)
  - Warm Ink: `#26241F` (headings, body text, & dark philosophy band)
- **Subtle Cinematic Motion**: Smooth scrolling via Lenis, masked hero typography reveals, and scroll-triggered section entrances respecting `prefers-reduced-motion`.

---

## Website Features

- **Cinematic Hero**: Full-viewport (`100svh`) desktop and dedicated portrait mobile photography with oversized `FORMA` wordmark, subtle radial readability scrim, and discreet scroll indicator.
- **Branded Opening Sequence**: Session-once masked `FORMA` title reveal (`PageLoader`) that never blocks content.
- **Interactive Services**: Desktop split-view with live image switching and mobile-friendly expandable descriptions.
- **Asymmetric Project Gallery & Filtering**: Accessible category filtering (`All`, `Residential`, `Interiors`, `Commercial`, `Hospitality`) on `/projects`.
- **Dynamic Project Detail Pages**: Full editorial case studies with design narrative, material palette swatches, previous/next navigation, and an accessible fullscreen image lightbox.
- **Architecture Journal**: Four complete editorial essays on materiality, natural light, timelessness, and indoor-outdoor living.
- **Validated Enquiry Form**: Client-side Zod-validated project enquiry form on `/contact` with clear concept-demonstration feedback.

---

## Featured Architectural Concepts

All six projects are fictional design studies supported by AI-generated architectural visualizations:

| # | Project | Category | Cover |
|---|---|---|---|
| `01` | **The Courtyard House** | Residential Architecture | [View Asset](public/images/projects/courtyard-house/cover.webp) |
| `02` | **Still Residence** | Residential Interiors | [View Asset](public/images/projects/still-residence/cover.webp) |
| `03` | **The Collective** | Commercial Architecture | [View Asset](public/images/projects/the-collective/cover.webp) |
| `04` | **Earth & Horizon** | Hospitality Design | [View Asset](public/images/projects/earth-and-horizon/cover.webp) |
| `05` | **Origin Café** | Commercial Interiors | [View Asset](public/images/projects/origin-cafe/cover.webp) |
| `06` | **Between Shores** | Residential Architecture | [View Asset](public/images/projects/between-shores/cover.webp) |

---

## Technology Stack

Verified from `package.json`:

- **Framework**: Next.js `16.5.0` (App Router, Turbopack)
- **Language**: TypeScript `^5`
- **UI & Styling**: React `19.3.1`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Motion & Scrolling**: `motion` `^14.14.0`, `lenis` `^1.3.30`
- **Icons**: `lucide-react` `^1.87.0`
- **Validation**: `zod` `^4.6.7`
- **Image Optimization**: `sharp` `^0.35.6` (build-time WebP conversion) & `next/image`

---

## AI-Powered Creative Workflow

1. **Asset Manifest**: All visual slots were planned in [ASSET_MANIFEST.md](ASSET_MANIFEST.md) with consistent material, lighting, and compositional direction.
2. **Gemini Image Generation**: 15 original architectural photographs were generated before reaching the model's quota limit (`RESOURCE_EXHAUSTED` HTTP 429).
3. **Local WebP Optimization**: [scripts/optimize-images.mjs](scripts/optimize-images.mjs) processes the generated photography with `sharp` into 25 local `.webp` assets under `public/images/`, ensuring zero external image dependencies.

---

## Website Structure

| Route | Purpose |
|---|---|
| `/` | Homepage (Hero, Studio Intro, Selected Work, Philosophy, Services, Methodology, Journal, Contact CTA) |
| `/studio` | Studio philosophy, design ethos, and methodology |
| `/projects` | Filterable asymmetric project index |
| `/projects/[slug]` | Dynamic project detail pages (6 static routes) |
| `/services` | Detailed architectural & interior design disciplines |
| `/journal` | Architecture & design journal index |
| `/journal/[slug]` | Dynamic journal article pages (4 static routes) |
| `/contact` | Project enquiry demonstration form |
| `/privacy` | Concept project & privacy disclosure |
| `/sitemap.xml` & `/robots.txt` | Generated SEO metadata routes |

---

## Project Architecture

```text
forma-architecture-fortpixel/
├── ASSET_MANIFEST.md          # Architectural photography manifest
├── public/images/             # Optimized local WebP assets (hero, studio, services, projects, journal, contact, og)
├── scripts/optimize-images.mjs
└── src/
    ├── app/                   # Next.js App Router pages, layout, globals.css, sitemap, robots
    ├── components/
    │   ├── forms/             # Zod-validated ContactForm
    │   ├── layout/            # Header, Footer, PageLoader, SmoothScroll
    │   ├── motion/            # Reveal animation wrapper
    │   ├── projects/          # ProjectsFilterGrid, ProjectGalleryLightbox
    │   └── sections/          # 8 homepage editorial sections
    ├── data/                  # Centralized projects, services, and journal data
    └── types/                 # TypeScript interfaces
```

---

## Getting Started

### Prerequisites

- Node.js `20+` (verified on Node `v24.20.0`)
- npm

### Installation & Local Development

```bash
git clone https://github.com/sarasithagalagama/forma-architecture-fortpixel.git
cd forma-architecture-fortpixel
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Scripts

```bash
npm run dev      # Start Next.js development server
npm run build    # Create optimized production build
npm run start    # Start production server
npm run lint     # Run ESLint
npx tsc --noEmit # Run TypeScript type checking
```

---

## Deployment

Designed for **Cloudflare Pages** (100% free-tier compatible via Next.js static export `output: 'export'`):

- **Framework Preset**: Next.js (Static HTML Export)
- **Build Command**: `npm run build`
- **Build Output Directory**: `out`
- **Node.js Version**: `20` or `24` (set `NODE_VERSION=20` in Environment Variables if needed)
- **GitHub Automatic Deployments**: Connect the `forma-architecture` repository in Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
- **Custom Domain**: Add `forma.fortpixel.com` under **Custom domains** in the Cloudflare Pages project settings.

---

## Performance & Accessibility

- **Optimized Local Imagery**: All images are served locally as `.webp` via `next/image` with responsive `sizes` and `priority` on hero assets.
- **Font Optimization**: `Cormorant_Garamond` and `Manrope` loaded via `next/font/google` with `display: 'swap'`.
- **Accessibility**: Semantic HTML landmarks, keyboard-accessible dialogs/lightbox (`Escape`, `ArrowLeft`, `ArrowRight`), visible focus rings, and `prefers-reduced-motion` support.

---

## Ownership & Attribution

**Designed & Developed by FortPixel**

We bring creative design, digital marketing and technology together to build stronger brands, smarter businesses and meaningful digital experiences.

Website: [https://fortpixel.com/](https://fortpixel.com/)

> *FORMA is a self-initiated architecture and interior design website concept developed by FortPixel. The architectural projects and visualizations are fictional and created for creative and portfolio demonstration purposes.*
