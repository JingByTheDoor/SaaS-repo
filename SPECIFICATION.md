# ViralFlow - Complete Specification Sheet

> **Purpose**: This document contains all specifications needed to recreate the ViralFlow website from scratch. A developer should be able to build an identical website using only this document.

---

## 📋 Project Overview

| Property | Value |
|----------|-------|
| **Project Name** | ViralFlow |
| **Type** | SaaS Landing Page |
| **Industry** | Social Media / Content Creation |
| **Target Audience** | Content Creators, Influencers, Social Media Managers |
| **Version** | 1.0.0 |
| **Last Updated** | December 3, 2025 |
| **Repository** | github.com/JingByTheDoor/SaaS-repo |
| **Branch** | main |

---

## 🎯 Product Description

ViralFlow is a subscription-based service that automates short-form video posting across multiple social media platforms. The service targets content creators who want to maintain a consistent posting schedule without the manual effort of uploading to each platform individually.

### Core Value Proposition
> "Automated posting and content management for TikTok, Instagram Reels, and YouTube Shorts. Scale your audience without the burnout."

### Key Benefits
1. Save 20+ hours per week on manual posting
2. Maintain consistent presence across all platforms
3. Grow audience with optimal posting schedules
4. Focus on content creation, not distribution

---

## 🛠️ Technical Specifications

### Technology Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Markup | HTML | 5 |
| Styling | CSS | 3 |
| Scripting | JavaScript | ES6+ |
| Fonts | Google Fonts (Inter) | Latest |

### Browser Support

| Browser | Minimum Version | Status |
|---------|-----------------|--------|
| Google Chrome | 88+ | ✅ Full Support |
| Mozilla Firefox | 78+ | ✅ Full Support |
| Apple Safari | 14+ | ✅ Full Support |
| Microsoft Edge | 88+ | ✅ Full Support |
| Internet Explorer | - | ❌ Not Supported |

### Performance Targets

| Metric | Target | Method |
|--------|--------|--------|
| First Contentful Paint | < 1.5s | CSS optimization |
| Largest Contentful Paint | < 2.5s | Image optimization |
| Time to Interactive | < 3.0s | Minimal JS |
| Cumulative Layout Shift | < 0.1 | Fixed dimensions |

---

## 📁 File Structure

```
SaaS-repo/
│
├── SaaS/
│   ├── index.html          # Main HTML document (270 lines)
│   ├── styles.css          # Complete stylesheet (850+ lines)
│   └── main.js             # JavaScript functionality (170 lines)
│
├── README.md               # Project overview
├── ARCHITECTURE.md         # Technical documentation
├── CHANGELOG.md            # Version history
└── SPECIFICATION.md        # This file
```

### File Sizes (Approximate)

| File | Size | Lines |
|------|------|-------|
| index.html | ~12 KB | ~270 |
| styles.css | ~18 KB | ~850 |
| main.js | ~5 KB | ~170 |
| **Total** | ~35 KB | ~1,290 |

---

## 🎨 Design Specifications

### Color Palette

| Name | Hex Code | RGB | Usage |
|------|----------|-----|-------|
| Background | `#0a0a0a` | rgb(10, 10, 10) | Page background |
| Surface | `#161616` | rgb(22, 22, 22) | Cards, sections |
| Surface Hover | `#1e1e1e` | rgb(30, 30, 30) | Hover states |
| Border | `#2a2a2a` | rgb(42, 42, 42) | Dividers, outlines |
| Border Alt | `#333333` | rgb(51, 51, 51) | Secondary borders |
| Text Primary | `#ffffff` | rgb(255, 255, 255) | Headings, important |
| Text Secondary | `#a0a0a0` | rgb(160, 160, 160) | Body, labels |
| Accent Green | `#00ff9d` | rgb(0, 255, 157) | CTAs, highlights |
| Accent Green Hover | `#00cc7d` | rgb(0, 204, 125) | Button hover |
| Accent Blue | `#00b8ff` | rgb(0, 184, 255) | Gradient secondary |

### Gradients

| Name | Definition | Usage |
|------|------------|-------|
| Gradient Green | `linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)` | Headlines, buttons |
| Gradient Dark | `linear-gradient(180deg, rgba(0,255,157,0.1) 0%, transparent 100%)` | Card highlights |

### Typography

| Element | Font Family | Size | Weight | Line Height |
|---------|-------------|------|--------|-------------|
| H1 | Inter | clamp(2.5rem, 5vw, 4rem) | 700 | 1.1 |
| H2 | Inter | clamp(2rem, 4vw, 3rem) | 700 | 1.2 |
| H3 | Inter | 1.3-1.8rem | 700 | 1.3 |
| H4 | Inter | 0.9rem | 700 | 1.4 |
| Body | Inter | 0.95-1.25rem | 400-500 | 1.6-1.8 |
| Small | Inter | 0.85-0.9rem | 400-600 | 1.5 |

### Spacing System

| Name | Value | Usage |
|------|-------|-------|
| xs | 0.5rem (8px) | Tight spacing |
| sm | 1rem (16px) | Default spacing |
| md | 1.5rem (24px) | Card padding |
| lg | 2rem (32px) | Section gaps |
| xl | 4rem (64px) | Section padding |
| xxl | 6rem (96px) | Large sections |

### Border Radius

| Name | Value | Usage |
|------|-------|-------|
| Small | 5-8px | Buttons, inputs |
| Medium | 10-12px | Small cards |
| Large | 16-20px | Feature cards |
| XL | 24px | Pricing cards |
| Round | 50px | Pills, CTAs |
| Circle | 50% | Avatars, icons |

### Shadows

| Name | Definition | Usage |
|------|------------|-------|
| Card | `0 10px 30px rgba(0,0,0,0.3)` | Floating cards |
| Card Hover | `0 20px 40px rgba(0,0,0,0.3)` | Hover state |
| Phone | `0 25px 60px rgba(0,0,0,0.5)` | Phone mockup |
| Glow | `0 0 20px rgba(0,255,157,0.4)` | Green accents |
| Button | `0 15px 30px rgba(0,255,157,0.3)` | CTA hover |

---

## 📐 Layout Specifications

### Breakpoints

| Name | Width | Changes |
|------|-------|---------|
| Desktop | > 900px | Full layout |
| Tablet | ≤ 900px | Single column hero, hidden floating cards |
| Mobile | ≤ 600px | Hidden nav menu, stacked footer |

### Container Widths

| Element | Max Width | Padding |
|---------|-----------|---------|
| Main Container | 1200px | 2rem sides |
| Card Grid | 100% | 1.5-2rem gap |
| Feature Card | 320px min | 2rem |
| Pricing Card | 300-380px | 2.5rem |

### Grid Specifications

| Section | Columns | Gap |
|---------|---------|-----|
| Hero | 2 (1fr 1fr) | 4rem |
| Features | auto-fit, minmax(320px, 1fr) | 1.5rem |
| Pricing | flex, wrap | 1.5rem |
| Testimonials | auto-fit, minmax(300px, 1fr) | 2rem |
| Footer Links | 3 columns | 2rem |

---

## 🧩 Component Specifications

### Navigation Bar

