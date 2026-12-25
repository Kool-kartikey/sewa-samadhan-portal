// SEWA SAMADHAN — Turnstile, Repository, Crypto & Edge Gateway Sync (load order 2/7)
// ============================================================================
// 2. SECURITY SANITIZERS & PUBLIC TRANSPARENCY LEDGER SYNC ENGINE
// ============================================================================

// Shared helpers (escapeHtml, DEFAULT_GOOGLE_SHEET_*_URL, getGoogleSheet*Url,
// parseCSV, parseFlexibleDate, parseGrievanceRow) are loaded from ./shared.js.

/**
 * Formula / CSV Injection Sanitizer (CWE-1236)
 * Prefixes cells starting with =, +, -, @, \t, or \r with a single quote to prevent spreadsheet code execution
 */
function sanitizeSpreadsheetCell(val) {
  if (typeof val !== 'string') return val;
  if (/^[=\+\-\@\t\r]/.test(val)) {
    return "'" + val;
  }
  return val;
}

const EDGE_GATEWAY_URL = "https://samadhan-edge-gateway.udsc-samadhan.workers.dev";
const TURNSTILE_SITE_KEY = "0x4AAAAAAG97OVHK6d4YaRew";

/**
 * Explicit Cloudflare Turnstile Challenge Helper (₹0 Bot Shield)
 * Mounts a minimal floating verification card only while a challenge runs,
 * works in both Managed and Invisible widget modes, and never hangs forever.
 */
function requestTurnstileToken(action = 'grievance') {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof document === 'undefined' || !TURNSTILE_SITE_KEY) {
      resolve({ ok: false, reason: 'UNAVAILABLE' });
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      resolve({ ok: false, reason: 'OFFLINE' });
      return;
    }

    const existing = document.getElementById('samadhan-turnstile-overlay');
    if (existing) existing.remove();

    const isHi = state.language === 'hi';
    const overlay = document.createElement('div');
    overlay.id = 'samadhan-turnstile-overlay';
    overlay.className = 'fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/55 backdrop-blur-xs p-4';
    overlay.innerHTML = `
      <div class="w-full max-w-sm rounded-2xl border border-emerald-500/30 bg-white dark:bg-zinc-900 p-5 shadow-2xl text-center space-y-3">
        <div class="text-sm font-bold text-slate-900 dark:text-white">
          ${isHi ? 'सुरक्षा सत्यापन' : 'Quick Security Verification'}
        </div>
        <p class="text-xs text-slate-600 dark:text-zinc-400">
          ${isHi ? 'स्पैम रोकने के लिए कृपया सत्यापन पूर्ण करें।' : 'Completing bot-protection check before secure dispatch.'}
        </p>
        <div id="samadhan-turnstile-mount" class="flex justify-center min-h-[65px] items-center"></div>
        <button type="button" id="samadhan-turnstile-cancel" class="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-white underline cursor-pointer">
          ${isHi ? 'रद्द करें' : 'Cancel'}
        </button>
      </div>
    `;
    document.body.appendChild(overlay);

    let widgetId = null;
    let settled = false;
    const cleanup = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      try {
        if (widgetId !== null && window.turnstile) window.turnstile.remove(widgetId);
      } catch (e) {}
      overlay.remove();
      resolve(result);
    };

    const timeoutId = setTimeout(() => cleanup({ ok: false, reason: 'TIMEOUT' }), 30000);
    overlay.querySelector('#samadhan-turnstile-cancel')?.addEventListener('click', () => {
      cleanup({ ok: false, reason: 'CANCELLED' });
    });

    const mountWhenReady = (attemptsLeft) => {
      if (settled) return;
      if (window.turnstile && typeof window.turnstile.render === 'function') {
        try {
          const mountEl = document.getElementById('samadhan-turnstile-mount');
          if (!mountEl) {
            cleanup({ ok: false, reason: 'UNAVAILABLE' });
            return;
          }
          const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          widgetId = window.turnstile.render(mountEl, {
            sitekey: TURNSTILE_SITE_KEY,
            action,
            theme: isDark ? 'dark' : 'light',
            callback: (token) => cleanup({ ok: true, token }),
            'error-callback': () => cleanup({ ok: false, reason: 'WIDGET_ERROR' }),
            'expired-callback': () => cleanup({ ok: false, reason: 'EXPIRED' })
          });
        } catch (err) {
          cleanup({ ok: false, reason: 'RENDER_ERROR' });
        }
        return;
      }
      if (attemptsLeft <= 0) {
        cleanup({ ok: false, reason: 'SCRIPT_BLOCKED' });
        return;
      }
      setTimeout(() => mountWhenReady(attemptsLeft - 1), 150);
    };

    mountWhenReady(40); // Up to 6s wait for async Turnstile script
  });
}

