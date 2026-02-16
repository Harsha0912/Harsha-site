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

### Current Implementation
The site uses a **single monolithic HTML file** (index.html, 1328 lines) containing:
- All HTML structure inline
- Extensive inline CSS (830+ lines in `<style>` tag)
- Inline JavaScript (144+ lines in `<script>` tag)
- External `styles.css` and `script.js` files that appear to be from a different template

### Key Features
1. **Animated Background**: Floating gradient orbs with 3D transforms
2. **Project Tabs**: JavaScript-driven tab switching system for 6 projects
3. **Timeline Experience**: Custom timeline component with alternating layout
4. **Smooth Scrolling**: Custom implementation with navbar state changes
5. **Intersection Observer**: Fade-in animations on scroll
6. **Performance Optimizations**: RAF, throttling, will-change hints

### CSS Architecture
- Custom properties for theming (--primary, --secondary, --accent colors)
- Gradient animations and 3D transforms
- Glass morphism effects with backdrop filters
- Responsive breakpoints at 768px and 480px

### JavaScript Patterns
- Event delegation for project tabs
- Throttled scroll handlers with RAF
- Intersection Observer for element animations
- Typing effect animation for hero title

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

1. **Duplicate Code**: Both inline and external CSS/JS files exist - inline takes precedence
2. **File Size**: Single HTML file is 46KB+ which may impact initial load
3. **No Build Process**: Despite npm scripts, site runs directly from source files
4. **Hard-coded Content**: All portfolio content is directly in HTML
5. **Service Worker**: Referenced in script.js but sw.js doesn't exist

## Development Guidelines

- Prefer editing the **inline styles and scripts** in index.html over external files
- Test all animations on both desktop and mobile viewports
- Verify smooth scrolling behavior when adding/removing sections
- Check that project tabs maintain state correctly
- Ensure all gradient animations maintain 60fps performance

## Testing Checklist

- [ ] Project tabs switch correctly
- [ ] Smooth scroll to all sections
- [ ] Navbar becomes "scrolled" state after 50px
- [ ] Timeline items appear on scroll
- [ ] All links have correct hrefs
- [ ] Mobile menu (if implemented) works
- [ ] Animations run at 60fps
- [ ] Page loads under 3 seconds