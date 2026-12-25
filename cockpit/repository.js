// SEWA SAMADHAN — AdminRepository, Gatekeeper RBAC & Live Sync (load order 2/5)
// ============================================================================
// 4. DATA REPOSITORY & HIGH-SECURITY GATEKEEPER
// ============================================================================

class AdminRepository {
  constructor() {
    this.storageKey = 'samadhan_grievances_v3';
    this.successionKey = 'samadhan_succession_v3';
    this.adminRoleKey = 'samadhan_active_union_bearer_v3';
    this.whitelistKey = 'samadhan_admin_whitelist_v3';
    this.sessionKey = 'samadhan_admin_session_v5';
    this.passcodeHashKey = 'samadhan_master_passcode_hash_v5';
    this.lockoutKey = 'samadhan_admin_lockout_v5';
    this.init();
  }

  init() {
    // 1. Initialize Active Union Bearer (Default Primary Architect Profile)
    const primaryProfile = CORE_EXECUTIVE_REGISTRY[PRIMARY_ARCHITECT_EMAIL];
    if (!localStorage.getItem(this.adminRoleKey)) {
      localStorage.setItem(this.adminRoleKey, JSON.stringify({
        id: 'VICE_PRESIDENT',
        name: primaryProfile.name,
        email: primaryProfile.email,
        designation: primaryProfile.designation
      }));
    }

    // 2. Ensure core executives (Architect + Union President) are persisted in authorized whitelist
    const existingList = this.getWhitelistedEmails();
    localStorage.setItem(this.whitelistKey, JSON.stringify(existingList));

    // 3. Per-executive workstation passkeys are initialized privately after Google verification.
    // Zero hardcoded passwords or hashes exist in source code.
    this.enforceDataRetentionPolicy();
  }

