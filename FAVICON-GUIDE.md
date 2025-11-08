# Favicon Generation Guide

## Quick Method: Online Generator (Easiest)

### Option 1: RealFaviconGenerator (Recommended)
1. Go to https://realfavicongenerator.net/
2. Upload `favicon.svg`
3. Customize if needed
4. Download the package
5. Extract files to your project root

### Option 2: Favicon.io
1. Go to https://favicon.io/favicon-converter/
2. Upload `favicon.svg`
3. Download the ZIP
4. Extract to project root

---

## Automated Method: Using Script

### Prerequisites

**macOS:**
```bash
brew install librsvg imagemagick
```

**Ubuntu/Debian:**
```bash
sudo apt-get install librsvg2-bin imagemagick
```

**Windows:**
- Install [Inkscape](https://inkscape.org/release/)
- Or use online generators above

### Run the Script

```bash
./generate-favicons.sh
```

This generates:
- `favicon.ico` - Multi-size ICO for browsers
- `apple-touch-icon.png` - 180×180 for iOS
- `android-chrome-192.png` - 192×192 for Android
- `android-chrome-512.png` - 512×512 for Android

---

## Manual Method: Using Design Tools

### Using Figma/Sketch
1. Import `favicon.svg`
2. Export at these sizes:
   - 16×16 (favicon-16.png)
   - 32×32 (favicon-32.png)
   - 180×180 (apple-touch-icon.png)
   - 192×192 (android-chrome-192.png)
   - 512×512 (android-chrome-512.png)

### Using Photoshop
1. Open `favicon.svg`
2. Set canvas to required sizes
3. Export as PNG
4. Use online ICO converter for favicon.ico

---

## Files Already in HTML

The `index.html` already includes:

```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="alternate icon" href="favicon.ico">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
```

Just generate the files and place them in the project root!

---

## Testing Your Favicons

### Local Testing
1. Open `index.html` in browser
2. Check browser tab for icon
3. Add to home screen on mobile

### Online Testing
After deployment:
1. https://realfavicongenerator.net/favicon_checker
2. Enter your URL
3. See how it looks on all platforms

---

## File Checklist

- [x] `favicon.svg` - Modern browsers ✓
- [ ] `favicon.ico` - IE/older browsers
- [ ] `apple-touch-icon.png` - iOS (180×180)
- [ ] `android-chrome-192.png` - Android
- [ ] `android-chrome-512.png` - Android high-res

---

## Current Status

✅ **favicon.svg** - Created and ready
✅ **HTML updated** - Favicon links added
⚠️ **PNG/ICO files** - Need generation (use script or online tool)

---

## Quick Online Generation (No Install)

**Fastest way:**

1. Go to https://realfavicongenerator.net/
2. Upload `favicon.svg`
3. Click "Generate favicons"
4. Download and extract to project root
5. Done! ✨

This takes **less than 2 minutes** and works on all platforms.

---

## What Your Favicon Looks Like

🦊 Modern geometric fox head with:
- Gradient: Blue → Purple → Pink
- Angular/sharp design
- Dark background (#0A0F25)
- Perfect for crypto/tech brand

Matches the new logo style perfectly!
