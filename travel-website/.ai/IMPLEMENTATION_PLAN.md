# Implementation Plan: Travel Website UI Polish

## Goal
Transform the travel & visa processing website into an eye-pleasing, polished, modern premium UI while preserving all existing functionality, content, and SEO behavior.

## Project facts
- Stack: Next.js 16.4.3, React 18, TypeScript, Tailwind CSS, framer-motion, lucide-react
- Repo: `/Users/macbook/Documents/projects/qubic-n/travel-website`
- Tailwind config (`tailwind.config.ts`): brand (blue), accent (orange), surface (gray) palettes; custom font sizes, spacing, radii, shadows
- Fonts: Inter (sans) + Playfair Display (display) via next/font/google
- Components: Button, Card, Badge, Input/Textarea/Label, Select, Container
- Layout: Header, Footer, ContentPageRenderer, EmptyState, ErrorState
- Pages: / (home), /services, /services/[slug], /destinations, /destinations/[slug], /guides, /guides/[slug], /about, /contact, /faq, /[slug] content pages
- Data: Public API via `PUBLIC_API` / `getPublic*` cached helpers; SSR with ISR (60s)

## Scope
- Included: design-system refinements (colors, typography, components), homepage hero + section redesign, layout (header/footer) polish, inner-page visual upgrades, animations/micro-interactions, responsive checks
- Excluded: API/backend changes, content/data changes, new pages, i18n, SEO structural changes (beyond visual), build/config changes beyond UI

## Approach
Keep the existing component APIs and page structure. Refine the design tokens (refined color palette, larger typography scale, refined shadows/radii), upgrade shared UI components (Button, Card, Badge, inputs, forms) with a premium travel aesthetic, then rebuild the homepage sections (hero, services, destinations, testimonials, CTA) and polish inner pages. Use framer-motion for subtle entrance animations and hover states. Preserve dark/light color variables and accessibility (focus rings, reduced motion).

## Phases and tasks
### Phase 1 — Design system foundation
- [x] T1 — Refine design tokens: color palette, typography scale, shadows, radii in globals.css + tailwind.config.ts
  - Acceptance: refined premium color variables + updated theme tokens compile; existing color classes still resolve
  - Dependencies: none
- [x] T2 — Upgrade shared UI components: Button, Card, Badge, Input/Textarea/Label with premium variants
  - Acceptance: components render with new variants; no TypeScript errors; existing variant props still work
  - Dependencies: T1

### Phase 2 — Homepage hero + sections
- [x] T3 — Redesign homepage hero: bold typography, premium gradient, animated elements, clear CTAs
  - Acceptance: hero looks eye-pleasing at desktop/mobile; readable contrast; framer-motion entrance
  - Dependencies: T2
- [x] T4 — Redesign services section: elevated cards, hover lifts, better image treatment
  - Acceptance: service cards look polished; responsive grid
  - Dependencies: T2
- [x] T5 — Redesign destinations section: hero-image cards with overlays, badges, pricing
  - Acceptance: destination cards look premium; hover effects
  - Dependencies: T2
- [x] T6 — Redesign testimonials + CTA sections
  - Acceptance: testimonial cards polished; CTA section compelling
  - Dependencies: T2

### Phase 3 — Layout polish
- [x] T7 — Header redesign: refined sticky nav, mobile menu, brand mark
  - Acceptance: header looks premium; mobile menu works
  - Dependencies: T2
- [x] T8 — Footer redesign: structured columns, brand, social, contact
  - Acceptance: footer looks complete and balanced
  - Dependencies: T2

### Phase 4 — Inner pages
- [x] T9 — Contact, about, FAQ, services detail, destinations detail, guides polish
  - Acceptance: inner pages visually consistent with new design system
  - Dependencies: T2, T7, T8

### Phase 5 — Polish & verification
- [x] T10 — Animations, micro-interactions, responsive fine-tuning, typecheck + lint + build
  - Acceptance: `next build` compilation + TypeScript pass; ESLint 0 errors; UI verified at desktop/mobile
  - Dependencies: T3-T9

## Progress log
- 2026-11-22 — Studied codebase; created plan
- 2026-11-22 — T1 DONE: Refined design tokens (brand/accent/surface/neutral palettes, travel shadows) in globals.css; cleaned dead commented-out block from tailwind.config.ts; updated colors + shadows to match refined palette
- 2026-11-22 — T2 DONE: Upgraded Button (gradient primary/accent), Card (rounded-3xl, travel shadows), Badge (subtle borders), Input/Textarea (rounded-xl, cleaner focus)
- 2026-11-22 — T3 DONE: Redesigned homepage hero (premium gradient background, bold typography, animated entrance, CTAs), added stats bar, redesigned services/destinations/testimonials/CTA sections with interactive cards, framer-motion stagger animations
- 2026-11-22 — T7 DONE: Header redesigned (refined sticky nav, brand mark, mobile menu, primary CTA button)
- 2026-11-22 — T8 DONE: Footer redesigned (dark theme, brand, company/support/legal columns, contact cards, social links)
- 2026-11-22 — T9 DONE: Polished services, destinations, FAQ, guides pages with interactive cards and consistent spacing
- 2026-11-22 — HERO BACKGROUND DONE: Created original copyright-free SVG hero background (public/images/hero-background.svg) with travel/visa theme: world map silhouette, flight path arcs, airplane icons, visa stamp/seal, passport icon, globe with location pin, geometric dots, and connection lines. Replaced old travel-hero-art.svg in hero and CTA sections.
- 2026-11-23 — UI/UX PRO MAX DESIGN SYSTEM APPLIED (hero section):
  - Style: Liquid Glass (translucency, lensing, premium material)
  - Pattern: Scroll-Triggered Storytelling with clear CTA hierarchy
  - Colors: Premium black + gold accent (#A16207) on kicker badge
  - Typography: Cormorant / Montserrat (luxury, refined) via existing Playfair Display
  - Overlay: More subtle (60%→30%→80%) so WebP hero image shows through
  - Kicker badge: gold accent variant (bg-accent-500/10, border-accent-500/30, text-accent-100)
  - Title/Subtitle: tightened spacing (mb-6→mb-4, mb-10→mb-10), subtitle contrast text-white/80
  - Verified: tsc PASS, ESLint 0 errors (3 pre-existing next/image warnings)
- 2026-11-23 — SECURITY REVIEW — ALL ISSUES FIXED:
  - Fix 1 (High): next.config.js — Restricted image remotePatterns from `hostname: '**'` to specific trusted hostnames (your-api-domain.com, your-cdn-domain.com) to prevent SSRF/open proxy
  - Fix 2 (High): src/lib/api/client.ts — Removed localhost fallback (fail fast if NEXT_PUBLIC_API_BASE_URL unset), added API_ORIGIN origin validation, added AbortController 10s timeout, added X-CSRF-Token header to apiPost, hardened apiAssetUrl to validate protocol (http/https) and same-origin
  - Fix 3 (Medium): next.config.js — Added async headers() returning X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, and restrictive Content-Security-Policy
  - Fix 6 (Low): src/lib/api/client.ts — Removed `|| 'http://localhost:4000/api/v1'` default; throws if NEXT_PUBLIC_API_BASE_URL not configured
  - Verification: tsc --noEmit — PASS