# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for Sriharsha Kondapalli featuring a modern, animated single-page design with sections for introduction, projects, experience, and contact information. Built with vanilla HTML, CSS, and JavaScript with sophisticated animations and effects.

## Development Commands

```bash
# Start development server with live reload (port 3000)
npm run dev

# Format all files (HTML, CSS, JS, JSON, MD)
npm run format  

# Lint JavaScript files
npm run lint

# Lint CSS files  
npm run lint:css

# Build optimized version
npm run build

# Deploy to GitHub Pages
npm run deploy

# Quick start with dependency check
./start.sh
```

## Architecture Overview

### Site Structure
```
/
├── index.html              # Main landing page (single-page with sections)
├── styles.css              # Main CSS with design tokens and all component styles
├── script.js               # Main JS: cursor glow, scroll reveals, glow cards, magnetic elements
├── images/
│   ├── prosperity.png      # IMC Prosperity project image
│   └── neural-networks.png # Neural Networks project image
└── projects/
    ├── project-page.css    # Shared CSS for all project case study pages
    ├── project-page.js     # Shared JS for project pages (reveals, glow, nav)
    ├── prosperity.html     # IMC Prosperity Trading Competition
    ├── neural-networks.html # Neural Networks from Scratch
    ├── litigation-signals.html # Litigation Signal Generation
    ├── lazy-prices.html    # Lazy Prices ML Model
    ├── asset-pricing.html  # Asset Pricing Replications
    └── enterprise-ai.html  # Enterprise AI Assistant (LyondellBasell)
```

### Key Features
1. **Bento Grid Projects**: Cards link to individual case study pages
2. **Project Case Studies**: Full-page deep dives with hero, problem, technical, outcomes sections
3. **Animated Background**: Dot grid with cursor-following glow
4. **Smooth Scrolling**: Custom implementation with navbar state changes
5. **Intersection Observer**: Scroll-triggered reveal animations (data-reveal)
6. **Glow Card Effect**: Mouse-tracking gradient borders on cards
7. **3D Tilt**: Bento cards tilt on hover (perspective transform)
8. **Magnetic Elements**: Subtle follow-cursor on interactive elements

### CSS Architecture
- Design tokens in `:root` (--bg, --accent, --border, --font-heading, etc.)
- Gold accent: #c8a44e, Background: #09090b
- Fonts: Outfit (headings), Inter (body)
- Glass morphism effects with backdrop-filter
- Responsive breakpoints at 480px, 768px, 900px

### JavaScript Patterns
- Throttled scroll handlers with RAF
- Intersection Observer for element animations (data-reveal -> .visible)
- Mouse-tracking glow borders on .glow-card elements
- 3D perspective tilt on bento cards
- Magnetic pull on [data-magnetic] elements

## Important Implementation Details

### Animation System
- Uses `transform: translateZ(0)` and `will-change` for GPU acceleration
- Gradient orbs animated with `@keyframes float` for continuous movement
- Parallax effect on hero section using scroll-based transforms
- All animations check for `prefers-reduced-motion` preference

### Project Tab System
The `showProject()` function manages content switching:
- Removes `.active` class from all content/tabs
- Adds `.active` to selected content/tab
- Uses CSS display property for visibility

### Performance Considerations
- Navbar uses `requestAnimationFrame` for scroll detection
- Intersection Observer disconnects after animation
- Animations use `contain: layout style paint` for optimization
- Throttled scroll handlers at 16ms (60fps)

## Known Issues & Considerations

1. **No Build Process**: Despite npm scripts, site runs directly from source files
2. **Hard-coded Content**: All portfolio content is directly in HTML
3. **TODO markers**: Some project pages have `[TODO]` comments where specific data needs to be filled in by Harsha

## Development Guidelines

- Edit `styles.css` for global design changes, `projects/project-page.css` for project page styles
- Edit `script.js` for main page behavior, `projects/project-page.js` for project page behavior
- All bento cards in index.html are `<a>` tags linking to project pages
- Project pages reference `../styles.css` and `../images/` for shared assets
- Test all animations on both desktop and mobile viewports
- Verify smooth scrolling behavior when adding/removing sections
- Ensure all gradient animations maintain 60fps performance

## Testing Checklist

- [ ] All 6 bento cards link to correct project pages
- [ ] All project pages load styles/JS/images correctly
- [ ] "Back to Projects" navigation works from all project pages
- [ ] Smooth scroll to all sections on main page
- [ ] Navbar becomes "scrolled" state after 60px scroll
- [ ] Scroll reveal animations trigger on all pages
- [ ] Glow card effects work on project pages
- [ ] All pages responsive at 480px, 768px, 900px breakpoints
- [ ] Animations run at 60fps
- [ ] Page loads under 3 seconds