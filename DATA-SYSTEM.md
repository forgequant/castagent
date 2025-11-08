# CastAgent Data-Driven Pages System

## Overview

Three dynamic pages that automatically load data from JSON files without requiring frontend code changes:

- **`/tokenomics`** - Token economics, supply distribution, and burn progress
- **`/reports`** - Weekly buyback & burn reports with transaction details
- **`/airdrop`** - Current week's Merkle airdrop data and eligibility checker

## Architecture

### Zero Dependencies
- Pure vanilla JavaScript with ES6 modules
- No React/Vue/build tools
- Works on static hosting (Cloudflare/Netlify/GitHub Pages)

### I18N Support
- English and Russian translations in `/i18n/`
- Auto-detect from browser, switchable, stored in localStorage
- All UI strings externalized

## Data Files

### `/data/tokenomics.json`
Static tokenomics configuration:
- Token info (name, symbol, address, decimals, network)
- Supply distribution (LP %, vault %, lock days)
- Revenue split percentages (burn/airdrops/ops)
- Key addresses (contract, burn, Safe)
- External links (Uniswap, BaseScan, DexScreener)

**Schema version:** 1.0

### `/data/reports/index.json`
List of all weekly reports (sorted by date):
- Week ID (e.g., "2025-11-W1")
- Date range (start/end UTC)
- Summary metrics (claimed WETH, burned AGNT, airdrop amounts)
- Transaction hashes (claim, swap, burn)
- Merkle root and proof file URLs

**Update weekly:** Add new week entry to array

### `/data/reports/{week-id}.json`
Detailed report for specific week:
- Full summary with volume and fee rate
- Winners list (rank, address, amount, score)
- Transaction links to BaseScan

**Update weekly:** Create new file per week

### `/data/merkle/current.json`
Pointer to active airdrop:
- Current week ID
- Merkle root
- Claims and winners file URLs
- Snapshot timestamp
- Claim window (start/end dates)

**Update weekly:** Update to point to new week

### `/data/merkle/{week-id}/claims.json`
Merkle proof data for claiming:
- Token info (address, decimals)
- Root hash
- Claims array (address, amount in wei, proof array)

**Update weekly:** Generate from Merkle tree

### `/data/merkle/{week-id}/winners.json`
Public winners list with metadata:
- Rank, address, amount, score
- Optional username (Farcaster handle)

**Update weekly:** Top performers for display

## File Structure

```
/
├── index.html                 # Main landing page
├── tokenomics/
│   └── index.html            # Tokenomics page
├── reports/
│   └── index.html            # Reports page
├── airdrop/
│   └── index.html            # Airdrop page
├── js/
│   ├── data.js               # Data loading module
│   └── ui.js                 # UI utilities module
├── i18n/
│   ├── en.json               # English translations
│   └── ru.json               # Russian translations
└── data/
    ├── tokenomics.json
    ├── reports/
    │   ├── index.json
    │   ├── 2025-11-W1.json
    │   └── ...
    └── merkle/
        ├── current.json
        └── 2025-11-W1/
            ├── claims.json
            └── winners.json
```

## Modules

### `/js/data.js`
Data loading functions:
- `jget(path)` - Generic fetch with error handling and schema validation
- `loadTokenomics()` - Load tokenomics config
- `loadReportsIndex()` - Load reports list
- `loadReport(id)` - Load specific week report
- `loadCurrentMerkle()` - Load current airdrop pointer
- `loadMerkleClaims(weekId)` - Load claims data
- `loadMerkleWinners(weekId)` - Load winners list
- `loadI18n(lang)` - Load translation strings

All fetches use `cache: 'no-store'` for fresh data.

### `/js/ui.js`
UI utilities:
- `fmt.*` - Number formatters (WETH, AGNT, dates, addresses)
- `el()` - DOM element creator
- `copy()` - Clipboard copy helper
- `skeleton()` - Loading skeleton generator
- `errorBanner()` - Error state component
- `emptyState()` - Empty state component
- I18N helpers (`t()`, `setLang()`, `initLang()`)

## Page Features

