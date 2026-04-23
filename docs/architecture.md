# Architecture — Arghies Catering Services Website

Generated: 2026-04-23

## Overview
Single-page static marketing and booking website for Arghies Catering Services, a family-run catering business in Minglanilla, Cebu. No backend — all state is client-side. The booking form submits via the browser (currently no server integration).

## System Diagram

```
┌──────────────────────────────────────────────────────┐
│                     Browser                          │
│                                                      │
│  index.html ◄──── style.css                         │
│      │                                               │
│      └──── script.js                                │
│                                                      │
│  Static assets:                                      │
│    logos/ · events/ · buffet/ · reviews/ · qr/      │
└──────────────────────────────────────────────────────┘
         │
         │ (static file serving — no server logic)
         ▼
    Static Host
```

## Page Sections (in order)
| Section | ID | Purpose |
|---|---|---|
| Navbar | `#navbar` | Sticky nav with scroll-spy, hamburger |
| Hero | `#home` | Brand tagline + CTA buttons |
| Stats | `#stats` | Animated counters (events, guests, price, satisfaction) |
| About | `#about` | Business story + 3 value cards |
| Packages | `#packages` | 3-slide carousel (Catering, Packed Meals, Cocktail) |
| Menu | `#menu` | Filterable 55-dish grid |
| Add-ons | `#addons` | Tents, Lechon, Chicken Cordon |
| How It Works | `#how-it-works` | 3-step booking flow |
| Gallery | `#gallery` | 6-item photo grid (images not yet wired) |
| Testimonials | `#testimonials` | 3 client review image cards (not yet wired) |
| Contact | `#contact` | Info panel + booking form |
| Footer | — | Links, contact, copyright |

## JavaScript Modules (all in script.js)
- **Navbar scroll effect** — `.scrolled` class, active link tracking
- **Back-to-top button** — show/hide + smooth scroll
- **Hamburger menu** — mobile nav toggle
- **Smooth scroll** — all `a[href^="#"]` anchors
- **Menu filter** — category buttons + live count display
- **Package carousel** — prev/next arrows, dot indicators, drag/swipe
- **Stats counter** — IntersectionObserver animated count-up
- **Reveal animation** — IntersectionObserver fade-in on `.reveal` elements
- **Booking form** — client-side validation (name, phone, date, guests)
- **Copyright year** — auto-updates from `new Date()`

## Coupling Map
- `index.html` → `style.css` (all visual layout)
- `index.html` → `script.js` (all interactivity via IDs/classes)
- `script.js` has NO external dependencies (pure vanilla JS)
- Gallery and Testimonials sections have empty `src=""` attributes — images need to be wired

## Known Gaps
1. **Gallery images** — `src=""` on all 6 gallery items; needs actual photo paths from `events/` or `buffet/`
2. **Testimonial images** — `src=""` on all 3 review cards; needs paths from `reviews/`
3. **Booking form backend** — form collects data but has no submission endpoint (no `action`, no fetch)
4. **Copyright year** — hardcoded `2024` in HTML; script auto-corrects but only after JS loads
