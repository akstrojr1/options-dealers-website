# CLAUDE.md — Options Dealers Website

> **Engineering source of truth.** Read this before touching any file in this repo.
> Every session, every task — orient yourself here first, then check `docs/` for design + content details.
>
> Last updated: 2026-05-21

---

## 1. Project identity

**Client:** Options Dealers (note the plural — matches Google Business exactly)
**Location:** Bo. Cañas Marginal, Ponce Bypass Km #227, Ponce, Puerto Rico 00716
**Phone / WhatsApp:** +1 787-913-0101
**Email:** options.ponce.pr@gmail.com
**Facebook:** https://www.facebook.com/optionsdealerpr/
**Instagram:** https://www.instagram.com/optionspr_/
**Current website:** optionspr.com (powered by INV360 — the legacy site we are replacing)

**What this site does:**
A Spanish-first, mobile-first marketing and lead-generation website for a used-car dealership in Ponce, PR. Three primary conversion goals:
1. Browse inventory → contact or visit the lot
2. Request financing qualification
3. Submit a trade-in inquiry ("Vende tu auto")

**Who the customer is:** Working Ponce resident, 25–45, often a first-time or second-car buyer. Browses on a phone, Spanish-first, trusts word-of-mouth. Judges a dealer by warmth and directness, not slick UI. See `docs/01_BRAND_BRIEF.md` for full audience + tone contract.

**Studio context:** This is client zero for a local-business web studio in Puerto Rico. Patterns, conventions, and decisions made here become the template for future clients. Write code and rules that are transferable — not hardcoded to Options Dealers where they don't need to be.

---

## 2. Tech stack

| Layer | Library | Version |
|-------|---------|---------|
| Framework | Next.js (App Router) | ^15.3.2 |
| Language | TypeScript | ^5 (strict) |
| Styling | Tailwind CSS | ^3.4.4 |
| Component library | shadcn/ui (default style, slate base, RSC enabled) | see `components.json` |
| Radix UI primitives | accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, label, select, separator, slot, toast | ^1–2 (see package.json) |
| Animation | motion (evolved from Framer Motion) | ^12.39.0 |
| Icons | lucide-react | ^0.414.0 |
| Utilities | clsx, tailwind-merge, class-variance-authority, tailwindcss-animate | see package.json |
| React | 18 | ^18 |
| Forms | not yet implemented | recommend react-hook-form + zod |
| Analytics | not installed | recommend Plausible (privacy-friendly) |
| Inventory data source | **INV360 API** (pending credentials) | replaces mockCars.ts at launch |

**No 21st.dev components.** Do not introduce them. Stick to shadcn/ui primitives.

---

## 3. Folder structure

The Next.js project root is this folder (`draft/`). The `src/` layout is active and correct.

```
draft/                          ← Next.js project root (you are here)
├── src/
│   ├── app/                    ← App Router routes
│   │   ├── layout.tsx          ← Root layout, Inter font, lang="es-PR"
│   │   ├── page.tsx            ← Inicio (home)
│   │   ├── globals.css         ← Design tokens + Tailwind base
│   │   ├── contacto/
│   │   │   └── page.tsx
│   │   ├── financiamiento/
│   │   │   └── page.tsx
│   │   ├── inventario/
│   │   │   ├── page.tsx        ← Browse + filter + search
│   │   │   └── [slug]/
│   │   │       └── page.tsx    ← Vehicle detail (generateStaticParams + generateMetadata)
│   │   ├── nosotros/
│   │   │   └── page.tsx
│   │   └── vende-tu-auto/
│   │       └── page.tsx
│   ├── components/
│   │   ├── ui/                 ← shadcn primitives (do not hand-edit these)
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── container-scroll-animation.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── select.tsx
│   │   │   ├── separator.tsx
│   │   │   └── toast.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── FeaturedCars.tsx
│   │   ├── FinancingSection.tsx    ← .bak exists; ignore it
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── HomeTestimonial.tsx
│   │   ├── LotShowcase.tsx
│   │   ├── Navbar.tsx
│   │   ├── PorQueOptions.tsx
│   │   ├── QuickContactStrip.tsx
│   │   ├── ShowroomGrid.tsx        ← duplicates CarCard logic with FeaturedCars; extract to CarCard.tsx
│   │   ├── SolicitudVentaForm.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── TradeInSection.tsx
│   ├── data/
│   │   └── mockCars.ts         ← TEMPORARY. Replace with INV360 API calls before launch.
│   ├── lib/
│   │   └── utils.ts            ← cn() helper (clsx + twMerge)
│   └── types/
│       └── inventory.ts        ← Vehiculo + SolicitudVenta interfaces (authoritative)
├── public/
│   └── images/
│       ├── lot-hero.jpg        ← Real photo. Needs WebP conversion before launch.
│       └── logo.png            ← PNG fallback. Get SVG from client.
├── components.json             ← shadcn/ui config
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json               ← alias: @/* → ./src/*
└── package.json
```

