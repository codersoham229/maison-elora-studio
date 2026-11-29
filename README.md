# Maison Élora Studio — Haute Coiffure & Luxury Beauty Sanctuary

> **Independent Showcase Project for Smritora**  
> *A bespoke, editorial-grade commercial salon website designed and built as a standalone digital flagship.*

---

## ✦ Brand Identity & Positioning

**Maison Élora Studio** is a fictional ultra-luxury salon brand located on the tree-lined avenues of Indiranagar, Bengaluru. Positioned at the intersection of Parisian architectural hair design and restorative wellness rituals, the atelier offers an intimate haven for clientele who seek understated elegance and mindful beauty care.

### Visual Direction
- **Editorial Luxury Aesthetic**: High-fashion typography, generous whitespace, asymmetrical editorial layouts, and subtle warm textures.
- **Color Palette**:
  - `Ivory & Cream` (`#FAF7F2`, `#FDFBF7`, `#ECE4D8`): Warm, inviting studio atmosphere.
  - `Champagne & Gold` (`#C5A880`, `#DFCEB8`, `#B9975B`): Muted metallic accents and highlights.
  - `Muted Brown & Taupe` (`#433832`, `#7F736C`, `#2B231E`): Grounded, organic botanical depth.
  - `Noir & Charcoal` (`#151312`, `#1E1B19`, `#262321`): High-contrast editorial grounding.
- **Typography**:
  - Display / Serif: **Cormorant Garamond** (Haute distinction serif titles and quotes).
  - Body & UI / Sans: **Plus Jakarta Sans** (Contemporary, crisp geometry and uppercase tracking).
- **Curated Photography**: High-resolution, magazine-grade imagery showcasing real salon architectures, dimensional balayage, precision cutting, and bridal hair design.

---

## ✦ Features & Page Architecture

### 1. Header & Navigation
- **Sticky Glass Navbar**: Blur-backdrop navigation with smooth scroll anchors.
- **Top Bar**: Highlights operating hours, consultation notices, and direct click-to-call.
- **Direct Concierge Channels**: WhatsApp quick action link, phone link (`tel:+918049207700`), and primary *Reserve* button.
- **Responsive Mobile Drawer**: Accessible flyout menu with numbered editorial links, salon address, and direct call/WhatsApp triggers.

### 2. Homepage Sections
- **Visual Hero**: High-impact editorial headline, layered champagne lighting, credibility metrics (15+ Years Lineage, Ammonia-Free, Private Suites, 4.9★ Acclaim), and dual CTAs.
- **The Atelier Introduction**: Editorial dual-photo collage, founder’s quote from Éléonore Vance, and *Sanctuary Standard* amenities checklist.
- **Signature Treatments**: 4 marquee multi-stage rituals (Caviar Scalp Metamorphosis, French Balayage Couture, 24K Gold Cellular Facial, Royal Bridal Masterpiece) with duration, benefits, and INR pricing.
- **Services & Pricing Showcase**:
  - Category filter tabs:
    1. *Haircuts and styling*
    2. *Hair colouring*
    3. *Hair treatments*
    4. *Skin and facial treatments*
    5. *Bridal and occasion styling*
    6. *Nail care*
  - Comprehensive service cards with duration, illustrative INR prices, and included steps.
- **Master Stylist Collective**: Professional biographies, academy credentials (Paris, London, Lyon), specialties, and direct *Reserve with Stylist* shortcuts.
- **Interactive Visual Gallery**:
  - Filterable image grid by category (*Hair, Color, Facial & Skin, Bridal, Studio Sanctuary*).
  - Full-screen lightbox modal with keyboard navigation (`ESC`, `←`, `→`), image counters, and stylist credits.
- **Client Acclaim & Reviews**: 5-star guest impressions explicitly labelled as illustrative demo content.
- **Location, Hours & Inquiries**:
  - Operating schedule (Tuesday to Sunday + Monday private suite).
  - Full studio address with Google Maps integration.
  - Integrated inline appointment reservation form alongside the modal.
- **Footer**: Rich brand overview, service index, legal/demo disclaimers, and back-to-top control.
- **Floating Concierge Controls**: Quick WhatsApp, click-to-call, and reservation triggers appearing on scroll.

### 3. Appointment Reservation System
- **Comprehensive Validation**:
  - Full Name (minimum 2 characters).
  - Phone Number (valid 10-digit Indian/international phone check).
  - Email Address (RFC format check).
  - Service Selection (syncs with service clicked across the site).
  - Preferred Stylist (optional selection of master artisans).
  - Preferred Date (prevents past dates).
  - Preferred Time slot.
  - Consultation Notes / hair history.
- **Concierge Dispatch Simulation**: Animated transmission state with feedback.
- **WhatsApp Concierge Handover**: Pre-populates the inquiry summary into a direct WhatsApp message.
- **Transparent Demo Notice**: Clearly informs guests that submissions simulate inquiries without charging fees or recording legally binding bookings.

---

