# Code Quality Audit — Arghies Catering Services — 2026-04-23

## Overall Score: 7/10
Clean, readable vanilla HTML/CSS/JS with good UX details and structure; main gaps are a non-functional booking form, missing performance optimizations, and scattered magic values outside the CSS variable system.

## Summary
The codebase is well-organized for a static single-page site. Semantic HTML, ARIA labels, and modern JS patterns (IntersectionObserver, passive touch events, unobserve-after-trigger) are all used correctly. CSS custom properties establish a solid design system for the core palette. The biggest gap is the booking form: it passes client-side validation but never sends data anywhere — every inquiry is silently lost. Performance has two low-hanging wins: the hero background image is not preloaded (LCP impact), and gallery/testimonial images load without `loading="lazy"`. Open Graph tags are absent, which matters for a business that drives customers via Facebook. A secondary CSS hygiene issue is ~10 magic color values scattered outside the variable system.

---

## Critical Issues 🔴

- `script.js:149-152` — **Booking form data goes nowhere**
  When the form passes validation, `form.style.display = 'none'` is set and a success message is shown — but no data is sent. Every customer inquiry is silently discarded.
  Fix: Integrate a submission method. Recommended options in order of simplicity:
  1. **Formspree** (`<form action="https://formspree.io/f/YOUR_ID" method="POST">`) — free tier, no backend needed.
  2. **EmailJS** — call `emailjs.send()` in the submit handler.
  3. **WhatsApp pre-fill** — redirect to `https://wa.me/639265702012?text=...` with URL-encoded form data.

---

## Major Issues 🟡

- `index.html:600-628` — **Gallery and testimonial `<img>` tags have no `loading="lazy"`**
  Images are set dynamically via JS but the attributes are absent, causing immediate network requests on page load for all loaded images with no deferral.
  Fix: Add `loading="lazy"` to every `<img class="gallery-img">` and `<img class="testi-review-img">` in HTML; or set `el.loading = 'lazy'` before setting `el.src` in the JS loaders.

- `index.html:5-10` — **No Open Graph / social meta tags**
  Sharing the site on Facebook (the business's primary channel) produces a blank preview card. Critical for a business whose customers share events on social media.
  Fix: Add to `<head>`:
  ```html
  <meta property="og:title" content="Arghies Catering Services – Minglanilla, Cebu" />
  <meta property="og:description" content="Affordable, elegant catering for birthdays, weddings, and events. Starting at ₱280/pax." />
  <meta property="og:image" content="https://yourdomain.com/logos/argies_logo.png" />
  <meta property="og:url" content="https://yourdomain.com" />
  <meta property="og:type" content="website" />
  ```

- `style.css:22` — **No `box-sizing: border-box` in reset**
  The reset zeroes margins and padding but doesn't set `box-sizing`. Elements with explicit `width` + `padding` (e.g. `.pkg-right`, `.contact-form`) may overflow their containers on some edge cases.
  Fix: Add to the reset block:
  ```css
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  ```

- `index.html:9` (style.css:176) — **Hero background image (`bg_homepage.png`) not preloaded**
  This is the Largest Contentful Paint element — it blocks perceived load time significantly on mobile.
  Fix: Add to `<head>`:
  ```html
  <link rel="preload" as="image" href="bg_homepage.png" />
  ```

- `script.js:141` — **Phone validation regex too permissive**
  `^[0-9+\-\s()]{7,15}$` accepts strings like `(((((((` with no digits.
  Fix: Use a tighter pattern: `/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,14}$/.test(v)` or for PH numbers specifically: `/^(09|\+639)\d{9}$/.test(v.replace(/\s/g,''))`.

- `index.html:600-628` — **`alt` text doesn't match randomly-loaded image**
  `alt="Buffet Setup"` is hardcoded but the image loaded is random from the events pool.
  Fix: Set `el.alt` in JS at the same time as `el.src`, or use descriptive-but-generic text like `alt="Arghies Catering event photo"`.

---

## Minor Issues 🟢

- `style.css:837-856` — **~10 magic color values outside CSS variables**
  Colors like `#c0392b`, `#e67e22`, `#f39c12`, `#2980b9`, `#8e44ad`, `#d35a90`, `#f5c87a`, `#444`, `#555`, `#666` appear throughout but are not in `:root`. Maintenance risk when rebranding.
  Fix: Add them to `:root` with semantic names (`--color-beef`, `--color-pork`, etc.) or group the category colors in a dedicated `:root` block.

- `index.html:600-628` — **No `width`/`height` attributes on `<img>` tags**
  Causes Cumulative Layout Shift (CLS) as images load in. Known dimensions should be set; for variable-aspect images use `width="100%" height="auto"` or CSS `aspect-ratio`.

- `script.js:279` — **`Math.random() - 0.5` shuffle is statistically biased** (Fisher-Yates is preferred)
  For a display gallery the bias is invisible, but worth noting for correctness.

- `index.html:847` — **`<script src="script.js">` at body end without `defer`**
  Bottom-of-body positioning is fine, but `defer` in `<head>` is the modern standard and enables browser pre-parsing.

- `style.css:24` — **`scroll-behavior: smooth` on `<html>` duplicates JS smooth scroll**
  Both are active. The CSS one fires on in-page anchor clicks before JS intercepts; the JS one fires for offset-adjusted navigation. On some browsers this causes a double-scroll jank.
  Fix: Remove `scroll-behavior: smooth` from `html` and rely solely on the JS smooth scroll (which already handles navbar offset).

- `qr/` folder — **QR assets not referenced anywhere in the site**
  Dead assets in the repo. Remove or document intended usage.

- `index.html:818` — **Copyright year hardcoded as `2024` in HTML**
  JS corrects this on load, but before JS executes the stale year is visible. Minor, but:
  Fix: Change to `<span id="copyright-year"></span>` (empty) so JS fills it in clean.

---

## Positives ✅

- CSS custom properties used consistently for the core brand palette (`--brown-dark`, `--red-accent`, etc.)
- `clamp()` used correctly throughout for fluid responsive typography
- `IntersectionObserver` used for both reveal animations and stat counters — correct, performant pattern
- `revealObserver.unobserve()` and `statsObserver.unobserve()` called after triggering — prevents redundant callbacks
- `{ passive: true }` on `touchstart` listener — correct for scroll performance
- `rel="noopener noreferrer"` on all external links — good security hygiene
- ARIA labels on hamburger, carousel arrows, and gallery items
- Semantic HTML throughout: `<nav>`, `<section>`, `<footer>`, `<form>`, `<label>`, `<blockquote>`
- Mobile-first responsive design with well-chosen breakpoints (420, 480, 600, 640, 760, 820, 860px)
- Hamburger open/close animation handled entirely in CSS — no JS required
- Package carousel supports both click and touch/swipe — good mobile UX
- Google Fonts loaded with `preconnect` hints — correct performance pattern
- Gallery randomization ensures different experience each visit — nice touch

---

## Priority Action Plan

1. **Fix the booking form** — add Formspree, EmailJS, or WhatsApp redirect so customer inquiries actually reach the business. This is the highest-impact issue by far.
2. **Add Open Graph meta tags** — the business's primary acquisition channel is Facebook; a blank share card loses every social referral.
3. **Preload hero background + add `loading="lazy"` to gallery images** — two changes, one `<link>` and one attribute, that directly improve mobile LCP and reduce wasted bandwidth.
4. **Add `box-sizing: border-box`** — one-line addition to the reset that prevents a class of layout bugs.
5. **Extract magic colors to CSS variables** — low urgency but prevents maintenance pain as the site evolves.