// Sheet URL getters, parseCSV, parseFlexibleDate, and parseGrievanceRow live in ./shared.js.

// ============================================================================
// 2.5 STATE REPOSITORY (DYNAMIC & LIVE SYNCHRONIZED — ZERO FAKE DATA)
// ============================================================================

class GrievanceRepository {
  constructor() {
    this.storageKey = 'samadhan_grievances_v3';
    this.lastSyncTimestamp = 0;
    this.init();
  }

  init() {
    // Purge legacy test caches if present from earlier iterations
    localStorage.removeItem('samadhan_grievances_v1');
    localStorage.removeItem('samadhan_grievances_v2');
    
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify([]));
    }
    this.enforceDataRetentionPolicy();
  }

  /**
   * DPDP Act 2023 Sec 8(7) Retention Enforcement:
   * Automatically scrub personal identifiers and complaint testimonies 30 days post resolution/withdrawal.
   */
  enforceDataRetentionPolicy(nowMs = Date.now()) {
    const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
    const list = this.getAll();
    let changed = false;
    const scrubbed = list.map(g => {
      if ((g.status === 'RESOLVED' || g.status === 'WITHDRAWN_BY_STUDENT') && !g.dpdpPurged) {
        const closedRef = g.closedAt || g.timeline?.[g.timeline.length - 1]?.timestamp || g.submittedAt;
        const closedMs = closedRef ? new Date(closedRef).getTime() : 0;
        if (closedMs > 0 && (nowMs - closedMs) >= THIRTY_DAYS_MS) {
          changed = true;
          return {
            ...g,
            studentName: '[PURGED_AFTER_30D_RETENTION]',
            studentEmail: null,
            studentPhone: null,
            description: '[PURGED_UNDER_DPDP_RETENTION_POLICY]',
            dpdpPurged: true,
            dpdpPurgedAt: new Date(nowMs).toISOString()
          };
        }
      }
      return g;
    });
    if (changed) {
      this.saveAll(scrubbed);
    }
    return changed;
  }

  getAll() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    } catch {
      return [];
    }
  }

  saveAll(list) {
    localStorage.setItem(this.storageKey, JSON.stringify(list));
  }

  getByToken(token) {
    const list = this.getAll();
    const clean = (token || '').trim().toUpperCase();
    return list.find(g => (g.trackToken && g.trackToken.toUpperCase() === clean) || (g.ticketId && g.ticketId.toUpperCase() === clean));
  }

  add(grievance) {
    const list = this.getAll();
    list.unshift(grievance);
    this.saveAll(list);
    return grievance;
  }

  update(ticketId, updater) {
    const list = this.getAll();
    const index = list.findIndex(g => g.ticketId === ticketId || g.trackToken === ticketId);
    if (index !== -1) {
      list[index] = updater(list[index]);
      this.saveAll(list);
      return list[index];
    }
    return null;
  }

  /**
   * Synchronize all grievances live from the public immutable Google Sheet ledger
   */
  async syncFromGoogleSheet() {
    if (typeof fetch === 'undefined') return this.getAll();
    try {
      const csvUrl = `${getGoogleSheetCsvUrl()}&t=${Date.now()}`;
      const res = await fetch(csvUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const text = await res.text();
      const rows = parseCSV(text);
      if (!rows || rows.length <= 1) return this.getAll();

      const remoteGrievances = [];
      for (let i = 1; i < rows.length; i++) {
        const parsed = parseGrievanceRow(rows[i]);
        if (parsed) remoteGrievances.push(parsed);
      }

      if (remoteGrievances.length === 0) return this.getAll();

      const local = this.getAll();
      const localMap = new Map();
      local.forEach(g => {
        if (g.trackToken) localMap.set(g.trackToken.toUpperCase(), g);
        if (g.ticketId) localMap.set(g.ticketId.toUpperCase(), g);
      });

      const merged = [];
      for (const remote of remoteGrievances) {
        const existing = localMap.get(remote.trackToken.toUpperCase()) || (remote.ticketId && localMap.get(remote.ticketId.toUpperCase()));
        if (existing) {
          merged.push({
            ...remote,
            ...existing,
            status: existing.status || remote.status,
            timeline: (existing.timeline && existing.timeline.length > (remote.timeline ? remote.timeline.length : 1))
              ? existing.timeline
              : (remote.timeline || existing.timeline)
          });
          localMap.delete(remote.trackToken.toUpperCase());
          if (existing.ticketId) localMap.delete(existing.ticketId.toUpperCase());
        } else {
          merged.push(remote);
        }
      }

      for (const remaining of localMap.values()) {
        if (!merged.find(m => m.trackToken === remaining.trackToken || m.ticketId === remaining.ticketId)) {
          merged.push(remaining);
        }
      }

      this.saveAll(merged);
      this.lastSyncTimestamp = Date.now();
      return merged;
    } catch (err) {
      console.warn("Could not sync from Google Sheet:", err);
      return this.getAll();
    }
  }
}

