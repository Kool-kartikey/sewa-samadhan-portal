// SEWA SAMADHAN — Action Handlers, Draft Recovery & Erasure Dialog (load order 5/7)
// ============================================================================
// 11. CONTROLLER & ACTION HANDLERS
// ============================================================================

const DRAFT_STORAGE_KEY = 'samadhan_grievance_draft_v1';
const WELCOME_SEEN_KEY = 'samadhan_highlights_seen_v64';

function saveDraftToStorage() {
  if (typeof localStorage === 'undefined') return;
  const hasAnyContent = Boolean(
    (state.draftTitle || '').trim() ||
    (state.draftDesc || '').trim() ||
    state.selectedCategory ||
    state.draftDate
  );
  if (!hasAnyContent) {
    try { localStorage.removeItem(DRAFT_STORAGE_KEY); } catch (e) {}
    return;
  }
  try {
    // Privacy-first: ONLY persist non-PII grievance draft context; never cache student identity/email/phone
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({
      selectedCategory: state.selectedCategory || null,
      severity: state.severity || 'MEDIUM',
      isAnonymous: Boolean(state.isAnonymous),
      draftTitle: state.draftTitle || '',
      draftDesc: state.draftDesc || '',
      draftDept: state.draftDept || UDSC_DEPARTMENTS[0].id,
      draftDate: state.draftDate || '',
      savedAt: new Date().toISOString()
    }));
  } catch (e) {}
}

function loadSavedDraft() {
  if (typeof localStorage === 'undefined') return false;
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return false;
    const d = JSON.parse(raw);
    if (!d || typeof d !== 'object') return false;
    const hasSubstantive = Boolean((d.draftTitle || '').trim() || (d.draftDesc || '').trim() || d.selectedCategory);
    if (!hasSubstantive) return false;
    if (d.selectedCategory) state.selectedCategory = d.selectedCategory;
    if (d.severity) state.severity = d.severity;
    if (typeof d.isAnonymous === 'boolean') state.isAnonymous = d.isAnonymous;
    if (typeof d.draftTitle === 'string') state.draftTitle = d.draftTitle;
    if (typeof d.draftDesc === 'string') state.draftDesc = d.draftDesc;
    if (typeof d.draftDept === 'string') state.draftDept = d.draftDept;
    if (typeof d.draftDate === 'string') state.draftDate = d.draftDate;
    state.draftRestored = Boolean((d.draftTitle || '').trim() || (d.draftDesc || '').trim());
    return true;
  } catch (e) {
    return false;
  }
}

function clearSavedDraft() {
  state.draftRestored = false;
  if (typeof localStorage !== 'undefined') {
    try { localStorage.removeItem(DRAFT_STORAGE_KEY); } catch (e) {}
  }
}

window.clearSavedDraftHandler = function() {
  clearSavedDraft();
  state.draftTitle = '';
  state.draftDesc = '';
  state.draftDept = UDSC_DEPARTMENTS[0].id;
  state.draftDate = '';
  state.severity = 'MEDIUM';
  renderApp();
  showToast(state.language === 'hi' ? 'सहेजा गया ड्राफ्ट हटाया गया।' : 'Saved non-PII draft cleared.');
};

function syncDraftInputsToState() {
  const titleEl = document.getElementById('incidentTitle');
  const descEl = document.getElementById('incidentDescription');
  const deptEl = document.getElementById('departmentSelect');
  const dateEl = document.getElementById('incidentDate');
  const nameEl = document.getElementById('studentName');
  const emailEl = document.getElementById('studentEmail');
  const phoneEl = document.getElementById('studentPhone');

  if (titleEl) state.draftTitle = titleEl.value;
  if (descEl) state.draftDesc = descEl.value;
  if (deptEl) state.draftDept = deptEl.value;
  if (dateEl) state.draftDate = dateEl.value;
  if (nameEl) state.draftName = nameEl.value;
  if (emailEl) state.draftEmail = emailEl.value;
  if (phoneEl) state.draftPhone = phoneEl.value;
  saveDraftToStorage();
}

window.navigateTab = function(tabName, skipHistory = false) {
  if (state.activeTab === 'register' && state.wizardStep === 2) {
    syncDraftInputsToState();
  }
  state.activeTab = tabName;
  state.formError = null;
  if (tabName === 'register') {
    state.wizardStep = 1;
  }
  if (!skipHistory && typeof window !== 'undefined' && window.history && window.history.pushState) {
    history.pushState({ tab: tabName, step: state.wizardStep }, '', `#${tabName}`);
  }
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (tabName === 'insights' || tabName === 'track') {
    repo.syncFromGoogleSheet().then(() => {
      if (state.activeTab === tabName) renderApp();
    });
  }
};

