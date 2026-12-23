/**
 * S.A.M.A.D.H.A.N — Zero-Dependency Cloudflare Worker Edge Gateway (₹0 Free Tier)
 * Verifies Cloudflare Turnstile, validates DPDP Sec. 6/8 invariants, strips IP/UA,
 * writes directly to Firestore `(default)` via cached SA OAuth2 JWT, and forwards
 * redacted metadata to Google Apps Script with a constant-time `gatewaySecret`.
 */

const TOKEN_RE = /^UDSC-2026-[A-Z]{3,12}-(?:\d{3}|[0-9A-Z]{6,10})$/;
const FEEDBACK_ID_RE = /^FB-2026-[0-9A-Z]{4,10}$/;
const VALID_CATEGORIES = new Set([
  'ACADEMIC', 'HOSTEL', 'INFRASTRUCTURE', 'HARASSMENT_RAGGING',
  'LIBRARY', 'TRANSIT_SECURITY', 'FINANCIAL', 'OTHER'
]);
const VALID_SEVERITIES = new Set(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']);
const MAX_GRIEVANCE_BYTES = 8192;
const MAX_FEEDBACK_BYTES = 4096;
const RATE_LIMIT_WINDOW_S = 60;
const RATE_LIMIT_MAX_GRIEVANCE = 10;
const RATE_LIMIT_MAX_FEEDBACK = 8;

// Isolate-scoped OAuth2 token cache (~1 refresh/50min per Worker isolate)
let cachedToken = null;
let cachedTokenExpMs = 0;

function getAllowedOrigins(env) {
  return String(env.ALLOWED_ORIGINS || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
}

function corsHeaders(origin, allowedOrigins) {
  const headers = {
    'Vary': 'Origin',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store'
  };
  if (origin && allowedOrigins.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return headers;
}

function jsonResponse(body, status, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers }
  });
}

async function readJsonLimited(request, maxBytes) {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > maxBytes) {
    return { error: 'PAYLOAD_TOO_LARGE', status: 413 };
  }
  const buf = await request.arrayBuffer();
  if (buf.byteLength === 0) {
    return { error: 'EMPTY_BODY', status: 400 };
  }
  if (buf.byteLength > maxBytes) {
    return { error: 'PAYLOAD_TOO_LARGE', status: 413 };
  }
  try {
    return { data: JSON.parse(new TextDecoder().decode(buf)) };
  } catch {
    return { error: 'INVALID_JSON', status: 400 };
  }
}

async function sha256Hex(input) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// Per-PoP Cache API soft limiter (0 KV writes; complements WAF rule + GAS LockService)
async function checkEdgeRateLimit(ip, bucket, maxPerWindow) {
  try {
    const slot = Math.floor(Date.now() / (RATE_LIMIT_WINDOW_S * 1000));
    const ipHash = (await sha256Hex(`${bucket}:${ip}:${slot}`)).slice(0, 24);
    const cacheKey = new Request(`https://rl.internal/${bucket}/${slot}/${ipHash}`);
    const cache = caches.default;
    const hit = await cache.match(cacheKey);
    const count = hit ? Number(await hit.text()) : 0;
    if (count >= maxPerWindow) return false;
    await cache.put(
      cacheKey,
      new Response(String(count + 1), {
        headers: { 'Cache-Control': `public, max-age=${RATE_LIMIT_WINDOW_S * 2}` }
      })
    );
    return true;
  } catch {
    return true;
  }
}

async function verifyTurnstile(token, remoteIp, expectedAction, env, allowedOrigins) {
  if (!token || typeof token !== 'string' || token.length < 10 || token.length > 4096) {
    return { ok: false, reason: 'MISSING_TURNSTILE_TOKEN' };
  }
  const form = new URLSearchParams();
  form.set('secret', env.TURNSTILE_SECRET_KEY);
  form.set('response', token);
  if (remoteIp) form.set('remoteip', remoteIp);

  const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form
  });
  if (!resp.ok) return { ok: false, reason: 'SITEVERIFY_UNAVAILABLE' };

  const result = await resp.json();
  if (!result.success) return { ok: false, reason: 'TURNSTILE_FAILED' };

  const allowedHosts = new Set(allowedOrigins.map(u => {
    try { return new URL(u).hostname; } catch { return ''; }
  }).filter(Boolean));
  if (result.hostname && !allowedHosts.has(result.hostname)) {
    return { ok: false, reason: 'HOSTNAME_MISMATCH' };
  }
  if (expectedAction && result.action && result.action !== expectedAction) {
    return { ok: false, reason: 'ACTION_MISMATCH' };
  }
  return { ok: true };
}

