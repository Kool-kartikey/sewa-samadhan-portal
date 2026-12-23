# SEWA SAMADHAN Portal — State Checkpoint

- **App & Scope**: SEWA SAMADHAN Portal & Executive Cockpit (`SEWA Samadhan Portal/`)
- **Release & Project**: `v6.6.4` + Option B hardening live (Firebase: `udsc-samadhan-2026`, Firestore DB: `(default)` / `nam5` / Standard / Native / Spark)
- **Live URLs**: `https://udsc-samadhan-portal.web.app`, `https://sewa-samadhan-portal.web.app`, `https://udsc-samadhan-2026.web.app` (plus `/admin`)
- **Apps Script Webhook**: `https://script.google.com/macros/s/AKfycbyxp-qFbX3cQO1mZDV2FfboqIC69T2Mks_83gsOZw-6d_EJWPQ5fuadqkNaEOzTw-NP/exec` (republished New Version; `status: "online"`, `intakePaused: false`, Pause/Resume menu verified)
- **Public Sheet**: `https://docs.google.com/spreadsheets/d/1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM/edit` (`Portal_Feedback` tab active)
- **Last Deployed Status**: Base commit `334efbd` + uncommitted Option B hardening deployed live to all 3 Hosting sites (`263 → 11` exact public files; `.git/`, `STATE.md`, `.gs`, `.rules`, `edge-gateway/` verified blocked; `Referrer-Policy` & `Permissions-Policy` live)
- **Verification**: `node test-suite.js` (`41 / 41 TESTS PASSED`), `node --check edge-gateway/src/index.js`, JSON + GAS syntax OK; live curl verified headers & zero leaked files
- **Recent Changes (this session)**: `firebase.json` (ignore `.git/**`, `.firebase/**`, `.gitignore`, `**/.*/**`, `STATE.md`, `google-sheets-sync.gs`, `firestore.samadhan.rules`, `edge-gateway/**` + security headers), `admin.js:1694` (`escapeHtml(searchQuery)`), `app.js` (humane EN/HI `good_faith_note`), `google-sheets-sync.gs` (`withScriptLock_`, `INTAKE_PAUSED` kill-switch, optional `verifyGatewaySecret_`), `edge-gateway/` (`wrangler.toml`, `src/index.js` scaffold)
- **Security Status**: P0 `.git/` leak, P0 exposed internal files, P1 headers, P1 `admin.js:1694` XSS, P1 non-atomic `CacheService` all **FIXED & LIVE**; P0 unauthenticated Firestore `create` flood remains until Option C Worker cutover
- **Open TODOs**: Option C cutover (Step 1: create Cloudflare Turnstile widget + Firebase SA key + deploy `edge-gateway/` with 5 `wrangler` secrets → wire `app.js` → set `GATEWAY_SECRET` & rotate `/exec` → flip `allow create: if false;`); commit & push local hardening changes; POSH/ICC & Anti-Ragging SOP + handover custodian; purge test rows & signed-in `/admin` check