window.handleManualPortalSync = async function(e) {
  const btn = e?.currentTarget;
  const origText = btn ? btn.innerHTML : '';
  if (btn) btn.innerHTML = state.language === 'hi' ? 'सिंक हो रहा है...' : 'Syncing...';
  try {
    await repo.syncFromGoogleSheet();
    if (state.searchToken) {
      state.activeGrievance = repo.getByToken(state.searchToken);
      state.trackerNotFound = Boolean(state.searchToken && !state.activeGrievance);
    }
    renderApp();
  } catch (err) {
    console.warn("Manual sync error:", err);
  } finally {
    if (btn && origText) btn.innerHTML = origText;
  }
};

window.toggleLanguage = function() {
  if (state.activeTab === 'register' && state.wizardStep === 2) {
    syncDraftInputsToState();
  }
  if (state.feedbackModalOpen) syncFeedbackInputsToState();
  state.language = state.language === 'en' ? 'hi' : 'en';
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = state.language;
  }
  if (state.chatMessages.length === 1 && state.chatMessages[0].isDefaultWelcome) {
    state.chatMessages = getDefaultWelcomeMessages();
  }
  renderApp();
};

window.setTheme = function(newTheme) {
  if (state.activeTab === 'register' && state.wizardStep === 2) {
    syncDraftInputsToState();
  }
  if (state.feedbackModalOpen) syncFeedbackInputsToState();
  state.theme = newTheme;
  localStorage.setItem('samadhan_theme', newTheme);
  document.documentElement.setAttribute('data-theme', newTheme);
  renderApp();
};

window.selectCategory = function(catId) {
  state.selectedCategory = catId;
  state.formError = null;
  saveDraftToStorage();
  renderApp();
};

window.setSeverity = function(level) {
  syncDraftInputsToState();
  state.severity = level;
  saveDraftToStorage();
  renderApp();
};