const repo = new GrievanceRepository();

// ============================================================================
// 3. CRYPTOGRAPHIC HELPERS & TOKEN GENERATORS
// ============================================================================

const TOKEN_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

function cryptoRandomString(length = 6) {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error('Cryptographic RNG (WebCrypto getRandomValues) unavailable; cannot issue tracking token.');
  }
  const bytes = new Uint8Array(length);
  globalThis.crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += TOKEN_ALPHABET[bytes[i] % TOKEN_ALPHABET.length];
  }
  return out;
}

async function computeSha256Hex(text) {
  if (!globalThis.crypto?.subtle) {
    throw new Error('WebCrypto SubtleCrypto unavailable; cannot hash tracking credential.');
  }
  const encoded = new TextEncoder().encode(String(text));
  const buf = await globalThis.crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function generateTrackingSecretHex() {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error('WebCrypto getRandomValues unavailable.');
  }
  const arr = new Uint8Array(32);
  globalThis.crypto.getRandomValues(arr);
  return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
}

function generateTrackToken(category) {
  const year = '2026';
  const prefixMap = {
    ACADEMIC: 'ACAD',
    HOSTEL: 'HOSTEL',
    INFRASTRUCTURE: 'INFRA',
    HARASSMENT_RAGGING: 'SAFE',
    LIBRARY: 'LIB',
    TRANSIT_SECURITY: 'TRANSIT',
    FINANCIAL: 'FIN',
    OTHER: 'GEN'
  };
  const catCode = prefixMap[category] || 'GEN';
  const randSuffix = cryptoRandomString(6);
  return `UDSC-${year}-${catCode}-${randSuffix}`;
}

// ============================================================================
// CONCEPT 4 BRAND ASSET: THE OPEN LEDGER / TRUST CUBE (सुरक्षित मंजूषा)
// Vector representation of secure zero-knowledge vault storage, open ledger
// verification folios, and continuous status tracking telemetry.
// ============================================================================

