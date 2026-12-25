/**
 * SEWA SAMADHAN Portal — Shared Core Utilities & Public Ledger Config
 * Single source of truth loaded by BOTH index.html (student portal) and
 * admin.html (executive cockpit) via plain <script src="./shared.js"> tag.
 *
 * Keeping these helpers here eliminates duplication across app.js & admin.js
 * without introducing a build step or breaking inline HTML handlers.
 *
 * Contents:
 *   1. escapeHtml()                  — XSS sanitizer for dynamic DOM rendering
 *   2. Public Sheet config & URLs    — DEFAULT_GOOGLE_SHEET_* + getters
 *   3. parseCSV()                    — RFC 4180 zero-dependency CSV parser
 *   4. parseFlexibleDate()           — ISO / Indian locale / Sheet date parser
 *   5. parseGrievanceRow()           — Canonical Public Sheet row mapper
 */

// ============================================================================
// 1. SECURITY SANITIZERS
// ============================================================================

/**
 * High-Security HTML Escaper to prevent Stored XSS from student testimonies or admin logs.
 * @param {*} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ============================================================================
// 2. PUBLIC TRANSPARENCY LEDGER CONFIG & URL HELPERS
// ============================================================================

const DEFAULT_GOOGLE_SHEET_VIEW_URL = "https://docs.google.com/spreadsheets/d/1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM/preview";
const DEFAULT_GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyxp-qFbX3cQO1mZDV2FfboqIC69T2Mks_83gsOZw-6d_EJWPQ5fuadqkNaEOzTw-NP/exec";

// Legacy retired Apps Script deployment IDs — auto-fallback to current webhook URL
const RETIRED_WEBHOOK_IDS = [
  'AKfycbwwOdeufbJ6PsU476UdD0gDOwgeShd3ihRSSNXmjgmVBdAUvaSjs8J4pKyKCF5Uej1A',
  'AKfycbxzcoFR_qL_20OKO4G408nlmEVsgnTRFZhQqr1shBXxqPlIoO3EbUoAEEa2e9TRX5Fr',
  'AKfycbzhLJz6scXCQSSDGzx6zBY2O530zfZboxzX1kVxXLBFbbSQxI1MeMWtiYZg6qn8LSNv'
];

/**
 * Returns the configured read-only Google Sheet preview URL.
 * @returns {string}
 */
function getGoogleSheetViewUrl() {
  return localStorage.getItem('samadhan_google_sheet_view_url') || DEFAULT_GOOGLE_SHEET_VIEW_URL;
}

/**
 * Returns the active Google Apps Script webhook URL, ignoring retired deployments.
 * @returns {string}
 */
function getGoogleSheetWebhookUrl() {
  const saved = localStorage.getItem('samadhan_google_sheet_webhook_url');
  if (!saved || RETIRED_WEBHOOK_IDS.some(id => saved.includes(id))) {
    return DEFAULT_GOOGLE_SHEET_WEBHOOK_URL;
  }
  return saved;
}

/**
 * Derives the public CSV export URL for the active Google Sheet.
 * Always includes &headers=1 so early rows are never swallowed into the header row.
 * @returns {string}
 */
