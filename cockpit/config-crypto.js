// SEWA SAMADHAN — Brand SVG, Executive Registry, Sheet Config & Crypto (load order 1/5)
/**
 * SEWA SAMADHAN Portal — Union Executive Gatekeeper & Administration Cockpit
 * Project S.E.W.A | UDSC Students' Union, University of Delhi
 * 
 * Strict Security Architecture:
 * - Real Google Identity Authentication via Firebase Auth SDK
 * - Cryptographic Master Passcode Gatekeeper (Salted SHA-256 Verification via Web Crypto API)
 * - Anti-Brute-Force Rate Limiting (Lockout after 3 failed attempts)
 * - Time-Bounded Cryptographic Session Management (1-Hour Inactivity Expiration)
 * - Strict Email Whitelist (RBAC) Gatekeeper (Default: kartikeyatiwari03@gmail.com)
 * - DPDP Act 2023 Statutory Whistleblower Protection & Data Minimization
 * - Dual-Custody Cryptographic Handover & Succession Protocol
 */

// ============================================================================
// 1. BRAND ASSETS, SECURITY UTILITIES & CONCEPT 4 TRUST CUBE VECTOR
// ============================================================================

// Shared helpers (escapeHtml, DEFAULT_GOOGLE_SHEET_*_URL, getGoogleSheet*Url,
// parseCSV, parseFlexibleDate, parseGrievanceRow) are loaded from ./shared.js.

function getTrustCubeSvg(className = "w-full h-full") {
  return `
    <svg class="${className}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 36L50 54L50 88L14 70Z" fill="#059669" stroke="#022C22" stroke-width="2"/>
      <path d="M50 54L86 36L86 70L50 88Z" fill="#14B8A6" stroke="#022C22" stroke-width="2"/>
      <path d="M50 18L86 36L50 54L14 36Z" fill="#A7F3D0" stroke="#065F46" stroke-width="2"/>
      <path d="M22 50L42 60M22 60L42 70M22 70L42 80" stroke="#ECFDF5" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M50 24L50 48M30 33L44 40M56 40L70 33" stroke="#064E3B" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="54" r="6" fill="#041D15" stroke="#2DD4BF" stroke-width="2"/>
      <circle cx="50" cy="54" r="3" fill="#5EEAD4"/>
      <path d="M50 48L50 10" stroke="#2DD4BF" stroke-width="3" stroke-linecap="round"/>
      <polygon points="50,5 45,13 55,13" fill="#5EEAD4"/>
    </svg>
  `;
}

// ============================================================================
// 2. CONSTANTS, EXECUTIVE REGISTRY, CATEGORIES & LIFECYCLE STAGES
// ============================================================================

const PRIMARY_ARCHITECT_EMAIL = 'kartikeyatiwari03@gmail.com';
const PRESIDENT_EMAIL = 'rawalsingh9800@gmail.com';

const CORE_EXECUTIVE_REGISTRY = Object.freeze({
  'kartikeyatiwari03@gmail.com': {
    email: 'kartikeyatiwari03@gmail.com',
    name: 'Kartikey Tiwari',
    designation: "Vice-President, South Delhi Campus Students' Union 2026/27 & Lead System Architect",
    badgeLabel: 'Vice-President • Lead System Architect',
    roleTier: 'ARCHITECT',
    isProtectedRoot: true
  },
  'rawalsingh9800@gmail.com': {
    email: 'rawalsingh9800@gmail.com',
    name: 'Rawal Singh',
    designation: "President, South Delhi Campus Students' Union 2026/27",
    badgeLabel: 'President • Students\' Union',
    roleTier: 'EXECUTIVE',
    isProtectedRoot: false
  }
});

const CATEGORIES = {
  ACADEMIC: { id: 'ACADEMIC', icon: '🎓', label: 'Academic & Examinations' },
  HOSTEL: { id: 'HOSTEL', icon: '🏢', label: 'Hostel & Residential Life' },
  INFRASTRUCTURE: { id: 'INFRASTRUCTURE', icon: '⚡', label: 'Campus Infrastructure & Wi-Fi' },
  HARASSMENT_RAGGING: { id: 'HARASSMENT_RAGGING', icon: '🛡️', label: 'Anti-Ragging, POSH & Safety' },
  SAFETY_POSH: { id: 'SAFETY_POSH', icon: '🛡️', label: 'Anti-Ragging, POSH & Safety' },
  LIBRARY: { id: 'LIBRARY', icon: '📚', label: 'South Campus Central Library' },
  TRANSIT_SECURITY: { id: 'TRANSIT_SECURITY', icon: '🚌', label: 'Transit, Gates & Security' },
  FINANCIAL: { id: 'FINANCIAL', icon: '💳', label: 'Fellowships, Fees & Accounts' },
  OTHER: { id: 'OTHER', icon: '📋', label: 'General / Other Grievances' }
};