function base64UrlEncode(input) {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : new Uint8Array(input);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function pemToArrayBuffer(pem) {
  const clean = String(pem || '')
    .replace(/\\n/g, '\n')
    .replace(/-----[^-]+-----/g, '')
    .replace(/\s+/g, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

async function getGoogleAccessToken(env) {
  const nowMs = Date.now();
  if (cachedToken && nowMs < cachedTokenExpMs) return cachedToken;

  const nowSec = Math.floor(nowMs / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64UrlEncode(JSON.stringify({
    iss: env.FIREBASE_SA_CLIENT_EMAIL,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: 'https://oauth2.googleapis.com/token',
    iat: nowSec,
    exp: nowSec + 3600
  }));
  const signingInput = `${header}.${claim}`;

  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemToArrayBuffer(env.FIREBASE_SA_PRIVATE_KEY),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    key,
    new TextEncoder().encode(signingInput)
  );
  const assertion = `${signingInput}.${base64UrlEncode(sig)}`;

  const tokResp = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    })
  });
  if (!tokResp.ok) throw new Error('OAUTH_TOKEN_ERROR');
  const tokJson = await tokResp.json();
  cachedToken = tokJson.access_token;
  cachedTokenExpMs = nowMs + Math.max(60, (Number(tokJson.expires_in) || 3600) - 300) * 1000;
  return cachedToken;
}