window.goToStep = function(stepNum, skipHistory = false) {
  state.formError = null;
  if (state.wizardStep === 2) {
    syncDraftInputsToState();
  }
  if (stepNum === 2 && !state.selectedCategory) {
    state.formError = state.language === 'hi' ? "कृपया पहले एक श्रेणी चुनें।" : "Please select a grievance category first.";
    renderApp();
    return;
  }
  if (stepNum >= 2 && POSH_DIRECT_REDIRECT_ONLY && state.selectedCategory === 'HARASSMENT_RAGGING') {
    state.formError = state.language === 'hi'
      ? "कृपया एंटी-रैगिंग, POSH एवं सुरक्षा मामलों के लिए सीधे ऊपर दिए गए आधिकारिक विश्वविद्यालय संपर्कों का उपयोग करें।"
      : "Please report Anti-Ragging, POSH & Safety matters directly to the official University contacts shown above.";
    state.wizardStep = 1;
    renderApp();
    return;
  }
  if (stepNum === 3) {
    if (POSH_DIRECT_REDIRECT_ONLY && isPoshRestrictedDept(state.draftDept)) {
      state.formError = state.language === 'hi'
        ? "कृपया एंटी-रैगिंग, POSH एवं सुरक्षा मामलों के लिए सीधे ऊपर दिए गए आधिकारिक विश्वविद्यालय संपर्कों का उपयोग करें।"
        : "Please report Anti-Ragging, POSH & Safety matters directly to the official University contacts shown above.";
      state.wizardStep = 2;
      renderApp();
      return;
    }
    const title = (state.draftTitle || '').trim();
    const desc = (state.draftDesc || '').trim();
    if (!title || !desc) {
      state.formError = state.language === 'hi'
        ? "कृपया विषय और समस्या का विवरण दोनों भरें।"
        : "Please enter both a short subject and a detailed description.";
      renderApp();
      return;
    }
  }
  state.wizardStep = stepNum;
  if (!skipHistory && typeof window !== 'undefined' && window.history && window.history.pushState) {
    history.pushState({ tab: 'register', step: stepNum }, '', `#step-${stepNum}`);
  }
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.toggleAnonymous = function(checked) {
  syncDraftInputsToState();
  state.isAnonymous = checked;
  saveDraftToStorage();
  renderApp();
};

function unmountTrafficLightOverlay() {
  const existing = typeof document !== 'undefined' ? document.getElementById('trafficLightOverlay') : null;
  if (existing && existing.parentNode) {
    existing.parentNode.removeChild(existing);
  }
  state.submitSignalPhase = null;
}

function getTrafficPhaseMeta(phase, trackToken) {
  const isHi = state.language === 'hi';
  if (phase === 'red') {
    return {
      pct: '34%',
      barColor: 'bg-rose-500',
      badge: isHi ? 'चरण 1 / 3 • रेड सिग्नल' : 'SIGNAL 1 / 3 • RED STOP & SEAL',
      headline: isHi ? 'पहचान लॉक व क्रिप्टो सील तैयार हो रही है...' : 'Sealing Secret Hash & Stripping PII...',
      sub: isHi
        ? 'आपका 256-बिट ट्रैकिंग सीक्रेट और DPDP धारा 8 सुरक्षा लॉक सक्रिय है।'
        : 'Generating SHA-256 secret lock & enforcing DPDP Section 8 privacy shield.',
      tokenLabel: `${trackToken}`
    };
  }
  if (phase === 'yellow') {
    return {
      pct: '72%',
      barColor: 'bg-amber-400',
      badge: isHi ? 'चरण 2 / 3 • येलो सिग्नल' : 'SIGNAL 2 / 3 • YELLOW ROUTE & SYNC',
      headline: isHi ? 'सार्वजनिक शीट व छात्र संघ तिजोरी में भेजा जा रहा है...' : 'Routing to Transparency Ledger & Union Vault...',
      sub: isHi
        ? 'गोपनीय संदर्भ तिजोरी और लाइव शीट पर सुरक्षित सिंक्रनाइज़ेशन प्रगति पर।'
        : 'Synchronizing non-PII admin context vault and immutable tracking ledger.',
      tokenLabel: `${trackToken}`
    };
  }
  return {
    pct: '100%',
    barColor: 'bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400',
    badge: isHi ? 'चरण 3 / 3 • ग्रीनलाइट जारी!' : 'SIGNAL 3 / 3 • GREENLIGHT ALL CLEAR!',
    headline: isHi ? 'शिकायत सफलतापूर्वक दर्ज! टोकन तैयार है।' : 'All Clear! Grievance Dispatched & Minted.',
    sub: isHi
      ? 'अब आप अपने टोकन से 24/7 लाइव स्थिति ट्रैक कर सकते हैं।'
      : 'Your verifiable tracking token is live across all portal channels.',
    tokenLabel: `${trackToken}`
  };
}

function renderTrafficBurstParticles() {
  const specs = [
    { tx: '-88px', ty: '-72px', rot: '110deg', bg: '#34d399' },
    { tx: '92px', ty: '-68px', rot: '-125deg', bg: '#2dd4bf' },
    { tx: '-110px', ty: '18px', rot: '160deg', bg: '#4ade80' },
    { tx: '108px', ty: '22px', rot: '-150deg', bg: '#10b981' },
    { tx: '-54px', ty: '-98px', rot: '85deg', bg: '#a7f3d0' },
    { tx: '58px', ty: '-96px', rot: '-90deg', bg: '#5eead4' },
    { tx: '-64px', ty: '78px', rot: '130deg', bg: '#fbbf24' },
    { tx: '68px', ty: '82px', rot: '-140deg', bg: '#34d399' },
    { tx: '0px', ty: '-112px', rot: '45deg', bg: '#2dd4bf' },
    { tx: '-34px', ty: '98px', rot: '-75deg', bg: '#4ade80' },
    { tx: '36px', ty: '96px', rot: '95deg', bg: '#a7f3d0' },
    { tx: '-124px', ty: '-24px', rot: '140deg', bg: '#5eead4' }
  ];
  return specs.map(s => `<span class="tl-burst-particle" style="--tx:${s.tx};--ty:${s.ty};--rot:${s.rot};background:${s.bg};"></span>`).join('');
}

function updateTrafficLightOverlay(phase, trackToken) {
  if (typeof document === 'undefined') return;
  state.submitSignalPhase = phase;
  const isHi = state.language === 'hi';
  const meta = getTrafficPhaseMeta(phase, trackToken);
  let overlay = document.getElementById('trafficLightOverlay');

  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'trafficLightOverlay';
    overlay.className = 'fixed inset-0 z-[70] traffic-hud-backdrop flex items-center justify-center p-4';
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-live', 'polite');
    overlay.innerHTML = `
      <div id="trafficHudCard" class="traffic-hud-card phase-${phase} max-w-md w-full rounded-3xl p-6 sm:p-7 text-center space-y-5 overflow-hidden">
        <div id="tlBurstHost" class="relative h-0" aria-hidden="true"></div>
        <div class="flex items-center justify-between gap-2 text-[10px] font-mono font-bold tracking-wider">
          <span id="tlBadge" class="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-emerald-300">${escapeHtml(meta.badge)}</span>
          <button type="button" onclick="skipSubmissionSignalOverlay()" class="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 transition cursor-pointer">
            ${isHi ? 'स्किप ➔' : 'Skip ➔'}
          </button>
        </div>

        <!-- Kinetic 3-Lens Traffic Signal Tower -->
        <div class="flex items-center justify-center gap-6 py-1">
          <div class="traffic-signal-housing rounded-3xl p-3 flex flex-row sm:flex-col items-center gap-3.5">
            <div id="tlLensRed" class="tl-lens tl-lens-red ${phase === 'red' ? 'lit' : 'is-done'}" aria-label="Red Security Seal">
              <span class="text-[10px] font-mono font-black tracking-tighter text-white/90">${phase === 'red' ? 'SEAL' : '✓'}</span>
            </div>
            <div id="tlLensYellow" class="tl-lens tl-lens-yellow ${phase === 'yellow' ? 'lit' : (phase === 'green' ? 'is-done' : '')}" aria-label="Yellow Ledger Routing">
              <span class="text-[10px] font-mono font-black tracking-tighter ${phase === 'yellow' ? 'text-zinc-950' : 'text-white/80'}">${phase === 'green' ? '✓' : 'SYNC'}</span>
            </div>
            <div id="tlLensGreen" class="tl-lens tl-lens-green ${phase === 'green' ? 'lit' : ''}" aria-label="Green Confirmed">
              <span class="text-[11px] font-mono font-black tracking-tighter ${phase === 'green' ? 'text-zinc-950' : 'text-white/80'}">${phase === 'green' ? 'GO!' : 'DONE'}</span>
            </div>
          </div>

          <div class="hidden sm:flex flex-col items-start text-left space-y-2.5 text-[11px] font-mono">
            <div class="flex items-center gap-2 ${phase === 'red' ? 'text-rose-300 font-bold' : 'text-emerald-300/80'}">
              <span>${phase === 'red' ? '●' : '✓'}</span>
              <span>01. ${isHi ? 'SHA-256 सील' : 'SHA-256 Privacy Seal'}</span>
            </div>
            <div class="flex items-center gap-2 ${phase === 'yellow' ? 'text-amber-300 font-bold' : (phase === 'green' ? 'text-emerald-300/80' : 'text-zinc-500')}">
              <span>${phase === 'green' ? '✓' : (phase === 'yellow' ? '●' : '○')}</span>
              <span>02. ${isHi ? 'शीट व तिजोरी प्रेषण' : 'Ledger & Vault Dispatch'}</span>
            </div>
            <div class="flex items-center gap-2 ${phase === 'green' ? 'text-emerald-300 font-bold' : 'text-zinc-500'}">
              <span>${phase === 'green' ? '●' : '○'}</span>
              <span>03. ${isHi ? 'ग्रीनलाइट रसीद' : 'Greenlight Token Receipt'}</span>
            </div>
          </div>
        </div>

        <div class="space-y-1.5">
          <h3 id="tlHeadline" class="text-base sm:text-lg font-extrabold text-white leading-snug">${escapeHtml(meta.headline)}</h3>
          <p id="tlSub" class="text-xs text-emerald-100/75 leading-relaxed">${escapeHtml(meta.sub)}</p>
        </div>

        <div class="space-y-2">
          <div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">
            <div id="tlBar" class="h-full ${meta.barColor} tl-progress-shimmer rounded-full transition-all duration-300" style="width: ${meta.pct}"></div>
          </div>
          <div class="text-[11px] font-mono text-emerald-300/90 tracking-wider">
            ${isHi ? 'टोकन:' : 'TOKEN:'} <strong class="text-white">${escapeHtml(meta.tokenLabel)}</strong>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    return;
  }

  const card = document.getElementById('trafficHudCard');
  if (card) card.className = `traffic-hud-card phase-${phase} max-w-md w-full rounded-3xl p-6 sm:p-7 text-center space-y-5 overflow-hidden`;

  const badgeEl = document.getElementById('tlBadge');
  if (badgeEl) badgeEl.textContent = meta.badge;

  const redEl = document.getElementById('tlLensRed');
  const yelEl = document.getElementById('tlLensYellow');
  const grnEl = document.getElementById('tlLensGreen');
  if (redEl) {
    redEl.className = `tl-lens tl-lens-red ${phase === 'red' ? 'lit' : 'is-done'}`;
    redEl.innerHTML = `<span class="text-[10px] font-mono font-black tracking-tighter text-white/90">${phase === 'red' ? 'SEAL' : '✓'}</span>`;
  }
  if (yelEl) {
    yelEl.className = `tl-lens tl-lens-yellow ${phase === 'yellow' ? 'lit' : (phase === 'green' ? 'is-done' : '')}`;
    yelEl.innerHTML = `<span class="text-[10px] font-mono font-black tracking-tighter ${phase === 'yellow' ? 'text-zinc-950' : 'text-white/80'}">${phase === 'green' ? '✓' : 'SYNC'}</span>`;
  }
  if (grnEl) {
    grnEl.className = `tl-lens tl-lens-green ${phase === 'green' ? 'lit' : ''}`;
    grnEl.innerHTML = `<span class="text-[11px] font-mono font-black tracking-tighter ${phase === 'green' ? 'text-zinc-950' : 'text-white/80'}">${phase === 'green' ? 'GO!' : 'DONE'}</span>`;
  }

  const headEl = document.getElementById('tlHeadline');
  if (headEl) headEl.textContent = meta.headline;
  const subEl = document.getElementById('tlSub');
  if (subEl) subEl.textContent = meta.sub;
  const barEl = document.getElementById('tlBar');
  if (barEl) {
    barEl.className = `h-full ${meta.barColor} tl-progress-shimmer rounded-full transition-all duration-300`;
    barEl.style.width = meta.pct;
  }

  if (phase === 'green') {
    const burstHost = document.getElementById('tlBurstHost');
    if (burstHost && !burstHost.dataset.bursted) {
      burstHost.dataset.bursted = '1';
      burstHost.innerHTML = renderTrafficBurstParticles();
    }
  }
}

window.skipSubmissionSignalOverlay = function() {
  state._submitRunId++;
  unmountTrafficLightOverlay();
  const main = typeof document !== 'undefined' ? document.querySelector('main') : null;
  if (main && state.lastSubmittedGrievance) {
    main.innerHTML = renderSuccessScreen(state.lastSubmittedGrievance);
  }
};

window.submitGrievanceWizard = async function() {
  state.formError = null;
  if (POSH_DIRECT_REDIRECT_ONLY && (state.selectedCategory === 'HARASSMENT_RAGGING' || isPoshRestrictedDept(state.draftDept))) {
    state.formError = state.language === 'hi'
      ? "कृपया एंटी-रैगिंग, POSH एवं सुरक्षा मामलों के लिए सीधे आधिकारिक विश्वविद्यालय संपर्कों का उपयोग करें।"
      : "This portal does not accept Anti-Ragging, POSH & Safety submissions until ICC approval is complete.";
    state.wizardStep = state.selectedCategory === 'HARASSMENT_RAGGING' ? 1 : 2;
    renderApp();
    return;
  }
  const consentChecked = document.getElementById('consentCheckbox')?.checked;
  if (!consentChecked) {
    state.formError = state.language === 'hi'
      ? "शिकायत दर्ज करने हेतु DPDP सहमति आवश्यक है।"
      : "Affirmative consent under the DPDP Act 2023 is required before submitting.";
    renderApp();
    return;
  }

  // Prevent accidental double-submissions within 15 seconds
  const nowMs = Date.now();
  if (state.lastSubmitAt && (nowMs - state.lastSubmitAt) < 15000) {
    state.formError = state.language === 'hi'
      ? "कृपया अगली शिकायत दर्ज करने से पहले 15 सेकंड प्रतीक्षा करें।"
      : "Please wait 15 seconds between consecutive submissions.";
    renderApp();
    return;
  }
  state.lastSubmitAt = nowMs;

  const token = generateTrackToken(state.selectedCategory);
  const ticketId = 'TKT-' + cryptoRandomString(8);
  const trackingSecret = generateTrackingSecretHex();
  const now = new Date().toISOString();

  const slaHours = state.severity === 'CRITICAL' ? 24 : (state.severity === 'HIGH' ? 72 : 168);
  const slaDeadline = new Date(Date.now() + (slaHours * 3600000)).toISOString();

  const newGrievance = {
    ticketId,
    trackToken: token,
    secretKeyHash: null, // Computed below without leaking raw secret to public ledger
    category: state.selectedCategory,
    title: (state.draftTitle || 'Student Grievance').trim(),
    description: (state.draftDesc || '').trim(),
    department: state.draftDept || 'South Campus Central Library',
    incidentDate: state.draftDate || now.split('T')[0],
    severity: state.severity || 'MEDIUM',
    status: 'SUBMITTED',
    isAnonymous: state.isAnonymous,
    studentName: state.isAnonymous ? null : ((state.draftName || '').trim() || 'Student'),
    studentEmail: state.isAnonymous ? null : (state.draftEmail || '').trim(),
    studentPhone: state.isAnonymous ? null : (state.draftPhone || '').trim(),
    submittedAt: now,
    slaDeadline,
    assignedOfficer: 'UDSC Students\' Union Redressal Desk',
    dpdpConsent: true,
    dpdpConsentTimestamp: now,
    timeline: [
      {
        stage: 'SUBMITTED',
        timestamp: now,
        note: state.language === 'hi'
          ? 'शिकायत छात्र संघ में सफलतापूर्वक दर्ज कर ली गई है।'
          : 'Grievance recorded and registered for Students\' Union review.'
      }
    ],
    communicationThread: []
  };

  // Route grievance submission through Cloudflare Worker Edge Gateway (Turnstile + DPDP)
  const dispatchViaEdgeGateway = async (g, turnstileToken, hashPromiseRef) => {
    const secretKeyHash = await hashPromiseRef;
    const isAnon = Boolean(g.isAnonymous);
    const nowIST = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const slaDeadlineIST = g.slaDeadline ? new Date(g.slaDeadline).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : '';

    const resp = await fetch(`${EDGE_GATEWAY_URL}/v1/grievance`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        turnstileToken,
        trackToken: g.trackToken,
        category: g.category,
        department: g.department,
        severity: g.severity,
        title: g.title,
        description: g.description,
        isAnonymous: isAnon,
        studentName: isAnon ? null : g.studentName,
        studentEmail: isAnon ? null : g.studentEmail,
        studentPhone: isAnon ? null : g.studentPhone,
        secretKeyHash: secretKeyHash || null,
        dpdpConsent: true,
        dpdpConsentTimestamp: g.dpdpConsentTimestamp,
        timestamp: nowIST,
        slaDeadline: slaDeadlineIST
      })
    });
    const out = await resp.json().catch(() => ({}));
    return {
      dispatched: Boolean(resp.ok && (out.sheetSynced || out.vaulted)),
      vaulted: Boolean(resp.ok && out.vaulted),
      status: resp.status,
      code: out.code || null
    };
  };

  let turnstileResult = { ok: false, reason: 'OFFLINE' };
  const isOnlineNow = !(typeof navigator !== 'undefined' && navigator.onLine === false);
  if (EDGE_GATEWAY_URL && isOnlineNow) {
    turnstileResult = await requestTurnstileToken('grievance');
    if (!turnstileResult.ok) {
      state.lastSubmitAt = 0; // Allow immediate retry after cancelled/failed verification
      state.formError = state.language === 'hi'
        ? 'सुरक्षा सत्यापन पूर्ण नहीं हो सका। कृपया पुनः प्रयास करें।'
        : 'Security verification could not be completed. Please try again.';
      renderApp();
      return;
    }
  }

  const hashPromise = computeSha256Hex(trackingSecret)
    .then(hashHex => {
      repo.update(ticketId, item => ({ ...item, secretKeyHash: hashHex }));
      return hashHex;
    })
    .catch(() => null);

  repo.add({ ...newGrievance, receiptSecretPreview: trackingSecret.slice(0, 16), filedLocally: true });
  const sheetPayload = syncGrievanceToGoogleSheet(newGrievance);
  const edgePromise = (EDGE_GATEWAY_URL && turnstileResult.ok)
    ? dispatchViaEdgeGateway(newGrievance, turnstileResult.token, hashPromise).catch(err => {
        console.warn('Edge gateway dispatch warning:', err);
        return { dispatched: false, vaulted: false };
      })
    : null;
  const sheetPromise = edgePromise || (sheetPayload?._dispatchPromise || Promise.resolve({ dispatched: false }));
  const vaultPromise = edgePromise || syncAdminContextVault(newGrievance);
  clearSavedDraft();

  state.lastSubmittedGrievance = newGrievance;
  state.submitCloudStatus = (typeof navigator !== 'undefined' && navigator.onLine === false) ? 'offline' : 'dispatched';

  const reducedMotion = typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    const main = document.querySelector('main');
    if (main) main.innerHTML = renderSuccessScreen(newGrievance);
    return;
  }

  const runId = ++state._submitRunId;
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

  // SIGNAL 1 (RED): Seal SHA-256 secret & enforce DPDP shield
  updateTrafficLightOverlay('red', token);
  await Promise.all([hashPromise, delay(380)]);
  if (state._submitRunId !== runId) return;

  // SIGNAL 2 (YELLOW): Route & sync to Transparency Ledger + Private Context Vault (capped so offline never hangs)
  updateTrafficLightOverlay('yellow', token);
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    state.submitCloudStatus = 'offline';
    await delay(320);
  } else {
    const [, syncOutcome] = await Promise.all([
      delay(420),
      Promise.race([
        Promise.allSettled([sheetPromise, vaultPromise]).then(results => {
          const sheetRes = results[0]?.value;
          const vaultRes = results[1]?.value;
          return (sheetRes?.dispatched || vaultRes?.vaulted) ? 'dispatched' : 'offline';
        }),
        delay(1300).then(() => 'dispatched')
      ])
    ]);
    if (syncOutcome === 'offline') state.submitCloudStatus = 'offline';
  }
  if (state._submitRunId !== runId) return;

  // SIGNAL 3 (GREEN): Kinetic Greenlight Burst -> Reveal Token Receipt
  updateTrafficLightOverlay('green', token);
  await delay(620);
  if (state._submitRunId !== runId) return;

  unmountTrafficLightOverlay();
  const main = document.querySelector('main');
  if (main) {
    main.innerHTML = renderSuccessScreen(newGrievance);
  }
};

window.copyToClipboard = function(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  state.copiedToken = text;
  showToast(state.language === 'hi' ? `टोकन कॉपी किया गया: ${text}` : `Copied tracking token: ${text}`);
  if (state.lastSubmittedGrievance && state.lastSubmittedGrievance.trackToken === text) {
    const main = document.querySelector('main');
    if (main) main.innerHTML = renderSuccessScreen(state.lastSubmittedGrievance);
    setTimeout(() => {
      if (state.copiedToken === text) {
        state.copiedToken = null;
        const m = document.querySelector('main');
        if (m && state.activeTab === 'register' && state.lastSubmittedGrievance?.trackToken === text) {
          m.innerHTML = renderSuccessScreen(state.lastSubmittedGrievance);
        }
      }
    }, 2200);
  }
};

window.printStatutoryReceipt = function(ticketId) {
  const g = repo.getAll().find(item => item.ticketId === ticketId);
  if (!g) return;

  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <html>
      <head>
        <title>SEWA SAMADHAN Portal Grievance Receipt — ${g.trackToken}</title>
        <style>
          body { font-family: monospace; padding: 2rem; color: #111; line-height: 1.5; }
          .header { border-bottom: 2px solid #000; padding-bottom: 1rem; margin-bottom: 1rem; }
          .token { font-size: 1.5rem; font-weight: bold; background: #eee; padding: 0.5rem; text-align: center; }
        </style>
      </head>
      <body>
        <div class="header">
          <h2>UDSC STUDENTS' UNION — SEWA SAMADHAN PORTAL REDRESSAL RECEIPT</h2>
          <p>Compliance: DPDP Act 2023 | Project S.E.W.A</p>
        </div>
        <div class="token">${escapeHtml(g.trackToken)}</div>
        <p><strong>Date Lodged:</strong> ${new Date(g.submittedAt).toLocaleString('en-IN')}</p>
        <p><strong>Department:</strong> ${escapeHtml(g.department)}</p>
        <p><strong>Category:</strong> ${escapeHtml(g.category)}</p>
        <p><strong>Priority SLA:</strong> ${new Date(g.slaDeadline).toLocaleString('en-IN')}</p>
        <p><strong>Complainant:</strong> ${g.isAnonymous ? 'ANONYMOUS (WHISTLEBLOWER PROTECTED)' : escapeHtml(g.studentName)}</p>
        <p><strong>Statutory DPDP Consent:</strong> AFFIRMATIVE (SEC 6 VERIFIED)</p>
        <hr/>
        <p>Office of the Students' Union, University of Delhi South Campus (UDSC)</p>
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.print();
};

window.trackSpecificTicket = async function(token, skipHistory = false) {
  state.activeTab = 'track';
  state.searchToken = token;
  state.activeGrievance = repo.getByToken(token);
  state.trackerNotFound = false;
  if (!skipHistory && typeof window !== 'undefined' && window.history && window.history.pushState) {
    history.pushState({ tab: 'track', token }, '', `#track-${token}`);
  }
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!state.activeGrievance && token) {
    await repo.syncFromGoogleSheet();
    state.activeGrievance = repo.getByToken(token);
    state.trackerNotFound = Boolean(!state.activeGrievance);
    renderApp();
  }
};

