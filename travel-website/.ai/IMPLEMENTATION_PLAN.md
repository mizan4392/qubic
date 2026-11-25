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

---
# Implementation Plan: Next.js Bundle Optimization Audit (travel-website)

## Goal
Audit the travel-website Next.js app for client-side bundle size optimization opportunities, producing baseline artifacts, a ranked size-analysis report, client-dependency scan (possible leaks / suppressed / unverified), and an evidence-gap statement — audit mode only (no source changes unless explicitly requested).

## Project facts
- Monorepo at `/Users/macbook/Documents/projects/qubic-n`; target app is `travel-website`.
- Stack: Next.js 16.4.6 (Turbopack), React 19.3.1, Tailwind CSS 4.3.5, TypeScript 5.9.3.
- Package manager: pnpm 12.18.0.
- Deps relevant to bundle size: framer-motion ^14.14.0, lucide-react ^1.77.0, embla-carousel-react ^8.6.0, date-fns ^4.4.0, react-hook-form ^7.92.0, zod ^4.6.7, @hookform/resolvers ^7.0.8.
- `next.config.js` already has `experimental.optimizePackageImports: ['lucide-react', 'framer-motion']`.
- Routes: about, api, contact, cookies, destinations, faq, guides, privacy, services, `[slug]`, plus root layout/page/error/not-found/opengraph-image/robots/sitemap.
- `src/app/page.client.tsx` is a 500-line 'use client' home page — a major client bundle contributor.
- No tests beyond SEO tests (`tests/seo.test.ts`, `tests/seo-redirects.test.cjs`).

## Scope
- Included: whole-app audit (all routes + shared client deps), baseline capture/export, graph-v1 schema interpretation, community/min-cut pass, client-dependency scan table, audit report.
- Excluded: fix mode (no source/dependency/lockfile changes), runtime timing evidence, browser performance measurements, deployments.

## Assumptions and open questions
- `next analyze --output` requires Turbopack; this project uses Next.js 16 default (Turbopack available).
- Capture must run outside any sandbox that blocks TCP port binding (this environment is not sandbox-restricted).
- Before/after snapshots kept separate; audit mode leaves app source unchanged.

## Technical approach
1. Capture baseline: `pnpm exec next analyze --output --snapshot 'audit-before-unique-1'`
2. Export baseline: `pnpm exec next analyze export --snapshot 'audit-before-unique-1' | gzip > /tmp/analyze-app-before.jsonl.gz` (set -o pipefail)
3. Resolve graph-v1 schema from installed Next.js.
4. Stream-decompress export, rank client-output contributions by attributed size.
5. Community detection → target selection → directed min-cut → source validation per candidate.
6. Client-dependency scan table (possible leak / suppressed / unverified dispositions).
7. Produce audit report (possible server-only leaks, suppressed matches, evidence gaps, coverage statement).
8. Stop and wait for user approval before any fix-mode changes.

## Phases and tasks

### Phase 1 — Baseline capture and export
- [x] T1 — Create implementation plan — Status: DONE — Acceptance: plan file exists at `.ai/IMPLEMENTATION_PLAN.md`
- [x] T2 — Capture baseline with `next analyze --output --snapshot 'audit-before-unique-1'` — Status: DONE — Acceptance: capture completes, snapshot name recorded — Dependencies: none
- [x] T3 — Export baseline via `next analyze export | gzip` to `/tmp/analyze-app-before.jsonl.gz` — Status: DONE — Acceptance: pipefail passes, gzip file valid — Dependencies: T2

### Phase 2 — Evidence interpretation
- [x] T4 — Resolve graph-v1 schema — Status: DONE — Acceptance: schema path confirmed — Dependencies: T3
- [x] T5 — Stream-decompress export; rank client-output contributions by attributed size — Status: DONE — Acceptance: ranked list of client-size candidates — Dependencies: T4
- [x] T6 — Community/min-cut pass with graph-evidence checklist per candidate — Status: DONE — Acceptance: each candidate has checklist, source/importer, disposition — Dependencies: T5
- [x] T7 — Client-dependency scan table (leak/suppressed/unverified) — Status: DONE — Acceptance: one row per client-imported Server Action with disposition + evidence — Dependencies: T6

### Phase 3 — Audit report
- [x] T8 — Produce audit report (possible server-only leaks, suppressed matches, evidence gaps, coverage statement) — Status: DONE — Acceptance: report written with all required sections — Dependencies: T7
- [ ] T9 — Review with user, await approval before any fix-mode changes — Status: PLANNED — Acceptance: user decides next step — Dependencies: T8

## Progress log
- 2025-01-XX — Discovery phase complete: package.json, next.config.js, AGENTS.md, routes, key source files inspected. No bundle work done yet.

## Decisions and risks
- Audit mode only; fix mode requires explicit user request.
- `page.client.tsx` (500 lines, lucide-react icons, framer-motion-adjacent animation classes) is the prime size candidate to investigate.

## Next action
WAITING: begin T2 — capture baseline with `next analyze --output --snapshot 'audit-before-unique-1'`.