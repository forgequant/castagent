# CastAgent Visual Design Guide

## 🎨 Complete Reference for Designers

This guide provides detailed specifications for recreating the CastAgent landing page in Figma or any design tool.

---

## 📐 Layout Grid

### Desktop (≥1200px)

```
Container: 1140px max-width
Columns: 12
Gutter: 24px
Margin: Auto-centered
Padding: 24px horizontal
```

**Grid Visualization:**
```
|←24px→|←col→|←24px→|←col→|←24px→| ... |←24px→|←col→|←24px→|
|       [    Container 1140px max    ]       |
```

### Tablet (768px - 1199px)

```
Container: 100%
Columns: 8-12 (flexible)
Gutter: 24px
Padding: 24px horizontal
```

### Mobile (≤767px)

```
Container: 100%
Columns: 4-6 (flexible)
Gutter: 16px
Padding: 16px horizontal
```

---

## 🎯 Section Breakdown

### 1. Header (Sticky Navigation)

**Dimensions:**
- Height: 80px (auto with padding)
- Padding: 16px 0
- Background: rgba(10, 15, 37, 0.9) with backdrop-blur(10px)
- Border-bottom: 1px solid #1B2440

**Layout:**
```
┌────────────────────────────────────────────────────┐
│  [Logo]                    [Contract | Copy | Wallet] │
└────────────────────────────────────────────────────┘
```

**Logo Specifications:**
- Size: 48×48px
- SVG with gradient fill
- Glow: drop-shadow(0 0 30px rgba(0,213,255,0.4))

**Contract Block:**
- Background: #0F182D
- Border: 1px solid #1B2440
- Border-radius: 8px
- Padding: 8px 16px
- Font-size: 14px
- Font-family: Monaco, monospace

---

### 2. Hero Section

**Dimensions:**
- Min-height: 80vh
- Padding: 64px 0

**Layout Structure:**
```
Desktop (2-column grid):
┌──────────────────┬────────────────────┐
│                  │                    │
│  Text Content    │    Mascot Visual   │
│  - Title         │    (Animated)      │
│  - Lead          │                    │
│  - 3 CTAs        │                    │
│  - Badges        │                    │
│                  │                    │
└──────────────────┴────────────────────┘

Mobile (stacked):
┌────────────────────────────────────────┐
│         Mascot Visual (top)            │
├────────────────────────────────────────┤
│         Text Content                   │
│         - Title                        │
│         - Lead                         │
│         - CTAs (full width)            │
│         - Badges                       │
└────────────────────────────────────────┘
```

**Hero Title:**
- Font-size: 64px (clamp 36-64px)
- Font-weight: 800
- Line-height: 1.1
- Letter-spacing: -0.02em
- Effect: Glitch shadow with RGB split

**Glitch Effect Details:**
```css
Pseudo-elements create RGB split:
::before {
  offset: +2px left
  color: cyan (#00D5FF)
  text-shadow: -2px 0 cyan
}
::after {
  offset: -2px left
  color: pink (#FF0080)
  text-shadow: 2px 0 pink
}
Animation: clip-path reveal (3s infinite)
```

**Hero Lead:**
- Font-size: 18px (clamp 16-18px)
- Line-height: 1.7
- Opacity: 0.9
- Max-width: 600px

**CTA Buttons:**
```
Primary Button:
- Background: linear-gradient(90deg, #00D5FF, #7A00FF, #FF0080)
- Padding: 16px 32px
- Border-radius: 8px
- Font-weight: 600
- Shadow: multi-layer glow

Secondary Button:
- Background: transparent
- Border: 2px solid #7A00FF
- Padding: 16px 32px (adjusted for border)
- Color: #00D5FF
```

**Badges:**
- Padding: 8px 16px
- Border-radius: 20px (pill)
- Background: #0F182D
- Border: 1px solid #1B2440
- Color: #00D5FF
- Font-size: 14px
- Shadow: 0 0 10px rgba(0,213,255,0.2)

---

### 3. Mascot (Geometric Fox)

**SVG Specifications:**

```svg
Viewbox: 0 0 200 200
Size: 400px max (responsive)

Components:
1. Outer Circle
   - Center: (100, 100)
   - Radius: 95
   - Stroke: 3px gradient
   - Fill: none
   - Filter: glow

2. Fox Head (Upper Triangle)
   - Path: M100,50 L70,90 L80,110 L100,100 L120,110 L130,90 Z
   - Fill: gradient
   - Creates geometric pointed head

3. Fox Body (Lower Pentagon)
   - Path: M80,110 L70,140 L100,150 L130,140 L120,110 L100,120 Z
   - Fill: gradient
   - Creates body with tail

4. Eyes
   - Two circles at (86, 100) and (114, 100)
   - Radius: 4
   - Fill: #0A0F25 (background color)

5. Ears
   - Left: M70,90 L60,60 L75,75 Z
   - Right: M130,90 L140,60 L125,75 Z
   - Fill: gradient
```

