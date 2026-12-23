# Standard Operating Procedure (SOP): POSH / ICC Grievance Handover
**Portal:** SEWA SAMADHAN Portal (`udsc-samadhan-2026`)  
**Jurisdiction:** University of Delhi South Campus (UDSC) — Students' Union & Internal Complaints Committee (ICC)  
**Statutory Alignment:** POSH Act, 2013 (Sec. 16 Confidentiality) · UGC Student Grievance Regulations, 2023 · DPDP Act, 2023 (Sec. 5, 6, 12)  
**Status:** Draft for Executive & ICC Presiding Officer Sign-Off *(Internal Only — excluded from Firebase Hosting via `docs/**`)*

---

## 1. Purpose & Technical Boundary
This SOP governs how confidential **Anti-Ragging, POSH & Safety** (`HARASSMENT_RAGGING` / `SAFETY_POSH`) submissions are triaged, referred, tracked, and purged without exposing survivor identity or testimony.

The portal enforces a strict technical split:
- **Intake Boundary:** All submissions route exclusively through the Cloudflare Worker Edge Gateway (`samadhan-edge-gateway.udsc-samadhan.workers.dev`) with Turnstile verification, rate limiting, and `GATEWAY_SECRET`. Direct unauthenticated Firestore writes are permanently disabled (`allow create: if false;`).
- **Private Vault (Cloud Firestore `udsc-samadhan-2026` / `(default)` / `grievances`):**
  - Stores full ticket narrative and, **only** when the complainant chooses *Identified* mode, `studentName`, `studentEmail`, `studentPhone` (+ `secretKeyHash` if provided).
  - For *Anonymous* mode, all three contact fields are strictly persisted as `null`.
  - Accessible **only** via authenticated RBAC checks in `/admin` (`isAdmin() && isDeptLiaison(resource.data.department)`).
- **Public Transparency Ledger (Google Sheet `1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM`):**
  - **Zero PII ever forwarded** from the Worker.
  - `HARASSMENT_RAGGING` / `SAFETY_POSH` titles and descriptions are masked on the public Sheet as `"Confidential Safety / POSH Matter (Details Shielded)"`.

---

## 2. RBAC Access & Least-Privilege Policy
Role assignments live in Firestore `/admin_roles/{uid}` (readable only by admins or the owner UID; writable only by `SUPER_ADMIN`).

| Role | Permitted Scope | POSH / ICC Access Rule |
| :--- | :--- | :--- |
| `SUPER_ADMIN` | Full portal governance, RBAC updates, succession ledger | Triage & sealed referral only; **never** share screenshots or raw text |
| `NODAL_OFFICER` | Cross-department oversight & escalation | View/update assigned escalated cases only |
| `DEPT_LIAISON` | Restricted strictly to matching `departmentCode` | **Only** an ICC-designated liaison may hold `Internal Complaints Committee (ICC / POSH)` scope |
| General Volunteers / Public | No `/admin` access | Zero access to Firestore documents or private testimony |

> **Forbidden:** Adding shared Union emails, general volunteer accounts, or unverified personal accounts to `admin_roles`.

---

## 3. Escalation & Sealed Referral SLA (24-Hour Window)
1. **Detection & Triage (≤ 4 hours):** Authorized executive reviews new `HARASSMENT_RAGGING` / `SAFETY_POSH` ticket in `/admin` (`status: SUBMITTED` → `TRIAGED`).
2. **Confidentiality Check (POSH Act, 2013 Sec. 16):**
   - Do **not** paste complainant names, descriptions, or screenshots into WhatsApp groups, public Telegram channels, or shared Drive folders.
   - Reference the case externally **only** by its `trackToken` (e.g., `UDSC-2026-SAF-XXXXXX`).
3. **Sealed ICC Referral (≤ 24 hours):**
   - Transfer case dossier directly to the **UDSC ICC Presiding Officer** through the institution's official confidential channel (sealed physical envelope or official institutional email).
   - Log status transition in `/admin` (`INVESTIGATING` / `ACTION_PROPOSED` / `RESOLVED`) using **non-identifying** progress notes only.
4. **Withdrawal Lock:** Once a ticket reaches `WITHDRAWN_BY_STUDENT`, Firestore rules permanently lock it from further modification. `RESOLVED` tickets cannot be reverted to raw `SUBMITTED`.

---

## 4. Data Retention, Erasure & Purge Lifecycle
- **Client Delete Block:** `allow delete: if false;` on `/grievances/{ticketId}` prevents accidental or unauthorized deletion from the web app.
- **DPDP Act, 2023 Sec. 12 (Right to Erasure) & 30-Day Post-Resolution Scrub:**
  - 30 days after a ticket is marked `RESOLVED` (and after statutory ICC archival is confirmed by the Presiding Officer), the `SUPER_ADMIN` purges the Firestore document directly via the **Firebase Console** (or authorized Admin SDK job) and verifies no residual PII exists in the public Sheet.
- **Succession & Dual-Custody Audit:**
  - Every annual Union handover must be recorded in `/admin_succession_ledger/{handoverId}` (append-only, immutable: `update, delete: if false`) with `dpdpOathSigned: true`, `transferorUid`, `transfereeUid`, `timestamp`, and `cryptoSignature`.
  - Immediately revoke departing executives' `admin_roles/{uid}` access once handover completes.

---

## 5. Sign-Off & Annual Verification Checklist
- [ ] One tabletop dry-run completed with a dummy `HARASSMENT_RAGGING` ticket (verified masked on public Sheet, visible only in `/admin`, then purged).
- [ ] Current `admin_roles` list audited (no stale or unauthorized UIDs).
- [ ] Physical/official ICC Presiding Officer contact verified for the active academic year.

| Role | Name | Signature | Date |
| :--- | :--- | :--- | :--- |
| Students' Union President / Technical Lead | | | |
| ICC Presiding Officer / Nodal Officer | | | |
| Faculty Advisor / Proctorial Representative | | | |
