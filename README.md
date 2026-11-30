# Octostock paper desk feed

Static, read-only monitor for the Octostock **paper** (simulated) trading desk. Open `/octostock/` on an iPad and use Share → Add to Home Screen.

- No build step. `octostock/index.html` + `app.js` + `style.css`.
- Data is not stored in this repo. The page pulls the latest `feed.json` that the research box publishes to a relay
  (ntfy.sh attachment), and checks the box's Ed25519 signature (`config.js` holds only the public key) plus the SHA-256 before showing it.
- The feed contains paper-trading data only: no keys, tokens, account numbers or personal info.