| Property | Value |
|----------|-------|
| Height | ~60px |
| Position | Fixed, top |
| Background | rgba(10, 10, 10, 0.8) |
| Backdrop Filter | blur(20px) |
| Border | 1px solid #2a2a2a (bottom) |
| Z-Index | 1000 |

#### Nav Elements
- Logo (left): Font size 1.5rem, weight 800
- Menu Links (center): 30px gap
- CTA Button (right): Green background, 10px 20px padding

### Hero Section

| Property | Value |
|----------|-------|
| Min Height | 90vh |
| Padding Top | 140px (for fixed header) |
| Grid | 2 columns on desktop |

#### Phone Mockup
| Property | Value |
|----------|-------|
| Width | 280px |
| Height | 580px |
| Border Radius | 45px |
| Border | 3px solid #333 |

#### Floating Stat Cards
| Property | Value |
|----------|-------|
| Padding | 15px 20px |
| Border Radius | 12px |
| Animation | floatCard 6s infinite |

### Stats Bar

| Property | Value |
|----------|-------|
| Background | #161616 |
| Padding | 3rem 2rem |
| Gap | 4rem |

#### Counter Animation
- Duration: ~1.5s
- Easing: Linear increment
- Trigger: Intersection Observer (50% threshold)

### Feature Cards

| Property | Value |
|----------|-------|
| Background | #161616 |
| Padding | 2rem |
| Border Radius | 20px |
| Border | 1px solid #2a2a2a |
| Hover Transform | translateY(-8px) |

#### Top Border Animation
- Initial: scaleX(0)
- On Hover: scaleX(1)
- Duration: 0.3s

### Bar Chart

| Property | Value |
|----------|-------|
| Height | 280px |
| Bar Width | 50px |
| Bar Radius | 8px 8px 0 0 |
| Animation Duration | 1.5s |
| Easing | cubic-bezier(0.22, 1, 0.36, 1) |

#### Data Points
| Month | Height | Value |
|-------|--------|-------|
| Month 1 | 20% | 5K |
| Month 3 | 45% | 25K |
| Month 6 | 70% | 75K |
| Year 1 | 100% | 150K+ |

### Testimonial Cards

| Property | Value |
|----------|-------|
| Background | #0a0a0a |
| Border | 1px solid #2a2a2a |
| Border Radius | 20px |
| Padding | 2rem |
| Hover Transform | translateY(-5px) |

### Pricing Cards

| Property | Value |
|----------|-------|
| Background | #161616 |
| Padding | 2.5rem |
| Border Radius | 24px |
| Min Width | 300px |
| Max Width | 380px |

#### Featured Card Modifications
- Border: 2px solid #00ff9d
- Background: gradient overlay
- Transform: scale(1.05)

### Form Controls

#### Select Dropdown
| Property | Value |
|----------|-------|
| Background | #0a0a0a |
| Border | 1px solid #2a2a2a |
| Padding | 10px 12px |
| Border Radius | 8px |
| Focus Border | #00ff9d |

#### Range Slider
| Property | Value |
|----------|-------|
| Track Height | 8px |
| Track Background | #0a0a0a |
| Thumb Size | 20px |
| Thumb Color | #00ff9d |

#### Checkbox
| Property | Value |
|----------|-------|
| Size | 18px |
| Accent Color | #00ff9d |

### Buttons

#### Primary CTA
| Property | Value |
|----------|-------|
| Background | #00ff9d |
| Color | #000000 |
| Padding | 16px 32px |
| Border Radius | 12px |
| Font Weight | 700 |
| Hover Shadow | 0 15px 30px rgba(0,255,157,0.3) |
| Hover Transform | translateY(-3px) |

#### Secondary Button
| Property | Value |
|----------|-------|
| Background | transparent |
| Border | 2px solid #2a2a2a |
| Padding | 14px 28px |
| Hover Border | #00ff9d |

#### Subscribe Button
| Property | Value |
|----------|-------|
| Background | transparent |
| Border | 2px solid #00ff9d |
| Color | #00ff9d |
| Padding | 16px |
| Text Transform | uppercase |
| Letter Spacing | 1px |
| Hover Background | #00ff9d |
| Hover Color | #000000 |

---

## 💰 Pricing Specifications

### Plan Structure

#### Basic Plan
| Property | Value |
|----------|-------|
| Target User | Beginners, Small Creators |
| Videos per Day | 1 |
| Platforms | YouTube, Instagram, TikTok |
| Analytics | Basic |
| Support | Standard |

| Billing Cycle | Price/Month | Total |
|---------------|-------------|-------|
| Monthly | $399 | $399 |
| 3 Months | $345 | $1,035 |
| 6 Months | $300 | $1,800 |
| Yearly | $199 | $2,388 |

#### Pro Plan
| Property | Value |
|----------|-------|
| Target User | Growing Creators, Professionals |
| Videos per Day | 3 |
| Platforms | YouTube, Instagram, TikTok |
| Social Posts | 3/day (Twitter, Reddit) |
| Analytics | Advanced |
| Support | Priority |

| Billing Cycle | Price/Month | Total |
|---------------|-------------|-------|
| Monthly | $499 | $499 |
| 3 Months | $445 | $1,335 |
| 6 Months | $400 | $2,400 |
| Yearly | $299 | $3,588 |

#### Custom Plan
| Property | Range |
|----------|-------|
| Videos per Day | 1-5 (configurable) |
| Posts per Day | 1-10 (configurable) |
| Advanced Analytics | Optional checkbox |
| Dedicated Manager | Optional checkbox |
| Pricing | Contact for quote |

### Discount Structure

| Duration | Basic Discount | Pro Discount |
|----------|----------------|--------------|
| Monthly | 0% (base) | 0% (base) |
| 3 Months | 13.5% off | 10.8% off |
| 6 Months | 24.8% off | 19.8% off |
| Yearly | 50.1% off | 40.1% off |

---

## ⚡ Animation Specifications

### Keyframe Animations

#### float1 (Background Shape)
```
0%, 100%: translate(0, 0) rotate(0deg)
33%: translate(50px, 50px) rotate(120deg)
66%: translate(-30px, 20px) rotate(240deg)
Duration: 20s
Timing: ease-in-out
Iteration: infinite
```

#### float2 (Background Shape)
```
0%, 100%: translate(0, 0)
50%: translate(80px, -40px)
Duration: 25s
Timing: ease-in-out
Iteration: infinite
```

#### float3 (Background Shape)
```
0%, 100%: translate(0, 0)
50%: translate(-60px, -30px)
Duration: 18s
Timing: ease-in-out
Iteration: infinite
```

#### pulse (Glowing Orb)
```
0%: scale(1) opacity(0.2)
100%: scale(1.15) opacity(0.4)
Duration: 4s
Direction: alternate
Iteration: infinite
```

#### floatCard (Stat Cards)
```
0%, 100%: translateY(0)
50%: translateY(-15px)
Duration: 6s
Timing: ease-in-out
Iteration: infinite
```

#### playPulse (Play Button)
```
0%, 100%: scale(1)
50%: scale(1.05)
Duration: 2s
Iteration: infinite
```

### Transition Animations

| Element | Property | Duration | Easing |
|---------|----------|----------|--------|
| Links | color | 0.3s | ease |
| Cards | transform, border-color | 0.3s | ease |
| Buttons | all | 0.3s | ease |
| Bar Chart | height | 1.5s | cubic-bezier(0.22, 1, 0.36, 1) |
| Fade In | opacity, transform | 0.6s | ease |

