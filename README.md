# Health Buddy

[Open Health Buddy](https://kersten-ak.github.io/healthbuddy/) to sign in with ChatGPT.

GitHub Pages serves the redirect in `docs/index.html`. The [account app](https://healthbuddy-kersten-ak.relaxedcoil32.chatgpt.site/) runs the interface and API on the same origin. D1 stores account records. The server projects saved profiles into Neo4j Aura. Existing browser-only entries are not imported.

## Development

Use Node.js 22.13 or newer. Run `npm ci` and `npm run dev` for local development with mock sign-in. Run `npm run build` to build the Worker. Never deploy the local authentication mock.

## Hosting

Publish the Worker through Sites with the D1 binding `DB` and the migrations in `drizzle/` applied in order. Configure `NEO4J_URI`, `NEO4J_DATABASE`, `NEO4J_USERNAME` and `NEO4J_PASSWORD` as server secrets. Keep credentials out of Git and client code. Publishing the Pages redirect does not redeploy the Worker.

Based on [Health Buddy](https://github.com/vkkompella/health_buddy). See [asset credits](public/credits.md) and model licensing in `public/`.
