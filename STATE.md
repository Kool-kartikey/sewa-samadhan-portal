# SEWA SAMADHAN Portal — State Checkpoint

- **App & Scope**: SEWA SAMADHAN Portal & Executive Cockpit (`SEWA Samadhan Portal/`)
- **Release & Project**: `v6.7.0` Option C Cutover COMPLETE & LIVE (Firebase: `udsc-samadhan-2026`, Firestore: `(default)` / `nam5` / Spark)
- **Live URLs**: `https://udsc-samadhan-portal.web.app`, `https://sewa-samadhan-portal.web.app`, `https://udsc-samadhan-2026.web.app` (plus `/admin`)
- **Edge Gateway**: `https://samadhan-edge-gateway.udsc-samadhan.workers.dev` (Turnstile site key `0x4AAAAAAG97OVHK6d4YaRew`; 5 Wrangler secrets set; re-deployed by user)
- **Apps Script Webhook**: `https://script.google.com/macros/s/AKfycbyxp-qFbX3cQO1mZDV2FfboqIC69T2Mks_83gsOZw-6d_EJWPQ5fuadqkNaEOzTw-NP/exec` (`GATEWAY_SECRET` set in Script Properties; Public Sheet: `1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM`)
- **Last Deployed Status**: `v6.7.0` live on all 3 Hosting sites (`11` public files each), Cloudflare Worker, and Firestore rules (`allow create: if false;` released); `docs/**` excluded in `firebase.json`
- **Verification**: `node --check app.js`, `node --check edge-gateway/src/index.js`, `node test-suite.js` (`41 / 41 TESTS PASSED`), live smoke tests confirmed (`UDSC-2026-GEN-FG2MS3`, `FB-2026-SGBZZ7`)
- **Recent Changes (this session)**: `edge-gateway/src/index.js` (DPDP-compliant Identified contact fields saved to private Firestore ONLY + `secretKeyHash`, Anonymous strictly `null`, Sheets redacted), `index.html` (Turnstile explicit API + `app.js?v=6.7.0`), `app.js` (`requestTurnstileToken()`, grievance & feedback routed via Worker), `firestore.samadhan.rules` (`allow create: if false;` deployed live to `udsc-samadhan-2026`)
- **Security Status**: P0 `.git/` leak, internal files, headers, XSS, `LockService` **FIXED & LIVE**; Turnstile + Worker + `GATEWAY_SECRET` **LIVE**; P0 unauthenticated Firestore `create` rule **CLOSED & LIVE**
- **Open TODOs**: Confirm manual purge of smoke-test rows (`UDSC-2026-GEN-FG2MS3` in Firestore + Sheet, `FB-2026-SGBZZ7` in Sheet feedback tab); obtain executive & ICC sign-off on `docs/POSH_ICC_SOP.md`
