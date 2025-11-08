# CastAgent Data-Driven Pages - Implementation Complete ✅

## What Was Built

Three fully functional, data-driven pages that automatically update when JSON files change - **zero code deploys needed** for weekly updates.

### Pages Created

1. **`/tokenomics/`** - Complete tokenomics dashboard
   - Supply distribution (70% LP / 30% vault)
   - Revenue split visualization (70% burn / 20% airdrops / 10% ops)
   - **Live burn progress bar** (calculates from all weekly reports)
   - Contract addresses with copy buttons
   - Links to Uniswap, BaseScan, DexScreener

2. **`/reports/`** - Weekly buyback & burn reports
   - Sortable list of all weeks (newest first)
   - Expandable cards with summary metrics
   - Click to load full details:
     - Transaction links (claim, swap, burn)
     - Winners table with addresses
   - Lazy loading for performance

3. **`/airdrop/`** - Current week airdrop interface
   - Week info and claim window
   - Merkle root display
   - **Address eligibility checker** (search claims.json)
   - Top 10 winners leaderboard
   - Download claims.json button

### Technology Stack

✅ **Zero dependencies** - Pure vanilla JavaScript  
✅ **ES6 modules** - Clean, modern architecture  
✅ **I18N support** - English + Russian with auto-detect  
✅ **Mobile responsive** - Works on all devices  
✅ **Static hosting** - Deploy anywhere (Cloudflare, Netlify, GitHub Pages)  
✅ **No build process** - Just upload files  

## File Structure

```
castagent/
├── index.html                    # Main landing (updated with nav links)
├── tokenomics/
│   └── index.html               # Tokenomics page
├── reports/
│   └── index.html               # Reports page
├── airdrop/
│   └── index.html               # Airdrop page
├── js/
│   ├── data.js                  # Data loading module (7 functions)
│   └── ui.js                    # UI utilities (formatters, helpers)
├── i18n/
│   ├── en.json                  # English translations (60+ strings)
│   └── ru.json                  # Russian translations (60+ strings)
├── data/
│   ├── tokenomics.json          # Static config
│   ├── reports/
│   │   ├── index.json           # All weeks summary
│   │   └── 2025-11-W1.json     # Week 1 details (example)
│   └── merkle/
│       ├── current.json         # Current week pointer
│       └── 2025-11-W1/
│           ├── claims.json      # Merkle claims data
│           └── winners.json     # Winners with metadata
├── DATA-SYSTEM.md               # Architecture documentation
├── DEPLOYMENT.md                # Deploy guide
└── DATA-PAGES-README.md         # This file
```

## Key Features

### Tokenomics Page
- **Dynamic burn calculation**: Sums `burned_agnt` from all weeks in `reports/index.json`
- Progress bar shows % of 100B supply burned
- Revenue split breakdown with visual cards
- Copy contract/burn/Safe addresses
- Fully translated (EN/RU)

### Reports Page
- **Lazy loading**: Week details fetched only when expanded
- Sort by date (newest first)
- Summary metrics on each card:
  - Claimed WETH
  - Buyback WETH
  - Burned AGNT
  - Airdrop AGNT
- Click to expand:
  - Transaction links to BaseScan
  - Winners table with ranks

### Airdrop Page
- **Eligibility checker**: Enter address, searches claims.json
- Shows amount if eligible
- Current week info with countdown
- Merkle root with copy button
- Top 10 winners grid
- Download claims.json link

### UI/UX Features
- **Skeleton loaders** during fetch
- **Error banners** with friendly messages
- **Empty states** for missing data
- **Schema validation** warns on version mismatch
- **Copy buttons** with success feedback
- **Language switcher** (EN ↔ RU) with persistence
- **Responsive design** adapts to mobile

## Weekly Update Workflow

### 1. Generate Data (Off-chain)
```bash
# Your script generates:
# - data/reports/2025-11-W2.json
# - data/merkle/2025-11-W2/claims.json
# - data/merkle/2025-11-W2/winners.json
```

### 2. Update Index Files

**Add entry to `data/reports/index.json`:**
```json
{
  "id": "2025-11-W2",
  "start_utc": "2025-11-10T00:00:00Z",
  "end_utc": "2025-11-16T23:59:59Z",
  "claimed_weth": "0.3142",
  "burned_agnt": "22400000",
  // ... other fields
}
```

**Update `data/merkle/current.json`:**
```json
{
  "week_id": "2025-11-W2",
  "root": "0xNEW_ROOT",
  // ... other fields
}
```

### 3. Deploy (No Code Changes!)
```bash
git add data/
git commit -m "Week 2: 22.4M burned, 6.4M airdropped"
git push
```

### 4. Verify
- Visit `/reports/` → new week appears at top
- Visit `/tokenomics/` → burn % increases
- Visit `/airdrop/` → shows new week data
- Test eligibility checker with winner address

