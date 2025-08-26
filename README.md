# Harsha's Personal Site

A modern, responsive personal portfolio website built with vanilla HTML, CSS, and JavaScript. Inspired by clean, professional design principles with smooth animations and excellent user experience.

## ✨ Features

- **Modern Design**: Clean, minimalist interface with glass morphism effects
- **Fully Responsive**: Optimized for all devices from mobile to desktop
- **Smooth Animations**: Intersection Observer API for scroll-triggered animations
- **Accessible**: WCAG compliant with keyboard navigation and screen reader support
- **Fast Loading**: Optimized performance with lazy loading and efficient CSS
- **Dark Theme**: Beautiful dark color scheme with subtle accents
- **Interactive Elements**: Hover effects, smooth scrolling, and typing animation

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/harsha-personal-site.git
   cd harsha-personal-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Opens browser at `http://localhost:3000`

## 📁 Project Structure

```
harsha-personal-site/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality and animations
├── package.json        # Project dependencies and scripts
├── README.md          # Project documentation
└── assets/            # Images and other static assets (create as needed)
```

## 🛠️ Development Scripts

```bash
# Start development server with live reload
npm run dev

# Serve with simple HTTP server
npm run serve

# Format code with Prettier
npm run format

# Lint JavaScript
npm run lint

# Lint CSS
npm run lint:css

# Build optimized version
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## 🎨 Customization

### Personal Information
Update the following in `index.html`:
- Name in the hero section
- Profile image src attribute
- Contact information (email, LinkedIn, GitHub, etc.)
- About section content
- Skills and technologies
- Project details and links
- Work experience

### Colors and Theming
Modify CSS custom properties in `styles.css`:
```css
:root {
    --bg-primary: #1a1a1a;      /* Main background */
    --text-primary: #ffffff;     /* Primary text */
    --accent: #3b82f6;          /* Accent color */
    /* ... other variables ... */
}
```

### Content Sections
The site includes these main sections:
- **Hero**: Introduction with call-to-action buttons
- **About**: Personal summary and skills
- **Projects**: Featured work with links
- **Experience**: Work history and roles
- **Contact**: Contact information and social links

## 📱 Responsive Design

The site is fully responsive with breakpoints at:
- Desktop: 769px and above
- Tablet: 481px - 768px
- Mobile: 480px and below

## ⚡ Performance Features

- **Optimized Images**: Placeholder images with proper aspect ratios
- **Efficient CSS**: Custom properties and minimal framework dependencies
- **Smooth Scrolling**: Hardware-accelerated animations
- **Lazy Loading**: Intersection Observer for performance
- **Debounced Events**: Optimized scroll handlers

## 🌐 Browser Support

Supports all modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📦 Deployment Options

### GitHub Pages
1. Update repository URL in `package.json`
2. Run `npm run deploy`

### Netlify
1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `/`

### Vercel
1. Import your repository
2. Framework preset: Other
3. Build command: `npm run build`

## 🎯 SEO & Performance

- **Semantic HTML**: Proper heading structure and landmarks
- **Meta Tags**: Configured for social sharing
- **Performance**: Optimized loading and minimal dependencies
- **Accessibility**: ARIA labels and keyboard navigation

## 🔧 Customization Guide

### Adding New Sections
1. Add HTML structure to `index.html`
2. Add corresponding navigation link
3. Style in `styles.css`
4. Add scroll observer in `script.js`

### Changing Animations
Modify the intersection observer settings in `script.js`:
```javascript
const observerOptions = {
    threshold: 0.1,              // Trigger point
    rootMargin: '0px 0px -50px 0px'  // Margins
};
```

### Adding Projects
Update the projects grid in `index.html`:
```html
<div class="project-card">
    <!-- Project content -->
</div>
```

## 📄 License

MIT License - feel free to use this template for your own personal site!

## 🤝 Contributing

Feel free to submit issues and feature requests!

## 📧 Contact

- **Email**: your.email@example.com
- **LinkedIn**: [your-profile](https://linkedin.com/in/yourprofile)
- **GitHub**: [yourusername](https://github.com/yourusername)

---

**Built with ❤️ using modern web technologies**