window.handleTrackerSearch = async function(e) {
  if (e) e.preventDefault();
  const input = document.getElementById('trackerSearchInput');
  const token = input ? input.value.trim().toUpperCase() : '';
  state.searchToken = token;
  state.activeGrievance = repo.getByToken(token);
  state.trackerNotFound = false;
  
  if (!state.activeGrievance && token) {
    const submitBtn = e?.target?.querySelector('button[type="submit"]');
    const origBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) submitBtn.innerHTML = state.language === 'hi' ? 'सिंक हो रहा है...' : 'Syncing...';
    await repo.syncFromGoogleSheet();
    state.activeGrievance = repo.getByToken(token);
    state.trackerNotFound = Boolean(!state.activeGrievance);
    if (submitBtn && origBtnHtml) submitBtn.innerHTML = origBtnHtml;
  }
  renderApp();
};

let _lastModalInvoker = null;
function captureModalInvoker() {
  if (typeof document !== 'undefined' && document.activeElement && document.activeElement !== document.body) {
    _lastModalInvoker = document.activeElement;
  }
}
function focusModalHeading(selector) {
  if (typeof requestAnimationFrame !== 'function') return;
  requestAnimationFrame(() => {
    const el = document.querySelector(selector);
    if (el && typeof el.focus === 'function') {
      el.focus({ preventScroll: true });
    }
  });
}
function restoreModalInvoker() {
  const invoker = _lastModalInvoker;
  _lastModalInvoker = null;
  if (invoker && typeof invoker.focus === 'function' && typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => {
      if (invoker.isConnected) invoker.focus({ preventScroll: true });
    });
  }
}

