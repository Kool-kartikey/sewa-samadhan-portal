# SEWA SAMADHAN Portal — State Checkpoint

- **App & Scope**: SEWA SAMADHAN Portal & Executive Cockpit (`SEWA Samadhan Portal/`)
- **Release & Project**: `v6.7.1` Option C Cutover + Phased POSH Launch Guard LIVE (Firebase: `udsc-samadhan-2026`, Firestore: `(default)` / `nam5` / Spark)
- **Live URLs**: `https://udsc-samadhan-portal.web.app`, `https://sewa-samadhan-portal.web.app`, `https://udsc-samadhan-2026.web.app` (plus `/admin`)
- **Edge Gateway**: `https://samadhan-edge-gateway.udsc-samadhan.workers.dev` (Turnstile site key `0x4AAAAAAG97OVHK6d4YaRew`; 5 Wrangler secrets set; re-deployed by user)
- **Apps Script Webhook**: `https://script.google.com/macros/s/AKfycbyxp-qFbX3cQO1mZDV2FfboqIC69T2Mks_83gsOZw-6d_EJWPQ5fuadqkNaEOzTw-NP/exec` (`GATEWAY_SECRET` set in Script Properties; Public Sheet: `1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM`)
- **Last Deployed Status**: `HEAD` `3bcf7fe` (pushed to `origin/main`); `v6.7.1` + OG/Twitter preview live on all 3 Hosting sites (`12` files each), Cloudflare Worker & Firestore rules (`allow create: if false;`); `docs/**` & `.wrangler/` excluded
- **Verification**: `node test-suite.js` (`41 / 41 TESTS PASSED`), Hosting deploy verified on all 3 sites (`12` files each)
- **Recent Changes (this session)**: Added `og-preview.jpg` (`1734x907`, ~128 KB) and Open Graph / Twitter Card meta tags (`https://udsc-samadhan-portal.web.app/og-preview.jpg`) in `index.html` and `admin.html` (`3bcf7fe`)
- **Security Status**: P0 `.git/` leak, internal files, headers, XSS, `LockService` **FIXED & LIVE**; Turnstile + Worker + `GATEWAY_SECRET` **LIVE**; P0 unauthenticated Firestore `create` rule **CLOSED & LIVE**
- **Open TODOs**: PUBLICLY LAUNCHED 2026-12-23 via `studentsunion@south.du.ac.in` (`v6.7.1`, `POSH_DIRECT_REDIRECT_ONLY = true`); monitor `/admin`, Public Sheet & `Portal_Feedback`; ICC sign-off on `docs/POSH_ICC_SOP.md` deferred (keep redirect-only; note `iicoffice@south.du.ac.in` is IIC Informatics, not ICC; review hardcoded emails in `firestore.samadhan.rules` `isExecutiveToken()` before annual handover)