### Intersection Observer Triggers

| Element | Threshold | Action |
|---------|-----------|--------|
| Stats Bar | 50% | Start counter animation |
| Bar Chart | 50% | Animate bar heights |
| Feature Cards | 10% | Fade in with transform |
| Pricing Cards | 10% | Fade in with transform |
| Testimonials | 10% | Fade in with transform |

---

## 🔌 JavaScript API

### Event Handlers

```javascript
// CTA Button Clicks
document.getElementById('cta-btn').addEventListener('click', scrollToPricing);
document.getElementById('final-cta-btn').addEventListener('click', scrollToPricing);
document.querySelector('.nav-cta').addEventListener('click', scrollToPricing);

// Pricing Duration Change
document.querySelectorAll('.duration-selector').forEach(selector => {
    selector.addEventListener('change', updatePrice);
});

// Custom Plan Sliders
document.getElementById('custom-videos').addEventListener('input', updateVideoCount);
document.getElementById('custom-posts').addEventListener('input', updatePostCount);

// Subscribe Buttons
document.querySelectorAll('.subscribe-btn').forEach(btn => {
    btn.addEventListener('click', handleSubscribe);
});
```

### Data Structures

```javascript
const pricingData = {
    basic: {
        1: 399,    // Monthly
        3: 345,    // Quarterly
        6: 300,    // Semi-annual
        12: 199    // Annual
    },
    pro: {
        1: 499,
        3: 445,
        6: 400,
        12: 299
    }
};
```

### Functions

| Function | Parameters | Returns | Description |
|----------|------------|---------|-------------|
| `animateCounter` | element, target | void | Animates number from 0 to target |
| `scrollToPricing` | - | void | Smooth scrolls to pricing section |
| `updatePrice` | event | void | Updates price display based on selection |
| `updateVideoCount` | event | void | Updates video count display |
| `updatePostCount` | event | void | Updates post count display |
| `handleSubscribe` | event | void | Shows plan selection alert |

---

## ♿ Accessibility Specifications

### Semantic HTML
- Proper heading hierarchy (h1 → h2 → h3)
- Semantic sections (`<header>`, `<nav>`, `<section>`, `<footer>`)
- Meaningful link text
- Form labels for all inputs

### Interactive Elements
- All buttons are `<button>` elements
- Links use `<a>` tags with href
- Form controls have associated labels
- Focus states visible on interactive elements