## ✦ Tech Stack & Architecture

- **Framework**: Next.js 15 (App Router, Static Generation)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with bespoke brand tokens
- **Icons**: Lucide React
- **Typography**: `@next/font/google` (`Cormorant_Garamond` & `Plus_Jakarta_Sans`)
- **SEO & Structured Data**: Schema.org `BeautySalon` JSON-LD, Open Graph, Twitter Cards, `sitemap.xml`, and `robots.txt`
- **Architecture**:
  ```
  salon-demo/
  ├── public/                  # Static assets & SVG icons
  ├── src/
  │   ├── app/
  │   │   ├── favicon.ico
  │   │   ├── globals.css      # Luxury theme tokens & custom scrollbars
  │   │   ├── layout.tsx       # Root layout, fonts, JSON-LD schema & SEO metadata
  │   │   ├── page.tsx         # Page composition & appointment modal state
  │   │   ├── robots.ts        # Search engine indexing rules
  │   │   └── sitemap.ts       # Automatic sitemap generation
  │   ├── components/
  │   │   ├── AppointmentModal.tsx      # Accessible reservation dialog & validation
  │   │   ├── FloatingActions.tsx       # Floating WhatsApp, phone & reserve actions
  │   │   ├── Footer.tsx                # Studio footer & demo disclaimers
  │   │   ├── GallerySection.tsx        # Filterable grid & keyboard-navigable lightbox
  │   │   ├── HeroSection.tsx           # Large visual hero & trust indicators
  │   │   ├── IntroSection.tsx          # Brand philosophy & sanctuary amenities
  │   │   ├── LocationContactSection.tsx# Address, hours, Google Maps & inline form
  │   │   ├── Navbar.tsx                # Responsive navigation & mobile drawer
  │   │   ├── ReviewsSection.tsx        # Guest reviews marked as demo content
  │   │   ├── ServicesSection.tsx       # Tabbed service menu & INR pricing
  │   │   ├── SignatureTreatments.tsx   # Marquee luxury rituals
  │   │   └── TeamSection.tsx           # Stylist profiles & biographies
  │   ├── data/
  │   │   └── salonData.ts     # Fictional salon info, pricing, stylists, and reviews
  │   └── types/
  │       └── salon.ts         # TypeScript data contracts & models
  ├── docs/
  │   └── screenshots/         # Captured desktop, tablet, and mobile views
  ├── next.config.ts           # Remote image domains configuration
  ├── tailwind.config.ts       # Custom luxury color palette & typography
  ├── tsconfig.json            # Strict TypeScript configuration
  └── package.json
  ```

---

## ✦ Local Development Instructions

### Prerequisites
- Node.js `v18.17+` or `v20+` (tested on Node v22)
- npm `v9+` or `v10+`

### Installation & Launch
1. Navigate into the `salon-demo` directory:
   ```bash
   cd salon-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the local development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. Run code quality verification:
   ```bash
   npm run lint        # ESLint check (0 warnings/errors)
   npx tsc --noEmit    # TypeScript type validation
   ```

5. Build for production:
   ```bash
   npm run build
   ```

6. Preview the production build locally:
   ```bash
   npm run start
   ```

---

## ✦ Vercel Deployment Guide

`salon-demo` is an independent project and is 100% ready for separate zero-configuration deployment to [Vercel](https://vercel.com):

1. **Push `salon-demo` to GitHub / GitLab**:
   You can push this independent folder as its own standalone repository (or configure root directory in a monorepo).
2. **Import Project in Vercel Dashboard**:
   - Framework Preset: **Next.js**
   - Root Directory: `./` (or `salon-demo` if deploying from monorepo root)
   - Build Command: `next build`
   - Output Directory: `.next`
   - Node.js Version: `20.x` or `22.x`
3. **Environment Variables**:
   No mandatory external API keys are required for the client-side showcase.
4. **Deploy**:
   Click **Deploy** to generate a live, production URL.

---

## ✦ Captured Screenshots

Visual previews captured during verification are located in `docs/screenshots/`:
- `01-desktop-hero.png` — Desktop hero banner, brand headline, and navigation
- `02-mobile-view.png` — Mobile responsive layout with drawer and stacked elements
- `03-tablet-view.png` — Tablet viewport verification
- `04-services-view.png` — Services and pricing section
- `05-desktop-inquiry.png` — Contact, hours, Google Maps, and appointment inquiry

---

## ✦ Project Verification Summary

- **ESLint**: Passed with 0 warnings and 0 errors (`npm run lint`).
- **TypeScript**: Passed with strict type safety (`tsc --noEmit`).
- **Next.js Production Build**: All static routes (`/`, `/_not-found`, `/robots.txt`, `/sitemap.xml`) generated without errors.
- **Isolation Guarantee**: The main Smritora website repository was not modified in any way.
- **Safety Policy**: No unauthorized deployments were initiated.

---
*Maison Élora Studio — Crafted with pride as an independent showcase for Smritora.*
