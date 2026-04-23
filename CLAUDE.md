# CLAUDE.md — Arghies Catering Services

## Project
Static single-page marketing + booking website. HTML/CSS/Vanilla JS only. No build step.

## Conventions
- No framework, no bundler — keep it that way unless explicitly agreed
- All styles in `style.css`; all JS in `script.js`
- Asset folders: `logos/`, `events/`, `buffet/`, `reviews/`, `qr/`
- Images use kebab-case names when added manually; Facebook-export filenames kept as-is

## Key IDs & Classes
- Sections: `#home` `#about` `#packages` `#menu` `#addons` `#how-it-works` `#gallery` `#testimonials` `#contact`
- JS hooks: `.reveal` (IntersectionObserver fade-in), `.stat-number[data-target]` (counter), `.pkg-carousel-*` (carousel)

## Known Pending Work
- Wire gallery images (`#gal-*` items have empty `src=""`)
- Wire testimonial review images (empty `src=""`)
- Add booking form submission (currently no backend/endpoint)

## Do Not
- Do not add a framework or build tool without explicit discussion
- Do not inline styles or scripts in `index.html`
- Do not commit secrets or API keys