function getGoogleSheetCsvUrl() {
  const viewUrl = getGoogleSheetViewUrl();
  const match = viewUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
  const sheetId = match ? match[1] : "1bNGdmCG4k3tGBnZ4f5CmW_6V45KWI_XNVMNct_B22jM";
  return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&headers=1`;
}

// ============================================================================
// 3. CSV & DATE PARSING
// ============================================================================

/**
 * RFC 4180-compliant zero-dependency CSV Parser.
 * Correctly parses multi-line cells, embedded commas, and escaped quotes.
 * @param {string} str
 * @returns {string[][]}
 */
function parseCSV(str) {
  if (!str) return [];
  const rows = [];
  let currentRow = [];
  let currentVal = '';
  let insideQuotes = false;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const nextChar = str[i + 1];
    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        currentVal += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === ',' && !insideQuotes) {
      currentRow.push(currentVal.trim());
      currentVal = '';
    } else if ((char === '\r' || char === '\n') && !insideQuotes) {
      if (char === '\r' && nextChar === '\n') {
        i++;
      }
      currentRow.push(currentVal.trim());
      if (currentRow.length > 1 || (currentRow.length === 1 && currentRow[0] !== '')) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentVal = '';
    } else {
      currentVal += char;
    }
  }
  if (currentVal || currentRow.length > 0) {
    currentRow.push(currentVal.trim());
    if (currentRow.length > 1 || (currentRow.length === 1 && currentRow[0] !== '')) {
      rows.push(currentRow);
    }
  }
  return rows;
}

/**
 * Robust parsing for timestamps produced by Google Sheets, Indian locale strings, or ISO formats.
 * @param {string} str
 * @returns {Date}
 */
function parseFlexibleDate(str) {
  if (!str) return new Date();
  const direct = new Date(str);
  if (!isNaN(direct.getTime())) return direct;
  const m = str.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})(?:,\s*(\d{1,2}):(\d{1,2}):(\d{1,2})\s*(AM|PM)?)?/i);
  if (m) {
    let day = parseInt(m[1], 10);
    let month = parseInt(m[2], 10) - 1;
    let year = parseInt(m[3], 10);
    let hours = m[4] ? parseInt(m[4], 10) : 0;
    let minutes = m[5] ? parseInt(m[5], 10) : 0;
    let seconds = m[6] ? parseInt(m[6], 10) : 0;
    let ampm = m[7] ? m[7].toUpperCase() : null;
    if (ampm === 'PM' && hours < 12) hours += 12;
    if (ampm === 'AM' && hours === 12) hours = 0;
    return new Date(Date.UTC(year, month, day, hours, minutes, seconds));
  }
  return new Date();
}

// ============================================================================
// 4. CANONICAL PUBLIC SHEET ROW MAPPER
// ============================================================================

/**
 * Parse an immutable Google Spreadsheet row into a canonical grievance object.
 * Column order mirrors google-sheets-sync.gs (must stay in sync on schema edits).
 * @param {string[]} row
 * @returns {object|null}
 */
function parseGrievanceRow(row) {
  if (!row || row.length < 5) return null;
  const token = (row[1] || '').trim().toUpperCase();
  if (!token || token.includes('TRACKING') || !token.startsWith('UDSC-')) {
    return null;
  }

  const rawCat = (row[2] || '').trim().toUpperCase();
  let category = 'OTHER';
  if (rawCat.includes('HOSTEL')) category = 'HOSTEL';
  else if (rawCat.includes('INFRA')) category = 'INFRASTRUCTURE';
  else if (rawCat.includes('ACAD')) category = 'ACADEMIC';
  else if (rawCat.includes('FIN')) category = 'FINANCIAL';
  else if (rawCat.includes('LIB')) category = 'LIBRARY';
  else if (rawCat.includes('HARASS') || rawCat.includes('RAG') || rawCat.includes('SAFE')) category = 'HARASSMENT_RAGGING';
  else if (rawCat.includes('TRANSIT') || rawCat.includes('GATE') || rawCat.includes('SEC')) category = 'TRANSIT_SECURITY';
  else if (rawCat.includes('GEN') || rawCat.includes('OTHER')) category = 'OTHER';

  const dept = (row[3] || 'South Campus').trim();
  const title = (row[4] || 'Student Grievance').trim();
  const desc = (row[5] || '').trim();

  const rawSev = (row[6] || '').trim().toUpperCase();
  let severity = 'MEDIUM';
  if (rawSev.includes('CRIT')) severity = 'CRITICAL';
  else if (rawSev.includes('HIGH')) severity = 'HIGH';
  else if (rawSev.includes('LOW')) severity = 'LOW';

  const rawStatus = (row[7] || '').trim().toUpperCase();
  let status = 'SUBMITTED';
  if (['SUBMITTED', 'TRIAGED', 'INVESTIGATING', 'ACTION_PROPOSED', 'RESOLVED', 'WITHDRAWN_BY_STUDENT'].includes(rawStatus)) {
    status = rawStatus;
  }

  const isAnon = (row[8] || '').toUpperCase().includes('ANON') || (row[9] || '').toUpperCase().includes('ANON');
  const rawName = (row[9] || '').trim();
  const isRedactedPublic = !rawName || rawName.includes('PROTECTED_BY_DPDP') || rawName.includes('REDACTED');
  const complainant = (isAnon || isRedactedPublic) ? null : rawName;
  const rawEmail = (row[10] || '').trim();
  const email = (isAnon || rawEmail.includes('REDACTED')) ? null : rawEmail;
  const rawPhone = (row[11] || '').trim();
  const phone = (isAnon || rawPhone.includes('REDACTED')) ? null : rawPhone;

  const submittedAtDate = parseFlexibleDate(row[0]);
  const submittedAt = submittedAtDate.toISOString();

  let slaDeadline = '';
  if (row[13] && row[13].trim()) {
    slaDeadline = parseFlexibleDate(row[13].trim()).toISOString();
  } else {
    const hours = severity === 'CRITICAL' ? 24 : (severity === 'HIGH' ? 72 : 168);
    slaDeadline = new Date(submittedAtDate.getTime() + (hours * 3600000)).toISOString();
  }

  const ticketId = 'TKT-' + token.replace(/^UDSC-2026-/, '');

  const timeline = [
    {
      stage: 'SUBMITTED',
      timestamp: submittedAt,
      note: 'Grievance lodged and cryptographically recorded on Public Transparency Ledger.'
    }
  ];
  if (status === 'TRIAGED' || status === 'INVESTIGATING' || status === 'ACTION_PROPOSED' || status === 'RESOLVED') {
    timeline.push({
      stage: 'TRIAGED',
      timestamp: submittedAt,
      note: 'Assigned to UDSC Union Redressal Desk for preliminary investigation.'
    });
  }
  if (status === 'INVESTIGATING' || status === 'ACTION_PROPOSED' || status === 'RESOLVED') {
    timeline.push({
      stage: 'INVESTIGATING',
      timestamp: submittedAt,
      note: 'Actively under formal enquiry with designated university department officials.'
    });
  }
  if (status === 'ACTION_PROPOSED' || status === 'RESOLVED') {
    timeline.push({
      stage: 'ACTION_PROPOSED',
      timestamp: submittedAt,
      note: 'Administrative resolution plan drafted and submitted to UDSC Provost / Dean.'
    });
  }
  if (status === 'RESOLVED') {
    timeline.push({
      stage: 'RESOLVED',
      timestamp: submittedAt,
      note: 'Grievance satisfactorily resolved and officially closed by Union Executive.'
    });
  }

  // Parse optional Column 15 (Official Union Action Notes) published from Admin Cockpit
  const rawActionNotes = (row[14] || '').trim();
  if (rawActionNotes) {
    rawActionNotes.split(/\r?\n/).filter(Boolean).forEach(line => {
      timeline.push({
        stage: status,
        timestamp: submittedAt,
        note: line.trim()
      });
    });
  }

  return {
    ticketId,
    trackToken: token,
    category,
    department: dept,
    title,
    description: desc,
    severity,
    status,
    isAnonymous: isAnon,
    studentName: complainant,
    studentEmail: email,
    studentPhone: phone,
    submittedAt,
    slaDeadline,
    assignedOfficer: 'UDSC Students\' Union Redressal Desk',
    dpdpConsent: true,
    dpdpConsentTimestamp: submittedAt,
    timeline,
    communicationThread: []
  };
}

// ============================================================================
// 5. MOBILE BACK-BUTTON / OVERLAY HISTORY HELPERS
// ============================================================================

const _overlayHistoryStack = [];
let _suppressOverlayPop = false;

/**
 * Push a history entry when opening a modal or drawer so Android/iOS Back
 * closes the overlay instead of exiting the portal or losing form progress.
 * @param {string} overlayName
 */
function pushOverlayHistory(overlayName) {
  if (typeof window === 'undefined' || !window.history || !window.history.pushState) return;
  if (_overlayHistoryStack[_overlayHistoryStack.length - 1] === overlayName) return;
  _overlayHistoryStack.push(overlayName);
  const current = (window.history.state && typeof window.history.state === 'object') ? window.history.state : {};
  window.history.pushState({ ...current, overlay: overlayName }, '', window.location.hash || '#');
}

/**
 * Swap the active overlay history entry in place when transitioning directly
 * from one modal/drawer to another (avoids async history.back() races).
 * @param {string} fromOverlay
 * @param {string} toOverlay
 */
function replaceOverlayHistory(fromOverlay, toOverlay) {
  const idx = _overlayHistoryStack.lastIndexOf(fromOverlay);
  if (idx !== -1) _overlayHistoryStack.splice(idx, 1);
  if (typeof window === 'undefined' || !window.history || !window.history.replaceState) return;
  if (_overlayHistoryStack[_overlayHistoryStack.length - 1] !== toOverlay) {
    _overlayHistoryStack.push(toOverlay);
  }
  const current = (window.history.state && typeof window.history.state === 'object') ? window.history.state : {};
  window.history.replaceState({ ...current, overlay: toOverlay }, '', window.location.hash || '#');
}

/**
 * Clear an overlay's history entry on close. When closed via UI (× / backdrop / Esc),
 * steps back synchronously so no stale entry lingers in the browser history stack.
 * @param {string} overlayName
 * @param {boolean} [fromPopState=false]
 */
function clearOverlayHistory(overlayName, fromPopState = false) {
  const idx = _overlayHistoryStack.lastIndexOf(overlayName);
  if (idx !== -1) _overlayHistoryStack.splice(idx, 1);
  if (
    !fromPopState &&
    typeof window !== 'undefined' &&
    window.history &&
    window.history.state &&
    window.history.state.overlay === overlayName
  ) {
    _suppressOverlayPop = true;
    window.history.back();
  }
}

/**
 * Returns true (and resets the flag) when the current popstate event was
 * triggered internally by clearOverlayHistory() rather than the user's Back button.
 * @returns {boolean}
 */
function consumeSuppressedOverlayPop() {
  if (_suppressOverlayPop) {
    _suppressOverlayPop = false;
    return true;
  }
  return false;
}
