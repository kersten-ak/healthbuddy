# Health Buddy

[Open Health Buddy](https://kersten-ak.github.io/healthbuddy/)

This guest edition runs in the browser. A profile and its logs stay in the current tab across refreshes. Choose **Log out** and confirm to clear them. [Sign in with ChatGPT](https://healthbuddy-kersten-ak.relaxedcoil32.chatgpt.site/) opens the hosted account app. Account profiles and logs use the original Health Buddy API and D1 database schema on a separate Sites deployment. Guest entries are never copied. Barcode searches use Open Food Facts.

## Build and publish

Run `npm ci` and `npm run build` with Node.js 22 or later. Serve the `docs` directory over localhost for testing. Commit source and rebuilt `docs` together. GitHub Pages serves `main` from `/docs`. Camera features require HTTPS or localhost.

Based on the local guest edition of [Health Buddy](https://github.com/vkkompella/health_buddy). See [asset credits](public/credits.md) and the model license in public.
