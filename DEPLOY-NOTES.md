# Deploy notes

- `.github/workflows/deploy.yml` builds and deploys `main` to GitHub Pages. In Settings > Pages, Source has to be "GitHub Actions". "Deploy from a branch" would serve the unbuilt source.
- The workflow passes the Pages URL in as `SITE_URL`, which fills in the canonical and og links. After changing the custom domain, run the workflow again.
- With an Actions deploy, the custom domain is set in Settings > Pages. A `CNAME` file is ignored.
- `artwork/` holds older images the page doesn't use. It isn't deployed.
