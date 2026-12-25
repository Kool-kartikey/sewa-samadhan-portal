# 🏛️ SEWA SAMADHAN Portal — 24/7 Grievance Redressal & Institutional Accountability Portal
### A Project S.E.W.A. Initiative • University of Delhi South Campus (UDSC)

> **SAMADHAN:** *Student Advocacy, Monitoring, Analytics and Digital Heeding of All Needs*  
> **Parent Initiative:** **Project S.E.W.A.** (*Systematically Eliminating Worrisome Anomalies*)  
> **Portfolio & Interactive Demo:** [kartikey-sewa.web.app](https://kartikey-sewa.web.app/) • [Project S.E.W.A.](https://kartikey-sewa.web.app/sewa) • [Privacy Demo](https://kartikey-sewa.web.app/demos?lab=privacy)  
> **Current Codebase Release:** `v6.7.5` (Phase 3 handover polish: `cockpit/welcome-voice.js`, JSDoc, `docs/HANDOVER.md`)  
> **Stack:** Zero-build Vanilla ES6+, HTML5, CSS3, Tailwind Play CDN, Cloudflare Worker Edge Gateway (Turnstile), Firebase Auth (v10 compat) + Firestore REST API v1, Google Apps Script  
> **Target Cost Tier:** ₹0 Free Tier (Firebase Spark + Cloudflare Workers Free + Google Sheets)  
> **Statutory Alignment:** Digital Personal Data Protection (DPDP) Act, 2023 (India) • UGC (Grievance Redressal of Students) Regulations, 2023 • ISO 10002:2018

<p align="center">
  <img src="https://img.shields.io/badge/Release-v6.7.5-059669?style=for-the-badge" alt="Release v6.7.5" />
  <img src="https://img.shields.io/badge/Tests-41%20%2F%2041%20Passed-10b981?style=for-the-badge" alt="41 of 41 tests passed" />
  <img src="https://img.shields.io/badge/Compliance-DPDP%20Act%202023-0d9488?style=for-the-badge" alt="DPDP Act 2023" />
  <img src="https://img.shields.io/badge/Cloud%20Cost-₹0%20Free%20Tier-0f172a?style=for-the-badge" alt="Free Tier" />
</p>

> **Grounding Note:** Every claim in this README reflects the actual repository files and verified runtime checks as of `v6.7.3`. Implemented features, local-only/mock-tested components, and manual operational steps are explicitly labeled below.

---

## 1. Live Endpoints & Deployment Surfaces (4 Independent Targets)

Firebase project: **`udsc-samadhan-2026`** (Firestore database: `(default)` / `nam5` / Spark; 3 Hosting sites defined in `firebase.json` all serving `.` with `/admin` rewritten to `admin.html`):

| Surface | URL / Identifier | How It Deploys |
|---|---|---|
| Primary Student Portal | https://udsc-samadhan-portal.web.app (`/admin` for cockpit) | `firebase deploy --only hosting` |
| Alternate Alias (SEWA) | https://sewa-samadhan-portal.web.app (`/admin` for cockpit) | `firebase deploy --only hosting` |
| Default Project Site | https://udsc-samadhan-2026.web.app (`/admin` for cockpit) | `firebase deploy --only hosting` |
| Edge Gateway (Cloudflare Worker) | `https://samadhan-edge-gateway.udsc-samadhan.workers.dev` | `npx wrangler deploy` inside `edge-gateway/` |
| Firestore Security Rules | `firestore.samadhan.rules` (`databases/(default)`) | `firebase deploy --only firestore:rules` |
| Public Transparency Sheet | https://docs.google.com/spreadsheets/d/1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM/preview | Live Google Sheet (CSV read via `&headers=1`) |
| Apps Script Webhook | `https://script.google.com/macros/s/AKfycbyxp-qFbX3cQO1mZDV2FfboqIC69T2Mks_83gsOZw-6d_EJWPQ5fuadqkNaEOzTw-NP/exec` | **Manual:** paste `google-sheets-sync.gs` → Deploy → Manage deployments → New version |

**Cloudflare Worker secrets** (configured via `npx wrangler secret put <NAME>`, never committed):
`TURNSTILE_SECRET_KEY`, `GATEWAY_SECRET`, `FIREBASE_SA_CLIENT_EMAIL`, `FIREBASE_SA_PRIVATE_KEY`, `GAS_WEBHOOK_URL`.

---

## 2. Architecture & Security Boundary

Direct unauthenticated browser writes to Firestore are **permanently closed** (`allow create: if false;`). All student intake flows through the Cloudflare Worker Edge Gateway, which verifies Cloudflare Turnstile, enforces rate limits, writes the non-PII narrative to Firestore using a Firebase Service Account, and forwards only shielded metadata to Google Apps Script using `GATEWAY_SECRET`.

```mermaid
flowchart LR
  S["Student Browser\n(index.html + shared.js + app.js)"] -->|"Turnstile token + submission"| CF["Cloudflare Worker Edge Gateway\n(edge-gateway/src/index.js)"]
  CF -->|"Service Account write\n(non-PII context vault)"| FS["Firestore (default)\n/grievances/{ticketId}\n(allow create: if false)"]
  CF -->|"GATEWAY_SECRET + masked metadata\n(No PII, shielded title)"| GAS["Google Apps Script (doPost)"]
  GAS --> SH["Public Google Sheet\n(Grievances + Portal_Feedback)"]
  S -->|"Public CSV read (&headers=1)"| SH
  A["Executive Cockpit\n(admin.html + shared.js + admin.js)"] -->|"Public CSV read (&headers=1)"| SH
  A -->|"Verified Firebase Auth ID Token"| GAS
  A -->|"Verified Executive JWT\n(isExecutiveToken)"| FS
```

### Verification Status Matrix

| Component | Status | Exact Scope & Reality |
|---|---|---|
| **Edge Gateway + Turnstile (`v6.7.0+`)** (`edge-gateway/src/index.js`, `app.js`) | `IMPLEMENTED & LIVE` | Validates Turnstile site key `0x4AAAAAAG97OVHK6d4YaRew`, enforces CORS (`ALLOWED_ORIGINS`), payload limits, and edge rate limiting; writes to Firestore via Service Account JWT and forwards to GAS with `GATEWAY_SECRET`. |
| **Firestore Security Rules** (`firestore.samadhan.rules`) | `IMPLEMENTED & LIVE` | `allow create: if false;` (intake is Worker-only). Blocks public/student reads of `/grievances` and all deletes (`allow delete: if false`). Gates updates/reads via `isExecutiveToken()` (`email_verified == true`) and `/admin_roles`. *(External emulator harness lives outside this repo.)* |
| **Public Sheet DPDP Boundary** (`shared.js`, `app.js`, `google-sheets-sync.gs`) | `IMPLEMENTED & TESTED` | Excludes `studentName`, `studentEmail`, `studentPhone`, raw testimonies (`[CONFIDENTIAL_TESTIMONY_WITHHELD_PUBLICLY]`), and raw student `title`. Enforces `LockService`, duplicate `trackToken` rejection, formula-injection sanitization, and `VALID_TRANSITIONS`. |
| **Feedback Tab & PII Redaction** (`google-sheets-sync.gs`) | `IMPLEMENTED & TESTED` | Dual 1–5 UI/UX ratings and wishlists write to isolated `Portal_Feedback` tab via `submitFeedback`. `redactPiiFromPublicText_` scrubs emails, phone numbers, and URLs before writing. |
| **Shared Core Utilities (`v6.7.3`)** (`shared.js`) | `IMPLEMENTED & TESTED` | Single source of truth loaded by both `index.html` and `admin.html` (`escapeHtml`, `DEFAULT_GOOGLE_SHEET_*_URL`, `getGoogleSheet*Url`, `parseCSV`, `parseFlexibleDate`, `parseGrievanceRow`). Eliminates ~230 lines of duplicate code between `app.js` and `admin.js`. |
| **Executive Cockpit (`/admin`)** (`admin.html`, `admin.js`) | `IMPLEMENTED & TESTED` | Firebase Google OAuth (`10.12.0` compat) ID tokens gate Sheet mutations. Supports dual-executive RBAC, Light/Dark theme (`samadhan_admin_theme`), inline status dropdowns, `RESOLVED` confirmation + `Undo` + controlled reopen, `Blob` CSV export, 30-day local retention cleanup, and 20-language executive greeting deck. |
| **Local Quick-Unlock Passkey & Succession Ledger** (`admin.js`) | `LOCAL-ONLY` | Optional workstation passkeys use salted PBKDF2-HMAC-SHA256 (`100,000` iterations) for **local read-only sessions only**. Dual-custody succession entries currently persist to the local workstation registry, not live Firestore `/admin_succession_ledger`. |
| **POSH / ICC Safety Disclaimer (`v6.7.2`)** (`app.js`, `pratibaddha.js`, `docs/POSH_ICC_SOP.md`) | `IMPLEMENTED (PENDING ICC SIGN-OFF)` | Explicit POSH/ICC disclaimers and Step 2 department guard (`POSH_DIRECT_REDIRECT_ONLY = true`). Formal ICC sign-off remains deferred (`iicoffice@south.du.ac.in` is IIC Informatics, **not** ICC). |
| **Student UX & Accessibility (`v6.7.2`)** (`index.html`, `styles.css`, `app.js`) | `IMPLEMENTED & TESTED` | WCAG 2.2 AA fixes (`axe-core@4.10.2`: `0` violations across `31` views × `12` viewports `320–1920px`), `Noto Sans Devanagari` bilingual EN/HI filing, Botanical Emerald & Teal palette, draft auto-save, `My Filed Tokens`, and SPA history navigation. |
| **Pratibaddha (`प्रतिबद्ध`) Concierge** (`pratibaddha.js`, `pratibaddha-kb.json`) | `IMPLEMENTED & TESTED` | Deterministic client-side assistant (zero external LLM calls): live public-sheet token lookup, feedback routing, verified UDSC facts, and BM25 lexical search over curated campus docs (`tools/build_udsc_kb.py`). |
| **Local Ollama Advisory** (`ollama-assist.js`, `admin.html` only) | `MOCK-TESTED / NOT RUNTIME-VERIFIED` | Admin-only, opt-in, **disabled by default**. Strips PII, wraps text in `<UNTRUSTED_STUDENT_SUBMISSION>` delimiters, and fails gracefully. Cannot act as a shared multi-user backend from an HTTPS site. |

---

## 3. Repository Map

| Path | Purpose | Deployed to Hosting? |
|---|---|---|
| `index.html` | Student portal entry shell (loads `shared.js`, `pratibaddha.js`, Turnstile, and `student/*.js` with `?v=6.7.5`) | Yes |
| `admin.html` | Executive cockpit shell (loads Firebase Auth compat, `shared.js`, `ollama-assist.js`, and `cockpit/*.js` with `?v=6.7.5`) | Yes (via `/admin` rewrite) |
| `shared.js` | Shared XSS escaper, Google Sheet config/URLs, RFC 4180 `parseCSV`, date parser, `parseGrievanceRow`, and mobile overlay Back-button stack | Yes |
| `student/` (7 files) | Ordered plain ES6+ student portal modules: `config-i18n.js`, `data-sync.js`, `views-shell.js`, `views-pages.js`, `handlers.js`, `feedback-welcome.js`, `pratibaddha-init.js` | Yes |
| `cockpit/` (6 files) | Ordered plain ES6+ executive cockpit modules (in `cockpit/` to avoid `/admin` rewrite): `config-crypto.js`, `repository.js`, `views-cockpit.js`, `views-modals.js`, `welcome-voice.js`, `handlers.js` | Yes |
| `styles.css` | Botanical Emerald & Teal light/dark civic design system | Yes |
| `pratibaddha.js` / `pratibaddha-kb.json` | Grounded BM25 + live-token concierge engine and curated KB | Yes |
| `ollama-assist.js` | Optional, disabled-by-default local Ollama advisory adapter (admin-only) | Yes |
| `sewa-light.svg` / `sewa-dark.svg` / `sewa-symbol.svg` / `og-preview.jpg` | Brand SVGs and social link preview image | Yes |
| `edge-gateway/` | Cloudflare Worker source (`src/index.js`) and config (`wrangler.toml`) | Ignored by Hosting (deploy via Wrangler) |
| `google-sheets-sync.gs` | Google Apps Script backend for `Grievances` & `Portal_Feedback` tabs | Ignored by Hosting (paste & deploy manually) |
| `firestore.samadhan.rules` | Firestore security rules for `udsc-samadhan-2026` | Ignored by Hosting (`--only firestore:rules`) |
| `firebase.json` / `.firebaserc` | Hosting targets (3 sites), ignore list, rewrites, and security headers | Ignored by Hosting |
| `server.js` | Local Node static dev server (`node server.js 3000`) | Ignored by Hosting |
| `test-suite.js` | Automated statutory, privacy, RBAC, UI & architecture verification (`41 / 41`) | Ignored by Hosting |
| `docs/HANDOVER.md` / `docs/POSH_ICC_SOP.md` / `tools/` | 1-page developer handover guide, POSH/ICC draft SOP, and offline KB builder (`build_udsc_kb.py`) | Ignored by Hosting |
| `README.md` / `STATE.md` / `UI_UX_AUDIT.md` | Documentation, handoff checkpoint, and accessibility audit report | Ignored by Hosting |

---

## 4. Local Run, Verification & Deploy Runbook

Run from inside `SEWA Samadhan Portal/`:

```powershell
# 1. Start local dev server (open http://127.0.0.1:3000 and /admin)
node server.js 3000

# 2. Syntax check & automated verification suite (baseline: 41 / 41 TESTS PASSED)
node --check shared.js && node --check test-suite.js
Get-ChildItem student\*.js, cockpit\*.js | ForEach-Object { node --check $_.FullName }
node test-suite.js

# 3. Deploy Hosting only (UI/JS/CSS changes — bump ?v=... in index.html & admin.html first)
firebase deploy --only hosting --project udsc-samadhan-2026 --non-interactive

# 4. Deploy Firestore rules (ONLY when firestore.samadhan.rules changes)
firebase deploy --only firestore:rules --project udsc-samadhan-2026 --non-interactive

# 5. Deploy Edge Gateway (ONLY when edge-gateway/ changes)
Set-Location edge-gateway; npx wrangler deploy; Set-Location ..
```

**Only when `google-sheets-sync.gs` changes:** manually paste it into Google Apps Script and publish via **Deploy → Manage deployments → Edit → New version** (keeps the same webhook URL).

### Annual Executive Handover Checklist
1. Update the verified executive emails in **two** places: `admin.js` (`PRIMARY_ARCHITECT_EMAIL`, `PRESIDENT_EMAIL`, registry) and `firestore.samadhan.rules` (`isExecutiveToken()`, `isSuperAdmin()`).
2. Add any new custom Hosting domains to **Firebase Console → Authentication → Settings → Authorized domains** and `edge-gateway/wrangler.toml` (`ALLOWED_ORIGINS`).
3. Deploy Hosting, Firestore rules, and (if `ALLOWED_ORIGINS` changed) the Cloudflare Worker.
4. Obtain formal ICC sign-off on `docs/POSH_ICC_SOP.md` before changing `POSH_DIRECT_REDIRECT_ONLY`.

---

## 5. Known Limitations & Honest Caveats

1. **Firestore database comment mismatch:** A header comment inside `firestore.samadhan.rules` says `(Database: samadhan)`, while clients and `edge-gateway/wrangler.toml` target `databases/(default)`. Treat `databases/(default)` as the active target.
2. **Soft rate limiting:** `checkPublicRateLimit_` in `google-sheets-sync.gs` uses `CacheService` (best-effort) alongside `LockService` writes and Worker-side edge limits.
3. **Dual-custody succession is local-only today:** Recording a succession handshake updates the local workstation registry (`admin.js`), not live Firestore `/admin_succession_ledger`.
4. **No live server-side verification for Ollama:** `ollama-assist.js` is disabled by default and mock-tested only.
5. **No anonymous student reads from Firestore:** Students track progress exclusively via the masked, world-readable Google Sheet (`&headers=1`).
6. **Hardcoded executive emails:** Annual handover currently requires editing `admin.js` and `firestore.samadhan.rules` and redeploying both.

---

## 6. Contributor & AI Agent Invariants

- **Do NOT leak PII to public endpoints:** `studentName`, `studentEmail`, `studentPhone`, raw grievance `title`, and raw `description` must never reach the public Google Sheet.
- **Do NOT weaken `firestore.samadhan.rules`:** Keep `allow create: if false;`, `allow delete: if false;`, and `email_verified == true` inside `isExecutiveToken()`.
- **Do NOT duplicate `shared.js` helpers:** Keep `escapeHtml`, Sheet URLs/getters, `parseCSV`, `parseFlexibleDate`, and `parseGrievanceRow` in `shared.js` only.
- **Keep `parseGrievanceRow` and `google-sheets-sync.gs` in lockstep:** If Sheet column order changes, update both and run `node test-suite.js`.
- **Keep it zero-build & ₹0:** Vanilla ES6+, no paid cloud APIs, no heavy bundler required.

---

## 7. Contributors & Governance

- **Kartikey Tiwari** (*Lead System Architect*) — Vice-President, SDC Students' Union 2026/27 (M.Sc. Informatics, Institute of Informatics and Communication, University of Delhi South Campus). Core portal architecture, DPDP Act 2023 workflows, tracking tokens, dual-executive RBAC, Edge Gateway + Turnstile cutover, Firestore REST vault, and Google Sheets bidirectional sync engine.
- **Shraddha Choudhary** (*AI/Ollama Triage Concept & Admin Opt-In Specification*) — Central Councilor, SDC Students' Union 2026/27 (M.Sc. Informatics, IIC, UDSC). Authored the local Ollama advisory concept (`ollama-assist.js`), implemented as an admin-only, opt-in, disabled-by-default module (mock-tested; not runtime-verified against a live daemon).
- **UDSC Students' Union Executive Committee (2026/27)** — Institutional oversight, grievance adjudication, and liaison with University of Delhi South Campus departments and hostels.
