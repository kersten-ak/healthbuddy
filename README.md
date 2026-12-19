# Health Buddy

[Open Health Buddy on GitHub Pages](https://kersten-ak.github.io/healthbuddy/)

The Pages edition runs the dashboard in your browser. Create a username and password on the device you intend to use. The profile is encrypted with AES-GCM using a key derived from the password with PBKDF2. Signing out discards the in-memory key. Clearing site data or losing the password makes the profile unavailable. Existing cloud accounts are separate. There is no cloud sync, payment processing or server AI on Pages.

Run npm ci and node pages/build.mjs to rebuild docs from pages, app, lib and public. GitHub Pages serves docs on main. The Worker source is retained separately for server deployments and is not published as a server by GitHub Pages.
