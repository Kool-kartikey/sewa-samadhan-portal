// SEWA SAMADHAN — UX Feedback Modal & System Highlights Welcome Guide (load order 6/7)
// ============================================================================
// 11.5 PORTAL UI/UX FEEDBACK & FEATURE WISHLIST ENGINE
// ============================================================================

const FEEDBACK_FOCUS_AREAS = [
  { id: 'General UI/UX', en: 'General UI/UX', hi: 'सामान्य UI/UX' },
  { id: 'Mobile Layout', en: 'Mobile Layout', hi: 'मोबाइल लेआउट' },
  { id: 'Filing Wizard', en: 'Filing Wizard', hi: 'शिकायत फॉर्म' },
  { id: 'Token Tracker', en: 'Token Tracker', hi: 'टोकन ट्रैकर' },
  { id: 'Bilingual (EN/HI)', en: 'Bilingual (EN/HI)', hi: 'हिंदी / अंग्रेज़ी' },
  { id: 'Stats & Ledger', en: 'Stats & Ledger', hi: 'आंकड़े व शीट' }
];

const FEEDBACK_SCALE_WORDS = {
  en: { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent' },
  hi: { 1: 'कमज़ोर', 2: 'ठीक', 3: 'अच्छा', 4: 'बहुत अच्छा', 5: 'उत्कृष्ट' }
};

function renderMobileFeedbackStrip() {
  return `
    <section class="md:hidden mt-6 civic-card civic-card-accent flex flex-col gap-3" aria-label="${t('feedback_strip_title')}">
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
          ${iconSvg('sparkles', 'w-4 h-4')}
        </div>
        <div class="min-w-0 flex-1">
          <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-teal-400 block">
            ${t('chat_front_badge')}
          </span>
          <h2 class="text-sm font-bold text-slate-900 dark:text-white leading-snug mt-0.5">
            ${t('feedback_strip_title')}
          </h2>
          <p class="text-xs text-slate-600 dark:text-zinc-400 mt-1 leading-relaxed">
            ${t('chat_front_desc')}
          </p>
        </div>
      </div>
      <div class="flex flex-wrap gap-2">
        <button type="button" onclick="openPratibaddhaChat()" class="btn btn-primary flex-1 min-w-[115px] text-xs justify-center">
          ${iconSvg('sparkles', 'w-4 h-4')}
          <span>${t('chat_open_btn')}</span>
        </button>
        <button type="button" onclick="openWelcomeModal()" class="btn btn-secondary min-w-[82px] text-xs justify-center">
          ${iconSvg('book', 'w-4 h-4 text-emerald-700 dark:text-emerald-400')}
          <span>${t('guide_btn_label')}</span>
        </button>
        <button type="button" onclick="openFeedbackModal('Mobile Inline Strip')" class="btn btn-secondary flex-1 min-w-[115px] text-xs justify-center">
          ${iconSvg('chat', 'w-4 h-4 text-teal-700 dark:text-teal-400')}
          <span>${t('feedback_strip_btn')}</span>
        </button>
      </div>
    </section>
  `;
}

function renderRatingScaleButtons(kind, selectedVal, label, hint) {
  const lang = state.language === 'hi' ? 'hi' : 'en';
  const words = FEEDBACK_SCALE_WORDS[lang];
  const hintId = `ratingHint_${kind}`;
  return `
    <fieldset class="space-y-2 border-0 p-0 m-0">
      <div class="flex items-baseline justify-between gap-2 flex-wrap">
        <legend class="text-xs font-bold text-slate-900 dark:text-white p-0">${label} <span class="text-rose-600 dark:text-rose-400" aria-hidden="true">*</span></legend>
        ${selectedVal > 0 ? `<span class="text-[11px] font-bold text-emerald-800 dark:text-emerald-400 tabular-nums">${selectedVal} / 5 • ${words[selectedVal]}</span>` : ''}
      </div>
      <p id="${hintId}" class="text-[11px] text-slate-600 dark:text-zinc-400">${hint}</p>
      <div class="rating-scale-group" role="radiogroup" aria-describedby="${hintId}">
        ${[1, 2, 3, 4, 5].map(score => {
          const isSelected = selectedVal === score;
          return `
            <button
              type="button"
              role="radio"
              aria-checked="${isSelected}"
              onclick="setFeedbackRating('${kind}', ${score})"
              class="rating-scale-btn ${isSelected ? 'selected' : ''}"
            >
              <span class="text-sm font-extrabold tabular-nums leading-none">${score}</span>
              <span class="text-[10px] font-semibold leading-tight text-center">${words[score]}</span>
            </button>
          `;
        }).join('')}
      </div>
    </fieldset>
  `;
}

function renderFeedbackModal() {
  const isHi = state.language === 'hi';
  const submitted = state.feedbackSubmittedRecord;

  return `
    <div class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm samadhan-modal-backdrop flex items-center justify-center p-2.5 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="feedbackModalTitle" onclick="if (event.target === this) closeFeedbackModal()">
      <div id="feedbackModalPanel" class="civic-card civic-card-accent !p-0 w-full sm:max-w-xl max-h-[86dvh] sm:max-h-[88dvh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <!-- Sticky Modal Header (Always visible on mobile viewports, never clipped at top) -->
        <div class="flex-shrink-0 px-4 pt-3.5 pb-3 border-b border-slate-200 dark:border-zinc-800 flex items-start justify-between gap-3">
          <div class="flex items-start gap-2.5 sm:gap-3 min-w-0">
            <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
              ${iconSvg('chat', 'w-4 h-4 sm:w-5 sm:h-5')}
            </div>
            <div class="min-w-0">
              <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-teal-400 block">
                ${t('feedback_badge')}
              </span>
              <h2 id="feedbackModalTitle" class="text-sm sm:text-lg font-extrabold leading-snug">
                ${t('feedback_modal_title')}
              </h2>
              <p class="text-[11px] sm:text-xs text-slate-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                ${t('feedback_modal_sub')}
              </p>
            </div>
          </div>
          <button type="button" onclick="closeFeedbackModal()" aria-label="${t('feedback_cancel_btn')}" class="min-w-[40px] min-h-[40px] rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 flex items-center justify-center text-slate-600 dark:text-zinc-400 font-bold flex-shrink-0">
            ✕
          </button>
        </div>

        ${submitted ? `
          <div id="feedbackModalBody" class="flex-1 min-h-0 overflow-y-auto px-4 py-6 text-center space-y-4 overscroll-contain">
            <div class="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              ${iconSvg('check', 'w-6 h-6')}
            </div>
            <div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">${t('feedback_success_title')}</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-1 max-w-md mx-auto">${t('feedback_success_desc')}</p>
            </div>
            <div class="civic-well max-w-sm mx-auto space-y-2 text-xs">
              <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">${t('feedback_success_id')}</span>
              <div class="font-mono text-base font-extrabold text-slate-900 dark:text-emerald-300">${escapeHtml(submitted.feedbackId)}</div>
              <div class="flex items-center justify-center gap-4 pt-1 text-[11px] font-semibold text-slate-600 dark:text-zinc-300">
                <span>UI: ${submitted.uiRating}/5</span>
                <span>•</span>
                <span>UX: ${submitted.uxRating}/5</span>
              </div>
            </div>
            <button type="button" onclick="closeFeedbackModal()" class="btn btn-primary btn-sm">
              ${t('feedback_done_btn')}
            </button>
          </div>
        ` : `
          <!-- Independently Scrollable Body -->
          <div id="feedbackModalBody" class="flex-1 min-h-0 overflow-y-auto px-4 pt-3.5 pb-6 space-y-4 overscroll-contain" tabindex="0" role="region" aria-label="${t('feedback_modal_title')}">
            <div class="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/25 flex items-start gap-2.5 text-xs text-slate-700 dark:text-zinc-300">
              <span class="text-emerald-700 dark:text-emerald-400 flex-shrink-0 mt-0.5">${iconSvg('shield', 'w-4 h-4')}</span>
              <p class="leading-relaxed text-[11px] sm:text-xs">${t('feedback_privacy_notice')}</p>
            </div>

            ${state.feedbackError ? `
              <div role="alert" class="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-2">
                ${iconSvg('alert', 'w-4 h-4 flex-shrink-0')}
                <span>${escapeHtml(state.feedbackError)}</span>
              </div>
            ` : ''}

            ${renderRatingScaleButtons('ui', state.feedbackUiRating, t('feedback_ui_label'), t('feedback_ui_hint'))}
            ${renderRatingScaleButtons('ux', state.feedbackUxRating, t('feedback_ux_label'), t('feedback_ux_hint'))}

            <div class="space-y-2">
              <label class="text-xs font-bold text-slate-900 dark:text-white block">${t('feedback_focus_label')}</label>
              <div class="flex flex-wrap gap-2">
                ${FEEDBACK_FOCUS_AREAS.map(area => `
                  <button type="button" onclick="setFeedbackFocusArea('${area.id}')" class="feedback-focus-chip ${state.feedbackFocusArea === area.id ? 'active' : ''}">
                    ${isHi ? area.hi : area.en}
                  </button>
                `).join('')}
              </div>
            </div>

            <div>
              <div class="flex items-center justify-between gap-2 mb-1">
                <label for="feedbackUiNotesInput" class="form-label mb-0">${t('feedback_notes_label')}</label>
                <span class="text-[10px] font-mono text-slate-500 dark:text-zinc-400 tabular-nums">${(state.feedbackUiNotes || '').length}/1000</span>
              </div>
              <textarea
                id="feedbackUiNotesInput"
                maxlength="1000"
                rows="3"
                oninput="state.feedbackUiNotes = this.value"
                placeholder="${t('feedback_notes_ph')}"
                class="form-textarea text-xs sm:text-sm"
              >${escapeHtml(state.feedbackUiNotes)}</textarea>
            </div>

            <div>
              <div class="flex items-center justify-between gap-2 mb-1">
                <label for="feedbackFeaturesInput" class="form-label mb-0">${t('feedback_features_label')}</label>
                <span class="text-[10px] font-mono text-slate-500 dark:text-zinc-400 tabular-nums">${(state.feedbackFeatures || '').length}/1000</span>
              </div>
              <textarea
                id="feedbackFeaturesInput"
                maxlength="1000"
                rows="2"
                oninput="state.feedbackFeatures = this.value"
                placeholder="${t('feedback_features_ph')}"
                class="form-textarea text-xs sm:text-sm"
              >${escapeHtml(state.feedbackFeatures)}</textarea>
            </div>
          </div>

          <!-- Sticky Action Footer -->
          <div class="flex-shrink-0 px-4 py-3 border-t border-slate-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 flex items-center justify-end gap-2.5">
            <button type="button" onclick="closeFeedbackModal()" class="btn btn-secondary btn-sm">
              ${t('feedback_cancel_btn')}
            </button>
            <button type="button" onclick="submitPortalFeedback()" class="btn btn-primary btn-sm">
              ${iconSvg('check', 'w-4 h-4')}
              <span>${t('feedback_submit_btn')}</span>
            </button>
          </div>
        `}
      </div>
    </div>
  `;
}

function syncFeedbackInputsToState() {
  const uiNotesEl = document.getElementById('feedbackUiNotesInput');
  const featuresEl = document.getElementById('feedbackFeaturesInput');
  if (uiNotesEl) state.feedbackUiNotes = uiNotesEl.value;
  if (featuresEl) state.feedbackFeatures = featuresEl.value;
}

window.openFeedbackModal = function(sourceLabel = '') {
  captureModalInvoker();
  if (state.activeTab === 'register' && state.wizardStep === 2) {
    syncDraftInputsToState();
  }
  state.feedbackModalOpen = true;
  state.feedbackError = null;
  state.feedbackSubmittedRecord = null;
  state.feedbackSource = sourceLabel || '';
  pushOverlayHistory('feedback');
  renderApp();
  focusModalHeading('#feedbackModalPanel button[aria-label]');
};

window.closeFeedbackModal = function(fromPopState = false) {
  syncFeedbackInputsToState();
  state.feedbackModalOpen = false;
  state.feedbackError = null;
  clearOverlayHistory('feedback', fromPopState);
  renderApp();
  restoreModalInvoker();
};

function renderWithFeedbackModalScroll(updater) {
  const prevBody = document.getElementById('feedbackModalBody');
  const savedScrollTop = prevBody ? prevBody.scrollTop : 0;
  updater();
  renderApp();
  const nextBody = document.getElementById('feedbackModalBody');
  if (nextBody) {
    nextBody.scrollTop = savedScrollTop;
  }
}

window.setFeedbackRating = function(kind, score) {
  syncFeedbackInputsToState();
  const numericScore = Math.max(1, Math.min(5, parseInt(score, 10) || 0));
  renderWithFeedbackModalScroll(() => {
    if (kind === 'ui') state.feedbackUiRating = numericScore;
    if (kind === 'ux') state.feedbackUxRating = numericScore;
    state.feedbackError = null;
  });
};

window.setFeedbackFocusArea = function(areaId) {
  syncFeedbackInputsToState();
  renderWithFeedbackModalScroll(() => {
    state.feedbackFocusArea = areaId;
  });
};

function syncFeedbackToGoogleSheet(record, turnstileToken = null) {
  try {
    const existing = JSON.parse(localStorage.getItem('samadhan_portal_feedback_log') || '[]');
    existing.unshift(record);
    localStorage.setItem('samadhan_portal_feedback_log', JSON.stringify(existing.slice(0, 25)));
  } catch (e) {}

  if (EDGE_GATEWAY_URL && turnstileToken && typeof fetch !== 'undefined') {
    return fetch(`${EDGE_GATEWAY_URL}/v1/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...record, turnstileToken })
    })
      .then(res => res.ok)
      .catch(err => {
        console.warn('Feedback edge sync warning:', err);
        return false;
      });
  }

  if (!EDGE_GATEWAY_URL) {
    const webhookUrl = getGoogleSheetWebhookUrl();
    if (webhookUrl && typeof fetch !== 'undefined') {
      try {
        fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record)
        }).catch(err => console.warn('Feedback sync warning:', err));
      } catch (err) {
        console.warn('Feedback sync dispatch error:', err);
      }
    }
  }
  return Promise.resolve(false);
}

window.submitPortalFeedback = async function() {
  syncFeedbackInputsToState();
  state.feedbackError = null;

  const uiRating = parseInt(state.feedbackUiRating, 10) || 0;
  const uxRating = parseInt(state.feedbackUxRating, 10) || 0;
  if (uiRating < 1 || uiRating > 5 || uxRating < 1 || uxRating > 5) {
    state.feedbackError = t('feedback_err_ratings');
    renderApp();
    return;
  }

  const nowMs = Date.now();
  if (state.lastFeedbackAt && (nowMs - state.lastFeedbackAt) < 20000) {
    state.feedbackError = t('feedback_err_cooldown');
    renderApp();
    return;
  }

  let turnstileToken = null;
  if (EDGE_GATEWAY_URL && !(typeof navigator !== 'undefined' && navigator.onLine === false)) {
    const ts = await requestTurnstileToken('feedback');
    if (!ts.ok) {
      state.feedbackError = state.language === 'hi'
        ? 'सुरक्षा सत्यापन पूर्ण नहीं हो सका। कृपया पुनः प्रयास करें।'
        : 'Security verification could not be completed. Please try again.';
      renderApp();
      return;
    }
    turnstileToken = ts.token;
  }

  state.lastFeedbackAt = nowMs;
  try {
    localStorage.setItem('samadhan_last_feedback_at', String(nowMs));
  } catch (e) {}

  const viewportTag = (typeof window !== 'undefined' && window.innerWidth < 768) ? 'Mobile' : 'Desktop';
  const langTag = state.language === 'hi' ? 'HI' : 'EN';
  const sourceSuffix = state.feedbackSource ? ` • ${state.feedbackSource}` : '';
  const feedbackId = `FB-2026-${cryptoRandomString(6)}`;

  const payload = {
    action: 'submitFeedback',
    feedbackId,
    timestamp: sanitizeSpreadsheetCell(new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })),
    uiRating,
    uxRating,
    focusArea: sanitizeSpreadsheetCell(state.feedbackFocusArea || 'General UI/UX'),
    uiFeedback: sanitizeSpreadsheetCell(String(state.feedbackUiNotes || '').trim().substring(0, 1000)),
    featureWishlist: sanitizeSpreadsheetCell(String(state.feedbackFeatures || '').trim().substring(0, 1000)),
    context: sanitizeSpreadsheetCell(`${viewportTag} • ${langTag} • ${state.activeTab}${sourceSuffix}`)
  };

  syncFeedbackToGoogleSheet(payload, turnstileToken);

  state.feedbackSubmittedRecord = payload;
  state.feedbackUiRating = 0;
  state.feedbackUxRating = 0;
  state.feedbackUiNotes = '';
  state.feedbackFeatures = '';
  state.feedbackError = null;
  renderApp();
  showToast(state.language === 'hi'
    ? 'आपकी UI/UX प्रतिक्रिया दर्ज हो गई है। धन्यवाद!'
    : 'Portal UI/UX feedback logged. Thank you!');
};

window.resetWizard = function() {
  clearSavedDraft();
  state.wizardStep = 1;
  state.draftTitle = '';
  state.draftDesc = '';
  state.draftDept = UDSC_DEPARTMENTS[0].id;
  state.draftDate = '';
  state.draftName = '';
  state.draftEmail = '';
  state.draftPhone = '';
  state.formError = null;
  state.lastSubmittedGrievance = null;
  state.isAnonymous = false;
  state.activeTab = 'register';
  renderApp();
};

// ============================================================================
// 11.55 SYSTEM HIGHLIGHTS WELCOME MODAL & PORTAL GUIDE
// ============================================================================

window.openWelcomeModal = function() {
  captureModalInvoker();
  const savedSeen = typeof localStorage !== 'undefined' && localStorage.getItem(WELCOME_SEEN_KEY) === '1';
  state.welcomeDontShowAgain = savedSeen || state.welcomeDontShowAgain !== false;
  state.welcomeModalOpen = true;
  pushOverlayHistory('welcome');
  renderApp();
  focusModalHeading('#welcomeModalPanel button[onclick="closeWelcomeModal()"]');
};

window.closeWelcomeModal = function(fromPopState = false) {
  const chk = typeof document !== 'undefined' ? document.getElementById('welcomeDontShowChk') : null;
  if (chk) state.welcomeDontShowAgain = Boolean(chk.checked);
  if (typeof localStorage !== 'undefined') {
    try {
      if (state.welcomeDontShowAgain) {
        localStorage.setItem(WELCOME_SEEN_KEY, '1');
      } else {
        localStorage.removeItem(WELCOME_SEEN_KEY);
      }
    } catch (e) {}
  }
  state.welcomeModalOpen = false;
  clearOverlayHistory('welcome', fromPopState);
  renderApp();
  restoreModalInvoker();
};

window.jumpFromWelcomeGuide = function(actionType) {
  if (actionType === 'chat') {
    closeWelcomeModal(true);
    replaceOverlayHistory('welcome', 'chat');
    openPratibaddhaChat(true);
    return;
  }
  closeWelcomeModal(true);
  if (actionType === 'track') {
    navigateTab('track');
    return;
  }
  navigateTab('register');
};

function renderWelcomeHighlightsModal() {
  const isHi = state.language === 'hi';
  const cards = [
    {
      icon: 'bolt',
      color: 'text-teal-700 dark:text-teal-400 bg-teal-500/15 border-teal-500/30',
      title: isHi ? '90-सेकंड शिकायत व स्वतः-सहेजा गया ड्राफ्ट' : '90-Second Filing & Auto-Saved Drafts',
      desc: isHi
        ? 'श्रेणी चुनें, विवरण लिखें, और DPDP सहमति दें। गैर-व्यक्तिगत ड्राफ्ट ब्राउज़र में स्वतः सुरक्षित रहते हैं।'
        : 'Pick category, describe the issue, and affirm DPDP consent. Non-PII drafts auto-save across accidental refreshes.'
    },
    {
      icon: 'lock',
      color: 'text-rose-700 dark:text-rose-400 bg-rose-500/15 border-rose-500/30',
      title: POSH_DIRECT_REDIRECT_ONLY
        ? (isHi ? 'गोपनीयता एवं POSH / ICC सीधी रिपोर्टिंग' : 'Zero-PII Filing & Direct POSH / ICC Notice')
        : (isHi ? 'गोपनीय / POSH व शून्य-पहचान सुरक्षा' : 'Zero-PII Anonymous & Private POSH Vault'),
      desc: POSH_DIRECT_REDIRECT_ONLY
        ? (isHi
          ? 'औपचारिक ICC स्वीकृति लंबित होने तक यह पोर्टल एंटी-रैगिंग, POSH व सुरक्षा शिकायतें संग्रहित नहीं करता — सीधे DU प्रॉक्टर/प्रशासन को भेजें। अन्य शिकायतों का विवरण सार्वजनिक शीट पर छिपा रहता है और केवल सत्यापित पदाधिकारियों को निजी वॉल्ट में दिखता है।'
          : 'While formal Union–ICC handover approval is pending, Anti-Ragging, POSH & Safety matters are redirected directly to DU Proctor/UDSC authorities (not stored here). For other categories, specifics stay masked on public Sheets and accessible only to RBAC-verified executives.')
        : (isHi
          ? 'सुरक्षा/POSH मामलों के शीर्षक व विवरण सार्वजनिक शीट पर छिपे रहते हैं, जबकि सत्यापित छात्र संघ पदाधिकारी निजी तिजोरी में पूरा संदर्भ देख सकते हैं।'
          : 'POSH/Safety specifics stay masked on public Sheets while verified Union executives view full non-PII case context securely.')
    },
    {
      icon: 'search',
      color: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
      title: isHi ? 'लाइव टोकन ट्रैकिंग व त्वरित चिप्स' : 'Live 5-Stage SLA Tracker & Quick Tokens',
      desc: isHi
        ? '24h / 72h / 7d SLA के साथ प्रगति देखें। इस ब्राउज़र से दर्ज टोकन "स्थिति देखें" में एक-क्लिक चिप्स के रूप में मिलते हैं।'
        : 'Track every grievance across 5 live stages with 24h–7d SLAs, plus one-tap "My Filed Tokens" chips in Track Status.'
    },
    {
      icon: 'sparkles',
      color: 'text-indigo-700 dark:text-indigo-400 bg-indigo-500/15 border-indigo-500/30',
      title: isHi ? 'प्रतिबद्ध (Pratibaddha) व DPDP धारा 12' : 'Pratibaddha Concierge & DPDP Erasure',
      desc: isHi
        ? 'सत्यापित UDSC जानकारी व केस स्थिति तुरंत पूछें, या धारा 12 के तहत कभी भी अपना व्यक्तिगत डेटा मिटाएं।'
        : 'Ask Pratibaddha about .south.du.ac.in / UDSC officials or ticket updates, and erase local personal records anytime.'
    }
  ];

  return `
    <div class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm samadhan-modal-backdrop flex items-center justify-center p-2.5 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="welcomeModalTitle" onclick="if (event.target === this) closeWelcomeModal()">
      <div id="welcomeModalPanel" class="civic-card civic-card-accent !p-0 w-full sm:max-w-2xl max-h-[86dvh] sm:max-h-[88dvh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <!-- Sticky Modal Header -->
        <div class="flex-shrink-0 px-4 pt-3.5 pb-3 border-b border-slate-200 dark:border-zinc-800 flex items-start justify-between gap-3">
          <div class="flex items-start gap-2.5 sm:gap-3 min-w-0">
            <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
              ${iconSvg('book', 'w-4 h-4 sm:w-5 sm:h-5')}
            </div>
            <div class="min-w-0">
              <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-teal-400 block">
                ${t('welcome_badge')}
              </span>
              <h2 id="welcomeModalTitle" class="text-sm sm:text-lg font-extrabold leading-snug">
                ${t('welcome_title')}
              </h2>
              <p class="text-[11px] sm:text-xs text-slate-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                ${t('welcome_sub')}
              </p>
            </div>
          </div>
          <button type="button" onclick="closeWelcomeModal()" aria-label="${t('welcome_cta')}" class="min-w-[40px] min-h-[40px] rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 flex items-center justify-center text-slate-600 dark:text-zinc-400 font-bold flex-shrink-0">
            ✕
          </button>
        </div>

        <!-- Scrollable Highlights Body -->
        <div id="welcomeModalBody" class="flex-1 min-h-0 overflow-y-auto px-4 py-3.5 space-y-3.5 overscroll-contain">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${cards.map(c => `
              <div class="p-3.5 rounded-xl civic-well space-y-1.5 border border-slate-200/80 dark:border-zinc-800">
                <div class="flex items-center gap-2">
                  <span class="w-7 h-7 rounded-lg border flex items-center justify-center flex-shrink-0 ${c.color}">
                    ${iconSvg(c.icon, 'w-3.5 h-3.5')}
                  </span>
                  <h3 class="text-xs sm:text-sm font-bold leading-snug text-slate-900 dark:text-white">
                    ${escapeHtml(c.title)}
                  </h3>
                </div>
                <p class="text-[11px] sm:text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  ${escapeHtml(c.desc)}
                </p>
              </div>
            `).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-2 pt-1">
            <button type="button" onclick="jumpFromWelcomeGuide('register')" class="btn btn-secondary btn-sm text-xs">
              ${iconSvg('edit', 'w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400')}
              <span>${isHi ? 'शिकायत दर्ज करें' : 'File a Grievance'}</span>
            </button>
            <button type="button" onclick="jumpFromWelcomeGuide('track')" class="btn btn-secondary btn-sm text-xs">
              ${iconSvg('search', 'w-3.5 h-3.5 text-teal-700 dark:text-teal-400')}
              <span>${isHi ? 'टोकन ट्रैक करें' : 'Track Status'}</span>
            </button>
            <button type="button" onclick="jumpFromWelcomeGuide('chat')" class="btn btn-secondary btn-sm text-xs">
              ${iconSvg('sparkles', 'w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400')}
              <span>${t('chat_open_btn')}</span>
            </button>
          </div>
        </div>

        <!-- Sticky Footer -->
        <div class="flex-shrink-0 px-4 py-3 border-t border-slate-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <label class="inline-flex items-center gap-2 text-[11px] sm:text-xs text-slate-700 dark:text-zinc-300 cursor-pointer select-none">
            <input type="checkbox" id="welcomeDontShowChk" ${state.welcomeDontShowAgain ? 'checked' : ''} onchange="state.welcomeDontShowAgain = this.checked" class="w-4 h-4 accent-emerald-700 rounded flex-shrink-0" />
            <span>${t('welcome_dont_show')}</span>
          </label>
          <button type="button" onclick="closeWelcomeModal()" class="btn btn-primary btn-sm text-xs whitespace-nowrap justify-center">
            <span>${t('welcome_cta')}</span>
            ${iconSvg('arrowRight', 'w-3.5 h-3.5')}
          </button>
        </div>
      </div>
    </div>
  `;
}

