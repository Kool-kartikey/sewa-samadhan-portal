# SEWA SAMADHAN Portal — State Checkpoint

- **App & Scope**: SEWA SAMADHAN Portal & Executive Cockpit (`SEWA Samadhan Portal/`)
- **Release**: `v6.6.0` (Firebase project: `udsc-samadhan-2026`, GitHub: `main`)
- **Live URLs**: `https://udsc-samadhan-portal.web.app`, `https://sewa-samadhan-portal.web.app`, `https://udsc-samadhan-2026.web.app` (plus `.firebaseapp.com` aliases & `/admin`)
- **Apps Script Webhook**: `https://script.google.com/macros/s/AKfycbyxp-qFbX3cQO1mZDV2FfboqIC69T2Mks_83gsOZw-6d_EJWPQ5fuadqkNaEOzTw-NP/exec` (online HTTP 200; stale URLs auto-upgraded)
- **Public Sheet**: `https://docs.google.com/spreadsheets/d/1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM/edit` (`Portal_Feedback` tab auto-created on first feedback; `&headers=1` fixed CSV reads)
- **Last Deployed Commit**: `v6.6.2` — `fix(header): link student portal header logo to Project S.E.W.A. showcase` (after `382b768` mode-wise SVG logos & `a527fdf` mobile Gatekeeper header fix)
- **Verification**: `node test-suite.js` (`41 / 41 TESTS PASSED`); cache-busters at `v=6.6.2` (`app.js`) / `v=6.6.1` (`styles.css`, `admin.js`)
- **Key Features Live (`v6.4.0`–`v6.6.1`)**: Welcome Highlights modal (`samadhan_highlights_seen_v64`), Zero-PII Firestore Admin Context Vault (`isExecutiveToken()`), inline table/card status dropdowns + `RESOLVED` confirm/Undo/Reopen + `onAuthStateChanged` hydration, Admin Light Mode (`samadhan_admin_theme`), Step-2 non-PII draft auto-save (`samadhan_grievance_draft_v1`), My Filed Tokens quick-chips, mode-wise Project S.E.W.A. header logos (`sewa-light.svg` / `sewa-dark.svg` on `sm+`, `sewa-symbol.svg` on mobile)
- **Visual Theme (`v6.5.0`)**: Botanical Emerald & Teal analogous palette (`styles.css`), Trust Cube crests/favicons re-skinned, 3-step Traffic-Signal gantry (`RED • Select` → `YELLOW • Stage` → `GREEN • Ready`), kinetic Red→Yellow→Green submit HUD + spark burst
- **Executive Greeting (`v6.6.0`)**: Full-screen sign-in animation for President (`role-president`) & VP (`role-vp`) with 20-language non-repeating shuffle deck (`samadhan_exec_greeting_deck_v1`), `window.speechSynthesis` aloud + `Tap to Hear Greeting` fallback, `✨ Greet Me` replay pill
- **Files Changed (latest)**: `sewa-light.svg`, `sewa-dark.svg`, `sewa-symbol.svg`, `styles.css`, `app.js`, `admin.js`, `index.html`, `admin.html`, `test-suite.js`, `STATE.md`
- **Open TODOs**: Live signed-in spot-check in `/admin` for Google OAuth welcome speech, Firestore vault hydration, and `RESOLVED` Undo/Reopen reflection in Google Sheet; optional in-cockpit `Portal_Feedback` viewer tab
