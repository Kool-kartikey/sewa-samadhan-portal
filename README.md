# 🏛️ SEWA SAMADHAN Portal — 24/7 Grievance Redressal & Institutional Accountability Portal
### A Project S.E.W.A. Initiative • University of Delhi South Campus (UDSC)

> **Full Form:** **SAMADHAN** — *Student Advocacy, Monitoring, Analytics and Digital Heeding of All Needs*  
> **Root Initiative:** **A Project S.E.W.A. Initiative** (*Systematically Eliminating Worrisome Anomalies*)  
> **Portal Release:** `v6.6.0`  
> **Statutory Framework:** Digital Personal Data Protection (DPDP) Act, 2023 (India) & UGC (Grievance Redressal of Students) Regulations, 2023  
> **Quality Standard:** ISO 10002:2018 (Complaints Handling in Organizations)

<p align="center">
  <img src="https://img.shields.io/badge/Initiative-Project%20S.E.W.A.-d97706?style=for-the-badge&logo=shield&logoColor=white" alt="A Project S.E.W.A. Initiative" />
  <img src="https://img.shields.io/badge/Compliance-DPDP%20Act%202023-10b981?style=for-the-badge" alt="DPDP Act 2023 Compliant" />
  <img src="https://img.shields.io/badge/Standard-ISO%2010002%3A2018-3b82f6?style=for-the-badge" alt="ISO 10002:2018" />
  <img src="https://img.shields.io/badge/Cost-100%25%20Free%20Tier%20(Spark)-0f172a?style=for-the-badge" alt="Zero Cloud Cost" />
</p>

---

## 1. Production Deployment Endpoints

* Student Grievance Portal and Public Telemetry: https://udsc-samadhan-portal.web.app
* Executive Admin Cockpit: https://udsc-samadhan-portal.web.app/admin
* Public Transparency Ledger: https://docs.google.com/spreadsheets/d/1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM/preview

> **Firebase Auth Domain Requirement:** Because `udsc-samadhan-portal.web.app` is a secondary Firebase Hosting site under project `udsc-samadhan-2026`, `udsc-samadhan-portal.web.app` must be listed under **Firebase Console ➔ Authentication ➔ Settings ➔ Authorized domains** (with the Google provider enabled) for executive Google OAuth sign-in.

---

## 2. Technical Credits and Contributors

* Kartikey Tiwari (Lead System Architect)
  Vice-President, SDC Students' Union 2026/27 (M.Sc. Informatics, 1st Semester, Institute of Informatics and Communication, University of Delhi South Campus)
  Designed core full-stack portal architecture, DPDP Act 2023 statutory consent workflows, cryptographic tracking tokens, dual-executive RBAC safeguards, and the Google Sheets bidirectional sync engine.

* **Shraddha Choudhary** (*AI/Ollama Triage Concept & Admin Opt-In Specification*)
  Central Councilor, SDC Students' Union 2026/27 (M.Sc. Informatics, Institute of Informatics and Communication (IIC), University of Delhi South Campus)
  Designed the local Ollama triage concept (`ollama-assist.js`) to keep analysis on local infrastructure. **Audit Status Clarification:** At initial baseline audit, zero live Ollama code existed (`NOT IMPLEMENTED`); during security remediation, a safe **Admin-Only, Opt-In, Disabled-by-Default Advisory Module (`ollama-assist.js`)** was added with PII stripping, prompt-injection delimiters, strict JSON allowlist validation, and deterministic unreachable fallback (`IMPLEMENTED AND TESTED` via local mock assertions; live local Ollama daemon execution is `IMPLEMENTED BUT NOT RUNTIME-VERIFIED`). Because browsers enforce HTTPS-to-HTTP mixed-content blocks and `localhost` isolation, a deployed HTTPS web portal (`udsc-samadhan-portal.web.app`) cannot silently treat `http://127.0.0.1:11434` as a shared multi-user cloud backend.

* UDSC Students' Union Executive Committee (2026/27)
  Institutional oversight, administrative validation, and liaison with University of Delhi South Campus departments and hostel administrations.

---

## 3. Executive Overview

SEWA SAMADHAN Portal was built to resolve long-standing operational issues in university complaint systems:
* Frictionless Filing & Draft Recovery: Three-step intake wizard available in English and Hindi without complex captchas or arbitrary text limits, backed by local draft auto-save so progress survives accidental refreshes.
* Modern Civic Interface (`v5.7.1`): Crisp hairline light/dark surface system (`styles.css`), monochrome inline SVG icon system (`app.js`), mobile hardware back-button SPA history integration, and tightened institutional copy.
* End-to-End Tracking: Unique alphanumeric tracking tokens (format: `UDSC-2026-[CATEGORY]-[ID]`) linked to a 5-stage milestone timeline and Official Union Action Notes.
* Privacy by Design: Whistleblower protection mode strips names, contact details, and IP data from student submissions.
* DPDP Act 2023 Compliance: Section 6 affirmative consent check, Section 12 Right to Erasure handling, and automatic post-resolution data scrubbing.
* Dual-Executive RBAC Cockpit (`/admin`): Role-scoped workspace separating day-to-day Union grievance review, status updates, official action notes, CSV export, and public sheet access for the Students' Union President from protected root architectural controls (`isProtectedRoot`) reserved for the Vice-President & Lead System Architect.
* Local Ollama Intelligence: On-premise text analysis through Ollama APIs, keeping student inputs private and isolated from third-party model providers.
* Cloud Isolation: Hosted on a dedicated Google Cloud project (`udsc-samadhan-2026`) with independent Firestore rules (`firestore.samadhan.rules`), avoiding quota competition or downtime from other campus utilities.

