# Health Buddy

[Open Health Buddy](https://kersten-ak.github.io/healthbuddy/)

This guest edition runs in the browser. A profile and its logs stay in the current tab across refreshes. Choose **Log out** and confirm to clear them. Cloud accounts, syncing and payments are outside this static edition. Barcode searches use Open Food Facts.

## Build and publish

Run `npm ci` and `npm run build` with Node.js 22 or later. Serve the `docs` directory over localhost for testing. Commit source and rebuilt `docs` together. GitHub Pages serves `main` from `/docs`. Camera features require HTTPS or localhost.

Based on the local guest edition of [Health Buddy](https://github.com/vkkompella/health_buddy). See [asset credits](public/credits.md) and the model license in public.