### Color Contrast
| Combination | Ratio | Status |
|-------------|-------|--------|
| White on Black | 21:1 | ✅ AAA |
| Green on Black | 12.6:1 | ✅ AAA |
| Gray on Black | 5.3:1 | ✅ AA |

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
```
*(Recommended addition)*

---

## 🔒 Security Considerations

### Current Implementation
- No backend - static HTML/CSS/JS only
- No user data collection
- No cookies or local storage
- No external API calls

### Future Considerations
- HTTPS required for production
- CSP headers recommended
- Input sanitization for forms
- Rate limiting for API calls

---

## 📊 Analytics Integration Points

### Recommended Tracking Events

| Event | Trigger | Data |
|-------|---------|------|
| Page View | Page load | URL, referrer |
| CTA Click | Button click | Button ID, location |
| Plan Selection | Duration change | Plan, duration, price |
| Subscribe Click | Button click | Plan, duration, price |
| Section View | Scroll | Section ID |
| Video Play | Play button click | - |

### GTM Data Layer (Recommended)
```javascript
dataLayer.push({
    'event': 'plan_selected',
    'plan_name': 'pro',
    'billing_cycle': '12',
    'price': 299
});
```

---

## 🚀 Deployment Specifications

### Requirements
- Static file hosting
- HTTPS support
- Gzip compression
- Cache headers

### Recommended Hosting
- GitHub Pages (free)
- Netlify (free tier)
- Vercel (free tier)
- AWS S3 + CloudFront

### Build Process
No build process required - vanilla HTML/CSS/JS

### Environment Variables
None required for current implementation

---

## 📝 Content Inventory

### Text Content

| Section | Word Count (approx) |
|---------|---------------------|
| Hero | 45 words |
| Stats | 16 words |
| Features | 280 words |
| Testimonials | 90 words |
| Pricing | 120 words |
| Footer | 30 words |
| **Total** | ~580 words |

### Icons/Emojis Used

| Emoji | Location | Purpose |
|-------|----------|---------|
| 🚀 | Badge | Excitement |
| ▶ | Logo, Play button | Video/Play |
| 📱 | Platform icon | TikTok |
| 📸 | Platform icon | Instagram |
| 🎬 | Platform icon | YouTube |
| 🐦 | Platform icon | Twitter |
| 💬 | Platform, Feature | Reddit, Social |
| ❤️ | Video stats | Likes |
| ↗️ | Video stats | Shares |
| 📈 | Feature section | Growth |
| 🌐 | Feature card | Multi-platform |
| 📊 | Feature card | Analytics |
| ⚡ | Feature card | Automation |
| 🎯 | Feature card | Targeting |
| 🛡️ | Feature card | Support |
| ⭐ | Testimonials | Ratings |
| 🔥 | Pricing badge | Popular |
| ✓ | Feature lists | Checkmark |
| 👩 👨 👩‍🦰 | Testimonials | Avatars |

---

## 🔄 Version Control

### Git Workflow
- Main branch: `main`
- Feature branches: `feature/[name]`
- Commit messages: Conventional commits

### Release Strategy
- Semantic versioning (MAJOR.MINOR.PATCH)
- Changelog updates for each release
- Tag releases in Git

---

## 📞 Support & Maintenance

### Documentation Files
1. `README.md` - Project overview
2. `ARCHITECTURE.md` - Technical details
3. `CHANGELOG.md` - Version history
4. `SPECIFICATION.md` - This document

### Update Schedule
- Security updates: As needed
- Feature updates: Monthly
- Documentation: With each release

---

## 📄 APPENDIX A: Complete HTML Structure

This is the exact HTML structure to recreate the page:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ViralFlow - Short-Form Video Automation</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
</head>
<body>
    <!-- BACKGROUND EFFECTS -->
    <div class="bg-effects">
        <div class="floating-shape shape-1"></div>
        <div class="floating-shape shape-2"></div>
        <div class="floating-shape shape-3"></div>
        <div class="grid-overlay"></div>
    </div>

    <!-- HEADER / NAVIGATION -->
    <header>
        <nav>
            <div class="logo">
                <span class="logo-icon">▶</span>
                ViralFlow
            </div>
            <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#testimonials">Reviews</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
            <button class="nav-cta">Get Started</button>
        </nav>
    </header>

    <!-- HERO SECTION -->
    <div class="hero-container">
        <div class="hero-content">
            <div class="badge">🚀 #1 Short-Form Video Tool</div>
            <h1>Dominate Short-Form Video</h1>
            <p>Automated posting and content management for TikTok, Instagram Reels, and YouTube Shorts. Scale your audience without the burnout.</p>
            
            <div class="hero-cta-group">
                <button id="cta-btn">Start Free Trial</button>
                <button class="secondary-btn">Watch Demo ▶</button>
            </div>

            <div class="platform-icons">
                <span>Works with:</span>
                <div class="platforms">
                    <div class="platform-icon" title="TikTok">📱</div>
                    <div class="platform-icon" title="Instagram">📸</div>
                    <div class="platform-icon" title="YouTube">🎬</div>
                    <div class="platform-icon" title="Twitter">🐦</div>
                    <div class="platform-icon" title="Reddit">💬</div>
                </div>
            </div>
        </div>

        <div class="hero-visual">
            <div class="glowing-orb"></div>
            <div class="glowing-orb orb-2"></div>
            <div class="phone-mockup">
                <div class="phone-notch"></div>
                <div class="phone-screen">
                    <div class="video-placeholder">
                        <div class="play-button">
                            <span>▶</span>
                        </div>
                        <div class="video-stats">
                            <span>❤️ 124K</span>
                            <span>💬 3.2K</span>
                            <span>↗️ 45K</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="floating-cards">
                <div class="stat-card card-1">
                    <span class="stat-number">+340%</span>
                    <span class="stat-label">Engagement</span>
                </div>
                <div class="stat-card card-2">
                    <span class="stat-number">50K+</span>
                    <span class="stat-label">Videos Posted</span>
                </div>
            </div>
        </div>
    </div>

    <!-- STATS BAR -->
    <div class="stats-bar">
        <div class="stat-item">
            <span class="stat-value" data-target="2500">0</span>+
            <span class="stat-desc">Active Creators</span>
        </div>
        <div class="stat-item">
            <span class="stat-value" data-target="50">0</span>M+
            <span class="stat-desc">Videos Posted</span>
        </div>
        <div class="stat-item">
            <span class="stat-value" data-target="99">0</span>%
            <span class="stat-desc">Uptime</span>
        </div>
        <div class="stat-item">
            <span class="stat-value" data-target="24">0</span>/7
            <span class="stat-desc">Support</span>
        </div>
    </div>

    <!-- FEATURES SECTION -->
    <section id="features">
        <div class="section-header">
            <span class="section-tag">Features</span>
            <h2>Why Creators Love Us</h2>
            <p class="section-subtitle">Everything you need to dominate short-form content</p>
        </div>
        
        <!-- Data Visualization / Chart -->
        <div class="data-viz-container">
            <div class="viz-header">
                <h3>📈 Projected Audience Growth</h3>
                <p>Average results from our creators over 12 months</p>
            </div>
            <div class="chart-wrapper">
                <div class="bar-group">
                    <div class="bar-value">5K</div>
                    <div class="bar" data-height="20%"></div>
                    <span class="bar-label">Month 1</span>
                </div>
                <div class="bar-group">
                    <div class="bar-value">25K</div>
                    <div class="bar" data-height="45%"></div>
                    <span class="bar-label">Month 3</span>
                </div>
                <div class="bar-group">
                    <div class="bar-value">75K</div>
                    <div class="bar" data-height="70%"></div>
                    <span class="bar-label">Month 6</span>
                </div>
                <div class="bar-group">
                    <div class="bar-value">150K+</div>
                    <div class="bar" data-height="100%"></div>
                    <span class="bar-label">Year 1</span>
                </div>
            </div>
        </div>

        <!-- Feature Cards Grid -->
        <div class="feature-grid">
            <div class="feature-card">
                <div class="feature-icon">🌐</div>
                <h3>Multi-Platform Distribution</h3>
                <p>One click distributes your content to TikTok, IG Reels, and YT Shorts instantly. Reach every audience simultaneously.</p>
                <ul class="feature-details">
                    <li>Cross-platform scheduling</li>
                    <li>Optimal posting times</li>
                    <li>Platform-specific formatting</li>
                </ul>
            </div>
            <div class="feature-card">
                <div class="feature-icon">📊</div>
                <h3>Smart Analytics</h3>
                <p>Track your growth with real-time analytics. Understand what content performs best and optimize your strategy.</p>
                <ul class="feature-details">
                    <li>Engagement tracking</li>
                    <li>Audience insights</li>
                    <li>Performance reports</li>
                </ul>
            </div>
            <div class="feature-card">
                <div class="feature-icon">⚡</div>
                <h3>Full Automation</h3>
                <p>We handle the scheduling and posting. You just focus on creating amazing content that converts.</p>
                <ul class="feature-details">
                    <li>Auto-posting queue</li>
                    <li>Content calendar</li>
                    <li>Batch uploading</li>
                </ul>
            </div>
            <div class="feature-card">
                <div class="feature-icon">🎯</div>
                <h3>Hashtag Optimization</h3>
                <p>AI-powered hashtag suggestions that maximize your reach and help your content go viral.</p>
                <ul class="feature-details">
                    <li>Trending hashtags</li>
                    <li>Niche targeting</li>
                    <li>Competition analysis</li>
                </ul>
            </div>
            <div class="feature-card">
                <div class="feature-icon">💬</div>
                <h3>Social Posts</h3>
                <p>Extend your reach with automated text posts to Twitter, Reddit, and other platforms.</p>
                <ul class="feature-details">
                    <li>Thread automation</li>
                    <li>Community engagement</li>
                    <li>Cross-promotion</li>
                </ul>
            </div>
            <div class="feature-card">
                <div class="feature-icon">🛡️</div>
                <h3>Priority Support</h3>
                <p>Get help when you need it with our dedicated support team available around the clock.</p>
                <ul class="feature-details">
                    <li>24/7 live chat</li>
                    <li>Dedicated manager</li>
                    <li>Onboarding help</li>
                </ul>
            </div>
        </div>
    </section>

    <!-- TESTIMONIALS SECTION -->
    <section id="testimonials">
        <div class="section-header">
            <span class="section-tag">Testimonials</span>
            <h2>What Creators Say</h2>
            <p class="section-subtitle">Join thousands of successful content creators</p>
        </div>
        <div class="testimonial-grid">
            <div class="testimonial-card">
                <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                <p class="testimonial-text">"ViralFlow changed my entire content game. I went from 2K to 100K followers in 6 months!"</p>
                <div class="testimonial-author">
                    <div class="author-avatar">👩</div>
                    <div class="author-info">
                        <span class="author-name">Sarah Chen</span>
                        <span class="author-handle">@sarahcreates</span>
                    </div>
                </div>
            </div>
            <div class="testimonial-card">
                <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                <p class="testimonial-text">"The automation saves me 20+ hours every week. Now I focus on what I love - creating content."</p>
                <div class="testimonial-author">
                    <div class="author-avatar">👨</div>
                    <div class="author-info">
                        <span class="author-name">Marcus Johnson</span>
                        <span class="author-handle">@marcusj_official</span>
                    </div>
                </div>
            </div>
            <div class="testimonial-card">
                <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                <p class="testimonial-text">"Best investment I've made for my brand. The analytics alone are worth the price."</p>
                <div class="testimonial-author">
                    <div class="author-avatar">👩‍🦰</div>
                    <div class="author-info">
                        <span class="author-name">Emily Rodriguez</span>
                        <span class="author-handle">@emilyrodz</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- PRICING SECTION -->
    <section id="pricing">
        <div class="section-header">
            <span class="section-tag">Pricing</span>
            <h2>Choose Your Growth Plan</h2>
            <p class="section-subtitle">Start free, upgrade when you're ready</p>
        </div>
        <div class="pricing-grid">
            <!-- Basic Plan -->
            <div class="pricing-card">
                <div class="plan-badge">Starter</div>
                <h3>Basic</h3>
                <div class="plan-controls">
                    <label for="basic-duration">Billing Cycle:</label>
                    <select id="basic-duration" class="duration-selector" data-plan="basic">
                        <option value="1">Monthly</option>
                        <option value="3">3 Months</option>
                        <option value="6">6 Months</option>
                        <option value="12">Yearly</option>
                    </select>
                </div>
                <p class="price" id="basic-price">$399<span>/mo</span></p>
                <ul class="features-list">
                    <li>1 Video per Day</li>
                    <li>Auto-posting to YT, IG, TikTok</li>
                    <li>Basic Analytics</li>
                </ul>
                <button class="subscribe-btn" data-plan="basic">Select Basic</button>
            </div>

            <!-- Pro Plan -->
            <div class="pricing-card featured">
                <div class="plan-badge popular">🔥 Most Popular</div>
                <h3>Pro</h3>
                <div class="plan-controls">
                    <label for="pro-duration">Billing Cycle:</label>
                    <select id="pro-duration" class="duration-selector" data-plan="pro">
                        <option value="1">Monthly</option>
                        <option value="3">3 Months</option>
                        <option value="6">6 Months</option>
                        <option value="12">Yearly</option>
                    </select>
                </div>
                <p class="price" id="pro-price">$499<span>/mo</span></p>
                <ul class="features-list">
                    <li>3 Videos per Day</li>
                    <li>Auto-posting to YT, IG, TikTok</li>
                    <li>3 Social Media Text Posts (Twitter, Reddit)</li>
                    <li>Priority Support</li>
                </ul>
                <button class="subscribe-btn" data-plan="pro">Select Pro</button>
            </div>

            <!-- Custom Plan -->
            <div class="pricing-card">
                <div class="plan-badge">Enterprise</div>
                <h3>Custom</h3>
                <p class="price">Build Your Plan</p>
                <div class="custom-controls">
                    <div class="control-group">
                        <label>Videos per Day (Max 5): <span id="video-count-display">1</span></label>
                        <input type="range" id="custom-videos" min="1" max="5" value="1">
                    </div>
                    <div class="control-group">
                        <label>Posts per Day (Max 10): <span id="post-count-display">1</span></label>
                        <input type="range" id="custom-posts" min="1" max="10" value="1">
                    </div>
                    <div class="control-group checkbox-group">
                        <label><input type="checkbox" id="custom-analytics"> Advanced Analytics</label>
                        <label><input type="checkbox" id="custom-manager"> Dedicated Manager</label>
                    </div>
                </div>
                <button class="subscribe-btn" data-plan="custom">Get Quote</button>
            </div>
        </div>
    </section>

    <!-- FINAL CTA SECTION -->
    <section class="final-cta">
        <div class="cta-content">
            <h2>Ready to Go Viral?</h2>
            <p>Join 2,500+ creators who are growing their audience on autopilot</p>
            <button id="final-cta-btn">Start Your Free Trial</button>
            <span class="cta-note">No credit card required • Cancel anytime</span>
        </div>
    </section>

    <!-- FOOTER -->
    <footer id="contact">
        <div class="footer-content">
            <div class="footer-brand">
                <div class="logo">
                    <span class="logo-icon">▶</span>
                    ViralFlow
                </div>
                <p>The ultimate tool for short-form video creators.</p>
            </div>
            <div class="footer-links">
                <div class="footer-column">
                    <h4>Product</h4>
                    <a href="#features">Features</a>
                    <a href="#pricing">Pricing</a>
                    <a href="#">API</a>
                </div>
                <div class="footer-column">
                    <h4>Company</h4>
                    <a href="#">About</a>
                    <a href="#">Blog</a>
                    <a href="#">Careers</a>
                </div>
                <div class="footer-column">
                    <h4>Support</h4>
                    <a href="#">Help Center</a>
                    <a href="#contact">Contact</a>
                    <a href="#">Status</a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2025 ViralFlow. All rights reserved.</p>
            <div class="footer-legal">
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
            </div>
        </div>
    </footer>

    <script src="main.js"></script>
</body>
</html>
```