function getTrustCubeSvg(className = "w-full h-full") {
  return `<svg class="${className}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="SEWA SAMADHAN Portal Open Ledger Trust Cube Logo">
    <defs>
      <linearGradient id="tcTop" x1="14" y1="16" x2="86" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#D1FAE5"/>
        <stop offset="50%" stop-color="#6EE7B7"/>
        <stop offset="100%" stop-color="#10B981"/>
      </linearGradient>
      <linearGradient id="tcLeft" x1="14" y1="34" x2="50" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#059669"/>
        <stop offset="100%" stop-color="#064E3B"/>
      </linearGradient>
      <linearGradient id="tcRight" x1="50" y1="52" x2="86" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#14B8A6"/>
        <stop offset="100%" stop-color="#0F766E"/>
      </linearGradient>
    </defs>
    <!-- Base Isometric Vault: Left Face (Secure Storage Vault) -->
    <path d="M 14 36 L 50 54 L 50 88 L 14 70 Z" fill="url(#tcLeft)" stroke="#022C22" stroke-width="1.75" stroke-linejoin="round"/>
    <!-- Right Face (Transparent Milestone Ledger) -->
    <path d="M 50 54 L 86 36 L 86 70 L 50 88 Z" fill="url(#tcRight)" stroke="#022C22" stroke-width="1.75" stroke-linejoin="round"/>
    <!-- Top Face (Open Verifiable Ledger Surface) -->
    <path d="M 50 18 L 86 36 L 50 54 L 14 36 Z" fill="url(#tcTop)" stroke="#065F46" stroke-width="1.75" stroke-linejoin="round"/>

    <!-- Left Face: Encrypted Grievance Strata Lines -->
    <path d="M 22 49 L 42 59" stroke="#ECFDF5" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
    <path d="M 22 59 L 42 69" stroke="#ECFDF5" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
    <path d="M 22 69 L 42 79" stroke="#ECFDF5" stroke-width="2" stroke-linecap="round" opacity="0.65"/>

    <!-- Right Face: Milestone Status Checkpoints -->
    <circle cx="68" cy="53" r="2.2" fill="#CCFBF1"/>
    <circle cx="68" cy="63" r="2.2" fill="#CCFBF1"/>
    <circle cx="68" cy="73" r="2.2" fill="#CCFBF1"/>
    <path d="M 58 58 L 78 48" stroke="#CCFBF1" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
    <path d="M 58 68 L 78 58" stroke="#CCFBF1" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
    <path d="M 58 78 L 78 68" stroke="#CCFBF1" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>

    <!-- Top Face: Open Ledger Spine & Folio Register Lines -->
    <path d="M 50 24 L 50 48" stroke="#064E3B" stroke-width="2" stroke-linecap="round"/>
    <path d="M 30 33 L 44 40" stroke="#064E3B" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
    <path d="M 56 40 L 70 33" stroke="#064E3B" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>

    <!-- Central Verifiable Telemetry Core (Analogous Teal/Mint Pulse) -->
    <circle cx="50" cy="54" r="7" fill="#041D15" stroke="#2DD4BF" stroke-width="2"/>
    <circle cx="50" cy="54" r="3.5" fill="#5EEAD4"/>

    <!-- Upward Advocacy Ray / Escalation Pillar -->
    <path d="M 50 47 L 50 10" stroke="#2DD4BF" stroke-width="2.5" stroke-linecap="round"/>
    <polygon points="50,5 45,13 55,13" fill="#5EEAD4"/>
  </svg>`;
}

// ============================================================================
// 3.4 DEDICATED FIREBASE CLOUD CONFIGURATION (ISOLATED PROJECT: udsc-samadhan-2026)
// ============================================================================

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyADjPR2IKldTKQzsRoLrqU4l1iEXK0AlhU",
  authDomain: "udsc-samadhan-2026.firebaseapp.com",
  projectId: "udsc-samadhan-2026",
  storageBucket: "udsc-samadhan-2026.firebasestorage.app",
  messagingSenderId: "1037987037432",
  appId: "1:1037987037432:web:48b7f569b62832168efb0d",
  measurementId: "G-LLHM6R14LW"
};

// ============================================================================
// 3.5 PUBLIC TRANSPARENCY LEDGER DISPATCH ENGINE
// ============================================================================

