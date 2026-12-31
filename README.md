# Uday Huts Family Restaurant — Website

A premium, high-end restaurant website for a North Indian dining establishment in Bengaluru. Features private huts, outdoor seating, and a rustic warm aesthetic.

## 📍 Live Preview

Run a local server (see below) and open the printed address.

## 🎨 Design System

### Colors (Warm Earth Tones)
- **Primary Gold**: `#C8A962` — saffron, warmth, premium feel
- **Deep Maroon**: `#6B1D2A` — rich, celebratory, elegant
- **Clay Cream**: `#F5F0E8` — warm background, easy on eyes
- **Charcoal**: `#1E1E1E` — text, high contrast
- **Accent**: `#8B6F4E` — secondary actions, highlights

### Typography
- **Headings**: Playfair Display (serif, elegant, premium)
- **Body**: Inter (clean, modern, highly readable)

### Features
- ✨ Dark mode by default (premium feel)
- 📱 Fully responsive (mobile-first)
- 🎭 Smooth scroll animations
- 🎬 Review carousel with auto-play
- 🖼️ Before/after hut slider
- 📊 Animated counters
- 🍽️ Menu filters
- 📝 Working reservation form (simulated)
- 🔍 SEO-optimized structure

## 🚀 Quick Start

### Option 1: Serve Locally (already running)
Run `python3 -m http.server 8000` and open http://localhost:8000

### Option 2: Run with Node.js
```bash
# Start a simple HTTP server
npx serve .

# Or use Python
python3 -m http.server 8000

# Or use PHP
php -S localhost:8000
```

### Option 3: Open Directly
Open `index.html` in any modern browser.

## 📁 File Structure

```
udayhuts/
├── index.html          # Main HTML page
├── css/
│   └── styles.css      # All styles, including dark mode
├── js/
│   └── app.js          # Interactive behaviours
├── images/             # Placeholders for images (currently SVG)
└── README.md           # This file
```

## 🎯 Key Sections

1. **Navigation** — Sticky, responsive, smooth scroll
2. **Hero** — Full-height, dark gradient, CTAs, trust badges
3. **Our Story** — Two-column layout, animated counter
4. **Highlights/USP** — 4-card grid with hover effects
5. **Menu Preview** — Filterable grid with hero dish
6. **Reviews** — Carousel with ratings breakdown
7. **Gallery** — Masonry-style image grid
8. **Private Huts** — Before/after slider, capacity selector
9. **Contact/Reservation** — Form with validation
10. **Footer** — Links, social, copyright

## 🎨 Customization

### Change Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
  --gold:       #C8A962;
  --maroon:     #6B1D2A;
  --cream:      #F5F0E8;
  --charcoal:   #1E1E1E;
  /* ... */
}
```

### Add Images
Replace SVG placeholders in `index.html` with actual images:
```html
<div class="hero__bg">
  <img src="images/hero.png" alt="Uday Huts exterior" />
</div>
```

### Change Fonts
Replace Google Fonts in `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet" />
```

## 🛠️ Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Variables, flexbox, grid, animations
- **JavaScript (ES6+)** — No frameworks, vanilla JS
- **Google Fonts** — Playfair Display + Inter

## 📝 Features Implemented

✅ Responsive navigation with mobile overlay
✅ Smooth scroll with active section highlighting
✅ Scroll reveal animations
✅ Animated number counters
✅ Menu category filtering
✅ Review carousel with auto-play (pauses on hover)
✅ Before/after slider for hut images
✅ Capacity selector for private huts
✅ Form validation (simulated submission)
✅ Dark mode theme
✅ SEO meta tags and schema markup
✅ Accessible (ARIA labels, keyboard navigation)

## 🎬 Interactive Elements

- **Hero scroll indicator** — Bobs up and down
- **Floating particles** — CSS-only background animation
- **Card hovers** — Lift effect, border reveal
- **Button states** — Hover, focus, active
- **Slider** — Drag to reveal day/night hut view
- **Form** — Real-time validation, success state
- **Carousel** — Manual + auto navigation

## 📱 Responsive Breakpoints

- **Desktop**: 1024px+
- **Tablet**: 768px - 1024px
- **Mobile**: 480px - 768px
- **Small mobile**: < 480px

## 🔧 Dependencies

None (vanilla HTML/CSS/JS). Uses:
- Google Fonts (Playfair Display, Inter)
- SVG placeholders (no external images)

## 📄 License

Custom project — use as needed.

## 📧 Contact

For questions about this website, refer to the project directory.

---

**Built with ❤️ for Uday Huts Family Restaurant**


## Settings
At the top of `js/app.js` edit `CONFIG` to add your Instagram, Facebook, Swiggy and Zomato URLs. Buttons stay hidden until a URL is set.