### Tokenomics Page
- Supply distribution visualization
- Revenue split breakdown (70% burn / 20% airdrops / 10% ops)
- **Dynamic burn progress bar** - Calculates total burned from all weekly reports
- Contract addresses with one-click copy
- Links to external explorers

### Reports Page
- Sortable list of all weekly reports (newest first)
- Expandable cards with summary metrics
- Click to load full report details:
  - Transaction links (claim, swap, burn)
  - Winners table with addresses and amounts
- Lazy loading: Details fetched on-demand

### Airdrop Page
- Current week info (dates, snapshot time)
- Merkle root display with copy button
- **Eligibility checker**: Enter address to search claims
- Top 10 winners leaderboard
- Download claims.json button
- How to claim instructions

## Weekly Update Workflow

1. **Generate data** (off-chain):
   - Calculate buyback/burn amounts
   - Create Merkle tree from winners
   - Generate claims.json and winners.json

2. **Update files**:
   ```bash
   # Add new week report
   cp template.json data/reports/2025-11-W2.json
   # Edit with actual data
   
   # Update index
   # Add new entry to data/reports/index.json
   
   # Add Merkle files
   mkdir data/merkle/2025-11-W2
   cp claims.json data/merkle/2025-11-W2/
   cp winners.json data/merkle/2025-11-W2/
   
   # Update current pointer
   # Edit data/merkle/current.json to point to W2
   ```

3. **Deploy** (no code changes needed):
   ```bash
   # Just push JSON files
   git add data/
   git commit -m "Week 2 report"
   git push
   ```

4. **Verify**:
   - Visit pages - data auto-updates
   - Check burn progress bar on tokenomics
   - Test airdrop eligibility checker

## Security & Validation

- **Schema validation**: All JSON files include `schema_version: "1.0"`
- **Relative paths only**: No external data loading
- **Error handling**: Try/catch with user-friendly messages
- **No innerHTML**: Safe rendering with textContent
- **Cache control**: Fresh data on every load

## Optional Future Enhancements

- **Signed JSON**: Add `signature` field for cryptographic verification
- **Pagination**: Load reports in batches (currently all at once)
- **Search/filter**: Filter reports by date range or amount
- **Real-time data**: Integrate blockchain RPC for live stats
- **Claim interface**: Direct on-page claiming with wallet connection

## Deployment Checklist

- [ ] Create initial data files with placeholder values
- [ ] Test all three pages load without errors
- [ ] Verify language switching works (EN ↔ RU)
- [ ] Test eligibility checker with sample addresses
- [ ] Check responsive layout on mobile
- [ ] Verify burn progress calculation
- [ ] Test expandable report cards
- [ ] Confirm copy buttons work
- [ ] Check external links (Uniswap, BaseScan, etc.)

## Maintenance

### Changing Revenue Split
Edit `/data/tokenomics.json`:
```json
"revenue_split": {
  "burn": 75,      // was 70
  "airdrops": 15,  // was 20
  "ops": 10
}
```
Page auto-updates on next visit.

### Adding New Week
1. Run data generation script
2. Add entry to `reports/index.json`
3. Create `reports/{week-id}.json`
4. Create `merkle/{week-id}/` directory with files
5. Update `merkle/current.json`
6. Push to git

### Updating Safe Address
Edit `/data/tokenomics.json`:
```json
"addresses": {
  "burn": "0x000000000000000000000000000000000000dEaD",
  "safe": "0xYOUR_SAFE_ADDRESS_HERE"
}
```

## Technical Notes

- All pages use ES6 modules (`type="module"`)
- Formatting handles large numbers (100B) and decimals (wei conversion)
- Date formatting respects user's locale
- Short address format: `0x1234...abcd` (first 6 + last 4)
- Skeleton loaders shown during fetch
- Error banners with retry suggestion
- Empty states for missing data

## Browser Compatibility

- Modern browsers (Chrome/Firefox/Safari/Edge latest)
- ES6 modules support required
- `fetch()` and `async/await` required
- `navigator.clipboard` for copy functionality
- `Intl.NumberFormat` for number formatting
