# Deploy notes (frostys-website on GitHub Pages)
Source: frosty's original site, `C:\Users\brand\Downloads\frosty's-website\` (the Google AI Studio React app that was live at frostycat.net). Deployed unchanged except:
1. Image URLs `https://frostycat.net/images/...` → `images/...` (frostycat.net no longer resolves). Images copied from the original project (`logo.webp`, `logoshiny.png`, `public/flyers/*`, `cloudconnectionsflyer.webp` also saved as `cloud_connections_general.webp`) and `Downloads/header1.webp`.
2. `header2.webp`–`header4.webp` were only on frostycat.net and weren't found locally or in the Wayback Machine, so they're copies of header1 for now. Drop the real files into `images/` to restore the banner rotation.
3. `index.tsx` line 409: `X2SEA CODE -> FROSTY22` → `X2SEA CODE {'->'} FROSTY22`. A bare `->` is invalid JSX and stopped the page from compiling. The rendered text is identical.
Not included: `.env.local`, `vite.config.ts`, `package.json`, `promo/`. The page runs from `index.html` with in-browser Babel and esm.sh imports, so no build step is needed.
