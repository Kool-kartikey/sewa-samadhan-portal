# SEWA SAMADHAN Portal — Developer Handover Guide (`v6.7.5`)

Welcome! You can read this entire guide in **3 minutes** and safely ship your first change without breaking DPDP compliance, zero-cost billing (`₹0`), or mobile Back-button behavior.

---

## 1. Local Setup (10 seconds, zero build)

```powershell
Set-Location "c:\Users\atiwa\Downloads\Project SEWA\SEWA Samadhan Portal"
node server.js 3000
# Student Portal:    http://127.0.0.1:3000
# Executive Cockpit: http://127.0.0.1:3000/admin
```

Verify before every commit:
```powershell
node --check shared.js && node --check test-suite.js
Get-ChildItem student\*.js, cockpit\*.js | ForEach-Object { node --check $_.FullName }
node test-suite.js   # Must print: 41 / 41 TESTS PASSED
```

---

## 2. "Where Do I Edit X?" Cheat Sheet

| You want to change… | Edit this file |
|---|---|
| XSS escaping, Sheet URLs, `parseCSV`, date parser, row mapper, mobile Back stack | `shared.js` |
| Categories, icons, UDSC departments, English/Hindi labels | `student/config-i18n.js` |
| Turnstile flow, grievance repo, crypto/tokens, Edge Gateway dispatch | `student/data-sync.js` |
| Header/footer layout, theme switcher, tabs, main `renderApp()` | `student/views-shell.js` |
| 3-step grievance wizard, status tracker, public telemetry, DPDP rights | `student/views-pages.js` |
| Form validation, draft recovery, Step 2 dept guard, erasure dialog | `student/handlers.js` |
| Portal feedback modal, Welcome Highlights modal | `student/feedback-welcome.js` |
| Pratibaddha chat controller, `popstate`, `DOMContentLoaded` | `student/pratibaddha-init.js` |
| Executive emails/registry, trust cube SVG, sheet URL setter, crypto | `cockpit/config-crypto.js` |
| Admin repo, RBAC, 30-day local retention scrub, Sheet + Vault sync | `cockpit/repository.js` |
| Gatekeeper sign-in UI, Executive Cockpit table/cards/filters | `cockpit/views-cockpit.js` |
| Inspection, passcode, whitelist, succession & sheet config modals | `cockpit/views-modals.js` |
| 20-language executive welcome overlay & Web Speech voice engine | `cockpit/welcome-voice.js` |
| Google OAuth, inline status updates, CSV export, `popstate`, init | `cockpit/handlers.js` |
| Colors, dark/light tokens, animations, mobile breakpoints | `styles.css` |
| Pratibaddha search engine / campus KB | `pratibaddha.js` / `pratibaddha-kb.json` |
| Bot shield, Service Account Firestore writes, GAS forwarding | `edge-gateway/src/index.js` |
| Public Sheet write rules, `Portal_Feedback` tab, `LockService` | `google-sheets-sync.gs` |
| Firestore read/update/delete lock rules | `firestore.samadhan.rules` |

> **Why `cockpit/` instead of `admin/`?** So static JS files never collide with Firebase Hosting's `/admin/** → /admin.html` SPA rewrite.

---

## 3. Deployment Surfaces (Only Deploy What Changed!)

| What changed | Command / Action |
|---|---|
| `index.html`, `admin.html`, `shared.js`, `styles.css`, `student/*`, `cockpit/*`, `pratibaddha*`, `ollama-assist.js` | Bump `?v=X.Y.Z` in `index.html` / `admin.html`, then `firebase deploy --only hosting --project udsc-samadhan-2026 --non-interactive` |
| `firestore.samadhan.rules` | `firebase deploy --only firestore:rules --project udsc-samadhan-2026 --non-interactive` |
| `edge-gateway/` | `Set-Location edge-gateway; npx wrangler deploy; Set-Location ..` |
| `google-sheets-sync.gs` | **Manual:** paste into Google Apps Script → **Deploy → Manage deployments → Edit → New version** |

---

## 4. Non-Negotiable Invariants (Never Break These)

1. **Zero PII on public Google Sheets:** `studentName`, `studentEmail`, `studentPhone`, raw `title`, and raw `description` must never reach the Sheet.
2. **Closed Firestore intake:** Keep `allow create: if false;`, `allow delete: if false;`, and `email_verified == true` inside `firestore.samadhan.rules`.
3. **Zero-build & ₹0:** Plain ordered `<script>` tags only — no paid cloud APIs, no required bundler.
4. **Schema lockstep:** If Sheet columns change, update **both** `google-sheets-sync.gs` and `parseGrievanceRow()` in `shared.js`.
5. **Mobile Back button:** Every new modal/drawer must call `pushOverlayHistory('<name>')` on open and `clearOverlayHistory('<name>', fromPopState)` on close, and be handled in `popstate`.

---

## 5. Annual Executive Handover Checklist

1. Update verified executive emails in **`cockpit/config-crypto.js`** and **`firestore.samadhan.rules`** (`isExecutiveToken()`, `isSuperAdmin()`).
2. Confirm any new Hosting domain is added to **Firebase Auth → Authorized domains** and `edge-gateway/wrangler.toml` (`ALLOWED_ORIGINS`).
3. Deploy changed surfaces (Hosting, Firestore rules, and Worker if `ALLOWED_ORIGINS` changed).
4. Review `docs/POSH_ICC_SOP.md` — keep `POSH_DIRECT_REDIRECT_ONLY = true` until formal ICC sign-off (`iicoffice@south.du.ac.in` is IIC Informatics, **not** ICC).
