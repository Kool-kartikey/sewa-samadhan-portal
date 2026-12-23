# 🏛️ SEWA SAMADHAN Portal — 24/7 Grievance Redressal & Institutional Accountability Portal
### A Project S.E.W.A. Initiative • University of Delhi South Campus (UDSC)

> **SAMADHAN:** *Student Advocacy, Monitoring, Analytics and Digital Heeding of All Needs*  
> **Parent Initiative:** **Project S.E.W.A.** (*Systematically Eliminating Worrisome Anomalies*)  
> **Portfolio & Interactive Demo:** [kartikey-sewa.web.app](https://kartikey-sewa.web.app/) • [Project S.E.W.A.](https://kartikey-sewa.web.app/sewa) • [Privacy Demo](https://kartikey-sewa.web.app/demos?lab=privacy)  
> **Current Codebase Release:** `v6.6.3` (commit `e79cb93` on `main`)  
> **Stack:** Zero-build Vanilla ES6+, HTML5, CSS3, Tailwind Play CDN, Firebase Auth (v10 compat) + Firestore REST API v1, Google Apps Script  
> **Target Cost Tier:** Firebase Spark (₹0 free tier) + Google Sheets  
> **Statutory Alignment:** Digital Personal Data Protection (DPDP) Act, 2023 (India) • UGC (Grievance Redressal of Students) Regulations, 2023 • ISO 10002:2018

<p align="center">
  <img src="https://img.shields.io/badge/Release-v6.6.3-059669?style=for-the-badge" alt="Release v6.6.3" />
  <img src="https://img.shields.io/badge/Tests-41%20%2F%2041%20Passed-10b981?style=for-the-badge" alt="41 of 41 tests passed" />
  <img src="https://img.shields.io/badge/Compliance-DPDP%20Act%202023-0d9488?style=for-the-badge" alt="DPDP Act 2023" />
  <img src="https://img.shields.io/badge/Cloud%20Cost-Spark%20Free%20Tier-0f172a?style=for-the-badge" alt="Spark Free Tier" />
</p>

> **Grounding Note:** Every claim in this README reflects the actual repository files and verified runtime checks as of `v6.6.3`. Implemented features, local-only/mock-tested components, and manual operational steps are explicitly labeled below so humans and AI coding agents do not overstate system capabilities.

---

## 1. Live Endpoints & Deployment Targets

Firebase project: **`udsc-samadhan-2026`** (3 Hosting sites defined in `firebase.json`, all serving the same repo root with `/admin` rewritten to `admin.html`):

| Surface | URL |
|---|---|
| Primary Student Portal | https://udsc-samadhan-portal.web.app (Executive Cockpit: `/admin`) |
| Alternate Alias (SEWA) | https://sewa-samadhan-portal.web.app (Executive Cockpit: `/admin`) |
| Default Project Site | https://udsc-samadhan-2026.web.app (Executive Cockpit: `/admin`) |
| Public Transparency Sheet | https://docs.google.com/spreadsheets/d/1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM/preview |
| Apps Script Webhook | `https://script.google.com/macros/s/AKfycbyxp-qFbX3cQO1mZDV2FfboqIC69T2Mks_83gsOZw-6d_EJWPQ5fuadqkNaEOzTw-NP/exec` |

**Deployment requirements:**
- **Firebase Auth Authorized Domains:** Any custom or secondary Hosting domain (e.g., `udsc-samadhan-portal.web.app`, `sewa-samadhan-portal.web.app`) must be listed under **Firebase Console → Authentication → Settings → Authorized domains** with Google Sign-In enabled.
- **Manual Apps Script Sync:** `firebase deploy` updates **only** Firebase Hosting (and Firestore rules when targeted). Editing `google-sheets-sync.gs` does **not** auto-deploy to Google; you must paste it into Apps Script and publish via **Deploy → Manage deployments → New version** to keep the same webhook URL.
- **Security Headers:** `firebase.json` sets `Cache-Control: no-cache, no-store, must-revalidate` on `**/*.@(js|css|html)`, `X-Content-Type-Options: nosniff`, and `X-Frame-Options: SAMEORIGIN`.

---

## 2. Architecture & Privacy Boundary

The portal separates **world-readable transparency metadata** (Google Sheet) from **executive-only grievance narratives** (Firestore REST vault), with no paid backend server:

```mermaid
flowchart LR
  S["Student Browser (index.html + app.js)"] -->|"Masked metadata only\n(No PII, shielded title, withheld testimony)"| GAS["Google Apps Script (doPost)"]
  GAS --> SH["Public Google Sheet\n(Grievances + Portal_Feedback)"]
  S -->|"Non-PII context vault\n(title, description, PII=null)"| FS["Firestore REST API v1\ndatabases/(default)/documents/grievances"]
  A["Executive Cockpit (admin.html + admin.js)"] -->|"Public CSV read"| SH
  A -->|"Verified Firebase Auth ID Token"| GAS
  A -->|"Verified Executive JWT\n(isExecutiveToken)"| FS
```

### Verification Status Matrix

Every major capability is labeled honestly by its verified state:

| Component | Status | Exact Scope & Reality |
|---|---|---|
| **Public Sheet DPDP Boundary** (`app.js`, `google-sheets-sync.gs`) | `IMPLEMENTED & TESTED` | Excludes `studentName`, `studentEmail`, `studentPhone`, raw testimonies (`[CONFIDENTIAL_TESTIMONY_WITHHELD_PUBLICLY]`), and (since `v6.6.3`) raw student `title` (`Public Grievance — <CATEGORY> (Details Shielded)` or confidential POSH label). Enforces duplicate `trackToken` rejection, formula-injection sanitization, and `VALID_TRANSITIONS`. |
| **Feedback Tab & PII Redaction** (`v6.6.3`, `google-sheets-sync.gs`) | `IMPLEMENTED & TESTED` | Dual 1–5 UI/UX ratings and feature wishlists write to isolated `Portal_Feedback` tab via `submitFeedback`. `redactPiiFromPublicText_` scrubs emails, phone numbers, and URLs before writing. Generic error message returned on `doPost` exceptions (`Logger.log` server-side only). |
| **Public Rate Limiting** (`v6.6.3`, `google-sheets-sync.gs`) | `IMPLEMENTED (SOFT)` | `CacheService`-backed script-wide caps (`25/min` intake, `20/min` feedback). Best-effort and **non-atomic** under simultaneous spikes; designed to blunt basic floods, not guarantee strict distributed rate limiting. |
| **Private Admin Context Vault** (`app.js`, `admin.js`, `firestore.samadhan.rules`) | `IMPLEMENTED & TESTED` | `syncAdminContextVault` posts non-PII `title` + `description` (with `studentName/Email/Phone` strictly `null`) via Firestore REST API v1 (`databases/(default)`). Only verified executive tokens (`isExecutiveToken()` in `firestore.samadhan.rules`) can read `/grievances`. |
| **Firestore Security Rules** (`firestore.samadhan.rules`) | `IMPLEMENTED (EXTERNAL EMULATOR HARNESS)` | Blocks public/student reads of `/grievances`, deletes permanently (`allow delete: if false`), requires `dpdpConsent == true`, enforces anonymous null-PII checks, and scopes `/admin_roles` reads. *(Note: automated emulator rules tests live in an external harness outside this repository.)* |
| **Executive Cockpit (`/admin`)** (`admin.html`, `admin.js`) | `IMPLEMENTED & TESTED` | Firebase Google OAuth (`10.12.0` compat SDK) ID tokens gate Sheet mutations (`verifyAdminIdToken`). Supports dual-executive RBAC (`isProtectedRoot`), Light/Dark theme (`samadhan_admin_theme`), inline status dropdowns, `RESOLVED` confirmation + `Undo` banner + controlled reopen (`RESOLVED → TRIAGED \| INVESTIGATING \| ACTION_PROPOSED`), `Blob` CSV export, and 30-day local retention cleanup (`enforceDataRetentionPolicy()`). |
| **Local Quick-Unlock Passkey & Succession Ledger** (`admin.js`) | `LOCAL-ONLY` | Optional workstation passkeys use salted PBKDF2-HMAC-SHA256 (`100,000` iterations) and open **local read-only sessions only** (cannot mutate the Sheet without Google OAuth). Dual-custody succession entries currently persist to the **local workstation registry**, not live Firestore `/admin_succession_ledger`. |
| **Student UX & Theme (`v6.4.0`–`v6.6.2`)** | `IMPLEMENTED & TESTED` | Botanical Emerald & Teal palette (`styles.css`), 3-step Traffic-Signal gantry (`RED • Select → YELLOW • Stage → GREEN • Ready`), kinetic submit HUD, Welcome Highlights modal (`samadhan_highlights_seen_v64`), non-PII Step-2 draft auto-save (`samadhan_grievance_draft_v1`), `My Filed Tokens` chips, clickable mode-wise Project S.E.W.A. SVG logos (`sewa-light.svg`, `sewa-dark.svg`, `sewa-symbol.svg`), EN/HI bilingual filing, SPA back-button history. |
| **Executive Sign-In Greeting (`v6.6.0`)** (`admin.js`) | `IMPLEMENTED & TESTED` | Full-screen sign-in greeting for President (`role-president`) & VP (`role-vp`) with 20-language non-repeating shuffle deck (`samadhan_exec_greeting_deck_v1`), `window.speechSynthesis` aloud playback + tap fallback, and replay pill. |
| **Pratibaddha (`प्रतिबद्ध`) Concierge** (`pratibaddha.js`, `pratibaddha-kb.json`) | `IMPLEMENTED & TESTED` | Deterministic client-side assistant with zero external LLM calls: live public-sheet token lookup (`UDSC-2026-...`), feedback routing, verified UDSC Directorate / Union 2026–27 facts, BM25 lexical search over curated campus docs (`tools/build_udsc_kb.py`), and explicit abstention outside verified sources. |
| **Local Ollama Advisory** (`ollama-assist.js`, `admin.html` only) | `MOCK-TESTED / NOT RUNTIME-VERIFIED` | Admin-only, opt-in, **disabled by default**. Strips PII, wraps text in `<UNTRUSTED_STUDENT_SUBMISSION>` delimiters, validates allowlisted JSON schemas, and fails gracefully. **Cannot** act as a shared multi-user backend from an HTTPS site due to browser mixed-content and `localhost` isolation. |

---

## 3. Repository Map

| Path | Purpose | Deployed to Hosting? |
|---|---|---|
| `index.html` | Student portal entry shell (loads `styles.css?v=6.6.4`, `pratibaddha.js?v=6.5.0`, `app.js?v=6.6.3`) | Yes |
| `app.js` | Student filing wizard, DPDP consent, token generator, public sheet sync, Firestore vault write, tracker, insights | Yes |
| `admin.html` | Executive cockpit shell (loads Firebase Auth compat SDK, `styles.css?v=6.6.4`, `ollama-assist.js?v=6.6.0`, `admin.js?v=6.6.4`) | Yes (via `/admin` rewrite) |
| `admin.js` | Gatekeeper OAuth, RBAC, inline triage, `RESOLVED` undo/reopen, vault hydration, CSV export, greeting deck | Yes |
| `styles.css` | Botanical Emerald & Teal light/dark civic design system | Yes |
| `pratibaddha.js` / `pratibaddha-kb.json` | Grounded BM25 + live-token concierge engine and curated KB | Yes |
| `ollama-assist.js` | Optional, disabled-by-default local Ollama advisory adapter (admin-only) | Yes |
| `sewa-light.svg` / `sewa-dark.svg` / `sewa-symbol.svg` | Mode-wise Project S.E.W.A. header logos | Yes |
| `google-sheets-sync.gs` | Google Apps Script backend for `Grievances` & `Portal_Feedback` tabs (paste & deploy manually in Apps Script) | Hosted copy (not executed by Firebase) |
| `firestore.samadhan.rules` | Firestore security rules for `udsc-samadhan-2026` | Deployed only with `--only firestore:rules` |
| `firebase.json` / `.firebaserc` | Hosting targets (3 sites), rewrites, security headers, and project alias | Ignored by Hosting |
| `server.js` | Local Node static dev server (`node server.js 3000`) | Ignored by Hosting |
| `test-suite.js` | Automated statutory, privacy, RBAC, UI & architecture verification (`41 / 41`) | Ignored by Hosting |
| `tools/build_udsc_kb.py` / `tools/udsc_crawl_report.txt` | Offline KB builder script and crawl report for `pratibaddha-kb.json` | Ignored by Hosting |
| `STATE.md` | Compact handoff checkpoint for low-token status tracking | Yes *(not in `ignore` list — avoid storing secrets)* |

---

## 4. Local Run, Verification & Deploy Commands

Run from inside `SEWA Samadhan Portal/`:

```powershell
# 1. Start local dev server (open http://127.0.0.1:3000 and /admin)
node server.js 3000

# 2. Run automated verification suite (current baseline: 41 / 41 TESTS PASSED)
node test-suite.js

# 3. Deploy Hosting to all 3 sites under udsc-samadhan-2026
firebase deploy --only hosting --project udsc-samadhan-2026 --non-interactive

# 4. Deploy Firestore rules (ONLY when firestore.samadhan.rules changes)
firebase deploy --only firestore:rules --project udsc-samadhan-2026 --non-interactive
```

**Before deploying JS/CSS edits:** bump the `?v=...` query-string cache-busters in `index.html` and/or `admin.html`.  
**After editing `google-sheets-sync.gs`:** manually paste the file into the Google Apps Script editor and publish via **Deploy → Manage deployments → Edit → New version**.

---

## 5. Known Limitations & Honest Caveats

1. **Firestore database name mismatch (comment vs. code):** A header comment inside `firestore.samadhan.rules` says `(Database: samadhan)`, while both `app.js` and `admin.js` actually call `databases/(default)/documents/grievances` via Firestore REST API v1. Treat `databases/(default)` as the active target unless you intentionally migrate both rules and client URLs.
2. **Soft rate limiting only:** `checkPublicRateLimit_` in `google-sheets-sync.gs` uses `CacheService` without locking (`LockService`). It raises the cost of casual spam bursts but is not strictly atomic under concurrent requests.
3. **Dual-custody succession is local-only today:** Recording a succession handshake updates the local workstation registry (`admin.js`), not live Firestore `/admin_succession_ledger`.
4. **No live server-side verification for Ollama:** `ollama-assist.js` is disabled by default and verified with mock assertions only; browser HTTPS-to-HTTP rules prevent deployed pages from sharing a central `127.0.0.1:11434` daemon.
5. **No anonymous student reads from Firestore:** Under Spark-tier security rules, `/grievances` reads require an authenticated executive token. Students track case progress exclusively via the masked, world-readable Google Sheet.
6. **Public `STATE.md` / `google-sheets-sync.gs` files:** Because `firebase.json` serves `public: "."`, files not listed in `ignore` are downloadable from Hosting. Never put API secrets, service-account keys, or private student data in any file inside this directory.

---

## 6. AI Agent & Contributor Grounding Rules ("AI-Proof Contract")

When modifying this repository (human or AI coding assistant), preserve these non-negotiable invariants:

- **Do NOT claim unverified capabilities.** Never describe `ollama-assist.js` as a live production AI backend, never describe `/admin_succession_ledger` as live Firestore persistence, and never claim `CacheService` rate limits are atomic.
- **Do NOT leak PII to public endpoints.** `studentName`, `studentEmail`, `studentPhone`, raw grievance `title`, and raw `description` must never be sent to the public Google Sheet. Keep `redactPiiFromPublicText_` on `Portal_Feedback` fields and `[CONFIDENTIAL_TESTIMONY_WITHHELD_PUBLICLY]` on grievance rows.
- **Do NOT weaken `firestore.samadhan.rules`.** Never allow public/unauthenticated reads or deletes on `/grievances`, never remove `dpdpConsent == true` or anonymous null-PII assertions, and keep `isExecutiveToken()` gated by `email_verified == true`.
- **Do NOT add paid cloud APIs or heavy build steps.** This app is intentionally zero-build Vanilla ES6+ on the Firebase Spark (₹0) free tier.
- **Do NOT forget dual-surface sync.** `app.js` and `google-sheets-sync.gs` mirror the public sheet schema (including shielded `title`). If you change one, update the other, run `node test-suite.js`, bump `?v=...` cache-busters in `index.html`/`admin.html`, and remind the maintainer to republish Apps Script manually.
- **Do NOT isolate tests mentally from code.** Keep `README.md` test counts, version badges, and endpoint lists matched to the actual output of `node test-suite.js` and `firebase.json`.

---

## 7. Contributors & Governance

- **Kartikey Tiwari** (*Lead System Architect*) — Vice-President, SDC Students' Union 2026/27 (M.Sc. Informatics, Institute of Informatics and Communication, University of Delhi South Campus). Core portal architecture, DPDP Act 2023 workflows, tracking tokens, dual-executive RBAC, Firestore REST vault, and Google Sheets bidirectional sync engine.
- **Shraddha Choudhary** (*AI/Ollama Triage Concept & Admin Opt-In Specification*) — Central Councilor, SDC Students' Union 2026/27 (M.Sc. Informatics, IIC, UDSC). Authored the local Ollama advisory concept (`ollama-assist.js`), implemented as an admin-only, opt-in, disabled-by-default module (mock-tested; not runtime-verified against a live daemon).
- **UDSC Students' Union Executive Committee (2026/27)** — Institutional oversight, grievance adjudication, and liaison with University of Delhi South Campus departments and hostels.