---

## 📄 APPENDIX B: Complete CSS Stylesheet

```css
:root {
    --bg-color: #0a0a0a;
    --surface-color: #161616;
    --surface-hover: #1e1e1e;
    --text-primary: #ffffff;
    --text-secondary: #a0a0a0;
    --accent-green: #00ff9d;
    --accent-green-hover: #00cc7d;
    --accent-green-glow: rgba(0, 255, 157, 0.3);
    --border-color: #2a2a2a;
    --gradient-green: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
    --gradient-dark: linear-gradient(180deg, rgba(0, 255, 157, 0.1) 0%, transparent 100%);
}

* {
    box-sizing: border-box;
}

body {
    font-family: 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    margin: 0;
    padding: 0;
    line-height: 1.6;
    background-color: var(--bg-color);
    color: var(--text-primary);
    overflow-x: hidden;
}

/* ========== BACKGROUND EFFECTS ========== */
.bg-effects {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
    overflow: hidden;
}

.grid-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 60px 60px;
}

.floating-shape {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
    opacity: 0.15;
}

.shape-1 {
    width: 600px;
    height: 600px;
    background: var(--accent-green);
    top: -200px;
    right: -100px;
    animation: float1 20s ease-in-out infinite;
}

.shape-2 {
    width: 400px;
    height: 400px;
    background: #00b8ff;
    bottom: 20%;
    left: -100px;
    animation: float2 25s ease-in-out infinite;
}

.shape-3 {
    width: 300px;
    height: 300px;
    background: var(--accent-green);
    bottom: -100px;
    right: 30%;
    animation: float3 18s ease-in-out infinite;
}

@keyframes float1 {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    33% { transform: translate(50px, 50px) rotate(120deg); }
    66% { transform: translate(-30px, 20px) rotate(240deg); }
}

@keyframes float2 {
    0%, 100% { transform: translate(0, 0); }
    50% { transform: translate(80px, -40px); }
}

@keyframes float3 {
    0%, 100% { transform: translate(0, 0); }
    50% { transform: translate(-60px, -30px); }
}

/* ========== TYPOGRAPHY ========== */
h1, h2, h3, h4 {
    margin-top: 0;
    font-weight: 700;
    letter-spacing: -0.02em;
}

h1 {
    font-size: clamp(2.5rem, 5vw, 4rem);
    line-height: 1.1;
    background: var(--gradient-green);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 1.5rem;
}

h2 {
    font-size: clamp(2rem, 4vw, 3rem);
    margin-bottom: 1rem;
}

a {
    text-decoration: none;
    color: var(--text-primary);
    transition: color 0.3s ease;
}

/* ========== HEADER & NAV ========== */
header {
    background-color: rgba(10, 10, 10, 0.8);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    position: fixed;
    width: 100%;
    top: 0;
    z-index: 1000;
    border-bottom: 1px solid var(--border-color);
}

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem 2rem;
}

.logo {
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--text-primary);
    letter-spacing: -0.05em;
    display: flex;
    align-items: center;
    gap: 8px;
}

.logo-icon {
    width: 32px;
    height: 32px;
    background: var(--gradient-green);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: #000;
}

nav ul {
    list-style: none;
    display: flex;
    gap: 30px;
    margin: 0;
    padding: 0;
}

nav a {
    font-weight: 500;
    font-size: 0.95rem;
}

nav a:hover {
    color: var(--accent-green);
}

.nav-cta {
    background: var(--accent-green);
    color: #000;
    border: none;
    padding: 10px 20px;
    font-size: 0.9rem;
    font-weight: 700;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
}

.nav-cta:hover {
    box-shadow: 0 0 20px var(--accent-green-glow);
    transform: translateY(-2px);
}

/* ========== HERO SECTION ========== */
.hero-container {
    padding-top: 140px;
    padding-bottom: 4rem;
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    min-height: 90vh;
    padding-left: 2rem;
    padding-right: 2rem;
    position: relative;
    z-index: 1;
}

.badge {
    display: inline-block;
    background: rgba(0, 255, 157, 0.1);
    border: 1px solid rgba(0, 255, 157, 0.3);
    color: var(--accent-green);
    padding: 8px 16px;
    border-radius: 50px;
    font-size: 0.85rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
}

.hero-content p {
    font-size: 1.25rem;
    color: var(--text-secondary);
    margin-bottom: 2rem;
    max-width: 500px;
    line-height: 1.8;
}

.hero-cta-group {
    display: flex;
    gap: 1rem;
    margin-bottom: 2.5rem;
    flex-wrap: wrap;
}

.hero-visual {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 600px;
}

/* Platform Icons */
.platform-icons {
    display: flex;
    align-items: center;
    gap: 1rem;
    color: var(--text-secondary);
    font-size: 0.9rem;
}

.platforms {
    display: flex;
    gap: 12px;
}

.platform-icon {
    width: 40px;
    height: 40px;
    background: var(--surface-color);
    border: 1px solid var(--border-color);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    transition: all 0.3s;
    cursor: pointer;
}

.platform-icon:hover {
    border-color: var(--accent-green);
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 255, 157, 0.2);
}

/* Glowing Orbs */
.glowing-orb {
    width: 350px;
    height: 350px;
    background: var(--gradient-green);
    border-radius: 50%;
    filter: blur(100px);
    opacity: 0.3;
    position: absolute;
    animation: pulse 4s infinite alternate;
}

.orb-2 {
    width: 200px;
    height: 200px;
    background: #00b8ff;
    top: 20%;
    left: 10%;
    animation-delay: -2s;
}

@keyframes pulse {
    0% { transform: scale(1); opacity: 0.2; }
    100% { transform: scale(1.15); opacity: 0.4; }
}

/* Phone Mockup */
.phone-mockup {
    width: 280px;
    height: 580px;
    background: linear-gradient(145deg, #1a1a1a, #0d0d0d);
    border: 3px solid #333;
    border-radius: 45px;
    position: relative;
    z-index: 1;
    box-shadow: 
        0 25px 60px rgba(0,0,0,0.5),
        0 0 0 1px rgba(255,255,255,0.05),
        inset 0 0 0 1px rgba(255,255,255,0.05);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 12px;
}

.phone-notch {
    width: 120px;
    height: 30px;
    background: #000;
    border-radius: 0 0 20px 20px;
    position: absolute;
    top: 0;
    z-index: 10;
}

.phone-screen {
    width: 94%;
    height: 94%;
    background: linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%);
    border-radius: 35px;
    position: relative;
    overflow: hidden;
    margin-top: 10px;
}

.video-placeholder {
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, #252525 0%, #1a1a1a 50%, #0f0f0f 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
}

.play-button {
    width: 70px;
    height: 70px;
    background: var(--gradient-green);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    color: #000;
    box-shadow: 0 10px 30px rgba(0, 255, 157, 0.4);
    animation: playPulse 2s infinite;
}

.play-button span {
    margin-left: 5px;
}

@keyframes playPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

.video-stats {
    position: absolute;
    bottom: 30px;
    display: flex;
    gap: 20px;
    font-size: 0.9rem;
    color: #fff;
}

.video-stats span {
    display: flex;
    align-items: center;
    gap: 5px;
}

/* Floating Cards */
.floating-cards {
    position: absolute;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

.stat-card {
    position: absolute;
    background: var(--surface-color);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 15px 20px;
    display: flex;
    flex-direction: column;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    animation: floatCard 6s ease-in-out infinite;
}

.card-1 {
    top: 15%;
    right: -30px;
    animation-delay: 0s;
}

.card-2 {
    bottom: 20%;
    left: -40px;
    animation-delay: -3s;
}

@keyframes floatCard {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-15px); }
}

.stat-number {
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--accent-green);
}

.stat-label {
    font-size: 0.8rem;
    color: var(--text-secondary);
}

/* Buttons */
#cta-btn, #final-cta-btn {
    background: var(--accent-green);
    color: #000;
    border: none;
    padding: 16px 32px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    border-radius: 12px;
    transition: all 0.3s;
}

#cta-btn:hover, #final-cta-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 30px rgba(0, 255, 157, 0.3);
}

.secondary-btn {
    background: transparent;
    color: var(--text-primary);
    border: 2px solid var(--border-color);
    padding: 14px 28px;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    border-radius: 12px;
    transition: all 0.3s;
}

.secondary-btn:hover {
    border-color: var(--accent-green);
    color: var(--accent-green);
}

/* ========== STATS BAR ========== */
.stats-bar {
    background: var(--surface-color);
    border-top: 1px solid var(--border-color);
    border-bottom: 1px solid var(--border-color);
    padding: 3rem 2rem;
    display: flex;
    justify-content: center;
    gap: 4rem;
    flex-wrap: wrap;
    position: relative;
    z-index: 1;
}

.stat-item {
    text-align: center;
}

.stat-value {
    font-size: 2.5rem;
    font-weight: 800;
    color: var(--accent-green);
}

.stat-desc {
    display: block;
    font-size: 0.9rem;
    color: var(--text-secondary);
    margin-top: 5px;
}

/* ========== SECTIONS ========== */
section {
    padding: 6rem 2rem;
    max-width: 1200px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
}

.section-header {
    text-align: center;
    margin-bottom: 4rem;
}

.section-tag {
    display: inline-block;
    background: rgba(0, 255, 157, 0.1);
    border: 1px solid rgba(0, 255, 157, 0.3);
    color: var(--accent-green);
    padding: 6px 14px;
    border-radius: 50px;
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 1rem;
}

.section-subtitle {
    color: var(--text-secondary);
    font-size: 1.1rem;
    max-width: 500px;
    margin: 0 auto;
}

/* ========== DATA VISUALIZATION ========== */
.data-viz-container {
    background: var(--surface-color);
    border: 1px solid var(--border-color);
    border-radius: 24px;
    padding: 3rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 4rem;
    position: relative;
    overflow: hidden;
}

.data-viz-container::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 200px;
    background: linear-gradient(180deg, rgba(0, 255, 157, 0.05) 0%, transparent 100%);
    pointer-events: none;
}

.viz-header {
    text-align: center;
    margin-bottom: 2rem;
}

.viz-header h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
}

.viz-header p {
    color: var(--text-secondary);
    font-size: 0.95rem;
}

.chart-wrapper {
    display: flex;
    align-items: flex-end;
    gap: 30px;
    height: 280px;
    width: 100%;
    max-width: 600px;
    padding: 20px 0;
    border-bottom: 2px solid var(--border-color);
}

.bar-group {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    justify-content: flex-end;
}

.bar-value {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--accent-green);
    margin-bottom: 8px;
    opacity: 0;
    transform: translateY(10px);
    transition: all 0.5s ease 1.5s;
}

.bar-group:hover .bar-value {
    opacity: 1;
    transform: translateY(0);
}

.bar {
    width: 50px;
    background: var(--gradient-green);
    border-radius: 8px 8px 0 0;
    transition: height 1.5s cubic-bezier(0.22, 1, 0.36, 1);
    height: 0;
    position: relative;
}

.bar::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 100%;
    background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%);
    border-radius: 8px 8px 0 0;
}

.bar:hover {
    box-shadow: 0 0 25px var(--accent-green-glow);
}

.bar-label {
    margin-top: 15px;
    font-size: 0.9rem;
    color: var(--text-secondary);
    font-weight: 500;
}

/* ========== FEATURE CARDS ========== */
.feature-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
}

.feature-card {
    background: var(--surface-color);
    padding: 2rem;
    border-radius: 20px;
    border: 1px solid var(--border-color);
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
}

.feature-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: var(--gradient-green);
    transform: scaleX(0);
    transition: transform 0.3s ease;
}

.feature-card:hover {
    transform: translateY(-8px);
    border-color: rgba(0, 255, 157, 0.3);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.feature-card:hover::before {
    transform: scaleX(1);
}

.feature-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
}

.feature-card h3 {
    color: var(--text-primary);
    margin-bottom: 0.75rem;
    font-size: 1.3rem;
}

.feature-card p {
    color: var(--text-secondary);
    font-size: 0.95rem;
    line-height: 1.7;
    margin-bottom: 1rem;
}

.feature-details {
    list-style: none;
    padding: 0;
    margin: 0;
}

.feature-details li {
    color: var(--text-secondary);
    font-size: 0.85rem;
    padding: 6px 0;
    border-top: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    gap: 8px;
}

.feature-details li::before {
    content: "✓";
    color: var(--accent-green);
    font-weight: bold;
    font-size: 0.8rem;
}

/* ========== TESTIMONIALS ========== */
#testimonials {
    background: var(--surface-color);
    max-width: 100%;
    padding: 6rem 2rem;
}

#testimonials .section-header,
#testimonials .testimonial-grid {
    max-width: 1200px;
    margin: 0 auto;
}

.testimonial-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.testimonial-card {
    background: var(--bg-color);
    border: 1px solid var(--border-color);
    border-radius: 20px;
    padding: 2rem;
    transition: all 0.3s;
}

.testimonial-card:hover {
    border-color: rgba(0, 255, 157, 0.3);
    transform: translateY(-5px);
}

.testimonial-stars {
    font-size: 1.2rem;
    margin-bottom: 1rem;
}

.testimonial-text {
    color: var(--text-primary);
    font-size: 1.05rem;
    line-height: 1.7;
    margin-bottom: 1.5rem;
    font-style: italic;
}

.testimonial-author {
    display: flex;
    align-items: center;
    gap: 12px;
}

.author-avatar {
    width: 45px;
    height: 45px;
    background: var(--surface-color);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
}

.author-info {
    display: flex;
    flex-direction: column;
}

.author-name {
    font-weight: 600;
    color: var(--text-primary);
}

.author-handle {
    font-size: 0.85rem;
    color: var(--text-secondary);
}

/* ========== PRICING ========== */
.pricing-grid {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    flex-wrap: wrap;
}

.pricing-card {
    background: var(--surface-color);
    padding: 2.5rem;
    border-radius: 24px;
    border: 1px solid var(--border-color);
    flex: 1;
    min-width: 300px;
    max-width: 380px;
    display: flex;
    flex-direction: column;
    position: relative;
    transition: all 0.3s;
    overflow: hidden;
}

.pricing-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
}

.plan-badge {
    position: absolute;
    top: 20px;
    right: 20px;
    background: rgba(255, 255, 255, 0.1);
    color: var(--text-secondary);
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.plan-badge.popular {
    background: var(--gradient-green);
    color: #000;
}

.pricing-card.featured {
    border: 2px solid var(--accent-green);
    background: linear-gradient(180deg, rgba(0, 255, 157, 0.08) 0%, var(--surface-color) 100%);
    transform: scale(1.05);
    z-index: 1;
}

.pricing-card.featured:hover {
    transform: scale(1.05) translateY(-10px);
}

.pricing-card h3 {
    font-size: 1.8rem;
    margin-bottom: 1rem;
    margin-top: 1rem;
}

.price {
    font-size: 3.5rem;
    font-weight: 800;
    color: var(--text-primary);
    margin: 1rem 0;
    line-height: 1;
}

.price span {
    font-size: 1rem;
    color: var(--text-secondary);
    font-weight: normal;
}

.features-list {
    list-style: none;
    padding: 0;
    margin: 2rem 0;
    flex-grow: 1;
}

.features-list li {
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    color: var(--text-secondary);
    font-size: 0.95rem;
}

.features-list li::before {
    content: "✓";
    color: var(--accent-green);
    margin-right: 12px;
    font-weight: bold;
    font-size: 1rem;
}

/* Plan Controls */
.plan-controls, .custom-controls {
    background: rgba(255, 255, 255, 0.03);
    padding: 1.25rem;
    border-radius: 12px;
    margin-bottom: 1.5rem;
    border: 1px solid rgba(255, 255, 255, 0.05);
}

.plan-controls label, .control-group label {
    color: var(--text-secondary);
    font-size: 0.85rem;
    margin-bottom: 0.5rem;
    display: block;
    font-weight: 500;
}

select, input[type="range"] {
    width: 100%;
    background: var(--bg-color);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
    padding: 10px 12px;
    border-radius: 8px;
    outline: none;
    font-size: 0.95rem;
    transition: border-color 0.3s;
}

select:focus {
    border-color: var(--accent-green);
}

input[type="range"] {
    -webkit-appearance: none;
    appearance: none;
    height: 8px;
    padding: 0;
    border-radius: 4px;
    cursor: pointer;
}

input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    background: var(--accent-green);
    border-radius: 50%;
    cursor: pointer;
    box-shadow: 0 2px 10px var(--accent-green-glow);
}

.control-group {
    margin-bottom: 1rem;
}

.checkbox-group label {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    padding: 8px 0;
}

.checkbox-group input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: var(--accent-green);
}

.subscribe-btn {
    background: transparent;
    color: var(--accent-green);
    border: 2px solid var(--accent-green);
    padding: 16px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s;
    margin-top: auto;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.subscribe-btn:hover {
    background: var(--accent-green);
    color: #000;
    box-shadow: 0 0 30px var(--accent-green-glow);
}

.pricing-card.featured .subscribe-btn {
    background: var(--accent-green);
    color: #000;
}

.pricing-card.featured .subscribe-btn:hover {
    background: var(--accent-green-hover);
}

/* ========== FINAL CTA ========== */
.final-cta {
    background: linear-gradient(180deg, var(--bg-color) 0%, var(--surface-color) 100%);
    text-align: center;
    padding: 8rem 2rem;
    max-width: 100%;
    position: relative;
    overflow: hidden;
}

.final-cta::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 600px;
    height: 600px;
    background: var(--accent-green);
    filter: blur(200px);
    opacity: 0.1;
    pointer-events: none;
}

.cta-content {
    position: relative;
    z-index: 1;
}

.cta-content h2 {
    font-size: clamp(2rem, 4vw, 3rem);
    margin-bottom: 1rem;
}

.cta-content p {
    color: var(--text-secondary);
    font-size: 1.2rem;
    margin-bottom: 2rem;
}

.cta-note {
    display: block;
    margin-top: 1rem;
    color: var(--text-secondary);
    font-size: 0.9rem;
}

/* ========== FOOTER ========== */
footer {
    border-top: 1px solid var(--border-color);
    background: var(--bg-color);
    position: relative;
    z-index: 1;
}

.footer-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 4rem 2rem;
    display: grid;
    grid-template-columns: 2fr 3fr;
    gap: 4rem;
}

.footer-brand p {
    color: var(--text-secondary);
    margin-top: 1rem;
    font-size: 0.95rem;
}

.footer-links {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
}

.footer-column h4 {
    color: var(--text-primary);
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 1.5rem;
}

.footer-column a {
    display: block;
    color: var(--text-secondary);
    font-size: 0.95rem;
    padding: 6px 0;
    transition: color 0.3s;
}

.footer-column a:hover {
    color: var(--accent-green);
}

.footer-bottom {
    border-top: 1px solid var(--border-color);
    padding: 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
}

.footer-bottom p {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin: 0;
}

.footer-legal {
    display: flex;
    gap: 2rem;
}

.footer-legal a {
    color: var(--text-secondary);
    font-size: 0.9rem;
}

.footer-legal a:hover {
    color: var(--accent-green);
}

/* ========== RESPONSIVE ========== */
@media (max-width: 900px) {
    .hero-container {
        grid-template-columns: 1fr;
        text-align: center;
        padding-top: 120px;
        min-height: auto;
    }
    
    .hero-content p {
        margin: 0 auto 2rem auto;
    }

    .hero-cta-group {
        justify-content: center;
    }

    .platform-icons {
        justify-content: center;
    }

    .hero-visual {
        height: 500px;
    }

    .floating-cards {
        display: none;
    }

    .pricing-card.featured {
        transform: none;
    }

    .pricing-card.featured:hover {
        transform: translateY(-10px);
    }

    .stats-bar {
        gap: 2rem;
    }

    .footer-content {
        grid-template-columns: 1fr;
        gap: 3rem;
    }

    .footer-links {
        grid-template-columns: repeat(3, 1fr);
    }

    .footer-bottom {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
    }
}

@media (max-width: 600px) {
    nav ul {
        display: none;
    }

    .footer-links {
        grid-template-columns: 1fr;
        text-align: center;
    }
}
```

