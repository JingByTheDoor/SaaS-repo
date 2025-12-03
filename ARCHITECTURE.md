# ViralFlow - Technical Architecture

This document explains the technical structure and implementation details of the ViralFlow landing page.

---

## 📐 File Structure

```
SaaS/
├── index.html    → HTML structure and content
├── styles.css    → Styling, animations, responsiveness
└── main.js       → JavaScript interactivity
```

---

## 🏗️ HTML Structure (`index.html`)

### Document Head
```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ViralFlow - Short-Form Video Automation</title>
    <link rel="stylesheet" href="styles.css">
    <link href="fonts.googleapis.com/Inter" rel="stylesheet">
</head>
```

### Main Sections

| Section | Element | Purpose |
|---------|---------|---------|
| Background Effects | `.bg-effects` | Animated gradient shapes and grid |
| Header | `<header>` | Fixed navigation bar |
| Hero | `.hero-container` | Main landing area with CTA |
| Stats Bar | `.stats-bar` | Animated statistics |
| Features | `#features` | Feature cards and chart |
| Testimonials | `#testimonials` | Customer reviews |
| Pricing | `#pricing` | Subscription plans |
| Final CTA | `.final-cta` | Call-to-action before footer |
| Footer | `<footer>` | Links and copyright |

---

## 🎨 CSS Architecture (`styles.css`)

### CSS Custom Properties (Variables)
```css
:root {
    --bg-color: #0a0a0a;
    --surface-color: #161616;
    --text-primary: #ffffff;
    --text-secondary: #a0a0a0;
    --accent-green: #00ff9d;
    --accent-green-hover: #00cc7d;
    --accent-green-glow: rgba(0, 255, 157, 0.3);
    --border-color: #2a2a2a;
    --gradient-green: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
}
```

### CSS Organization

1. **Reset & Base** - Box-sizing, body defaults
2. **Background Effects** - Floating shapes, grid overlay
3. **Typography** - Headings, text styles
4. **Layout Components** - Header, nav, sections
5. **Hero Section** - Phone mockup, floating cards
6. **Feature Cards** - Grid layout, hover effects
7. **Pricing Cards** - Interactive controls
8. **Footer** - Multi-column layout
9. **Responsive** - Media queries

### Key Animations

```css
/* Floating shapes */
@keyframes float1 {
    0%, 100% { transform: translate(0, 0); }
    50% { transform: translate(50px, 50px); }
}

/* Glowing orb pulse */
@keyframes pulse {
    0% { transform: scale(1); opacity: 0.2; }
    100% { transform: scale(1.15); opacity: 0.4; }
}

/* Floating cards */
@keyframes floatCard {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-15px); }
}

/* Play button pulse */
@keyframes playPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}
```

---

## ⚡ JavaScript Functionality (`main.js`)

### Event Listeners

| Element | Event | Action |
|---------|-------|--------|
| `#cta-btn` | click | Scroll to pricing |
| `#final-cta-btn` | click | Scroll to pricing |
| `.nav-cta` | click | Scroll to pricing |
| `.duration-selector` | change | Update price display |
| `#custom-videos` | input | Update video count |
| `#custom-posts` | input | Update post count |
| `.subscribe-btn` | click | Show plan details |

### Intersection Observer Usage

```javascript
// Stats counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate numbers from 0 to target
        }
    });
}, { threshold: 0.5 });

// Bar chart animation
const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate bar heights
        }
    });
}, { threshold: 0.5 });

// Fade-in cards
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });
```

### Pricing Data Structure

```javascript
const pricingData = {
    basic: {
        1: 399,   // Monthly
        3: 345,   // 3 months
        6: 300,   // 6 months
        12: 199   // Yearly
    },
    pro: {
        1: 499,
        3: 445,
        6: 400,
        12: 299
    }
};
```

---

## 🔄 Data Flow

```
User Action → Event Listener → DOM Update → Visual Change

Example: Changing billing cycle
1. User selects "Yearly" from dropdown
2. 'change' event fires on .duration-selector
3. JavaScript reads data-plan attribute ("basic")
4. Looks up price in pricingData.basic[12] → 199
5. Updates #basic-price innerHTML to "$199/mo"
```

---

## 📱 Responsive Breakpoints

```css
/* Tablet */
@media (max-width: 900px) {
    .hero-container { grid-template-columns: 1fr; }
    .floating-cards { display: none; }
}

/* Mobile */
@media (max-width: 600px) {
    nav ul { display: none; }
    .footer-links { grid-template-columns: 1fr; }
}
```

---

## 🎯 Performance Considerations

1. **CSS Animations** - Use `transform` and `opacity` for GPU acceleration
2. **Intersection Observer** - Lazy-load animations only when visible
3. **System Fonts** - Fallback to system fonts if Inter fails to load
4. **No External Libraries** - Pure HTML/CSS/JS for fast loading

---

## 🐛 Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| CSS Grid | ✅ | ✅ | ✅ | ✅ |
| Backdrop Filter | ✅ | ✅ | ✅ | ✅ |
| Intersection Observer | ✅ | ✅ | ✅ | ✅ |
| CSS Variables | ✅ | ✅ | ✅ | ✅ |

---

## 🔧 Customization Guide

### Changing Colors
Edit the CSS variables in `:root`:
```css
:root {
    --accent-green: #your-color;
}
```

### Adding New Features
1. Add HTML structure in `index.html`
2. Style with CSS classes in `styles.css`
3. Add interactivity in `main.js`

### Modifying Pricing
Update the `pricingData` object in `main.js` and corresponding HTML in `index.html`.