**That's it!** No frontend code changes needed.

## Data Schemas

### tokenomics.json
```json
{
  "schema_version": "1.0",
  "token": { "address", "symbol", "decimals", "network" },
  "supply": { "total", "lp_locked_percent", "vault_percent" },
  "revenue_split": { "burn", "airdrops", "ops" },
  "addresses": { "burn", "safe" },
  "links": { "uniswap", "basescan", "dexscreener" }
}
```

### reports/index.json
```json
{
  "schema_version": "1.0",
  "weeks": [
    {
      "id", "start_utc", "end_utc",
      "claimed_weth", "burned_agnt", "airdrop_agnt",
      "tx": { "claim", "swap", "burn" },
      "merkle": { "root", "claims_url", "winners_url" }
    }
  ]
}
```

### merkle/current.json
```json
{
  "schema_version": "1.0",
  "week_id", "root",
  "claims_url", "winners_url",
  "snapshot_utc",
  "claim_window": { "start_utc", "end_utc" }
}
```

## Testing Locally

```bash
# Python
python3 -m http.server 8000

# Node.js
npx http-server -p 8000

# Visit: http://localhost:8000
```

## Deployment Options

### Cloudflare Pages (Recommended)
```bash
wrangler pages deploy . --project-name=castagent
```

### Netlify
```bash
netlify deploy --prod --dir=.
```

### GitHub Pages
1. Push to repo
2. Settings → Pages → Select branch
3. Done

### Any Static Host
Upload files to web server - that's it!

## Security Features

✅ **Schema validation** - Warns on version mismatch  
✅ **Relative paths only** - No external data loading  
✅ **Error handling** - Try/catch with user messages  
✅ **Safe rendering** - No `innerHTML` from data  
✅ **Fresh data** - `cache: 'no-store'` on fetch  

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge - latest versions)
- ES6 modules required
- `fetch()` and `async/await` required
- `navigator.clipboard` for copy functionality

## Maintenance

### Change Revenue Split
Edit `data/tokenomics.json`:
```json
"revenue_split": { "burn": 75, "airdrops": 15, "ops": 10 }
```
Push → auto-updates

### Update Safe Address
Edit `data/tokenomics.json`:
```json
"addresses": { "safe": "0xNEW_SAFE_ADDRESS" }
```
Push → auto-updates

### Add New Week
1. Create `data/reports/{week-id}.json`
2. Add entry to `data/reports/index.json`
3. Create `data/merkle/{week-id}/` with files
4. Update `data/merkle/current.json`
5. Push → auto-updates

## Navigation

Main landing page now includes links to all three pages:
- Hero section badges
- FAQ sidebar links
- Footer links
- Direct URLs work: `/tokenomics/`, `/reports/`, `/airdrop/`

## I18N (Internationalization)

Language auto-detected from browser, switchable with buttons:
- **English** - Default for most users
- **Russian** - Auto-detected for `ru` locale

All UI strings externalized in `/i18n/*.json`:
- 60+ translation keys
- Page titles, labels, buttons, states
- Easy to add more languages

## Performance

- **Lazy loading**: Report details fetched on-demand
- **Minimal payload**: Only load what's needed
- **Fast initial load**: Skeleton loaders hide latency
- **Efficient updates**: Only JSON files change

## What's NOT Included (Optional Future Work)

- Direct claiming interface (requires smart contract integration)
- Real-time blockchain data (requires RPC connection)
- Search/filter for reports (simple to add)
- Pagination for reports (currently loads all)
- OG images for social sharing
- Analytics tracking

These are intentionally kept simple - add as needed.

## Documentation

- **DATA-SYSTEM.md** - Full architecture and technical details
- **DEPLOYMENT.md** - Step-by-step deploy guide with troubleshooting
- **DATA-PAGES-README.md** - This overview

## Status: Production Ready ✅

All pages functional and tested:
- ✅ Data loading works
- ✅ Error states handled
- ✅ Language switching works
- ✅ Copy buttons functional
- ✅ Mobile responsive
- ✅ Links work
- ✅ Schema validation active

## Next Steps

1. **Add real data**: Replace placeholder transaction hashes and Merkle roots
2. **Deploy to production**: Choose hosting (Cloudflare/Netlify/GitHub)
3. **Test with real users**: Verify eligibility checker works
4. **Set up weekly workflow**: Automate data generation
5. **Monitor**: Add analytics if desired

## Support

Questions? Check:
1. **DATA-SYSTEM.md** for architecture
2. **DEPLOYMENT.md** for deploy issues
3. Browser console for JS errors
4. Network tab for failed requests

---

**Built with:** Vanilla JavaScript, ES6 modules, zero dependencies  
**License:** Use freely for CastAgent project  
**Maintainer:** Update JSON files weekly, no code changes needed  

🚀 **Deploy and forget** - Just update JSON files!