---

## 📄 APPENDIX C: Complete JavaScript

```javascript
document.addEventListener('DOMContentLoaded', () => {
    // ========== SCROLL TO PRICING ==========
    const ctaBtn = document.getElementById('cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const finalCtaBtn = document.getElementById('final-cta-btn');
    if (finalCtaBtn) {
        finalCtaBtn.addEventListener('click', () => {
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const navCta = document.querySelector('.nav-cta');
    if (navCta) {
        navCta.addEventListener('click', () => {
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // ========== ANIMATE STATS COUNTER ==========
    const animateCounter = (element, target) => {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 30);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statValues = entry.target.querySelectorAll('.stat-value');
                statValues.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    animateCounter(stat, target);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsBar = document.querySelector('.stats-bar');
    if (statsBar) {
        statsObserver.observe(statsBar);
    }

    // ========== ANIMATE BAR CHART ==========
    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.bar');
                bars.forEach((bar, index) => {
                    setTimeout(() => {
                        const height = bar.getAttribute('data-height');
                        bar.style.height = height;
                    }, index * 200);
                });
                chartObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const chartContainer = document.querySelector('.data-viz-container');
    if (chartContainer) {
        chartObserver.observe(chartContainer);
    }

    // ========== FADE IN CARDS ON SCROLL ==========
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(card);
    });

    // Add visible class styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .feature-card.visible, .pricing-card.visible, .testimonial-card.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        .pricing-card.featured.visible {
            transform: scale(1.05) !important;
        }
    `;
    document.head.appendChild(style);

    // ========== PRICING DATA ==========
    const pricingData = {
        basic: {
            1: 399,
            3: 345,
            6: 300,
            12: 199
        },
        pro: {
            1: 499,
            3: 445,
            6: 400,
            12: 299
        }
    };

    // ========== HANDLE DURATION CHANGE ==========
    const durationSelectors = document.querySelectorAll('.duration-selector');
    durationSelectors.forEach(selector => {
        selector.addEventListener('change', (e) => {
            const plan = e.target.getAttribute('data-plan');
            const duration = e.target.value;
            const priceElement = document.getElementById(`${plan}-price`);
            
            if (pricingData[plan] && pricingData[plan][duration]) {
                const price = pricingData[plan][duration];
                priceElement.innerHTML = `$${price}<span>/mo</span>`;
            }
        });
    });

    // ========== CUSTOM PLAN SLIDERS ==========
    const videoRange = document.getElementById('custom-videos');
    const videoDisplay = document.getElementById('video-count-display');
    if (videoRange && videoDisplay) {
        videoRange.addEventListener('input', (e) => {
            videoDisplay.textContent = e.target.value;
        });
    }

    const postRange = document.getElementById('custom-posts');
    const postDisplay = document.getElementById('post-count-display');
    if (postRange && postDisplay) {
        postRange.addEventListener('input', (e) => {
            postDisplay.textContent = e.target.value;
        });
    }

    // ========== SUBSCRIBE BUTTONS ==========
    const subscribeBtns = document.querySelectorAll('.subscribe-btn');
    subscribeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plan = e.target.getAttribute('data-plan');
            let message = `You selected the ${plan.toUpperCase()} plan.`;
            
            if (plan === 'basic' || plan === 'pro') {
                const selector = document.querySelector(`.duration-selector[data-plan="${plan}"]`);
                const duration = selector.value;
                const price = pricingData[plan][duration];
                const durationText = selector.options[selector.selectedIndex].text;
                message += `\nBilling: ${durationText}\nPrice: $${price}/mo`;
            } else if (plan === 'custom') {
                const videos = document.getElementById('custom-videos').value;
                const posts = document.getElementById('custom-posts').value;
                const analytics = document.getElementById('custom-analytics').checked;
                const manager = document.getElementById('custom-manager').checked;
                message += `\nVideos/day: ${videos}`;
                message += `\nPosts/day: ${posts}`;
                message += `\nAdvanced Analytics: ${analytics ? 'Yes' : 'No'}`;
                message += `\nDedicated Manager: ${manager ? 'Yes' : 'No'}`;
            }
            
            alert(message + "\n\n(This is a demo)");
        });
    });
});
```

---

*Last Updated: December 3, 2025*
*Document Version: 1.1.0*
