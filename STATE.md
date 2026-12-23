# SEWA SAMADHAN Portal — State Checkpoint

- **App & Scope**: SEWA SAMADHAN Portal & Executive Cockpit (`SEWA Samadhan Portal/`)
- **Release & Project**: `v6.7.1` Option C Cutover + Phased POSH Launch Guard LIVE (Firebase: `udsc-samadhan-2026`, Firestore: `(default)` / `nam5` / Spark)
- **Live URLs**: `https://udsc-samadhan-portal.web.app`, `https://sewa-samadhan-portal.web.app`, `https://udsc-samadhan-2026.web.app` (plus `/admin`)
- **Edge Gateway**: `https://samadhan-edge-gateway.udsc-samadhan.workers.dev` (Turnstile site key `0x4AAAAAAG97OVHK6d4YaRew`; 5 Wrangler secrets set; re-deployed by user)
- **Apps Script Webhook**: `https://script.google.com/macros/s/AKfycbyxp-qFbX3cQO1mZDV2FfboqIC69T2Mks_83gsOZw-6d_EJWPQ5fuadqkNaEOzTw-NP/exec` (`GATEWAY_SECRET` set in Script Properties; Public Sheet: `1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM`)
- **Last Deployed Status**: `v6.7.1` live on all 3 Hosting sites (`11` files each); Cloudflare Worker & Firestore rules (`allow create: if false;`) live; `docs/**` & `.wrangler/` excluded
- **Verification**: `node --check app.js`, `node test-suite.js` (`41 / 41 TESTS PASSED`), Hosting deploy verified on all 3 sites
- **Recent Changes (this session)**: `app.js` (`POSH_DIRECT_REDIRECT_ONLY = true` phased launch guard directing `HARASSMENT_RAGGING` to official DU Proctor/UDSC contacts and disabling step/submit), `index.html` (`app.js?v=6.7.1`)
- **Security Status**: P0 `.git/` leak, internal files, headers, XSS, `LockService` **FIXED & LIVE**; Turnstile + Worker + `GATEWAY_SECRET` **LIVE**; P0 unauthenticated Firestore `create` rule **CLOSED & LIVE**
- **Open TODOs**: PUBLICLY LAUNCHED 2026-12-23 via `studentsunion@south.du.ac.in` (`v6.7.1`, `POSH_DIRECT_REDIRECT_ONLY = true`); monitor first live tickets & `Portal_Feedback`; ICC sign-off on `docs/POSH_ICC_SOP.md` deferred — keep redirect-only unless ICC approves intake in writing
