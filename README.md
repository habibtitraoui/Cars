# OBSIDIAN — Luxury Automotive Showroom

A production-quality, cinematic automotive showroom website built with
**Next.js (App Router) + TypeScript**, **Tailwind CSS**, **GSAP +
ScrollTrigger**, **Framer Motion**, **Lenis** and **next-intl**.

> Arabic (`ar`) is the default locale with full RTL support; French (`fr`)
> and English (`en`) are first-class alternatives. Every locale lives behind
> its own route prefix with localized metadata and `hreflang` alternates.

## Highlights

- 🎬 Cinematic preloader (once per session) coordinated with a shared
  `entrance` signal so the hero choreography starts exactly as the curtain lifts
- 🎞 Page-transition curtain with intercepted client-side navigation and
  back/forward handling
- 🧭 Transparent cinematic navigation with collection search, responsive
  full-screen menu, and a locale switcher that preserves the current page and query string
- 🎞 Six-scene scroll-driven homepage journey with pinned reveals, crossfades,
  data-led vehicle callouts, power-curve visualization, and reduced-motion support
- 🏎 Static vehicle catalogue (9 motorcars) with search, category filters
  and sorting
- 📄 Individual vehicle pages with galleries, spec sheets, equipment lists,
  related vehicles and `Car` / `BreadcrumbList` JSON-LD
- 🗣 next-intl with complete `ar` / `fr` / `en` message sets, RTL typography
  rules (letter-spacing is neutralised for connected Arabic script)
- ✨ GSAP ScrollTrigger reveals, parallax, pinned horizontal gallery —
  all gated behind `prefers-reduced-motion`
- 🔍 SEO: localized metadata, canonical/hreflang alternates, `sitemap.xml`,
  `robots.txt`, Open Graph and structured data

## Architecture

```
messages/               ar.json · fr.json · en.json (single source of copy)
public/images/          campaign photography (vehicles, showroom, details)
src/
  app/[locale]/         localized routes (home, inventory, about, showroom, contact)
  app/sitemap.ts        XML sitemap with locale alternates
  components/
    providers/          MotionProvider — Lenis + reveals + curtain transitions
    layout/             Preloader, Header, Footer
    home/ inventory/ vehicle/ contact/ ui/  reusable presentation
  data/                 static vehicle catalogue + showroom facts (types.ts)
  i18n/                 routing, request config, navigation helpers
  lib/                  gsap setup, entrance signalling, utilities
src/proxy.ts            next-intl locale negotiation (Next 16 proxy)
```

**Server components by default**; client components only where interaction
or animation requires it (header, preloader, motion provider, hero,
horizontal gallery, inventory browser, gallery, form).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000 (redirects to /ar)
npm run build    # production build
npm start        # serve the production build
npm run lint     # ESLint
npm run typecheck
```

## Configuration

| Variable             | Purpose                                  | Default                        |
| -------------------- | ---------------------------------------- | ------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for SEO/JSON-LD/sitemap | `https://obsidian-motors.com`  |

## Design system

| Token       | Value     | Role                                   |
| ----------- | --------- | -------------------------------------- |
| `midnight`  | `#0B0D10` | Page background                        |
| `graphite`  | `#171B20` | Raised surfaces                        |
| `gold`      | `#D4A84F` | Gold accent, eyebrows, CTAs            |
| `ivory`     | `#F4F3EF` | Primary text                           |

Typography: **Archivo** (display), **Inter** (body), **Cormorant Garamond**
(editorial), **IBM Plex Sans Arabic** — all bundled via `@fontsource`
(no runtime font CDN).