**Path alias:** `@/` resolves to `./src/`. All imports must use this. Never use relative `../../` from inside `src/`.

**Do not touch:** `src/components/ui/` — these are shadcn-managed. Add new primitives via `npx shadcn-ui add <component>`, don't hand-edit them.

---

## 4. Workflow

### Running the dev server
```bash
cd draft
npm run dev        # starts on http://localhost:3000
npm run build      # production build
npm run lint       # ESLint
```

### Environment variables
No `.env` file is required today (all data is in `mockCars.ts`). When the INV360 API integration goes live, you will need:
```
INV360_API_KEY=<from inventario360.com>
INV360_DEALER_ID=<Options Dealers account ID>
```
Add these to `.env.local` (never commit). Document them in `.env.example`.

### Image handling
- Hero image: `public/images/lot-hero.jpg` — use `next/image` with `priority` prop for LCP.
- Car photos: come from INV360 CDN URLs. `next.config.ts` already allows all `https://` remote patterns.
- Logo: `public/images/logo.png` — Footer uses `brightness-0 invert` to show it white on dark bg. This is a hack; request the SVG from the client.
- Never put images in `src/`. Images belong in `public/images/` or come from the INV360 CDN.
- Filename convention for any local images: `{vehicleSlug}-{position}.webp` where position ∈ `front34 rear34 side-d side-p int-front int-rear engine odo flaw-1`

### Adding a new page
1. Create `src/app/{route}/page.tsx`
2. Export a default async server component (no `"use client"` unless you need browser APIs or hooks)
3. Add `generateMetadata()` for SEO
4. Add the route to `Navbar.tsx` and `Footer.tsx`
5. Update `docs/03_SITE_MAP.md` status

### Adding a new shadcn component
```bash
cd draft
npx shadcn-ui add <component-name>
```
This writes to `src/components/ui/`. Never add it manually.

---

## 5. Design system

Full details live in `docs/02_PRODUCT.md`. The critical rules for Claude Code:

### Color tokens (defined in `src/app/globals.css`)

> ⚠️ **Token drift notice:** The CSS variable names and values in `globals.css` do not match the semantic intent documented in `02_PRODUCT.md`. The actual values in the file are:
> `--od-gray: #6B7280` (a medium gray — used as body text color)
> `--od-border: #2A2A2A` (very dark — used for dark-mode borders, not light card borders)
> `--od-silver: #E5E7EB` (light — used for light surfaces, not secondary text)
> This is a known inconsistency. Do not introduce new token names. Consolidate in Phase 3 after design review.

| Token | Hex | Role |
|-------|-----|------|
| `--od-red` | `#C0392B` | Primary CTAs, eyebrow pills, prices, active states |
| `--od-black` | `#0D0D0D` | Headings, primary text, footer bg |
| `--od-dark` | `#1A1A1A` | Dark secondary surface |
| `--od-gray` | `#6B7280` | Body / secondary text |
| `--od-border` | `#2A2A2A` | Dark borders |
| `--od-silver` | `#E5E7EB` | Light surface / light borders |
| `--od-white` | `#FFFFFF` | Page background |
| WhatsApp | `#25D366` | **Only** for WhatsApp CTAs — nowhere else |

**Rule:** Use token variables via CSS or Tailwind arbitrary `[var(--od-red)]`. Do not use raw hex in component files. Phase 3 will wire these into `tailwind.config.ts` as `od-*` utility classes.

### Typography
- **Font:** Inter, loaded via `next/font` in `layout.tsx`. No second font family ever.
- Hero H1: `font-black text-5xl md:text-7xl leading-none`
- Section H2: `font-black text-4xl text-od-black mt-4` (always follows an eyebrow pill)
- Card title: `font-black text-xl`
- Secondary text: `text-od-gray` (consolidate away from `text-gray-500`, `text-gray-600`)
- Price: `font-black text-2xl text-[var(--od-red)]` — use `"Comunícate para más info"` when `noPrice: true`
- **Weights used:** black (900), bold (700), semibold (600), medium (500), normal (400). Do not introduce light weights.

### Spacing rhythm
- Section padding: `py-20 px-6 md:px-12`
- Eyebrow → heading: `mt-4`
- Heading → body: `mt-4`
- Body → first content: `mt-8` or `mt-10`
- Card grid gap: `gap-6`
- Card internal padding: `p-6`

### Border radius (four values, no others)
- `rounded-full` — eyebrow pills, avatars, icon circles
- `rounded-2xl` — cards, image containers, info panels
- `rounded-xl` — buttons, inputs, textareas
- `rounded-lg` — compact/secondary buttons, select elements

