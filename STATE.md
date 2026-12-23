# SEWA SAMADHAN Portal — State Checkpoint

- **App & Scope**: SEWA SAMADHAN Portal & Executive Cockpit (`SEWA Samadhan Portal/`)
- **Release**: `v6.6.0` (Firebase project: `udsc-samadhan-2026`, GitHub: `main`)
- **Live URLs**: `https://udsc-samadhan-portal.web.app`, `https://sewa-samadhan-portal.web.app`, `https://udsc-samadhan-2026.web.app` (plus `.firebaseapp.com` aliases & `/admin`)
- **Apps Script Webhook**: `https://script.google.com/macros/s/AKfycbyxp-qFbX3cQO1mZDV2FfboqIC69T2Mks_83gsOZw-6d_EJWPQ5fuadqkNaEOzTw-NP/exec` (online HTTP 200; stale URLs auto-upgraded)
- **Public Sheet**: `https://docs.google.com/spreadsheets/d/1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM/edit` (`Portal_Feedback` tab auto-created on first feedback; `&headers=1` fixed CSV reads)
- **Last Deployed Commit**: `6925b22` (`v6.6.2` live on Firebase Hosting); local uncommitted `v6.6.3` pre-launch security hardening ready
- **Verification**: `node test-suite.js` (`41 / 41 TESTS PASSED`); `app.js?v=6.6.3` in `index.html`
- **Key Features Live (`v6.4.0`–`v6.6.2`)**: Welcome Highlights modal (`samadhan_highlights_seen_v64`), Zero-PII Firestore Admin Context Vault (`isExecutiveToken()`), inline table/card status dropdowns + `RESOLVED` confirm/Undo/Reopen + `onAuthStateChanged` hydration, Admin Light Mode (`samadhan_admin_theme`), Step-2 non-PII draft auto-save (`samadhan_grievance_draft_v1`), My Filed Tokens quick-chips, clickable mode-wise Project S.E.W.A. header logos (`sewa-light.svg`/`sewa-dark.svg` on `sm+`, `sewa-symbol.svg` on mobile)
- **Visual Theme (`v6.5.0`)**: Botanical Emerald & Teal analogous palette (`styles.css`), Trust Cube crests/favicons re-skinned, 3-step Traffic-Signal gantry (`RED • Select` → `YELLOW • Stage` → `GREEN • Ready`), kinetic Red→Yellow→Green submit HUD + spark burst
- **Executive Greeting (`v6.6.0`)**: Full-screen sign-in animation for President (`role-president`) & VP (`role-vp`) with 20-language non-repeating shuffle deck (`samadhan_exec_greeting_deck_v1`), `window.speechSynthesis` aloud + `Tap to Hear Greeting` fallback, `✨ Greet Me` replay pill
- **Files Changed (local uncommitted `v6.6.3`)**: `google-sheets-sync.gs` (`redactPiiFromPublicText_`, `CacheService` 25/min intake & 20/min feedback rate limits, shielded public `title`, generic catch error), `app.js` (client mirrors shielded public `title`), `index.html` (`app.js?v=6.6.3`)
- **Open TODOs**: Commit, push & deploy `v6.6.3` Hosting; paste updated `google-sheets-sync.gs` into Google Apps Script & deploy New Version; live signed-in `/admin` spot-check; optional in-cockpit `Portal_Feedback` viewer tab
