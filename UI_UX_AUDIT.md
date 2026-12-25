# UI/UX, Accessibility & Quality Assurance Audit — SEWA SAMADHAN Portal

- **Project:** SEWA SAMADHAN Portal (`SEWA Samadhan Portal/`)
- **Organisation:** SDC Students' Union 2026/27, University of Delhi (Project S.E.W.A.)
- **Baseline:** `main` @ `8bd1945` (deployed `v6.7.1`, `3bcf7fe` OG preview live on `udsc-samadhan-portal.web.app`)
- **Brand Reference:** `https://kartikey-sewa.web.app/sewa` (original `sewa-light.svg`, `sewa-dark.svg`, `sewa-symbol.svg` preserved)
- **Live Reference:** `https://udsc-samadhan-portal.web.app` & `/admin`
- **Audit Tools (Open-Source & Verified):**
  - Headless **Google Chrome** via Chrome DevTools Protocol (CDP, 31 screens/states × 12 viewports `320px–1920px`)
  - **Deque `axe-core@4.10.2`** (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`)
  - **Tailwind CSS Play CDN `3.4.17`** cached locally for zero-network sandbox rendering parity
  - **Modern Web Guidance** (`accessibility`, `dark-mode`, `dialog`, `form-factor-adaptation`, `typography`, `prevent-page-scroll-under-modal-dialog`)
  - Repository verification suite: `node test-suite.js` (`41 / 41 TESTS PASSED`) & `node --check` on all edited JS files
- **Status:** Local changes complete & verified (**not committed, pushed, merged, or deployed**).

---

## 1. Executive Summary

This precision UI/UX and accessibility refinement kept the SEWA SAMADHAN Portal's established **Botanical Emerald & Teal** identity and **Project S.E.W.A.** (Orange `#ef510b`/`#ff7029` + Navy `#101b32`) branding completely intact while resolving **all 23 confirmed defects** found across the live site, local codebase, student portal, Pratibaddha assistant, feedback modal, Welcome Highlights modal, and Executive Cockpit (`/admin`).

Most notably:
1. **POSH / ICC Statutory Disclaimer & Bypass Closure:** Updated the outdated Welcome Highlights card (`"Private POSH Vault"` / `"decrypt"`), added a dedicated POSH/ICC redirect notice in the DPDP Rights tab, clarified **IIC (Informatics) vs. ICC (POSH)** in Pratibaddha, surfaced the Step 1 redirect alert *above* the disabled button, and closed the Step 2 department-dropdown bypass (`Internal Complaints Committee (ICC / POSH)` and `Anti-Ragging Committee & Proctorial Cell`) while `POSH_DIRECT_REDIRECT_ONLY = true`.
2. **Responsive Header & Clipping Fixed (320px–1920px):** Eliminated the live header overlap at `768px` / `921px` and right-edge clipping at `1024px` (`+303px`) and `1280px` (`+47px`), plus eliminated the 50%-viewport sticky mobile header and title crush (`E.` / `Union ...`) on `/admin`.
3. **WCAG 2.2 AA & Deque `axe-core@4.10.2` Remediation:** Dropped **`axe-core` violations from 24 page-instances (4 rule groups) down to `0` across all 31 audited views**, eliminated every unlabeled input, fixed all heading-order jumps (`SKIP_H1_TO_H3`, `NO_H1`, `SKIP_H2_TO_H4`), fixed Light Mode admin contrast failures (including invisible `1.01:1` buttons and `1.69:1` footer copyright), added `color-scheme` + pre-paint theme sync to eliminate Dark Mode flashes, and synced `<html lang="hi">` with Devanagari font/line-height support.

---

## 2. Live vs. Local Baseline Differences

- Live `https://udsc-samadhan-portal.web.app` served `styles.css?v=6.6.4`, `app.js?v=6.7.1`, `pratibaddha.js?v=6.5.0`, `pratibaddha-kb.json?v=6.4.0`, and `/admin` served `admin.js?v=6.6.4`, `ollama-assist.js?v=6.6.0` — matching local `HEAD` (`8bd1945`).
- Working tree was clean on `main` prior to edits.
- Cache-busters in `index.html` and `admin.html` were bumped to `?v=6.7.2` for modified assets (`styles.css`, `app.js`, `pratibaddha.js`, `admin.js`).

---

## 3. Issue Summary by Severity

| Severity | Confirmed | Resolved & Verified | Partially Verified | Outstanding |
| :--- | :---: | :---: | :---: | :---: |
| **P0 — Critical (Privacy / POSH / Contrast Blocker)** | 4 | 4 | 0 | 0 |
| **P1 — Significant Usability / Responsive / A11y** | 8 | 8 | 0 | 0 |
| **P2 — Noticeable Visual / Interaction Inconsistency** | 7 | 7 | 0 | 0 |
| **P3 — Minor Polish & Typography / Localization** | 4 | 4 | 0 | 0 |
| **Total** | **23** | **23** | **0** | **0** |

---

## 4. Issue Register

| ID | Sev | Surface / Component | Defect Found (Baseline) | Root Cause | Resolution Applied | Status |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| **ISS-001** | P0 | Welcome Modal, DPDP Rights, Pratibaddha | Welcome Highlights claimed `"Private POSH Vault"` & `"decrypt"`, contradicting `v6.7.1` `POSH_DIRECT_REDIRECT_ONLY = true`; Pratibaddha lacked IIC vs. ICC distinction. | Copy not updated in `4fb1001`. | Dynamic `POSH_DIRECT_REDIRECT_ONLY` card in `app.js`, statutory notice on DPDP Rights tab, `portal_guide` & `iic_udsc` updated in `pratibaddha.js` (never routing POSH to `iicoffice@south.du.ac.in`). | Verified |
| **ISS-002** | P0 | Wizard Step 2 (`departmentSelect`) | Users selecting another category could still pick `Internal Complaints Committee (ICC / POSH)` or `Anti-Ragging Committee & Proctorial Cell` and submit. | Guard checked `state.selectedCategory` only. | Added `POSH_RESTRICTED_DEPTS` / `isPoshRestrictedDept()` check showing `renderPoshRedirectAlert()` and blocking Step 3 & submit (array data preserved). | Verified |
| **ISS-003** | P0 | Footer Copyright (Light Mode) | Copyright `<p>` rendered `#1e3f30` on `#050d0a` (**1.69:1**); divider dots `1.88:1`. Flagged by `axe-core` on every Light Mode screen. | Global `p { color: var(--text-muted); }` overrode `.footer-bottom`. | Added `.footer-bottom p { color: #b4c2bc; }` and updated divider dots to `text-zinc-400`. | Verified |
| **ISS-004** | P0 | Admin Cockpit & Inspection Modal (Light/Dark) | Ollama `Analyze Locally` (**1.01:1**), Ollama heading (**1.78:1**), KPI sub-labels (**1.47–1.77:1**), urgency pills (**1.26:1**), `Live Sync` button (**3.77:1**), disabled dark buttons (**2.66:1**). | Incomplete `[data-theme="light"] #adminRoot` override map; `.text-white` `!important` overrode `.bg-emerald-700`. | Added full Light Mode overrides for `indigo`, `slate-800`, `rose-300/90`, `emerald-300/90`, `amber`, `blue`, `.bg-emerald-600`/`.bg-emerald-700` `#047857`, and dark disabled button contrast. | Verified |
| **ISS-005** | P1 | Student Portal Header (`768–1280px`) | Nav overlapped brand at `768px` (`navLeft: 32 < brandRight: 145`) & `921px`; overflowed right edge at `1024px` (`+303px`) & `1280px` (`+47px`, clipping `Dark` button). | `md:inline-flex` pill nav + `lg:shrink-0` exceeded `max-w-7xl`. | Moved pill nav to `lg:inline-flex` (dock on `< lg`, tablet `.feedback-fab` offset `bottom: 5.25rem`), responsive short/full brand titles (`xl:`), compact padding. | Verified |
| **ISS-006** | P1 | Step 1 POSH Redirect Alert | Alert rendered *below* disabled `Continue to Details` button (off-screen on `360px` & barely peeking on `1440px`). | Placement after action bar. | Moved `renderPoshRedirectAlert()` *above* the action bar and removed redundant `aria-disabled="true"` when `disabled` is set. | Verified |
| **ISS-007** | P1 | EN/HI Document Language (`<html lang>`) | Switching to Hindi left `<html lang="en">`. | `toggleLanguage()` never updated `document.documentElement.lang`. | Synced `document.documentElement.lang` in `renderApp()` & `toggleLanguage()`. | Verified |
| **ISS-008** | P1 | Admin Cockpit Header (`360px`–`1440px`) | 10 wrapping pills inside `sticky top-0` consumed ~50% of `360px` phone height; title truncated (`UNION EXECUTIVE ...` / `E.` / `Union ...`). | Single-row flex with `sticky` on all widths. | Clean 2-row header (`lg:sticky`), responsive title (`Cockpit` / `Executive Cockpit` / `Union Executive Cockpit`), `OFFICIAL DESK` on `md+`, scrollable row-2 action rail on `< lg`. | Verified |
| **ISS-009** | P1 | Unlabeled Form Controls | `pratibaddhaFrontInput`, `pratibaddhaDrawerInput`, `adminEmailInput`, `adminPasscodeInput`, `actionNoteInput`, and 8 admin modal inputs lacked `for`/`id` or `sr-only` labels. | Orphan `<label>` elements and placeholder-only chat inputs. | Added explicit `<label for="...">` and `<label class="sr-only">` across `app.js` and `admin.js`, plus `autocomplete="name/email/tel"` on Step 2. | Verified |
| **ISS-010** | P1 | Scrollable Regions (WCAG 2.1.1) | `axe-core` flagged `.max-h-40` timeline container in Admin Inspection Modal (`scrollable-region-focusable`). | Scroll container not keyboard focusable. | Added `tabindex="0" role="region" aria-label="..."` on timeline, whitelist, feedback body, and desktop table wrapper, plus `scope="col"` on `<th>`. | Verified |
| **ISS-011** | P1 | Theme Flash & Native Controls | `index.html` lacked pre-paint `samadhan_theme` script; no `color-scheme` declared for scrollbars, `<select>`, or date pickers. | Missing meta & root CSS declarations. | Added `<meta name="color-scheme" content="light dark">`, pre-paint script in `index.html`, `color-scheme`, `accent-color`, and `scrollbar-color` in `styles.css`. | Verified |
| **ISS-012** | P1 | Pratibaddha Welcome & Modal Focus | Default welcome message stayed English in Hindi mode; custom modals didn't move/restore focus or set `overscroll-behavior: contain`. | Cached welcome message & missing invoker capture. | Tagged `isDefaultWelcome: true` and re-computed dynamically in `renderPratibaddhaDrawer()`; added invoker capture/focus/restore & `.samadhan-modal-backdrop`. | Verified |
| **ISS-013** | P2 | Heading Hierarchy | `SKIP_H1_TO_H3` on Step 1 tiles, Ledger Banner, Mobile Strip, Footer; `NO_H1` on Success Screen; `SKIP_H2_TO_H4` on Admin mobile cards. | Visual-size heading tags used out of order. | Tiles → `<span class="cat-title">`, Ledger Banner/Mobile Strip/Footer brand → `<h2>`, Footer cols → `<h3>`, Success → `<h1>`, Admin mobile card title → `<h3>`. | Verified |
| **ISS-014** | P2 | Pratibaddha Drawer Chip Scrollbar | Heavy classic scrollbar clipped `Rate UI/UX` chip on mobile/desktop. | Unstyled `overflow-x-auto`. | Added `.pratibaddha-chip-scroll` hiding jarring scrollbar while preserving touch/wheel/trackpad scroll. | Verified |
| **ISS-015** | P2 | Ledger Banner Button Wrapping | On `track` & `stats` (`1440px`), `Refresh Data` and `View Sheet` wrapped under the text block. | `flex-wrap` outer row without `shrink-0`. | Switched to `flex-col sm:flex-row sm:items-center sm:justify-between` with `shrink-0 sm:flex-nowrap`. | Verified |
| **ISS-016** | P2 | Minor Badge / Meta Contrast | `Online` (`4.27:1`), `READ-ONLY LEDGER` (`4.34:1`), `Save this token` (`4.24:1`), receipt `Privacy:` (`4.35:1`), admin timeline timestamp (`4.24:1`). | `text-emerald-700`/`text-slate-500` on tinted backgrounds. | Upgraded to `text-emerald-800` / `text-slate-600` / `text-slate-400`. | Verified |
| **ISS-017** | P2 | Mobile Orb / Dock Clearance | Floating `74px` `Pratibaddha` orb overlapped footer bottom text on `390px`; no `scroll-padding-bottom` for dock. | Insufficient footer bottom padding. | Set mobile/tablet `.site-footer` `padding-bottom: calc(9.5rem + env(safe-area-inset-bottom, 0px))` and `html { scroll-padding-bottom: ... }`. | Verified |
| **ISS-018** | P2 | Semantic & CSS Hygiene | Duplicate `white-space: nowrap;`; `"Primary navigation"` redundant role wording; `server.js` missing `.jpg` MIME; Feedback rating `<label>`s not `<fieldset>/<legend>`. | Legacy markup. | Cleaned duplicate CSS, shortened nav `aria-label` to `"Primary"` / `"Mobile"`, added `.jpg`/`.jpeg` MIME, converted ratings to `<fieldset>/<legend>` + `aria-describedby`. | Verified |
| **ISS-019** | P2 | Admin Sign-In & Modal Controls | `Show 👁️` toggle tiny; divider `bg-slate-900` mismatched `bg-zinc-900`; modal `✕` buttons lacked `type="button"`, `aria-label`, and `40px` target; `Submit Another Grievance` < `24px`. | Missing touch sizing & button types. | Upgraded touch targets (`min-h-[40px]`/`44px`, `min-h-[26-28px]` on inline statutory/footer links), `type="button"`, `aria-label`, `.auth-divider-label`. | Verified |
| **ISS-020** | P3 | Devanagari & Fluid Text Wrapping | No `Noto Sans Devanagari` loaded; negative tracking cramped matras; no `text-wrap: balance/pretty`. | Inter-only font stack. | Loaded `Noto Sans Devanagari`, added `html[lang="hi"]` line-height/tracking rules, `text-wrap: balance` (`h1–h3`), `text-wrap: pretty` (`p, li`). | Verified |
| **ISS-021** | P3 | Forced-Colors Focus Ring | Custom focus outline lacked explicit `@media (forced-colors: active)` rule. | Missing Windows High Contrast fallback. | Added `3px solid Highlight` under `@media (forced-colors: active)`. | Verified |
| **ISS-022** | P3 | Admin Header Title Casing | All-caps `"UNION EXECUTIVE COCKPIT"` crowded mobile headers. | Fixed casing/string. | Switched to title case with responsive label lengths. | Verified |
| **ISS-023** | P3 | Hindi Mixed-Language Fragments | `"case"`/`"cases"`, `"Syncing..."`, `"Liaison Officer:"`, `"Under active review..."`, `"Pending progression."`, `"TOKEN:"`, `"Student"`. | Untranslated hardcoded strings. | Localized all listed strings for EN/HI parity. | Verified |

---

## 5. Modified Files

| File | Reason |
| :--- | :--- |
| [index.html](file:///c:/Users/atiwa/Downloads/Project%20SEWA/SEWA%20Samadhan%20Portal/index.html) | `viewport-fit=cover`, `color-scheme`, pre-paint `samadhan_theme` script, `Noto Sans Devanagari`, cache-busters `?v=6.7.2` |
| [admin.html](file:///c:/Users/atiwa/Downloads/Project%20SEWA/SEWA%20Samadhan%20Portal/admin.html) | `viewport-fit=cover`, `color-scheme`, cache-busters `?v=6.7.2` |
| [styles.css](file:///c:/Users/atiwa/Downloads/Project%20SEWA/SEWA%20Samadhan%20Portal/styles.css) | `color-scheme`, scrollbars, Devanagari rules, `text-wrap`, `forced-colors`, `.footer-bottom p`/`.footer-brand h2`, `.pratibaddha-chip-scroll`, `.samadhan-modal-backdrop`, tablet FAB offset, footer orb clearance, complete Light Mode `#adminRoot` parity |
| [app.js](file:///c:/Users/atiwa/Downloads/Project%20SEWA/SEWA%20Samadhan%20Portal/app.js) | Responsive `lg:` header & dock, dynamic POSH/ICC alert & Step 2 dept guard, updated Welcome & DPDP disclosures, `<html lang>` sync, heading fixes, `<fieldset>/<legend>` ratings, chat/modal `sr-only` labels & focus restoration, Hindi parity fixes |
| [pratibaddha.js](file:///c:/Users/atiwa/Downloads/Project%20SEWA/SEWA%20Samadhan%20Portal/pratibaddha.js) | Clarified IIC (Informatics) vs. ICC (POSH) and added direct DU statutory reporting guidance in `portal_guide` (EN & HI) |
| [admin.js](file:///c:/Users/atiwa/Downloads/Project%20SEWA/SEWA%20Samadhan%20Portal/admin.js) | 2-row responsive cockpit header (`lg:sticky`), `bg-emerald-700` `Live Sync`, `for`/`id` labels on all inputs, `scope="col"` table headers, focusable scroll regions, `type="button"` & `40px` close buttons, heading hierarchy fix |
| [server.js](file:///c:/Users/atiwa/Downloads/Project%20SEWA/SEWA%20Samadhan%20Portal/server.js) | Added `.jpg`/`.jpeg` MIME types for local `og-preview.jpg` serving |
| [firebase.json](file:///c:/Users/atiwa/Downloads/Project%20SEWA/SEWA%20Samadhan%20Portal/firebase.json) | Added `UI_UX_AUDIT.md` to Hosting `ignore` on all 3 sites so internal audit notes are not deployed publicly |

---

## 6. Verification Matrix (Final Run: `audit_verified.json`)

### 6.1 Viewport Sweep (Student Portal Step 1, EN + Light)

| Viewport | `docOverflow` / `bodyOverflow` | Header Height | Nav Overlaps Brand | Right-Edge Clip | WCAG 2.5.8 Fails |
| :---: | :---: | :---: | :---: | :---: | :---: |
| `320px` | `0 / 0` | `63px` | No | `-12px` | `0` |
| `360px` | `0 / 0` | `63px` | No | `-12px` | `0` |
| `375px` | `0 / 0` | `63px` | No | `-12px` | `0` |
| `390px` | `0 / 0` | `63px` | No | `-12px` | `0` |
| `412px` | `0 / 0` | `63px` | No | `-12px` | `0` |
| `430px` | `0 / 0` | `63px` | No | `-12px` | `0` |
| `768px` | `-15 / -15` | `63px` | No *(was overlapping)* | `-28px` *(was +37px)* | `0` |
| `921px` | `-15 / -15` | `63px` | No *(was overlapping)* | `-28px` | `0` |
| `1024px` | `-15 / -15` | `67px` | No | `-28px` *(was +299px)* | `0` |
| `1280px` | `-15 / -15` | `67px` | No | `-28px` *(was +43px)* | `0` |
| `1440px` | `-15 / -15` | `67px` | No | `-100px` | `0` |
| `1920px` | `-15 / -15` | `67px` | No | `-340px` | `0` |

### 6.2 Language × Theme Matrix (`31` Audited Views)

- **EN + Light (`1440px` & `360px`):** `0` `axe-core` violations, `0` contrast fails, `0` heading skips, `0` unlabeled controls, `0` overflow.
- **EN + Dark (`1440px` & `360px`):** `0` `axe-core` violations, `0` contrast fails, `0` heading skips, `0` unlabeled controls, `0` overflow.
- **HI + Light (`1440px` & `360px`):** `0` `axe-core` violations, `0` contrast fails, `0` heading skips, `0` unlabeled controls, `0` overflow.
- **HI + Dark (`1440px` & `360px`):** `0` `axe-core` violations, `0` contrast fails, `0` heading skips, `0` unlabeled controls, `0` overflow.
- **Modals & Subviews** (`Welcome`, `POSH Alert EN/HI`, `Step 2`, `Step 3`, mocked `Success`, `Track`, `Stats`, `DPDP`, `Pratibaddha Drawer EN/HI`, `Feedback Modal EN/HI`, `Admin Sign-In Dark/Light/320px`, `Admin Cockpit Light/Dark/360px`, `Admin Inspect Dark/Light`): **`0` `axe-core` violations, `0` contrast fails, `0` heading skips, `0` unlabeled controls, `0` duplicate IDs, `0` console errors.**

*(Note: 4 tiny raw-element target checks remain strictly on native `<input type="checkbox">` boxes inside larger clickable `<label>` rows (`welcomeDontShowChk`, Ollama opt-in) and the inline `studentsunion@south.du.ac.in` sentence link inside DPDP Rights, which are WCAG 2.5.8 exempt / covered by parent `<label>` hit area.)*

---

## 7. Representative Before & After Evidence (Local Scratch)

Screenshots are saved under `C:\Users\atiwa\.gemini\antigravity\brain\c3025fd9-7913-477c-9444-3946d7fd5114\scratch\screenshots\{before,final,verified}\`:
- Header overlap & clipping fixes: `before/home_en_light_921.png` → `after/home_en_light_921.png`; `before/home_en_light_1280.png` → `after/home_en_light_1280.png`
- Footer contrast & mobile orb clearance: `before/home_en_light_390_continue.png` → `after/home_en_light_390_footer.png`
- POSH redirect alert placement & Welcome disclaimer: `before/posh_en_light_1440.png` → `after/posh_en_light_1440.png`; `before/welcome_en_light_1440.png` → `after/welcome_en_light_1440.png`
- Pratibaddha Hindi welcome & clean chip scroll: `before/pratibaddha_hi_dark_360.png` → `final/pratibaddha_hi_dark_360.png`
- Admin Cockpit Light Mode contrast & responsive header: `before/admin_cockpit_light_1440.png` → `verified/admin_cockpit_light_1440.png`; `before/admin_cockpit_light_360.png` → `final/admin_cockpit_light_360.png`; `before/admin_inspect_light_1440.png` → `after/admin_inspect_light_1440.png`
- Student Portal Desktop baseline vs verified: `verified/home_en_light_1440.png`, `final/success_en_light_1440.png`

Raw JSON audit outputs: `audit_before.json`, `audit_after.json`, `audit_final.json`, `audit_verified.json` in the same `scratch\` directory.

---

## 8. Regression & Automated Test Results

- `node --check app.js admin.js pratibaddha.js server.js` — **0 syntax errors**
- `node test-suite.js` — **`41 / 41 TESTS PASSED`**
- Headless Chrome + Deque `axe-core@4.10.2` (`audit_verified.json`) — **`TOTAL_AXE_VIOLATIONS_ALL_31_PAGES: 0`**, **`Console errors: 0`**

---

## 9. Limitations & Unverified Areas

1. **Google Fonts offline fallback:** In the sandboxed audit run, external Google Fonts (`Inter`, `Plus Jakarta Sans`, `JetBrains Mono`, `Noto Sans Devanagari`) were blocked by offline interception, so screenshots rendered system fallback fonts; verify crisp `Noto Sans Devanagari` metrics on live Android Chrome after deploy.
2. **Real-device testing & screen readers:** Physical Android soft-keyboard resizing, pinch-zoom (200%/400%), TalkBack / NVDA / VoiceOver reading order, and Safari iOS `100dvh` safe areas were not manually exercised on hardware. *(Automated `axe-core` compliance does not alone prove full WCAG 2.2 AA conformance.)*
3. **Production submissions & live OAuth:** Zero grievances or feedback were submitted to production; Cloudflare Turnstile widget interaction, live Apps Script writeback, real Firebase Google OAuth popup, and the authenticated `v6.6.0` Executive Welcome voice overlay were not re-executed live (to protect production records).
4. **Live `kartikey-sewa.web.app/sewa` note (out of repo scope):** Minor dark-mode contrast issue observed on the brand site's `View Résumé` button — untouched here due to folder fencing.

---

## 10. Protected Functionality Confirmation

**ZERO changes** were made to:
- Existing grievance records or production databases
- Firebase configuration (`FIREBASE_CONFIG`), `firestore.samadhan.rules`, or `edge-gateway/`
- `google-sheets-sync.gs` or API contracts / payloads
- Authentication, RBAC whitelist, PBKDF2 passkeys, or succession logic
- Token generation, SLA calculations, DPDP consent/erasure semantics, or Pratibaddha grounding/BM25 engine
- Zero new npm packages or paid cloud services added (**₹0 recurring cost preserved**).

---

## 11. Readiness Recommendation

**READY FOR STAGING / HUMAN PREVIEW & DEPLOY APPROVAL.**  
All 23 confirmed UI/UX, POSH disclaimer, responsive, and WCAG 2.2 AA defects are resolved locally and verified cleanly across 31 states, 12 viewports, and `41 / 41` automated tests. Before pushing live to `udsc-samadhan-portal.web.app`:
1. Review `git diff` locally.
2. Optionally confirm the exact **POSH / ICC** legal phrasing with your faculty advisor/Union Executive (zero factual claims were added beyond `v6.7.1` commit `4fb1001`).
3. Verify on one live Android phone (`Noto Sans Devanagari` + virtual keyboard inside `Feedback` / `Pratibaddha`) and one authenticated `/admin` session once you approve deployment.