### Every section starts with an eyebrow pill
```tsx
<span className="inline-block bg-[var(--od-red)] text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest uppercase">
  NOMBRE SECCIÓN
</span>
```
No exceptions. Text is always uppercase.

### Primary CTA
```tsx
<button className="bg-[var(--od-red)] hover:bg-[#A93226] text-white px-8 py-4 rounded-xl font-bold transition-colors">
  Label
</button>
```

### Form inputs
```tsx
<input className="w-full border border-[var(--od-border)] rounded-xl px-4 py-3 text-sm focus:border-[var(--od-red)] focus:outline-none focus:ring-2 focus:ring-[var(--od-red)]/20" />
```
Always pair with a real `<label>`. No placeholder-as-label.

### Motion (motion v12 — installed, not yet wired)
When adding animations in Phase 3:
- Section entrance: `opacity 0→1 + y: 12→0`, 400ms ease-out, `viewport once`
- Card hover: Tailwind transition only (already in place)
- Hero: stagger pill → h1 → body → CTAs, 60ms between, 400ms ease-out
- **Hard cap:** no animation longer than 600ms. If a Ponce buyer on 4G has to wait for animations, cut them.

---

## 6. Page inventory

| Route | Component entrypoint | Status | Notes |
|-------|---------------------|--------|-------|
| `/` | `src/app/page.tsx` | ✅ Built | Hero, FeaturedCars, FinancingSection, TradeIn, About, Testimonials, Contact, Footer |
| `/inventario` | `src/app/inventario/page.tsx` | ✅ Built | ShowroomGrid with filter (tipo, precio, garantía) + sort + search. Pulls `mockCars.ts`. |
| `/inventario/[slug]` | `src/app/inventario/[slug]/page.tsx` | ✅ Built | Hero photo, breadcrumb, price block, WhatsApp/call/finance CTAs with prefilled message, full spec table, similar units. `generateStaticParams` + `generateMetadata` |
| `/financiamiento` | `src/app/financiamiento/page.tsx` | ✅ Built | Page hero, FinancingSection (form), FAQ accordion (5 Qs), CTA strip |
| `/nosotros` | `src/app/nosotros/page.tsx` | ✅ Built | Page hero, About section, 3 commitments grid, Testimonials, visit CTA |
| `/contacto` | `src/app/contacto/page.tsx` | ✅ Built | Page hero, 3-up quick-contact tiles (call/WA/email), ContactSection (info + map + form) |
| `/vende-tu-auto` | `src/app/vende-tu-auto/page.tsx` | ✅ Built | Page hero, 3-step process, SolicitudVentaForm (typed against SolicitudVenta), FAQ |

**Not building (post-launch):** `/blog`, `/preguntas`

---

## 7. Content rules

These are non-negotiable. Violating them ships lies to real customers.

### Real business info — use these exact values everywhere

| Field | Value |
|-------|-------|
| Business name | Options Dealers |
| Address | Bo. Cañas Marginal, Ponce Bypass Km #227, Ponce, PR 00716 |
| Phone | +1 787-913-0101 |
| WhatsApp | +1 787-913-0101 (same number) |
| Email | options.ponce.pr@gmail.com |
| Facebook | https://www.facebook.com/optionsdealerpr/ |
| Instagram | https://www.instagram.com/optionspr_/ |
| Google rating | 4.8★ · 8 reviews (verified 2026-05-21) |

### Hours (from Google, verified 2026-05-21)
Lun–Sáb: 9:00 AM – 6:00 PM · Domingo: Cerrado

### WhatsApp link format
```
https://wa.me/17879130101?text=Hola%2C%20vi%20el%20[MODELO]%20en%20el%20sitio%20web%20y%20quiero%20m%C3%A1s%20informaci%C3%B3n.
```
The vehicle detail page pre-fills this message with the specific car's year/make/model.

### Real testimonials — three approved for use
1. **Joel Medina** (Google, 5★, hace un año): "Los mejores me ayudaron a sacar mi primer vehículo y estoy súper agradecido con ellos, se los recomiendo"
2. **Hileyshka Roig** (Google, 5★, hace 5 meses): "El mejor servicio ⭐️🥇"
3. **Miguel Torres** (Google, 5★, adapted to Spanish): "Son personas muy amables y serviciales. Una tremenda opción para conseguir un vehículo. ¡Los recomiendo!"

Do not add, fabricate, or modify testimonials. If you need a fourth, pull from `docs/04_CONTENT_INVENTORY.md`.

### Language
- **Spanish everywhere** — UI labels, copy, error messages, button text. No English fallbacks in the UI.
- **English in code** — variable names, component names, TypeScript interfaces, comments.
- `lang="es-PR"` is set on `<html>` in `layout.tsx`. Keep it.