  /**
   * DPDP Act 2023 post-resolution retention guard.
   * Scrubs local workstation copies of RESOLVED / WITHDRAWN cases 30 days
   * after closure (never mutates remote Firestore audit records).
   * @param {number} [nowMs=Date.now()]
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

  // --- Executive Profile & Role Authority ---
  getExecutiveProfile(email) {
    const normalized = (email || '').trim().toLowerCase();
    if (CORE_EXECUTIVE_REGISTRY[normalized]) {
      return CORE_EXECUTIVE_REGISTRY[normalized];
    }
    return {
      email: normalized,
      name: 'Union Executive',
      designation: "Executive Member, South Delhi Campus Students' Union 2026/27",
      badgeLabel: 'Union Executive',
      roleTier: 'EXECUTIVE',
      isProtectedRoot: false
    };
  }

  isArchitect(email) {
    return (email || '').trim().toLowerCase() === PRIMARY_ARCHITECT_EMAIL;
  }

  // --- Whitelist Management (RBAC) ---
  getWhitelistedEmails() {
    const coreEmails = Object.keys(CORE_EXECUTIVE_REGISTRY);
    try {
      const list = JSON.parse(localStorage.getItem(this.whitelistKey));
      const merged = new Set(coreEmails);
      if (Array.isArray(list)) {
        list.forEach(e => {
          if (typeof e === 'string' && e.trim().includes('@')) {
            merged.add(e.trim().toLowerCase());
          }
        });
      }
      return Array.from(merged);
    } catch {
      return [...coreEmails];
    }
  }

  isEmailWhitelisted(email) {
    if (!email) return false;
    const normalized = email.trim().toLowerCase();
    const list = this.getWhitelistedEmails();
    return list.includes(normalized);
  }

  addWhitelistedEmail(email, actorEmail = PRIMARY_ARCHITECT_EMAIL) {
    if (actorEmail && !this.isArchitect(actorEmail)) {
      return { success: false, message: 'Access Denied: Only the Lead System Architect can authorize new accounts.' };
    }
    const normalized = email.trim().toLowerCase();
    if (!normalized || !normalized.includes('@')) {
      return { success: false, message: 'Please provide a valid institutional email address.' };
    }
    const list = this.getWhitelistedEmails();
    if (list.includes(normalized)) {
      return { success: false, message: 'This email is already on the authorized executive list.' };
    }
    list.push(normalized);
    localStorage.setItem(this.whitelistKey, JSON.stringify(list));
    return { success: true, message: `Successfully authorized: ${normalized}` };
  }

  removeWhitelistedEmail(email, actorEmail = PRIMARY_ARCHITECT_EMAIL) {
    const normalized = email.trim().toLowerCase();
    if (normalized === PRIMARY_ARCHITECT_EMAIL) {
      return { success: false, message: 'Primary Administrator (kartikeyatiwari03@gmail.com) is permanently protected and cannot be removed.' };
    }
    if (actorEmail && !this.isArchitect(actorEmail)) {
      return { success: false, message: 'Access Denied: Account revocation is restricted to the Lead System Architect.' };
    }
    if (normalized === PRESIDENT_EMAIL) {
      return { success: false, message: 'Core Union President entry cannot be purged from local registry.' };
    }
    let list = this.getWhitelistedEmails();
    list = list.filter(e => e !== normalized);
    localStorage.setItem(this.whitelistKey, JSON.stringify(list));
    return { success: true, message: `Access revoked for: ${normalized}` };
  }

  // --- Anti-Brute-Force Lockout Management ---
  getLockoutStatus() {
    try {
      const data = JSON.parse(localStorage.getItem(this.lockoutKey)) || { failedAttempts: 0, lockoutUntil: 0 };
      const now = Date.now();
      if (data.lockoutUntil > now) {
        const remainingSec = Math.ceil((data.lockoutUntil - now) / 1000);
        return { isLocked: true, remainingSec, failedAttempts: data.failedAttempts };
      }
      return { isLocked: false, remainingSec: 0, failedAttempts: data.failedAttempts };
    } catch {
      return { isLocked: false, remainingSec: 0, failedAttempts: 0 };
    }
  }

  recordFailedAttempt() {
    const status = this.getLockoutStatus();
    const attempts = status.failedAttempts + 1;
    let lockoutUntil = 0;
    if (attempts >= 3) {
      lockoutUntil = Date.now() + (5 * 60 * 1000); // 5-minute security lockout
    }
    localStorage.setItem(this.lockoutKey, JSON.stringify({ failedAttempts: attempts, lockoutUntil }));
    return { attempts, lockoutUntil };
  }

  resetFailedAttempts() {
    localStorage.removeItem(this.lockoutKey);
  }

  // --- Per-Account Workstation Passcode Verification & Update ---
  getPasscodeStorageKey(email) {
    const norm = (email || '').trim().toLowerCase();
    return norm ? `${this.passcodeHashKey}_${norm}` : this.passcodeHashKey;
  }

  getMasterPasscodeHash(email) {
    const sessionEmail = email || this.getSession()?.email;
    const perUser = sessionEmail ? localStorage.getItem(this.getPasscodeStorageKey(sessionEmail)) : null;
    if (perUser) return perUser;
    if (!sessionEmail || sessionEmail === PRIMARY_ARCHITECT_EMAIL) {
      return localStorage.getItem(this.passcodeHashKey) || null;
    }
    return null;
  }

  async verifyPasscode(candidatePassword, email) {
    if (!candidatePassword) return false;
    const storedHash = this.getMasterPasscodeHash(email);
    if (!storedHash) return false;
    if (storedHash.startsWith('v2$')) {
      const parts = storedHash.split('$');
      if (parts.length !== 3) return false;
      const derived = await hashPasscodePbkdf2(candidatePassword, parts[1]);
      return derived === storedHash;
    }
    // Legacy unsalted SHA-256 verification path (auto-upgraded on update)
    const candidateHash = await sha256Hex(candidatePassword);
    return candidateHash === storedHash;
  }

  async updateMasterPasscode(currentPassword, newPassword, email) {
    const targetEmail = (email || this.getSession()?.email || '').trim().toLowerCase();
    const storedHash = this.getMasterPasscodeHash(targetEmail);
    if (storedHash) {
      const isValid = await this.verifyPasscode(currentPassword, targetEmail);
      if (!isValid) {
        return { success: false, message: 'Current workstation passkey is incorrect.' };
      }
    }
    if (!newPassword || newPassword.length < 8) {
      return { success: false, message: 'New passkey must be at least 8 characters long.' };
    }
    const newHash = await hashPasscodePbkdf2(newPassword);
    localStorage.setItem(this.getPasscodeStorageKey(targetEmail), newHash);
    return {
      success: true,
      message: storedHash
        ? 'Workstation passkey upgraded (salted PBKDF2) for this browser.'
        : 'Workstation passkey configured (salted PBKDF2) for quick local unlock on this browser.'
    };
  }

  // --- Session Management (1-Hour Inactivity Timeout) ---
  getSession() {
    try {
      const session = JSON.parse(localStorage.getItem(this.sessionKey));
      if (!session || !session.token || !session.expiresAt) return null;
      if (Date.now() > session.expiresAt) {
        this.clearSession();
        return null;
      }
      return session;
    } catch {
      return null;
    }
  }

  setSession(email, extra = {}) {
    const normalized = email.trim().toLowerCase();
    const profile = this.getExecutiveProfile(normalized);
    const now = Date.now();
    const session = {
      email: normalized,
      token: generateSecureToken(16),
      loggedInAt: new Date(now).toISOString(),
      expiresAt: now + (60 * 60 * 1000), // 1 hour session lifetime
      name: profile.name !== 'Union Executive' ? profile.name : (extra.displayName || 'Union Executive'),
      designation: profile.designation,
      badgeLabel: profile.badgeLabel,
      roleTier: profile.roleTier,
      provider: extra.provider || 'password_passkey',
      isLocalReadOnlySession: (extra.provider || 'password_passkey') === 'device_passkey',
      photoURL: extra.photoURL || null
    };
    localStorage.setItem(this.sessionKey, JSON.stringify(session));
    this.resetFailedAttempts();
    return session;
  }

  clearSession() {
    localStorage.removeItem(this.sessionKey);
  }

  // --- Authenticated Live Google Sheet Update Dispatch ---
  async getVerifiedFirebaseIdToken() {
    const auth = getFirebaseAuth();
    if (!auth) return null;
    try {
      if (!auth.currentUser && typeof auth.authStateReady === 'function') {
        await auth.authStateReady();
      } else if (!auth.currentUser && typeof auth.onAuthStateChanged === 'function') {
        await new Promise((resolve) => {
          let settled = false;
          const timer = setTimeout(() => { if (!settled) { settled = true; resolve(); } }, 600);
          const unsub = auth.onAuthStateChanged(() => {
            if (!settled) {
              settled = true;
              clearTimeout(timer);
              try { unsub(); } catch (_) {}
              resolve();
            }
          });
        });
      }
      if (!auth.currentUser) return null;
      return await auth.currentUser.getIdToken();
    } catch (e) {
      console.warn('Could not fetch Firebase ID Token:', e);
      return null;
    }
  }

  async dispatchSheetWebhookPost(payloadData, idToken) {
    const webhookUrl = getGoogleSheetWebhookUrl();
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        ...payloadData,
        idToken
      })
    });
    const result = await response.json().catch(() => null);
    if (result && result.status === 'success') {
      return { synced: true, message: result.message, updatedStatus: result.updatedStatus };
    }
    if (result && result.status === 'error') {
      return { synced: false, reason: 'backend_rejected', message: result.message };
    }
    return { synced: response.ok, reason: response.ok ? 'ok' : 'http_error' };
  }

  async syncCaseUpdateToGoogleSheet(payloadData) {
    const webhookUrl = getGoogleSheetWebhookUrl();
    if (!webhookUrl || typeof fetch === 'undefined') {
      return { synced: false, reason: 'no_webhook' };
    }
    const idToken = await this.getVerifiedFirebaseIdToken();
    if (!idToken) {
      return { synced: false, reason: 'no_firebase_token' };
    }
    try {
      const firstTry = await this.dispatchSheetWebhookPost(payloadData, idToken);
      if (firstTry.synced) return firstTry;

      // Compatibility bridge: if deployed Apps Script enforces 2-hop SUBMITTED transitions, step through TRIAGED automatically
      if (
        payloadData.action === 'updateStatus' &&
        firstTry.reason === 'backend_rejected' &&
        typeof firstTry.message === 'string' &&
        firstTry.message.includes('Invalid lifecycle transition from SUBMITTED') &&
        payloadData.status &&
        payloadData.status !== 'TRIAGED'
      ) {
        const bridgeStep = await this.dispatchSheetWebhookPost({
          ...payloadData,
          status: 'TRIAGED',
          note: ''
        }, idToken);
        if (bridgeStep.synced) {
          return await this.dispatchSheetWebhookPost(payloadData, idToken);
        }
      }
      return firstTry;
    } catch (err) {
      console.warn('Google Sheet update dispatch error:', err);
      return { synced: false, reason: 'network_error', message: err.message };
    }
  }

  // --- Grievance & Succession Operations ---
  getAll() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  saveAll(list) {
    localStorage.setItem(this.storageKey, JSON.stringify(list));
  }

  update(ticketId, updater) {
    const list = this.getAll();
    const clean = (ticketId || '').trim().toUpperCase();
    const index = list.findIndex(g => (g.ticketId && g.ticketId.toUpperCase() === clean) || (g.trackToken && g.trackToken.toUpperCase() === clean));
    if (index !== -1) {
      list[index] = updater(list[index]);
      this.saveAll(list);
      return list[index];
    }
    return null;
  }

  async fetchPrivateContextMap() {
    if (typeof fetch === 'undefined') return new Map();
    const idToken = await this.getVerifiedFirebaseIdToken();
    if (!idToken) return new Map();

    try {
      const endpoint = `https://firestore.googleapis.com/v1/projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents/grievances?pageSize=200`;
      const res = await fetch(endpoint, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${idToken}` },
        cache: 'no-store'
      });
      if (!res.ok) return new Map();

      const data = await res.json().catch(() => null);
      const map = new Map();
      if (!data || !Array.isArray(data.documents)) return map;

      for (const docItem of data.documents) {
        const f = docItem.fields || {};
        const token = String(f.trackToken?.stringValue || '').trim().toUpperCase();
        if (!token) continue;
        map.set(token, {
          title: f.title?.stringValue || '',
          description: f.description?.stringValue || '',
          status: f.status?.stringValue || '',
          category: f.category?.stringValue || '',
          department: f.department?.stringValue || '',
          severity: f.severity?.stringValue || '',
          privateContextSynced: true
        });
      }
      return map;
    } catch (err) {
      console.warn('Private Firestore context fetch error:', err);
      return new Map();
    }
  }

  async syncCaseStatusToFirestore(trackToken, newStatus) {
    if (typeof fetch === 'undefined' || !trackToken || !newStatus) return false;
    const idToken = await this.getVerifiedFirebaseIdToken();
    if (!idToken) return false;
    try {
      const cleanToken = encodeURIComponent(String(trackToken).trim().toUpperCase());
      const endpoint = `https://firestore.googleapis.com/v1/projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents/grievances/${cleanToken}?updateMask.fieldPaths=status`;
      const res = await fetch(endpoint, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${idToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fields: {
            status: { stringValue: String(newStatus) }
          }
        })
      });
      return res.ok;
    } catch (err) {
      return false;
    }
  }

  /**
   * Synchronize all grievances live from the public immutable Google Sheet ledger
   * and hydrate confidential non-PII query context from Firestore for signed-in executives.
   */
  async syncFromGoogleSheet() {
    if (typeof fetch === 'undefined') return this.getAll();
    try {
      const csvUrl = `${getGoogleSheetCsvUrl()}&t=${Date.now()}`;
      const [res, privateContextMap] = await Promise.all([
        fetch(csvUrl, { cache: 'no-store' }),
        this.fetchPrivateContextMap()
      ]);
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
        const priv = privateContextMap.get(remote.trackToken.toUpperCase()) || null;
        const enrichedRemote = priv ? {
          ...remote,
          title: priv.title || remote.title,
          description: priv.description || remote.description,
          privateContextSynced: true
        } : remote;

        const existing = localMap.get(remote.trackToken.toUpperCase()) || (remote.ticketId && localMap.get(remote.ticketId.toUpperCase()));
        if (existing) {
          const withinSyncLagWindow = Boolean(existing.localModifiedAt && (Date.now() - existing.localModifiedAt < 90000));
          const keepLocalStatus = Boolean((existing.pendingSheetSync || withinSyncLagWindow) && existing.status !== remote.status);
          const finalStatus = keepLocalStatus ? existing.status : (remote.status || existing.status);
          const pendingStill = Boolean(existing.pendingSheetSync && remote.status !== existing.status);
          const clearedModAt = (!pendingStill && remote.status === existing.status) ? undefined : existing.localModifiedAt;
          const finalTimeline = (existing.timeline && existing.timeline.length > (remote.timeline ? remote.timeline.length : 1))
            ? existing.timeline
            : (remote.timeline || existing.timeline);

          const isMaskedTitle = (tStr) => !tStr || tStr.includes('Details Shielded') || tStr.includes('[WITHDRAWN');
          const isMaskedDesc = (dStr) => !dStr || dStr.includes('[CONFIDENTIAL_TESTIMONY_WITHHELD_PUBLICLY]');

          merged.push({
            ...enrichedRemote,
            ...existing,
            title: !isMaskedTitle(priv?.title) ? priv.title : (!isMaskedTitle(existing.title) ? existing.title : enrichedRemote.title),
            description: !isMaskedDesc(priv?.description) ? priv.description : (!isMaskedDesc(existing.description) ? existing.description : enrichedRemote.description),
            privateContextSynced: Boolean(priv?.privateContextSynced || existing.privateContextSynced),
            status: finalStatus,
            pendingSheetSync: pendingStill,
            localModifiedAt: clearedModAt,
            timeline: finalTimeline
          });
          localMap.delete(remote.trackToken.toUpperCase());
          if (existing.ticketId) localMap.delete(existing.ticketId.toUpperCase());
        } else {
          merged.push(enrichedRemote);
        }
      }

      for (const remaining of localMap.values()) {
        if (!merged.find(m => m.trackToken === remaining.trackToken || m.ticketId === remaining.ticketId)) {
          merged.push(remaining);
        }
      }

      this.saveAll(merged);
      return merged;
    } catch (err) {
      console.warn("Admin syncFromGoogleSheet error:", err);
      return this.getAll();
    }
  }

  getSuccessionLedger() {
    try {
      return JSON.parse(localStorage.getItem(this.successionKey)) || [];
    } catch {
      return [];
    }
  }

  recordSuccession(entry) {
    const ledger = this.getSuccessionLedger();
    ledger.unshift(entry);
    localStorage.setItem(this.successionKey, JSON.stringify(ledger));
  }

  getActiveAdmin() {
    const primaryProfile = CORE_EXECUTIVE_REGISTRY[PRIMARY_ARCHITECT_EMAIL];
    try {
      return JSON.parse(localStorage.getItem(this.adminRoleKey)) || {
        id: 'VICE_PRESIDENT',
        name: primaryProfile.name,
        email: primaryProfile.email,
        designation: primaryProfile.designation
      };
    } catch {
      return {
        id: 'VICE_PRESIDENT',
        name: primaryProfile.name,
        email: primaryProfile.email,
        designation: primaryProfile.designation
      };
    }
  }

  setActiveAdmin(adminData) {
    localStorage.setItem(this.adminRoleKey, JSON.stringify(adminData));
  }
}

const adminRepo = new AdminRepository();