**Animation:**
```css
@keyframes float {
  0%, 100% { 
    transform: translateY(0) rotate(0deg); 
  }
  25% { 
    transform: translateY(-20px) rotate(2deg); 
  }
  50% { 
    transform: translateY(0) rotate(0deg); 
  }
  75% { 
    transform: translateY(-10px) rotate(-2deg); 
  }
}
Duration: 6s
Easing: ease-in-out
Infinite: yes
```

---

### 4. Cards Grid

**Grid Specification:**
```css
display: grid;
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
gap: 24px;
```

**Card Base:**
```
Dimensions: flexible (min 280px)
Padding: 32px
Border-radius: 12px
Background: #0F182D
Border: 1px solid #1B2440

Hover state:
- Border-color: #7A00FF
- Transform: translateY(-4px)
- Transition: 300ms cubic-bezier(0.4, 0, 0.2, 1)
```

**Card Neon:**
```
Same as base, plus:
Border: 2px solid #7A00FF
Box-shadow: 0 0 20px rgba(122, 0, 255, 0.6)

Hover state:
- Border-color: #00D5FF
- Box-shadow: 0 0 20px rgba(0, 213, 255, 0.6)
```

**Card Icon:**
- Size: 48×48px
- Color: #00D5FF
- Stroke-width: 2px
- Margin-bottom: 24px
- Centered

---

### 5. Neon Glow Effects

**Implementation:**

#### Cyan Glow
```css
box-shadow: 
  0 0 20px rgba(0, 213, 255, 0.6),
  0 0 40px rgba(0, 213, 255, 0.3);
```

#### Violet Glow
```css
box-shadow: 
  0 0 20px rgba(122, 0, 255, 0.6),
  0 0 40px rgba(122, 0, 255, 0.3);
```

#### Pink Glow
```css
box-shadow: 
  0 0 20px rgba(255, 0, 128, 0.6),
  0 0 40px rgba(255, 0, 128, 0.3);
```

#### Brand Multi-Glow
```css
box-shadow: 
  0 0 30px rgba(0, 213, 255, 0.4),
  0 0 60px rgba(122, 0, 255, 0.3),
  0 0 90px rgba(255, 0, 128, 0.2);
```

**Figma Recreation:**
1. Create element
2. Add Effects → Drop Shadow
3. Set X: 0, Y: 0
4. Set Blur: 20-40px
5. Set Color: accent color @ 40-60% opacity
6. Add second shadow layer for outer glow
7. Duplicate for multiple shadow layers

---

### 6. Background Texture

**Noise Effect:**

SVG noise pattern applied as background-image:
```svg
<svg viewBox='0 0 400 400'>
  <filter id='noiseFilter'>
    <feTurbulence 
      type='fractalNoise' 
      baseFrequency='0.9' 
      numOctaves='3' 
      stitchTiles='stitch'
    />
  </filter>
  <rect 
    width='100%' 
    height='100%' 
    filter='url(#noiseFilter)' 
    opacity='0.05'
  />
</svg>
```

**Figma Recreation:**
1. Create rectangle full viewport size
2. Fill: Noise (Effects → Noise)
3. Opacity: 5%
4. Blend mode: Overlay or Normal
5. Lock layer

---

### 7. Input Fields

**Copy Input Specifications:**
```
Width: 100%
Padding: 16px 24px
Background: #0A0F25
Border: 2px solid #1B2440
Border-radius: 8px
Font-size: 16px
Color: #E6EDF3

Focus state:
Border-color: #00D5FF
Box-shadow: 0 0 20px rgba(0, 213, 255, 0.6)
```

---

### 8. Typography Scale

**Complete Type System:**

```
Hero Title (H1)
Font: Inter Extra Bold (800)
Size: 64px (desktop) → 32px (mobile)
Line-height: 1.1
Letter-spacing: -0.02em
Effect: Glitch

Section Title (H2)
Font: Inter Bold (700)
Size: 42px (desktop) → 28px (mobile)
Line-height: 1.2
Gradient: brand gradient as text fill

Card Title (H3)
Font: Inter Bold (700)
Size: 24px
Line-height: 1.2
Color: #00D5FF

Body Text
Font: Inter Regular (400-500)
Size: 16-18px
Line-height: 1.6
Color: #E6EDF3
Opacity: 0.9

Small Text
Font: Inter Medium (500)
Size: 14px
Line-height: 1.5
Color: #E6EDF3
Opacity: 0.7
```

---

### 9. Spacing System

**Visual Spacing Map:**

```
8px  (--space-1)  ■
16px (--space-2)  ■■
24px (--space-3)  ■■■
32px (--space-4)  ■■■■
48px (--space-5)  ■■■■■■
64px (--space-6)  ■■■■■■■■
```

**Usage:**
- Elements within component: 8-16px
- Between components: 24-32px
- Between sections: 48-64px
- Page padding: 24px (desktop), 16px (mobile)

---

### 10. Icon Set

**Standard Icon Specifications:**

