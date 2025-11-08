# Deployment Guide

## Prerequisites

- Static hosting service (Cloudflare Pages, Netlify, GitHub Pages, or any web server)
- No build process required - just upload files

## Quick Deploy

### Option 1: Cloudflare Pages

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login
wrangler login

# Deploy
wrangler pages deploy . --project-name=castagent
```

### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=.
```

### Option 3: GitHub Pages

1. Push to GitHub repository
2. Go to Settings → Pages
3. Select branch and `/` root directory
4. Save and wait for deployment

### Option 4: Any Web Server

Simply upload all files to your web server's public directory:
```bash
rsync -av --exclude='.git' . user@server:/var/www/castagent/
```

## File Permissions

Ensure these files are publicly readable:
- `*.html`
- `*.css`
- `*.js`
- `data/**/*.json`
- `i18n/*.json`
- Image files (`*.png`, `*.svg`)

## Testing Locally

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx http-server -p 8000

# Then visit: http://localhost:8000
```

## Post-Deploy Checklist

- [ ] Main page loads: `https://yourdomain.com/`
- [ ] Tokenomics page: `https://yourdomain.com/tokenomics/`
- [ ] Reports page: `https://yourdomain.com/reports/`
- [ ] Airdrop page: `https://yourdomain.com/airdrop/`
- [ ] Language switcher works (EN/RU)
- [ ] Contract copy buttons work
- [ ] External links open correctly
- [ ] Mobile responsive design works
- [ ] Browser console has no errors

## Weekly Data Updates

### 1. Generate Data Files

Run your data generation script to create:
- `data/reports/{week-id}.json`
- `data/merkle/{week-id}/claims.json`
- `data/merkle/{week-id}/winners.json`

### 2. Update Index Files

**Add to `data/reports/index.json`:**
```json
{
  "schema_version": "1.0",
  "weeks": [
    {
      "id": "2025-11-W2",
      "start_utc": "2025-11-10T00:00:00Z",
      "end_utc": "2025-11-16T23:59:59Z",
      "claimed_weth": "0.3142",
      "eth_usd": 3350.00,
      "buyback_weth": "0.2199",
      "bought_agnt": "32000000",
      "burned_agnt": "22400000",
      "airdrop_agnt": "6400000",
      "ops_agnt": "3200000",
      "tx": {
        "claim": "0xCLAIM_TX_HASH",
        "swap": "0xSWAP_TX_HASH",
        "burn": "0xBURN_TX_HASH"
      },
      "merkle": {
        "root": "0xMERKLE_ROOT",
        "claims_url": "/data/merkle/2025-11-W2/claims.json",
        "winners_url": "/data/merkle/2025-11-W2/winners.json"
      }
    }
    // ... previous weeks
  ]
}
```

**Update `data/merkle/current.json`:**
```json
{
  "schema_version": "1.0",
  "week_id": "2025-11-W2",
  "root": "0xMERKLE_ROOT",
  "claims_url": "/data/merkle/2025-11-W2/claims.json",
  "winners_url": "/data/merkle/2025-11-W2/winners.json",
  "snapshot_utc": "2025-11-16T20:00:00Z",
  "claim_window": {
    "start_utc": "2025-11-17T12:00:00Z",
    "end_utc": "2025-11-24T12:00:00Z"
  }
}
```

### 3. Deploy Updated Files

```bash
# Git workflow
git add data/
git commit -m "Week 2 data: $22.4M burned, 6.4M airdropped"
git push

# Or direct upload to server
rsync -av data/ user@server:/var/www/castagent/data/
```

### 4. Verify

- Visit `/reports/` - new week appears at top
- Visit `/tokenomics/` - burn progress bar updates
- Visit `/airdrop/` - current week shows new data
- Test eligibility checker with winner addresses

## Cache Management

### Cloudflare
Purge cache after data updates:
```bash
wrangler pages deployment tail
# Or via dashboard: Caching → Purge Everything
```

### Netlify
Automatic cache invalidation on deploy.

### GitHub Pages
Wait 1-2 minutes for CDN cache to clear.

### Manual Headers
Add to `_headers` file (Netlify) or configure in hosting settings:
```
/data/*
  Cache-Control: public, max-age=60, must-revalidate

/*.json
  Cache-Control: public, max-age=60, must-revalidate
```

## Custom Domain Setup

### Cloudflare Pages
1. Go to project → Custom domains
2. Add domain (e.g., `castagent.xyz`)
3. Update DNS records as instructed
4. Wait for SSL certificate provisioning

### Netlify
1. Site settings → Domain management
2. Add custom domain
3. Configure DNS (CNAME or A record)
4. Enable HTTPS (automatic)

### GitHub Pages
1. Settings → Pages → Custom domain
2. Enter domain name
3. Add CNAME record in DNS:
   ```
   CNAME @ username.github.io
   ```
4. Enable HTTPS in settings

## Environment-Specific Configuration

If you need different contract addresses for staging:

**Create `data/tokenomics.staging.json`:**
```json
{
  "token": {
    "address": "0xTESTNET_ADDRESS"
  }
  // ... rest of config
}
```

**Update data.js for staging:**
```javascript
const isStaging = window.location.hostname.includes('staging');
const configFile = isStaging ? 'tokenomics.staging.json' : 'tokenomics.json';
```

## Monitoring

### Error Tracking
Add to pages:
```html
<script>
window.addEventListener('error', (e) => {
  // Send to your error tracking service
  console.error('Page error:', e);
});
</script>
```

### Analytics
Add Google Analytics or Plausible:
```html
<script defer data-domain="castagent.xyz" src="https://plausible.io/js/script.js"></script>
```

## Rollback Procedure

If data is incorrect:

```bash
# Git
git revert HEAD
git push

# Manual
# Restore previous data files from backup
# Re-upload to server
```

## Backup Strategy

```bash
# Daily backup of data files
tar -czf backup-$(date +%Y%m%d).tar.gz data/

# Or use git history as backup
git log --oneline data/
git checkout <commit-hash> -- data/
```

## Security Headers

Add to hosting configuration:

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

## Performance Tips

1. **Minify JSON** (optional):
   ```bash
   jq -c . data/tokenomics.json > data/tokenomics.min.json
   ```

2. **Compress assets**:
   - Enable gzip/brotli on server
   - Most static hosts do this automatically

3. **Image optimization**:
   ```bash
   # Optimize PNGs
   optipng -o7 *.png
   
   # Optimize SVGs
   svgo *.svg
   ```

4. **Lazy load images**:
   Already implemented with `loading="lazy"` in HTML

## Troubleshooting

### "Failed to fetch" errors
- Check CORS headers on server
- Verify JSON files are publicly accessible
- Check browser console for 404s

### Data not updating
- Clear browser cache (Cmd/Ctrl + Shift + R)
- Verify `cache: 'no-store'` in data.js
- Purge CDN cache

### Language not switching
- Check localStorage permissions
- Verify i18n files are loading (Network tab)
- Check browser language detection

### Burn progress bar at 0%
- Verify reports/index.json has data
- Check `burned_agnt` fields are numbers
- Look for JS errors in console

## Support

For issues:
1. Check browser console for errors
2. Verify JSON files are valid (use jsonlint.com)
3. Test locally with `python3 -m http.server`
4. Check DATA-SYSTEM.md for architecture details
