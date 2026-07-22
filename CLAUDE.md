# CLAUDE.md

## Project overview

Sriharsha Kondapalli's editorial portfolio and six project case studies. The site is static HTML, CSS, and JavaScript with no runtime dependencies.

## Development commands

```bash
npm run dev       # Live server on port 3000
npm run dev:designs # Design gallery server on port 4174
npm run format    # Prettier for source files
npm run lint      # ESLint for JavaScript
npm run lint:css  # Stylelint for CSS
npm run build     # Package the static site as dist/server/index.js
```

## Architecture

```text
index.html                 Homepage content and metadata
styles.css                 Global tokens, layout, navigation, homepage components
script.js                  Homepage reveals, project preview, active nav, local time
menu.js                    Shared progressive mobile navigation
content/portfolio-data.mjs Shared verified content for design concepts
designs/                   Comparison gallery, runtime, and ten theme systems
images/                    Portfolio and social-preview images
projects/*.html            Six case-study pages
projects/project-page.css  Shared case-study layout and component styles
projects/project-page.js   Shared case-study reveals and navigation state
scripts/build-sites.mjs    Sites worker build adapter
scripts/design-html.mjs    Gallery and concept HTML renderer
scripts/serve-designs.mjs  Local gallery server
```

The homepage is an editorial single page with:

1. A concise positioning hero and direct contact path.
2. A proof/results grid.
3. Four outcome-led selected projects with a progressive desktop preview.
4. A complete six-project archive.
5. About/Now, experience, and contact sections.

The desktop project preview is an enhancement only. Every project title, summary, outcome, and route remains available in the static HTML, and mobile uses a stacked list.

The `/designs/` route is a private design exploration layer. It renders ten independent visual systems from the same truthful content model, while the approved homepage at `/` remains unchanged.

## Design system

- Near-black canvas, warm bone text, signal orange and restrained gold accents.
- Outfit for display typography and Inter for body copy.
- Exact-property transitions; no `transition: all`.
- Interactive controls have at least 44px hit targets and `scale(0.96)` press feedback.
- Headings use balanced wrapping; body copy uses pretty wrapping.
- Images use a pure-white 10% inset outline in the dark theme.
- Motion is limited to transform/opacity and disabled or simplified under `prefers-reduced-motion`.

## Editing guidelines

- Keep truthful portfolio claims and results aligned with their case studies.
- Update `projectData` in `script.js` when changing the four selected homepage projects.
- Keep the six archive routes in `index.html` synchronized with `sitemap.xml`.
- Keep version query strings on shared CSS/JS references when changing cached assets.
- Use existing raster assets; avoid adding decorative SVG illustrations or heavy client-side dependencies.
- Preserve static readability when JavaScript or IntersectionObserver is unavailable.

## Verification checklist

- Run format, JavaScript lint, CSS lint, and build.
- Confirm the homepage and all six project routes return successfully.
- Test desktop and 390px mobile layouts without horizontal overflow.
- Test the mobile menu, keyboard focus, and the desktop project preview.
- Verify visible focus, skip links, reduced motion, and image alternative text.
- Confirm GitHub, LinkedIn, email, canonical, Open Graph, robots, and sitemap URLs.
