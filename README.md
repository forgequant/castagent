# CastAgent ($AGNT) Landing Page

## 🎨 Design System & Interactive Prototype

A fully functional HTML/CSS/JS prototype for the **CastAgent** meme token landing page, featuring cyberpunk aesthetics, neon effects, and responsive layouts.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Design System](#design-system)
- [Features](#features)
- [File Structure](#file-structure)
- [Quick Start](#quick-start)
- [Components](#components)
- [Customization](#customization)
- [Responsive Breakpoints](#responsive-breakpoints)
- [Browser Support](#browser-support)

---

## 🎯 Overview

This prototype implements a complete cyberpunk-themed landing page with:

- **Neon glow effects** and gradient overlays
- **Glitch text animations** on hero title
- **Fully responsive** (Desktop/Tablet/Mobile)
- **Interactive features** (copy to clipboard, wallet integration)
- **Smooth animations** and hover states
- **Background noise texture** for cyberpunk aesthetic
- **Floating mascot** with animation

**Live Demo:** Simply open `index.html` in any modern browser.

---

## 🎨 Design System

### Color Palette

```css
/* Base Colors */
--bg: #0A0F25          /* Dark navy background */
--card: #0F182D        /* Card background */
--line: #1B2440        /* Borders/dividers */
--fg: #E6EDF3          /* Text color */

/* Accent Colors */
--cyan: #00D5FF        /* Primary accent */
--violet: #7A00FF      /* Secondary accent */
--pink: #FF0080        /* Tertiary accent */
--gold: #FFD23F        /* Highlight accent */

/* Brand Gradient */
--gradient-brand: linear-gradient(90deg, #00D5FF 0%, #7A00FF 50%, #FF0080 100%)
```

### Typography

- **Font Family:** Inter (with system fallbacks)
- **Weights:** 400 (regular), 500 (medium), 600 (semi-bold), 700 (bold), 800 (extra-bold)
- **Scale:**
  - H1: 64px (clamp 36-64px)
  - H2: 42px (clamp 28-42px)
  - H3: 24px (clamp 20-24px)
  - Body: 16-18px
  - Small: 14px (0.875rem)

### Spacing System

Based on 8px increments:

```css
--space-1: 8px
--space-2: 16px
--space-3: 24px
--space-4: 32px
--space-5: 48px
--space-6: 64px
```

### Grid System

- **Columns:** 12
- **Container max-width:** 1140px
- **Gutter:** 24px
- **Padding:** 24px (mobile: 16px)

### Effects

#### Neon Glows

```css
/* Cyan glow */
box-shadow: 0 0 20px rgba(0, 213, 255, 0.6), 0 0 40px rgba(0, 213, 255, 0.3);

/* Violet glow */
box-shadow: 0 0 20px rgba(122, 0, 255, 0.6), 0 0 40px rgba(122, 0, 255, 0.3);

/* Brand gradient glow */
box-shadow: 
  0 0 30px rgba(0, 213, 255, 0.4), 
  0 0 60px rgba(122, 0, 255, 0.3), 
  0 0 90px rgba(255, 0, 128, 0.2);
```

#### Glitch Effect

Applied to hero title with pseudo-elements creating RGB split effect.

---

## ✨ Features

### Interactive Components

1. **Copy to Clipboard**
   - Contract address copy
   - Quest text copy
   - Visual notifications

2. **Wallet Integration**
   - Add token to MetaMask
   - Automatic detection of Web3 wallet

3. **Countdown Timer**
   - Real-time countdown to next buyback event
   - Updates every minute

4. **Smooth Scroll**
   - Smooth anchor link navigation
   - Scroll-triggered animations

5. **Easter Egg**
   - Konami code activation (↑↑↓↓←→←→BA)
   - Rainbow mascot animation

### Visual Effects

- **Neon glows** on interactive elements
- **Glitch animation** on hero title
- **Floating animation** on mascot
- **Hover states** with smooth transitions
- **Background noise texture**
- **Fade-in animations** on scroll

---

## 📁 File Structure

```
castagent/
├── index.html       # Main HTML structure
├── styles.css       # Complete CSS design system
├── script.js        # Interactive features & functionality
└── README.md        # This file
```

---

## 🚀 Quick Start

### Option 1: Direct Open

1. Download all files to a folder
2. Open `index.html` in any modern browser
3. No build process required!

### Option 2: Local Server (Recommended)

```bash
# Using Python
python3 -m http.server 8000

# Using Node.js
npx serve

# Then open: http://localhost:8000
```

### Option 3: Deploy

Deploy to any static hosting:

- **Vercel:** `vercel --prod`
- **Netlify:** Drag & drop folder
- **GitHub Pages:** Push to repo and enable Pages
- **Cloudflare Pages:** Connect to repo

---

## 🧩 Components

### Buttons

#### Primary Button
```html
<button class="btn btn-primary">Buy on Uniswap</button>
```

**Styling:**
- Gradient background
- Brand glow effect
- Hover: lift + brightness increase

#### Secondary Button
```html
<button class="btn btn-secondary">DexScreener</button>
```

**Styling:**
- Transparent background
- Violet border with glow
- Hover: cyan border + background fill

#### Icon Button
```html
<button class="btn-icon">
  <svg class="icon">...</svg>
</button>
```

### Cards

#### Base Card
```html
<div class="card card-base">
  <div class="card-icon"><!-- Icon --></div>
  <h3 class="card-title">Title</h3>
  <p class="card-text">Description</p>
</div>
```

**Styling:**
- Solid background
- Subtle border
- Hover: lift + border color change

#### Neon Card
```html
<div class="card card-neon">
  <!-- Content -->
</div>
```

**Styling:**
- Colored border (2px)
- Permanent glow effect
- Hover: glow color shift

### Badges

```html
<span class="badge">Supply: 100B</span>
```

**Styling:**
- Pill shape (border-radius: 20px)
- Cyan text
- Subtle glow

### Input with Copy

```html
<div class="input-copy">
  <input type="text" value="..." readonly />
</div>
```

**Styling:**
- Full-width
- Dark background
- Focus: cyan border + glow

---

## 🎨 Customization

### Changing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --cyan: #YOUR_COLOR;
    --violet: #YOUR_COLOR;
    --pink: #YOUR_COLOR;
}
```

### Updating Contract Address

Edit `script.js`:

```javascript
const CONFIG = {
    contractAddress: '0xYourContractAddress',
    tokenSymbol: 'AGNT',
    chainId: 8453 // Base
};
```

### Modifying Content

All content is in `index.html`. Key sections:

- **Hero Title:** Line 69-72
- **Hero Lead:** Line 73-76
- **CTA Links:** Line 78-88
- **FAQ:** Line 307-329
- **Social Links:** Line 394-413

### Adding Meme Images

Replace placeholder divs in Meme Wall section (line 248+):

```html
<div class="meme-card card-neon">
  <img src="meme1.jpg" alt="Meme 1" />
  <div class="meme-meta">...</div>
</div>
```

Add CSS:

```css
.meme-card img {
    width: 100%;
    height: auto;
    border-radius: var(--border-radius);
}
```

---

## 📱 Responsive Breakpoints

### Desktop (≥1200px)
- Full 2-column hero layout
- 3-column card grids
- 2-column FAQ layout
- Max container: 1140px

### Tablet (768px - 1199px)
- Single column hero (visual on top)
- 2-column card grids
- Single column FAQ
- Centered CTA buttons

### Mobile (≤767px)
- All sections single column
- Full-width buttons
- Stacked header
- Reduced spacing
- Smaller typography

### Extra Small (≤390px)
- Optimized padding
- Minimum comfortable spacing
- Smallest safe font sizes

---

## 🌐 Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

**Features requiring modern browser:**
- CSS Grid
- CSS Custom Properties (variables)
- Clipboard API
- Intersection Observer
- Web3 (MetaMask integration)

**Fallbacks included for:**
- `backdrop-filter`
- `background-clip: text`
- `clipboard.writeText()` (fallback to execCommand)

---

## 🛠️ Development Tips

### Testing Wallet Features

1. Install MetaMask extension
2. Switch to Base network (Chain ID: 8453)
3. Click "Add to Wallet" button
4. Approve token addition

### Testing Copy Features

All copy buttons should show a notification when clicked.

### Testing Responsive Design

Use browser DevTools:
- Chrome: F12 → Device toolbar (Ctrl+Shift+M)
- Firefox: F12 → Responsive Design Mode (Ctrl+Shift+M)

Test at: 1440px, 1024px, 768px, 414px, 390px

### Performance Optimization

If deploying:

1. **Minify CSS/JS:**
```bash
npx csso styles.css -o styles.min.css
npx terser script.js -o script.min.js
```

2. **Optimize SVGs:**
```bash
npx svgo *.svg
```

3. **Add compression:**
   - Enable Gzip/Brotli on server
   - Use CDN (Cloudflare, etc.)

---

## 📐 Design Token Export

### For Figma Import

Use Figma plugins like **Figma Tokens** or **Design Tokens**:

```json
{
  "color": {
    "bg": { "value": "#0A0F25" },
    "card": { "value": "#0F182D" },
    "cyan": { "value": "#00D5FF" },
    "violet": { "value": "#7A00FF" }
  },
  "spacing": {
    "1": { "value": "8px" },
    "2": { "value": "16px" },
    "3": { "value": "24px" }
  }
}
```

### For Style Dictionary

Compatible with **Style Dictionary** for generating tokens across platforms.

---

## 🎯 Next Steps

### For Figma Designers

This prototype can serve as a pixel-perfect reference:

1. Open prototype in browser
2. Use browser DevTools to inspect exact values
3. Recreate components in Figma
4. Use provided color/spacing values
5. Export SVG assets from HTML

### For Developers

Ready for production:

1. Update contract address in `script.js`
2. Add real meme images
3. Connect to actual blockchain data
4. Add analytics (Google Analytics, Mixpanel)
5. Deploy to hosting

### Enhancements to Consider

- [ ] Add actual blockchain data (token price, supply, etc.)
- [ ] Integrate Farcaster API for real meme feed
- [ ] Add wallet connect modal
- [ ] Implement actual buyback countdown
- [ ] Add share buttons (Twitter, Warpcast)
- [ ] Create OG image (1200×630)
- [ ] Add loading states
- [ ] Implement dark/light mode toggle (if desired)

---

## 📄 License

This is a design prototype. Use freely for the CastAgent project.

---

## 🦊 Credits

**Design Spec:** Based on cyberpunk meme landing requirements
**Implementation:** Interactive HTML/CSS/JS prototype
**Framework:** Vanilla JavaScript (no dependencies)

---

## 📞 Support

For questions or modifications, refer to:
- Original design specification (YAML)
- CSS comments in `styles.css`
- JavaScript comments in `script.js`

---

**Built with 💜 for the CastAgent community on Base**