const LIFECYCLE_STAGES = [
  { key: 'SUBMITTED', label: 'Submitted & Registered', color: 'submitted' },
  { key: 'TRIAGED', label: 'Under Union Review', color: 'triaged' },
  { key: 'INVESTIGATING', label: 'Action in Progress', color: 'investigating' },
  { key: 'ACTION_PROPOSED', label: 'Resolution Proposed', color: 'action-proposed' },
  { key: 'RESOLVED', label: 'Resolved & Closed', color: 'resolved' },
  { key: 'WITHDRAWN_BY_STUDENT', label: 'Withdrawn (DPDP Sec 12)', color: 'resolved' }
];

const VALID_TRANSITIONS = {
  SUBMITTED: ['TRIAGED', 'INVESTIGATING', 'ACTION_PROPOSED', 'RESOLVED', 'WITHDRAWN_BY_STUDENT'],
  TRIAGED: ['INVESTIGATING', 'ACTION_PROPOSED', 'RESOLVED', 'WITHDRAWN_BY_STUDENT'],
  INVESTIGATING: ['ACTION_PROPOSED', 'RESOLVED', 'WITHDRAWN_BY_STUDENT'],
  ACTION_PROPOSED: ['RESOLVED', 'INVESTIGATING', 'WITHDRAWN_BY_STUDENT'],
  RESOLVED: ['TRIAGED', 'INVESTIGATING', 'ACTION_PROPOSED'],
  WITHDRAWN_BY_STUDENT: []
};

// Master Passcode Storage Key Prefix (Initialized privately per workstation)
const PASSCODE_HASH_STORAGE_KEY = 'samadhan_master_passcode_hash_v5';

// Dedicated SAMADHAN Firebase Configuration (Isolated Project: udsc-samadhan-2026)
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyADjPR2IKldTKQzsRoLrqU4l1iEXK0AlhU",
  authDomain: "udsc-samadhan-2026.firebaseapp.com",
  projectId: "udsc-samadhan-2026",
  storageBucket: "udsc-samadhan-2026.firebasestorage.app",
  messagingSenderId: "1037987037432",
  appId: "1:1037987037432:web:48b7f569b62832168efb0d",
  measurementId: "G-LLHM6R14LW"
};

let firebaseAuth = null;
function getFirebaseAuth() {
  if (typeof firebase !== 'undefined') {
    if (!firebase.apps.length) {
      try {
        firebase.initializeApp(FIREBASE_CONFIG);
      } catch (e) {
        console.warn("Firebase already initialized or initialization error:", e);
      }
    }
    return firebase.auth();
  }
  return null;
}

// ============================================================================
// 2.5 PUBLIC TRANSPARENCY LEDGER (VIEW-ONLY GOOGLE SPREADSHEET & LIVE SYNC)
// ============================================================================
// DEFAULT_GOOGLE_SHEET_*_URL, getGoogleSheet*Url, parseCSV, parseFlexibleDate,
// and parseGrievanceRow live in ./shared.js.

function setGoogleSheetConfig(viewUrl, webhookUrl) {
  if (viewUrl) localStorage.setItem('samadhan_google_sheet_view_url', viewUrl.trim());
  if (webhookUrl !== undefined) localStorage.setItem('samadhan_google_sheet_webhook_url', webhookUrl.trim());
}

function formatSafeDateTime(val) {
  if (!val) return 'Standard SLA (7 Days)';
  const d = new Date(val);
  if (!isNaN(d.getTime())) return d.toLocaleString('en-IN');
  return val;
}

// ============================================================================
// 3. CRYPTOGRAPHIC & TOKEN HELPERS
// ============================================================================

async function sha256Hex(text) {
  if (!globalThis.crypto?.subtle) {
    throw new Error('WebCrypto SubtleCrypto unavailable; refusing insecure hash fallback.');
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await globalThis.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function hashPasscodePbkdf2(password, existingSaltHex = null) {
  if (!globalThis.crypto?.subtle || !globalThis.crypto?.getRandomValues) {
    throw new Error('WebCrypto PBKDF2 unavailable; cannot configure workstation passkey.');
  }
  let saltBytes;
  if (existingSaltHex) {
    saltBytes = new Uint8Array(existingSaltHex.length / 2);
    for (let i = 0; i < saltBytes.length; i++) {
      saltBytes[i] = parseInt(existingSaltHex.substr(i * 2, 2), 16) || 0;
    }
  } else {
    saltBytes = new Uint8Array(16);
    globalThis.crypto.getRandomValues(saltBytes);
  }
  const saltHex = Array.from(saltBytes).map(b => b.toString(16).padStart(2, '0')).join('');
  const keyMaterial = await globalThis.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(String(password)),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const derived = await globalThis.crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  const derivedHex = Array.from(new Uint8Array(derived)).map(b => b.toString(16).padStart(2, '0')).join('');
  return `v2$${saltHex}$${derivedHex}`;
}

function generateSecureToken(bytes = 16) {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error('Cryptographic RNG (WebCrypto getRandomValues) unavailable; refusing session token.');
  }
  const arr = new Uint8Array(bytes);
  globalThis.crypto.getRandomValues(arr);
  return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