```
Size: 20×20px (standard), 48×48px (large)
Stroke-width: 2px
Stroke-linecap: round
Stroke-linejoin: round
Color: inherit from parent

Icons needed:
- Copy (overlapping rectangles)
- Wallet (wallet outline)
- Chart (line graph)
- External link (box with arrow)
- Flame (burn symbol)
- Trophy (award symbol)
- Twitter (bird)
- Telegram (paper plane)
```

**Figma Creation:**
1. Create 20×20px frame
2. Use Pen tool with stroke
3. Set stroke to 2px
4. Round caps and joins
5. Create component
6. Add variants for different states

---

### 11. Component States

**Button States:**

```
Default:
- Opacity: 1
- Transform: none

Hover:
- Transform: translateY(-2px)
- Brightness: 1.1
- Shadow: increased intensity

Active/Pressed:
- Transform: translateY(0)
- Brightness: 0.95

Disabled:
- Opacity: 0.5
- Cursor: not-allowed
- No hover effects
```

**Card States:**

```
Default:
- Transform: none
- Border: standard color

Hover:
- Transform: translateY(-4px)
- Border-color: shift to cyan/violet
- Shadow: increased

Focus (keyboard):
- Outline: 2px cyan
- Outline-offset: 2px
```

---

### 12. Responsive Transformations

**Hero Section:**

```
Desktop (≥1200px):
├─ Grid: 2 columns (1fr 1fr)
├─ Text alignment: left
└─ Mascot: 400px

Tablet (768-1199px):
├─ Grid: 1 column
├─ Mascot: 300px, positioned top
├─ Text alignment: center
└─ CTAs: centered, may wrap to 2 rows

Mobile (≤767px):
├─ Grid: 1 column
├─ Mascot: 200px, top
├─ Text alignment: center
├─ CTAs: full width, stacked
└─ Title: 32px
```

**Cards Grid:**

```
Desktop: 3 columns (280px min)
Tablet: 2 columns
Mobile: 1 column (full width)
```

---

### 13. Animation Timings

**Standard Transitions:**

```css
Fast: 150ms (micro-interactions)
Base: 300ms (standard hover/click)
Slow: 500ms (major transitions)

Easing: cubic-bezier(0.4, 0, 0.2, 1)
```

**Keyframe Animations:**

```
Glitch: 2-3s, infinite, linear alternate-reverse
Float: 6s, infinite, ease-in-out
Pulse-glow: 2s, infinite, ease-in-out
```

---

### 14. Accessibility Considerations

**Color Contrast:**
- Text on bg: 7.5:1 (AAA)
- Cyan on bg: 4.8:1 (AA)
- All interactive elements: min 4.5:1 (AA)

**Focus Indicators:**
- Visible outline: 2px solid #00D5FF
- Outline-offset: 2px
- Never remove :focus styles

**Motion:**
- Respect prefers-reduced-motion
- Provide alternative to animations
- Keep animations subtle

---

### 15. Export Specifications

**Logo Exports:**
```
SVG: master file (scalable)
PNG @ 512×512: OpenGraph, sharing
PNG @ 256×256: app icons
PNG @ 128×128: favicons
PNG @ 32×32: browser favicon
```

**OG Image:**
```
Size: 1200×630px
Format: PNG or JPG
Include: Mascot + title + gradient
Max file size: 8MB (recommended <300KB)
```

**Icon Exports:**
```
Format: SVG (preferred)
Alternative: PNG @ 2x resolution
Color: monochrome or inherit
```

---

## 🎨 Color Palette Swatches

```
Background Colors:
███ #0A0F25  --bg
███ #0F182D  --card
███ #1B2440  --line
███ #E6EDF3  --fg

Accent Colors:
███ #00D5FF  --cyan
███ #7A00FF  --violet
███ #FF0080  --pink
███ #FFD23F  --gold

Gradient:
████████████ #00D5FF → #7A00FF → #FF0080
```

---

## 📱 Device Testing Sizes

**Desktop:**
- 1920×1080 (Full HD)
- 1440×900 (MacBook)
- 1366×768 (Common laptop)

**Tablet:**
- 1024×768 (iPad)
- 768×1024 (iPad portrait)

**Mobile:**
- 414×896 (iPhone XR/11)
- 390×844 (iPhone 12/13)
- 375×667 (iPhone 8)
- 360×640 (Android common)

---

## ✅ Design Checklist

- [ ] All colors match specification
- [ ] Typography scale consistent
- [ ] Spacing uses 8px increments
- [ ] Neon glows applied correctly
- [ ] Gradients are smooth
- [ ] Icons are consistent size/style
- [ ] Components have all states
- [ ] Responsive at all breakpoints
- [ ] Text is readable (AA contrast)
- [ ] Focus states visible
- [ ] Hover states animated
- [ ] Grid alignment correct

---

## 🔗 Quick Reference

**Font:** Inter (Google Fonts)
**Icon Style:** Stroke-based, 2px, rounded
**Primary Action:** Gradient button with glow
**Visual Focus:** Neon effects, cyberpunk aesthetic
**Brand Personality:** Playful, tech-forward, meme culture

---

**This guide should give any designer pixel-perfect specifications for recreating the CastAgent landing page in Figma or similar tools.**
