# mansy.lua

Lua automation scripts paired with a **Cloudflare Worker** backend for script delivery and license validation.

---

## Project Structure

```text
mansy.lua/
├── 1_GitHub/                 # Lua scripts & script notes
│   ├── 2.lua
│   └── README_BN.txt
└── 2_Cloudflare/             # Cloudflare Worker (Wrangler v4)
    ├── worker.mjs            # Worker entrypoint
    ├── wrangler.json         # Cloudflare Wrangler configuration
    └── package.json
```

> Additional local backup scripts are preserved on the `backup/local-scripts` branch.

---

## Cloudflare Worker Deployment

### Prerequisites
- Node.js `>= 24`
- Cloudflare account & Wrangler CLI

### Deploy
```bash
cd 2_Cloudflare
npm install
npm run dry-run
npm run deploy
```

---

## Author

**Ahmed Elmansy** — [@AhmedELmansy1](https://github.com/AhmedELmansy1)