---

## 4. Hardened Architecture, Privacy Boundary & Verification Status

* **Public Transparency Ledger Boundary (`IMPLEMENTED AND TESTED` in code/GS):** The view-only Google Sheet (`google-sheets-sync.gs`) excludes complainant identifiers (`studentName`, `studentEmail`, `studentPhone`) and confidential raw testimonies (`[CONFIDENTIAL_TESTIMONY_WITHHELD_PUBLICLY]`), while enforcing duplicate `trackToken` rejection and strict status transitions (`VALID_TRANSITIONS`, now permitting executive reopen from `RESOLVED` to active stages). Portal UI/UX ratings (dual 1–5 scales for UI Clarity & Overall UX) and feature wishlists log cleanly to a dedicated, protected **`Portal_Feedback`** sheet tab (`submitFeedback` action). *(Note: Live Google Apps Script deployments must be updated with the latest `google-sheets-sync.gs` and a new deployment published whenever Apps Script code changes.)*
* **Private Non-PII Admin Context Vault (`v6.4.0`, `IMPLEMENTED AND TESTED`):** When a grievance is filed, `syncAdminContextVault` writes the non-PII subject + full description (`title`, `description`, with `studentName/Email/Phone` strictly `null`) to Firestore `/grievances/{trackToken}`. Only verified Google-signed-in Union Executives (`isExecutiveToken()` in `firestore.samadhan.rules`) can hydrate confidential POSH/Safety narratives inside `/admin`, keeping public Sheets completely masked while preventing admin context blindness.
* **System Highlights Guide, Draft Auto-Save & Cockpit Guardrails (`v6.4.0`):** Students get a first-visit Portal Highlights modal (`samadhan_highlights_seen_v64`, always reopenable via `Guide`), `"My Filed Tokens"` quick-chips in the Status Tracker, and non-PII Step-2 draft auto-save (`samadhan_grievance_draft_v1`). Executives in `/admin` gain Light/Dark mode (`samadhan_admin_theme`), confirmation before marking `RESOLVED`, an immediate `"↶ Undo"` action bar, and controlled Reopen (`RESOLVED ➔ TRIAGED | INVESTIGATING | ACTION_PROPOSED`).
* **Firestore Security Rules (`IMPLEMENTED AND TESTED` on local emulator):** `firestore.samadhan.rules` blocks public/student reads of `/grievances`, removes unauthenticated `communicationThread` / withdrawal updates, enforces DPDP consent & anonymous null-PII checks, authorizes verified Union Executives (`isExecutiveToken()`), and isolates `/admin_roles` reads to Admins or the doc owner.
* **Admin Authentication & Cryptography (`IMPLEMENTED AND TESTED`):** Firebase Google OAuth issues verified ID Tokens for Google Sheet mutations (`verifyAdminIdToken`); optional local workstation quick-unlock passkeys use salted PBKDF2-HMAC-SHA256 (`100,000` iterations) flagged as local read-only sessions; CSV exports use `Blob` URLs (`exportGrievancesCSV`); `enforceDataRetentionPolicy()` purges resolved/withdrawn local cases after 30 days.
* **Local Ollama Advisory (`ollama-assist.js`, `admin.html` only):** Opt-in, disabled by default (`IMPLEMENTED AND TESTED` with mock fetch; live Ollama runtime `IMPLEMENTED BUT NOT RUNTIME-VERIFIED`), strips PII before inference, enforces `<UNTRUSTED_STUDENT_SUBMISSION>` delimiters, validates strict allowlisted JSON schemas, requires human confirmation, and never auto-modifies statuses.
* **Pratibaddha (`प्रतिबद्ध`) Grounded Civic Concierge (`IMPLEMENTED AND TESTED`):** Embedded on the front page (`pratibaddha.js`, `pratibaddha-kb.json`, `app.js`) across both Mobile and Desktop layouts with zero hallucination guarantee: combines live Transparency Ledger token lookup (`UDSC-2026-...`), 1-tap `Portal_Feedback` submission routing, pre-verified deterministic institutional facts (South Delhi Campus Directorate & SDC Students' Union 2026/27), and client-side BM25 lexical search over curated `du.ac.in` / `iic.du.ac.in` / `.south.du.ac.in` records (`tools/build_udsc_kb.py`) with strict abstention outside verified sources.
* **Automated Verification:** `node test-suite.js` (`38 / 38 TESTS PASSED`) plus emulator verification via `SEWA Canteen` `vitest.rules.config.js` (`samadhan.rules.test.js`).

---

## 7. Running Locally

To run the application locally:

```powershell
node server.js 3000
```

Open http://127.0.0.1:3000 in your browser to access:
1. Registration Wizard: Test student submissions in standard and anonymous whistleblower modes.
2. Status Tracker: Enter tracking tokens (for example, UDSC-2026-HOSTEL-421) to view lifecycle timelines.
3. Executive Cockpit: Open /admin to test administrative triage and ledger synchronization.
4. Campus Insights: View departmental resolution metrics and public statistics.
