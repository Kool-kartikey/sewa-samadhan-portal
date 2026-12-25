# SEWA SAMADHAN Portal — State Checkpoint

- **App & Scope**: SEWA SAMADHAN Portal & Executive Cockpit (`SEWA Samadhan Portal/`)
- **Release & Project**: **`v6.7.5`** (Phases 1–3 DX/modularity complete; Firebase: `udsc-samadhan-2026`, Firestore: `(default)` / `nam5` / Spark)
- **Live URLs**: `https://udsc-samadhan-portal.web.app`, `https://sewa-samadhan-portal.web.app`, `https://udsc-samadhan-2026.web.app` (plus `/admin`)
- **Edge Gateway**: `https://samadhan-edge-gateway.udsc-samadhan.workers.dev` (Turnstile site key `0x4AAAAAAG97OVHK6d4YaRew`; unchanged)
- **Apps Script Webhook**: `https://script.google.com/macros/s/AKfycbyxp-qFbX3cQO1mZDV2FfboqIC69T2Mks_83gsOZw-6d_EJWPQ5fuadqkNaEOzTw-NP/exec` (unchanged since `084b172`; Sheet: `1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM`)
- **Code Structure**: Zero-build ordered ES6+ — `shared.js` + `student/` (7 files) + `cockpit/` (6 files, avoids `/admin` rewrite); every JS module ≤ ~895 lines
- **Docs**: `README.md` synced to `v6.7.5`; 1-page developer & annual handover guide at `docs/HANDOVER.md` (ignored from Hosting)
- **Mobile Back Button**: Shared overlay history stack in `shared.js` wired across all student & cockpit modals/drawers + Step 2 draft preservation + `#track-TOKEN` reload
- **Verification**: `node --check` clean on all 18 JS files; `node test-suite.js` (`41 / 41 TESTS PASSED`); zero top-level symbol collisions
- **Security Status**: P0 `.git/` leak seal, headers, XSS escaping, `LockService`, Turnstile + Worker + `GATEWAY_SECRET`, and Firestore `allow create: if false;` all intact & untouched
- **Open TODOs**: Smoke-test live Android phone (mobile Back across Welcome/Chat/Feedback/Cockpit modals, `Noto Sans Devanagari`, virtual keyboard, Turnstile/POSH redirect); ICC sign-off on `docs/POSH_ICC_SOP.md` remains deferred (`POSH_DIRECT_REDIRECT_ONLY = true`); review executive emails in `cockpit/config-crypto.js` & `firestore.samadhan.rules` before annual handover
