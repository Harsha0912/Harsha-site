# Sriharsha Kondapalli — Portfolio

An editorial portfolio for quantitative research, machine learning systems, and data science work. Built with semantic HTML, CSS, and a small progressive JavaScript layer.

## What is included

- Outcome-led homepage with selected work, experience, About/Now, and contact
- Keyboard-accessible desktop project preview with a static mobile fallback
- Six detailed project case studies
- A `/designs/` comparison gallery with ten distinct, award-inspired portfolio directions
- Responsive layouts down to 320px
- Reduced-motion support, visible focus, skip links, and semantic landmarks
- Open Graph, structured data, sitemap, robots, and a dedicated social card

## Local development

```bash
git clone https://github.com/Harsha0912/Harsha-site.git
cd Harsha-site
npm install
npm run dev
npm run dev:designs # Gallery and all ten concepts on port 4174
```

## Quality checks

```bash
npm run format
npm run lint
npm run lint:css
npm run build
```

The build packages the static source into the Sites-compatible worker at `dist/server/index.js`. The source site can also be served directly for local development.

## Structure

```text
index.html                 Homepage and metadata
styles.css                 Global design system and homepage layout
script.js                  Progressive homepage interactions
menu.js                    Shared progressive mobile navigation
content/portfolio-data.mjs Shared verified content for design concepts
designs/                   Gallery, theme systems, and progressive interactions
images/                    Project and social-preview imagery
projects/*.html            Project case studies
projects/project-page.css  Shared case-study styles
projects/project-page.js   Shared case-study interactions
scripts/design-html.mjs    Semantic HTML renderer for the gallery and concepts
scripts/serve-designs.mjs  Local gallery server
scripts/build-sites.mjs    Sites worker build adapter
```

## Deployment

The public repository is [Harsha0912/Harsha-site](https://github.com/Harsha0912/Harsha-site), and the production site is configured for [GitHub Pages](https://harsha0912.github.io/Harsha-site/).
