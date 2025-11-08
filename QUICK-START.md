# CastAgent - Quick Start Guide

## 🚀 Get Started in 30 Seconds

### Option 1: Direct Open (Easiest)
```bash
# Simply open the HTML file in your browser
open index.html
# or double-click index.html in your file explorer
```

### Option 2: Local Server (Recommended for Development)
```bash
# Using Python (if installed)
python3 -m http.server 8000

# Or using Node.js
npx serve

# Then open: http://localhost:8000
```

---

## 📁 What You Get

```
castagent/
├── index.html              # Complete landing page
├── styles.css              # All styling & effects
├── script.js               # Interactive features
├── design-tokens.json      # Design system tokens
├── README.md               # Full documentation
├── VISUAL-GUIDE.md         # Designer reference
└── QUICK-START.md          # This file
```

---

## ✨ Key Features to Test

### 1. Copy Functions
- **Header:** Click "Copy" next to contract address
- **Meme Quest:** Click "Copy cast text" button
- Both show success notifications!

### 2. Wallet Integration
- **Header:** Click "Add to Wallet" button
- Requires MetaMask or similar Web3 wallet
- Adds $AGNT token to your wallet

### 3. Visual Effects
- **Hero Title:** Notice the glitch effect
- **Mascot:** Floating animation (6s loop)
- **Buttons:** Hover for neon glow effect
- **Cards:** Hover for lift and glow

### 4. Responsive Design
- Resize browser window
- Test breakpoints: 1440px, 1024px, 768px, 414px
- Mobile menu adapts automatically

### 5. Easter Egg
- Type Konami code: ↑↑↓↓←→←→BA
- Activates rainbow mascot mode!

---

## 🎨 Customization Quick Edits

### Change Contract Address
**File:** `script.js` (line 4-11)
```javascript
const CONFIG = {
    contractAddress: '0xYOUR_CONTRACT_HERE',
    // ... rest of config
};
```

### Update Colors
**File:** `styles.css` (line 8-16)
```css
:root {
    --cyan: #00D5FF;     /* Your color */
    --violet: #7A00FF;   /* Your color */
    --pink: #FF0080;     /* Your color */
}
```

### Modify Content
**File:** `index.html`
- **Hero Title:** Line 69-72
- **Hero Description:** Line 73-76
- **CTA Links:** Line 78-88
- **FAQ:** Line 307-329

---

## 🌐 Deploy to Production

### Vercel (Fastest)
```bash
npm i -g vercel
vercel --prod
```

### Netlify (Easiest)
1. Go to https://app.netlify.com/drop
2. Drag the `castagent` folder
3. Done! Get instant URL

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial CastAgent landing"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main

# Enable Pages in repo settings
```

### Cloudflare Pages
1. Push to GitHub/GitLab
2. Connect repo in Cloudflare Pages
3. Auto-deploy on push

---

## 🔧 Development Tips

### Live Reload
```bash
# Install live-server globally
npm install -g live-server

# Run in project folder
live-server
```

### Browser DevTools
- **Chrome/Edge:** F12 or Cmd+Opt+I
- **Toggle device view:** Cmd+Shift+M (Mac) / Ctrl+Shift+M (Win)
- **Inspect element:** Right-click → Inspect

### Test Checklist
- [ ] All buttons clickable
- [ ] Copy functions work
- [ ] Links open correctly
- [ ] Responsive at all sizes
- [ ] Animations smooth
- [ ] Text readable
- [ ] No console errors

---

## 📱 Mobile Testing

### On Real Device
1. Start local server: `python3 -m http.server 8000`
2. Find your IP: `ifconfig | grep inet` (Mac/Linux)
3. On phone, visit: `http://YOUR_IP:8000`

### Using Browser DevTools
1. Open DevTools (F12)
2. Click device icon (Cmd+Shift+M)
3. Select device from dropdown
4. Test all breakpoints

---

## 🎯 Next Steps

### For Designers
1. Open `VISUAL-GUIDE.md` for complete specs
2. Import `design-tokens.json` into Figma
3. Use prototype as pixel-perfect reference

### For Developers
1. Update `CONFIG` in `script.js`
2. Replace placeholder links with real URLs
3. Add actual blockchain data integration
4. Deploy to hosting

### For Product/Marketing
1. Test all CTAs work correctly
2. Update copy in `index.html`
3. Add analytics tracking
4. Create social media assets

---

## 🐛 Troubleshooting

### Copy button doesn't work
- **Cause:** HTTPS required for clipboard API
- **Fix:** Use local server or deploy to HTTPS

### Wallet button no response
- **Cause:** No Web3 wallet installed
- **Fix:** Install MetaMask extension

### Animations stuttering
- **Cause:** Hardware acceleration disabled
- **Fix:** Enable in browser settings

### Responsive layout broken
- **Cause:** Browser too old
- **Fix:** Update to modern browser (Chrome 90+, Firefox 88+, Safari 14+)

---

## 📞 Quick Links

- **Full Docs:** [README.md](README.md)
- **Design Guide:** [VISUAL-GUIDE.md](VISUAL-GUIDE.md)
- **Design Tokens:** [design-tokens.json](design-tokens.json)

---

## 💡 Pro Tips

1. **Performance:** Serve via CDN for production
2. **SEO:** Update meta tags in `<head>`
3. **Analytics:** Add Google Analytics or Mixpanel
4. **Images:** Replace meme placeholders with real images
5. **OG Image:** Create 1200×630 social share image
6. **Favicon:** Add favicon.ico to root
7. **Mobile:** Test on real devices, not just emulator

---

## ✅ Success Criteria

Your prototype is working correctly when:

- ✅ Page loads without errors
- ✅ All sections visible and styled
- ✅ Neon glows render correctly
- ✅ Copy buttons show notifications
- ✅ Responsive at all breakpoints
- ✅ Animations play smoothly
- ✅ All links are clickable
- ✅ No console errors in DevTools

---

**Ready to launch? Deploy it and share with your community! 🚀**

Questions? Check [README.md](README.md) for complete documentation.