async function writeGrievanceToFirestore(doc, env) {
  const accessToken = await getGoogleAccessToken(env);
  const dbId = env.FIRESTORE_DB_ID || '(default)';
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(env.FIRESTORE_PROJECT_ID)}/databases/${encodeURIComponent(dbId)}/documents/grievances?documentId=${encodeURIComponent(doc.trackToken)}`;

  // DPDP Act 2023 Data Minimization & Anonymity Invariant:
  // - Anonymous submissions strictly persist null for all identifiers.
  // - Identified submissions store contact details ONLY in the RBAC-protected
  //   Firestore vault (never forwarded to the public Google Sheet ledger).
  const nullableString = (val) => (val ? { stringValue: val } : { nullValue: null });
  const fields = {
    trackToken: { stringValue: doc.trackToken },
    category: { stringValue: doc.category },
    department: { stringValue: doc.department },
    status: { stringValue: 'SUBMITTED' },
    severity: { stringValue: doc.severity },
    title: { stringValue: doc.title },
    description: { stringValue: doc.description },
    isAnonymous: { booleanValue: doc.isAnonymous },
    studentName: doc.isAnonymous ? { nullValue: null } : nullableString(doc.studentName),
    studentEmail: doc.isAnonymous ? { nullValue: null } : nullableString(doc.studentEmail),
    studentPhone: doc.isAnonymous ? { nullValue: null } : nullableString(doc.studentPhone),
    dpdpConsent: { booleanValue: true },
    dpdpConsentTimestamp: { timestampValue: doc.dpdpConsentTimestamp }
  };
  if (doc.secretKeyHash) {
    fields.secretKeyHash = { stringValue: doc.secretKeyHash };
  }

  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ fields })
  });

  if (resp.status === 409) return { ok: false, duplicate: true };
  if (!resp.ok) return { ok: false, status: resp.status };
  return { ok: true };
}

async function forwardToGas(payload, env) {
  const resp = await fetch(env.GAS_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, gatewaySecret: env.GATEWAY_SECRET })
  });
  if (!resp.ok) return { ok: false };
  try {
    const out = await resp.json();
    return { ok: out.status === 'success', code: out.code || null, data: out };
  } catch {
    return { ok: false };
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const allowedOrigins = getAllowedOrigins(env);
    const headers = corsHeaders(origin, allowedOrigins);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    if (url.pathname === '/v1/health' && request.method === 'GET') {
      return jsonResponse({ status: 'ok' }, 200, headers);
    }

    if (request.method !== 'POST' || (url.pathname !== '/v1/grievance' && url.pathname !== '/v1/feedback')) {
      return jsonResponse({ status: 'error', message: 'Not found' }, 404, headers);
    }

    // Reject cross-origin browser calls outside the 3 Hosting sites
    if (origin && !allowedOrigins.includes(origin)) {
      return jsonResponse({ status: 'error', message: 'Origin not allowed' }, 403, headers);
    }

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';

    if (url.pathname === '/v1/grievance') {
      if (!(await checkEdgeRateLimit(ip, 'grievance', RATE_LIMIT_MAX_GRIEVANCE))) {
        return jsonResponse({ status: 'error', message: 'Rate limit exceeded. Please wait a minute.' }, 429, headers);
      }

      const parsed = await readJsonLimited(request, MAX_GRIEVANCE_BYTES);
      if (parsed.error) return jsonResponse({ status: 'error', message: parsed.error }, parsed.status, headers);
      const d = parsed.data || {};

      const ts = await verifyTurnstile(d.turnstileToken, ip, 'grievance', env, allowedOrigins);
      if (!ts.ok) return jsonResponse({ status: 'error', code: ts.reason, message: 'Verification failed.' }, 403, headers);

      const trackToken = String(d.trackToken || '').trim().toUpperCase();
      if (!TOKEN_RE.test(trackToken) || d.dpdpConsent !== true) {
        return jsonResponse({ status: 'error', message: 'Invalid token or missing DPDP consent.' }, 400, headers);
      }

      const category = String(d.category || 'OTHER').trim().toUpperCase();
      const severity = String(d.severity || 'MEDIUM').trim().toUpperCase();
      if (!VALID_CATEGORIES.has(category) || !VALID_SEVERITIES.has(severity)) {
        return jsonResponse({ status: 'error', message: 'Invalid category or severity.' }, 400, headers);
      }

      const department = String(d.department || '').trim().slice(0, 150);
      if (!department) {
        return jsonResponse({ status: 'error', message: 'Department is required.' }, 400, headers);
      }

      const isAnonymous = Boolean(d.isAnonymous);
      const consentIso = /^\d{4}-\d{2}-\d{2}T/.test(String(d.dpdpConsentTimestamp || ''))
        ? String(d.dpdpConsentTimestamp)
        : new Date().toISOString();

      const rawSecretHash = String(d.secretKeyHash || '').trim().toLowerCase();
      const secretKeyHash = /^[0-9a-f]{64}$/.test(rawSecretHash) ? rawSecretHash : null;

      // DPDP Sec. 6: only keep contact fields when user explicitly chose Identified mode
      const studentName = isAnonymous ? null : (String(d.studentName || '').trim().slice(0, 150) || null);
      const studentEmail = isAnonymous ? null : (String(d.studentEmail || '').trim().slice(0, 254) || null);
      const studentPhone = isAnonymous ? null : (String(d.studentPhone || '').trim().slice(0, 25) || null);

      const fsDoc = {
        trackToken,
        category,
        department,
        severity,
        title: String(d.title || 'Student Grievance').trim().slice(0, 250),
        description: String(d.description || '').trim().slice(0, 4000),
        isAnonymous,
        studentName,
        studentEmail,
        studentPhone,
        secretKeyHash,
        dpdpConsentTimestamp: consentIso
      };

      const fsRes = await writeGrievanceToFirestore(fsDoc, env);
      if (fsRes.duplicate) {
        return jsonResponse({ status: 'error', code: 'DUPLICATE_TOKEN', message: 'Tracking token already exists.' }, 409, headers);
      }
      if (!fsRes.ok) {
        return jsonResponse({ status: 'error', message: 'Vault write failed. Please retry.' }, 502, headers);
      }

      // Public redacted ledger payload (zero PII, zero raw testimony, zero IP)
      const gasPayload = {
        timestamp: String(d.timestamp || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })).slice(0, 60),
        trackToken,
        category,
        department: department.slice(0, 100),
        severity,
        privacyMode: isAnonymous ? 'ANONYMOUS' : 'IDENTIFIED',
        slaDeadline: String(d.slaDeadline || '').slice(0, 50)
      };

      const gasRes = await forwardToGas(gasPayload, env);
      if (!gasRes.ok) {
        return jsonResponse({
          status: 'accepted',
          vaulted: true,
          sheetSynced: false,
          trackToken,
          message: 'Grievance safely vaulted; public ledger sync queued.'
        }, 202, headers);
      }

      return jsonResponse({
        status: 'success',
        vaulted: true,
        sheetSynced: true,
        trackToken,
        message: 'Grievance registered securely.'
      }, 200, headers);
    }

    // POST /v1/feedback
    if (!(await checkEdgeRateLimit(ip, 'feedback', RATE_LIMIT_MAX_FEEDBACK))) {
      return jsonResponse({ status: 'error', message: 'Rate limit exceeded. Please wait a minute.' }, 429, headers);
    }

    const parsed = await readJsonLimited(request, MAX_FEEDBACK_BYTES);
    if (parsed.error) return jsonResponse({ status: 'error', message: parsed.error }, parsed.status, headers);
    const f = parsed.data || {};

    const ts = await verifyTurnstile(f.turnstileToken, ip, 'feedback', env, allowedOrigins);
    if (!ts.ok) return jsonResponse({ status: 'error', code: ts.reason, message: 'Verification failed.' }, 403, headers);

    const uiRating = Math.round(Number(f.uiRating));
    const uxRating = Math.round(Number(f.uxRating));
    if (isNaN(uiRating) || uiRating < 1 || uiRating > 5 || isNaN(uxRating) || uxRating < 1 || uxRating > 5) {
      return jsonResponse({ status: 'error', message: 'Ratings must be integers from 1 to 5.' }, 400, headers);
    }

    const feedbackId = FEEDBACK_ID_RE.test(String(f.feedbackId || '').trim().toUpperCase())
      ? String(f.feedbackId).trim().toUpperCase()
      : '';

    const gasRes = await forwardToGas({
      action: 'submitFeedback',
      feedbackId,
      uiRating,
      uxRating,
      focusArea: String(f.focusArea || 'General UI/UX').slice(0, 80),
      uiFeedback: String(f.uiFeedback || '').slice(0, 1000),
      featureWishlist: String(f.featureWishlist || '').slice(0, 1000),
      context: String(f.context || 'Web • EN').slice(0, 120),
      timestamp: String(f.timestamp || '').slice(0, 60)
    }, env);

    if (!gasRes.ok) {
      const code = gasRes.code === 'INTAKE_PAUSED' ? 503 : 502;
      return jsonResponse({ status: 'error', code: gasRes.code, message: 'Unable to log feedback right now.' }, code, headers);
    }

    return jsonResponse(gasRes.data || { status: 'success' }, 200, headers);
  }
};