/**
 * Dispatches a masked, DPDP-compliant metadata payload for a grievance.
 * IMPORTANT: Never sends studentName, studentEmail, studentPhone, raw title,
 * or raw testimony to the world-readable Google Sheet. Direct browser writes
 * to Apps Script are disabled when EDGE_GATEWAY_URL is active.
 * @param {object} g Canonical grievance object
 * @returns {Promise<object>} Masked public payload prepared for ledger sync
 */
async function syncGrievanceToGoogleSheet(g) {
  const isAnon = Boolean(g.isAnonymous);
  const nowIST = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const slaDeadlineIST = g.slaDeadline ? new Date(g.slaDeadline).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : '';

  // Strict DPDP Act 2023 Public Transparency Ledger Boundary:
  // Because the public Google Sheet is world-readable in View-Only mode, personal identifiers
  // (studentName/Email/Phone), raw student titles, and detailed testimonies MUST NEVER enter the public ledger.
  const safeCatLabel = sanitizeSpreadsheetCell(String(g.category || 'OTHER').trim().toUpperCase());
  const safePublicTitle = safeCatLabel === 'HARASSMENT_RAGGING'
    ? 'Confidential Safety / POSH Matter (Details Shielded)'
    : `Public Grievance — ${safeCatLabel} (Details Shielded)`;

  const payload = {
    timestamp: sanitizeSpreadsheetCell(nowIST),
    trackToken: sanitizeSpreadsheetCell(g.trackToken),
    category: sanitizeSpreadsheetCell(g.category),
    department: sanitizeSpreadsheetCell(g.department),
    title: safePublicTitle,
    description: '[CONFIDENTIAL_TESTIMONY_WITHHELD_PUBLICLY]',
    severity: sanitizeSpreadsheetCell(g.severity),
    status: sanitizeSpreadsheetCell(g.status || 'SUBMITTED'),
    privacyMode: isAnon ? 'ANONYMOUS (WHISTLEBLOWER SHIELDED)' : 'IDENTIFIED (PRIVATE CONF. SHIELDED)',
    studentName: isAnon ? 'ANONYMOUS (WHISTLEBLOWER SHIELDED)' : '[PROTECTED_BY_DPDP_PRIVACY_BOUNDARY]',
    studentEmail: '[REDACTED_PUBLIC_LEDGER]',
    studentPhone: '[REDACTED_PUBLIC_LEDGER]',
    dpdpConsent: 'AFFIRMATIVE (SEC 6 COMPLIANT)',
    slaDeadline: sanitizeSpreadsheetCell(slaDeadlineIST)
  };

  // 1. Maintain local immutable transparency ledger mirror
  try {
    const ledger = JSON.parse(localStorage.getItem('samadhan_public_transparency_ledger') || '[]');
    ledger.unshift(payload);
    localStorage.setItem('samadhan_public_transparency_ledger', JSON.stringify(ledger));
  } catch (e) {
    console.warn("Transparency ledger mirror error:", e);
  }

  // 2. Direct browser dispatch to Google Sheet webhook is disabled when Edge Gateway is active
  let dispatchPromise = Promise.resolve({ dispatched: false });
  if (!EDGE_GATEWAY_URL) {
    const webhookUrl = getGoogleSheetWebhookUrl();
    if (webhookUrl && typeof fetch !== 'undefined') {
      try {
        dispatchPromise = fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })
          .then(() => ({ dispatched: true }))
          .catch(err => {
            console.warn("Google Sheet sync dispatch error:", err);
            return { dispatched: false };
          });
      } catch (err) {
        console.warn("Google Sheet sync warning:", err);
      }
    }
  }

  Object.defineProperty(payload, '_dispatchPromise', {
    value: dispatchPromise,
    enumerable: false,
    configurable: true
  });
  return payload;
}

/**
 * Private Admin Context Vault (Firestore REST — Zero User PII Stored)
 * Sends query subject + narrative strictly to authenticated Union Executives so
 * confidential / POSH matters are never blind in /admin while public Sheets stay masked.
 */
