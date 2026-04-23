# Stack — Arghies Catering Services

Generated: 2026-04-23

## Type
Static website (single-page, no build step)

## Languages & Technologies
| Layer | Technology |
|---|---|
| Markup | HTML5 (semantic) |
| Styling | CSS3 (vanilla, custom properties) |
| Scripting | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts (Playfair Display, Nunito) |
| Image processing (dev) | Jimp (Node.js devDependency, used for asset scripts) |

## Entry Points
- `index.html` — single-page site, all sections inline
- `style.css` — all styles
- `script.js` — all interactivity

## Asset Folders
| Folder | Contents |
|---|---|
| `logos/` | Brand logos (argies_logo.png, klentlogo.png) |
| `events/` | Event photos (Facebook CDN-style filenames, ~100 JPGs) |
| `buffet/` | Buffet setup photos |
| `reviews/` | Client review screenshots |
| `qr/` | QR code assets |

## No Build System
- No bundler (Webpack, Vite, Parcel)
- No framework (React, Vue, Angular)
- No CSS preprocessor (Sass, PostCSS)
- `package.json` exists only for `jimp` devDependency (image processing scripts)

## Browser Target
Mobile-first, modern browsers. Responsive via CSS media queries.

## Deployment
Static hosting (files served as-is). No server-side logic.