### Fake content that must never appear on the live site
- Placeholder stats ("2,500+ Clientes", "10+ Años" without verification)
- Countdown timers or "solo quedan X" pressure badges that aren't real
- Stock photos of cars not on the lot
- Invented reviews or testimonials
- Social media links to accounts that don't belong to Options Dealers

---

## 8. Forbidden patterns (hard rules)

These apply to every file you touch.

```
❌ No inline style={{ color: '#C0392B' }} — use tokens or Tailwind
❌ No raw hex in className (bg-[#C0392B]) — use [var(--od-red)] until config is updated
❌ No <img> without alt attribute (empty alt="" only for purely decorative)
❌ No Math.random() in render (hydration mismatch)
❌ No "use client" unless you actually need browser APIs or hooks
❌ No untyped any in TypeScript
❌ No emoji as UI icons — use lucide-react
❌ No placeholder text as the only label on form inputs
❌ No focus:outline-none without a visible replacement focus ring
❌ No new font family — Inter only
❌ No new border-radius values — use the four documented above
❌ No fabricated stats, reviews, or business info
❌ No animations longer than 600ms
❌ No fetching inventory data from an endpoint that exposes more fields than needed (price leakage, owner notes)
```

---

## 9. Performance + accessibility floor

Every page must clear these bars before shipping.

**Performance (Lighthouse mobile):**
- Performance score ≥ 90
- LCP < 2.5s on mid-tier Android over 4G
- CLS < 0.05
- Hero image: WebP/AVIF, max 200KB, `priority` prop on `next/image`
- Total JS on Inicio: < 150KB gzipped

**Accessibility:**
- WCAG AA contrast: 4.5:1 body, 3:1 large text (tokens already pass — see `docs/02_PRODUCT.md §10`)
- All interactive elements keyboard-reachable and have visible focus states
- Touch targets ≥ 44×44px (card CTAs currently at `py-2.5` ≈ 36px — increase to `py-3` on mobile)
- Form inputs have real `<label>` elements (not placeholder-only)
- `lang="es-PR"` on `<html>` ✅

**Open Graph:** Every page needs `og:title`, `og:description`, `og:image` so WhatsApp/Facebook link previews look correct. `generateMetadata()` is the place.

---

## 10. Pending work (Phase 3 cleanup)

In priority order. These are known debts — don't create new instances of them.

1. **Extract `CarCard` component** — the car card pattern is duplicated in `FeaturedCars.tsx` and `ShowroomGrid.tsx`. Extract to `src/components/CarCard.tsx`.
2. **Replace all hardcoded hex** with token classes once `tailwind.config.ts` surfaces `od-*` utilities.
3. **Migrate `<img>` → `next/image`** throughout — Hero with `priority`, car cards without.
4. **Replace emoji icons** in `ContactSection.tsx` (📍📞🕐) with lucide: `MapPin`, `Phone`, `Clock`.
5. **Real testimonials** — `TestimonialsSection.tsx` still has placeholder Spanish. Replace with the three approved reviews above.
6. **Derive vehicle count** — `ShowroomGrid.tsx` line ~72 hardcodes "16 vehículos disponibles". Derive from `mockCars.length` (and later from the INV360 response).
7. **Add visible focus states** — several inputs use `focus:outline-none` without a ring replacement.
8. **INV360 API integration** — replace `src/data/mockCars.ts` with live API calls. Credentials pending from inventario360.com.
9. **Logo SVG** — current PNG uses `brightness-0 invert` hack in footer. Get the real SVG.
10. **Hero image WebP** — convert `lot-hero.jpg` to `.webp` (target ≤ 200KB).

---

## 11. Key documents

Read these in order when starting a new feature or making a design decision.

| Doc | What it governs |
|-----|----------------|
| `CLAUDE.md` (this file) | Engineering conventions, stack, workflow |
| `docs/02_PRODUCT.md` | Design language contract — components, motion, icons, forbidden patterns |
| `docs/01_BRAND_BRIEF.md` | Voice, audience, tone — what Options Dealers sounds and feels like |
| `docs/03_SITE_MAP.md` | Page status, section breakdown, what's built vs. placeholder |
| `docs/04_CONTENT_INVENTORY.md` | Real business data — NAP, hours, contacts, testimonials, photo checklist |
| `docs/ROADMAP.md` | Phase plan — what's in scope for each phase |

If this file conflicts with `02_PRODUCT.md`, this file wins on engineering decisions. `02_PRODUCT.md` wins on design decisions. They should not conflict — if they do, resolve it before continuing.

---

*This is the source of truth. If anything in the codebase conflicts with a rule here, the codebase is wrong.*