function syncAdminContextVault(g) {
  if (typeof fetch === 'undefined' || !FIREBASE_CONFIG?.projectId || !FIREBASE_CONFIG?.apiKey) {
    return Promise.resolve({ vaulted: false });
  }
  try {
    const endpoint = `https://firestore.googleapis.com/v1/projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents/grievances?documentId=${encodeURIComponent(g.trackToken)}&key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
    const safeTitle = String(g.title || 'Student Grievance').trim().slice(0, 250);
    const safeDesc = String(g.description || '').trim().slice(0, 4000);
    const safeDept = String(g.department || 'South Campus').trim().slice(0, 150);
    const consentIso = g.dpdpConsentTimestamp || new Date().toISOString();

    const body = {
      fields: {
        trackToken: { stringValue: String(g.trackToken) },
        category: { stringValue: String(g.category || 'OTHER') },
        department: { stringValue: safeDept },
        status: { stringValue: 'SUBMITTED' },
        severity: { stringValue: String(g.severity || 'MEDIUM') },
        title: { stringValue: safeTitle },
        description: { stringValue: safeDesc },
        isAnonymous: { booleanValue: Boolean(g.isAnonymous) },
        studentName: { nullValue: null },
        studentEmail: { nullValue: null },
        studentPhone: { nullValue: null },
        dpdpConsent: { booleanValue: true },
        dpdpConsentTimestamp: { timestampValue: consentIso }
      }
    };

    return fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
      .then(res => ({ vaulted: Boolean(res && res.ok) }))
      .catch(err => {
        console.warn('Admin context vault dispatch warning:', err);
        return { vaulted: false };
      });
  } catch (err) {
    console.warn('Admin context vault error:', err);
    return Promise.resolve({ vaulted: false });
  }
}

function renderTransparencyLedgerBanner() {
  const isHindi = state.language === 'hi';
  return `
    <div class="civic-card p-4 sm:p-5 border border-emerald-600/25 dark:border-emerald-500/30 bg-emerald-500/5 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div class="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
        <div class="w-10 h-10 rounded-lg bg-emerald-700 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
          ${iconSvg('table', 'w-5 h-5')}
        </div>
        <div class="min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <h2 class="font-bold text-sm text-slate-900 dark:text-white">
              ${isHindi ? 'सार्वजनिक पारदर्शिता लेज़र (लाइव गूगल शीट)' : 'Public Transparency Ledger (Google Sheet)'}
            </h2>
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-600/30 inline-flex items-center gap-1">
              ${iconSvg('lock', 'w-3 h-3')}
              <span>${isHindi ? 'केवल पठन • रीड-ओनली' : 'READ-ONLY LEDGER'}</span>
            </span>
          </div>
          <p class="text-xs text-slate-700 dark:text-zinc-300 mt-1 max-w-xl leading-relaxed">
            ${isHindi 
              ? 'सभी पंजीकृत शिकायतों, विभागों और निस्तारण स्थिति का सार्वजनिक रिकॉर्ड। गुमनाम शिकायतों में छात्र की पहचान पूर्णतः गोपनीय रहती है।'
              : 'View-only public spreadsheet recording registered grievances, departments, and status updates. Anonymous identities remain redacted.'}
          </p>
        </div>
      </div>
      <div class="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0">
        <button 
          type="button"
          onclick="handleManualPortalSync(event)" 
          class="btn btn-secondary btn-sm text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
          title="Refresh data from the live Google Sheet"
        >
          ${iconSvg('refresh', 'w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400')}
          <span>${isHindi ? 'सिंक करें' : 'Refresh Data'}</span>
        </button>
        <a 
          href="${getGoogleSheetViewUrl()}" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="btn btn-primary btn-sm text-xs inline-flex items-center gap-1.5 whitespace-nowrap"
        >
          <span>${isHindi ? 'गूगल शीट खोलें' : 'View Sheet'}</span>
          ${iconSvg('external', 'w-3.5 h-3.5')}
        </a>
      </div>
    </div>
  `;
}