function renderErasureConfirmDialog(ticketId) {
  const isHi = state.language === 'hi';
  return `
    <div class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm samadhan-modal-backdrop flex items-center justify-center p-4" role="alertdialog" aria-modal="true" aria-labelledby="erasureDialogTitle" aria-describedby="erasureDialogDesc" onclick="if (event.target === this) closeErasureDialog()">
      <div class="civic-card max-w-md w-full space-y-4 shadow-2xl border border-rose-500/30">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="w-10 h-10 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 flex items-center justify-center flex-shrink-0">
              ${iconSvg('alert', 'w-5 h-5')}
            </span>
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 block">DPDP Act 2023 • Section 12</span>
              <h2 id="erasureDialogTitle" class="text-base font-bold">
                ${isHi ? 'डेटा मिटाने का अधिकार (धारा 12)' : 'Exercise Right to Erasure'}
              </h2>
            </div>
          </div>
          <button type="button" onclick="closeErasureDialog()" aria-label="${isHi ? 'बंद करें' : 'Close dialog'}" class="min-w-[40px] min-h-[40px] rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 flex items-center justify-center text-slate-600 dark:text-zinc-400 font-bold">
            ✕
          </button>
        </div>
        <p id="erasureDialogDesc" class="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
          ${isHi
            ? 'क्या आप इस शिकायत को वापस लेकर अपना व्यक्तिगत डेटा स्थायी रूप से मिटाना चाहते हैं? यह प्रक्रिया अपरिवर्तनीय है।'
            : 'Are you sure you want to withdraw this grievance and permanently scrub all personal identifiers? This statutory action cannot be undone.'}
        </p>
        <div class="flex items-center justify-end gap-2.5 pt-2">
          <button type="button" id="erasureCancelBtn" onclick="closeErasureDialog()" class="btn btn-secondary btn-sm">
            ${isHi ? 'रद्द करें' : 'Cancel'}
          </button>
          <button type="button" onclick="confirmRightToErasure('${escapeHtml(ticketId)}')" class="btn btn-danger btn-sm">
            ${iconSvg('trash', 'w-4 h-4')}
            <span>${isHi ? 'स्थायी रूप से मिटाएं' : 'Erase My Data'}</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

window.exerciseRightToErasure = function(ticketId) {
  captureModalInvoker();
  state.erasureConfirmTicketId = ticketId;
  pushOverlayHistory('erasure');
  renderApp();
  focusModalHeading('#erasureCancelBtn');
};

window.closeErasureDialog = function(fromPopState = false) {
  state.erasureConfirmTicketId = null;
  clearOverlayHistory('erasure', fromPopState);
  renderApp();
  restoreModalInvoker();
};

window.confirmRightToErasure = function(ticketId) {
  const closedAt = new Date().toISOString();
  repo.update(ticketId, g => {
    g.status = 'WITHDRAWN_BY_STUDENT';
    g.title = '[WITHDRAWN & SCRUBBED UNDER DPDP SEC 12]';
    g.description = '[ERASED BY COMPLAINANT UNDER DPDP ACT 2023 SEC 12]';
    g.studentName = '[ERASED_UNDER_DPDP_SEC_12]';
    g.studentEmail = null;
    g.studentPhone = null;
    g.closedAt = closedAt;
    g.dpdpPurged = true;
    g.timeline.push({
      stage: 'WITHDRAWN_BY_STUDENT',
      timestamp: closedAt,
      note: state.language === 'hi' ? 'DPDP कानून 2023 की धारा 12 के तहत डेटा स्थायी रूप से मिटाया गया।' : 'Complainant exercised Section 12 Right to Erasure. Personal records permanently scrubbed on this browser.'
    });
    return g;
  });

  state.erasureConfirmTicketId = null;
  state.activeGrievance = repo.getAll().find(item => item.ticketId === ticketId);
  renderApp();
  showToast(state.language === 'hi'
    ? 'धारा 12 के तहत आपका व्यक्तिगत डेटा स्थानीय ब्राउज़र से मिटा दिया गया है।'
    : 'Personal identifiers permanently erased from local records under DPDP Section 12.');
};

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.submitSignalPhase) skipSubmissionSignalOverlay();
    if (state.erasureConfirmTicketId) closeErasureDialog();
    if (state.feedbackModalOpen) closeFeedbackModal();
    if (state.chatOpen) closePratibaddhaChat();
    if (state.welcomeModalOpen) closeWelcomeModal();
  }
});

