// SEWA SAMADHAN — Pratibaddha Chat Controller, Popstate & Init (load order 7/7)
// ============================================================================
// 11.6 PRATIBADDHA (प्रतिबद्ध) — EMBEDDED CONCIERGE & CHAT CONTROLLER
// ============================================================================

function formatChatMarkdownSafe(rawText) {
  let safe = escapeHtml(rawText || '');
  safe = safe.replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-slate-900 dark:text-white">$1</strong>');
  safe = safe.replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-black/5 dark:bg-white/10 font-mono text-[11px]">$1</code>');
  return safe.replace(/\n/g, '<br/>');
}

function getDefaultWelcomeMessages() {
  const isHi = state.language === 'hi';
  return [
    {
      role: 'bot',
      isDefaultWelcome: true,
      title: isHi ? 'प्रतिबद्ध (Pratibaddha) में आपका स्वागत है' : 'Welcome to Pratibaddha (प्रतिबद्ध)',
      text: isHi
        ? 'मैं सत्यापित **UDSC / .south.du.ac.in** जानकारी व **समाधान** शिकायत लेज़र से जुड़ा हूँ। नीचे कोई प्रश्न चुनें या सीधे पूछें।'
        : 'Grounded in verified **UDSC / .south.du.ac.in** records & the live **SEWA SAMADHAN Portal** ledger. Pick a prompt or ask your question below.',
      sourceType: 'WELCOME',
      actions: [
        { type: 'open_feedback', label: isHi ? '1–5 UI/UX प्रतिक्रिया दें' : 'Rate Portal UI/UX (1–5)' }
      ]
    }
  ];
}

function renderPratibaddhaFrontBar() {
  const isHi = state.language === 'hi';
  return `
    <section class="hidden md:block pratibaddha-front-card p-4 space-y-3" aria-label="${t('chat_front_badge')}">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-9 h-9 rounded-xl bg-emerald-700 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-sm flex items-center justify-center flex-shrink-0">
            ${iconSvg('sparkles', 'w-4 h-4')}
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-sm font-extrabold text-slate-950 dark:text-white tracking-tight">
                ${isHi ? 'प्रतिबद्ध (Pratibaddha)' : 'Pratibaddha (प्रतिबद्ध)'}
              </span>
              <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 dark:bg-emerald-400 dark:text-zinc-950 border border-emerald-500/40">
                ${isHi ? 'सत्यापित UDSC सहायक' : 'Verified UDSC Concierge'}
              </span>
            </div>
            <p class="text-xs text-slate-700 dark:text-zinc-300 font-medium leading-snug mt-0.5">
              ${t('chat_front_desc')}
            </p>
          </div>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" onclick="openWelcomeModal()" class="btn btn-secondary btn-sm text-xs whitespace-nowrap">
            ${iconSvg('book', 'w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400')}
            <span>${t('guide_btn_label')}</span>
          </button>
          <button type="button" onclick="openFeedbackModal('Front Bar Shortcut')" class="btn btn-secondary btn-sm text-xs whitespace-nowrap">
            ${iconSvg('chat', 'w-3.5 h-3.5 text-teal-700 dark:text-teal-400')}
            <span>${t('feedback_strip_btn')}</span>
          </button>
        </div>
      </div>

      <form onsubmit="submitPratibaddhaFrontBar(event)" class="flex items-center gap-2">
        <label for="pratibaddhaFrontInput" class="sr-only">${t('chat_input_ph')}</label>
        <input
          id="pratibaddhaFrontInput"
          type="text"
          maxlength="240"
          placeholder="${t('chat_input_ph')}"
          class="form-input py-2 text-xs sm:text-sm min-h-[42px] flex-1"
        />
        <button type="submit" class="btn btn-primary btn-sm text-xs whitespace-nowrap min-h-[42px]">
          ${iconSvg('arrowRight', 'w-3.5 h-3.5')}
          <span>${t('chat_send_btn')}</span>
        </button>
      </form>

      <div class="flex flex-wrap gap-1.5">
        <button type="button" onclick="askPratibaddhaQuick('Who is the Director of South Delhi Campus?')" class="pratibaddha-quick-chip">
          ${isHi ? 'UDSC निदेशक कौन हैं?' : 'Director of UDSC'}
        </button>
        <button type="button" onclick="askPratibaddhaQuick('Who is President and Vice-President of SDC Students Union 2026/27?')" class="pratibaddha-quick-chip">
          ${isHi ? 'छात्र संघ 2026/27' : 'Students\' Union 2026/27'}
        </button>
        <button type="button" onclick="askPratibaddhaQuick('How do I check my grievance status?')" class="pratibaddha-quick-chip">
          ${isHi ? 'शिकायत स्टेटस जांचें' : 'Check Case Status'}
        </button>
      </div>
    </section>
  `;
}

function renderPratibaddhaDrawer() {
  const isHi = state.language === 'hi';
  const messages = (!state.chatMessages.length || (state.chatMessages.length === 1 && state.chatMessages[0].isDefaultWelcome))
    ? getDefaultWelcomeMessages()
    : state.chatMessages;

  return `
    <div class="fixed inset-0 md:inset-auto md:bottom-5 md:right-5 z-50 bg-black/60 md:bg-transparent samadhan-modal-backdrop flex items-end md:block" role="dialog" aria-modal="true" aria-labelledby="pratibaddhaTitle" onclick="if (event.target === this) closePratibaddhaChat()">
      <div class="pratibaddha-drawer w-full md:w-[410px] h-[84dvh] max-h-[84dvh] md:h-[min(570px,82dvh)] md:max-h-[82dvh] rounded-t-2xl md:rounded-2xl flex flex-col overflow-hidden">
        <!-- Drawer Header -->
        <div class="px-4 py-3 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between gap-2 bg-slate-50/80 dark:bg-zinc-900/90">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
              ${iconSvg('sparkles', 'w-4 h-4')}
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <h2 id="pratibaddhaTitle" class="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                  ${isHi ? 'प्रतिबद्ध (Pratibaddha)' : 'Pratibaddha (प्रतिबद्ध)'}
                </h2>
                <span class="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" aria-hidden="true"></span>
              </div>
              <p class="text-[10px] text-slate-500 dark:text-zinc-400 truncate">
                ${isHi ? 'शून्य-भ्रम (Hallucination-Free) • .south.du.ac.in / UDSC' : 'Grounded UDSC Concierge • Zero Hallucinations'}
              </p>
            </div>
          </div>
          <button type="button" onclick="closePratibaddhaChat()" aria-label="${t('chat_close_btn')}" class="min-w-[40px] min-h-[40px] rounded-full hover:bg-slate-200 dark:hover:bg-zinc-800 flex items-center justify-center text-slate-600 dark:text-zinc-400 font-bold flex-shrink-0">
            ✕
          </button>
        </div>

        <!-- Quick Prompts Strip -->
        <div class="px-3 py-2 border-b border-slate-200 dark:border-zinc-800 flex items-center gap-1.5 overflow-x-auto pratibaddha-chip-scroll bg-white/60 dark:bg-zinc-950/40" aria-label="${isHi ? 'त्वरित प्रश्न' : 'Quick prompts'}">
          <button type="button" onclick="askPratibaddhaQuick('Who is the Director of South Delhi Campus?')" class="pratibaddha-quick-chip">
            ${isHi ? 'निदेशक (UDSC)' : 'Director UDSC'}
          </button>
          <button type="button" onclick="askPratibaddhaQuick('Who are the SDC Students Union 2026/27 office bearers?')" class="pratibaddha-quick-chip">
            ${isHi ? 'छात्र संघ 2026/27' : 'Union 2026/27'}
          </button>
          <button type="button" onclick="askPratibaddhaQuick('Check my grievance status')" class="pratibaddha-quick-chip">
            ${isHi ? 'शिकायत स्थिति' : 'Case Status'}
          </button>
          <button type="button" onclick="closePratibaddhaChat(); openWelcomeModal();" class="pratibaddha-quick-chip">
            ${t('guide_btn_label')}
          </button>
          <button type="button" onclick="openFeedbackModal('Pratibaddha Quick Bar')" class="pratibaddha-quick-chip">
            ${isHi ? 'UI/UX प्रतिक्रिया' : 'Rate UI/UX'}
          </button>
        </div>

        <!-- Scrollable Message Transcript -->
        <div id="pratibaddhaMsgList" class="flex-1 overflow-y-auto p-3.5 space-y-3">
          ${messages.map(msg => {
            if (msg.role === 'user') {
              return `<div class="pratibaddha-msg-user">${escapeHtml(msg.text)}</div>`;
            }
            return `
              <div class="pratibaddha-msg-bot space-y-2">
                ${msg.title ? `<div class="text-xs font-extrabold text-emerald-800 dark:text-emerald-400">${escapeHtml(msg.title)}</div>` : ''}
                <div class="leading-relaxed">${formatChatMarkdownSafe(msg.text)}</div>
                ${msg.sourceUrl ? `
                  <div class="pt-1 border-t border-slate-200 dark:border-zinc-700/70">
                    <a href="${escapeHtml(msg.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 dark:text-teal-400 hover:underline">
                      <span>${escapeHtml(msg.sourceLabel || 'Verified Official Source')}</span>
                      ${iconSvg('external', 'w-3 h-3')}
                    </a>
                  </div>
                ` : ''}
                ${Array.isArray(msg.actions) && msg.actions.length ? `
                  <div class="flex flex-wrap gap-1.5 pt-1">
                    ${msg.actions.map(act => {
                      if (act.type === 'open_feedback') {
                        return `<button type="button" onclick="closePratibaddhaChat(); openFeedbackModal('Pratibaddha Action')" class="btn btn-primary btn-sm text-[11px] py-1 px-2.5 min-h-[34px]">${escapeHtml(act.label)}</button>`;
                      }
                      if (act.type === 'track_token') {
                        return `<button type="button" onclick="closePratibaddhaChat(); trackSpecificTicket('${escapeHtml(act.token || '')}')" class="btn btn-primary btn-sm text-[11px] py-1 px-2.5 min-h-[34px]">${escapeHtml(act.label)}</button>`;
                      }
                      if (act.type === 'navigate') {
                        return `<button type="button" onclick="closePratibaddhaChat(); navigateTab('${escapeHtml(act.tab || 'track')}')" class="btn btn-secondary btn-sm text-[11px] py-1 px-2.5 min-h-[34px]">${escapeHtml(act.label)}</button>`;
                      }
                      if (act.type === 'prompt') {
                        return `<button type="button" onclick="askPratibaddhaQuick('${escapeHtml(act.value || '')}')" class="pratibaddha-quick-chip">${escapeHtml(act.label)}</button>`;
                      }
                      return '';
                    }).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
          ${state.chatBusy ? `
            <div class="pratibaddha-msg-bot text-xs text-slate-500 dark:text-zinc-400">
              ${isHi ? 'सत्यापित स्रोत व लेज़र जांचे जा रहे हैं...' : 'Checking verified UDSC records & live ledger...'}
            </div>
          ` : ''}
        </div>

        <!-- Composer -->
        <form onsubmit="submitPratibaddhaForm(event)" class="p-3 border-t border-slate-200 dark:border-zinc-800 flex items-center gap-2 bg-white dark:bg-zinc-900">
          <label for="pratibaddhaDrawerInput" class="sr-only">${t('chat_input_ph')}</label>
          <input
            id="pratibaddhaDrawerInput"
            type="text"
            maxlength="240"
            value="${escapeHtml(state.chatInput)}"
            oninput="state.chatInput = this.value"
            placeholder="${t('chat_input_ph')}"
            class="form-input py-2 text-xs sm:text-sm min-h-[42px] flex-1"
          />
          <button type="submit" ${state.chatBusy ? 'disabled' : ''} class="btn btn-primary btn-sm text-xs whitespace-nowrap min-h-[42px]">
            ${iconSvg('arrowRight', 'w-4 h-4')}
            <span>${t('chat_send_btn')}</span>
          </button>
        </form>
      </div>
    </div>
  `;
}

function scrollPratibaddhaToBottom() {
  const el = document.getElementById('pratibaddhaMsgList');
  if (el) el.scrollTop = el.scrollHeight;
}

window.openPratibaddhaChat = function(skipHistoryPush = false) {
  captureModalInvoker();
  if (state.activeTab === 'register' && state.wizardStep === 2) {
    syncDraftInputsToState();
  }
  state.chatOpen = true;
  if (!state.chatMessages.length) {
    state.chatMessages = getDefaultWelcomeMessages();
  }
  if (!skipHistoryPush) {
    pushOverlayHistory('chat');
  }
  renderApp();
  scrollPratibaddhaToBottom();
  focusModalHeading('#pratibaddhaDrawerInput');
};

window.closePratibaddhaChat = function(fromPopState = false) {
  const drawerEl = document.getElementById('pratibaddhaDrawerInput');
  if (drawerEl) state.chatInput = drawerEl.value;
  state.chatOpen = false;
  clearOverlayHistory('chat', fromPopState);
  renderApp();
  restoreModalInvoker();
};

window.submitPratibaddhaFrontBar = function(e) {
  if (e) e.preventDefault();
  const frontEl = document.getElementById('pratibaddhaFrontInput');
  const q = frontEl ? frontEl.value.trim() : '';
  if (!q) {
    openPratibaddhaChat();
    return;
  }
  frontEl.value = '';
  askPratibaddhaQuick(q);
};

window.submitPratibaddhaForm = function(e) {
  if (e) e.preventDefault();
  const drawerEl = document.getElementById('pratibaddhaDrawerInput');
  const q = (drawerEl ? drawerEl.value : state.chatInput).trim();
  if (!q || state.chatBusy) return;
  state.chatInput = '';
  askPratibaddhaQuick(q);
};

window.askPratibaddhaQuick = async function(rawQuery) {
  const query = String(rawQuery || '').trim();
  if (!query || state.chatBusy) return;

  if (!state.chatMessages.length) {
    state.chatMessages = getDefaultWelcomeMessages();
  }
  state.chatOpen = true;
  state.chatMessages.push({ role: 'user', text: query });
  state.chatInput = '';

  const engine = typeof window !== 'undefined' ? window.PratibaddhaEngine : null;
  if (!engine) {
    state.chatMessages.push({
      role: 'bot',
      title: 'Pratibaddha Engine Loading',
      text: 'Please wait a moment and try again.'
    });
    renderApp();
    scrollPratibaddhaToBottom();
    return;
  }

  const detectedToken = engine.detectTrackingToken(query);
  if (detectedToken && !repo.getByToken(detectedToken)) {
    state.chatBusy = true;
    renderApp();
    scrollPratibaddhaToBottom();
    try {
      await repo.syncFromGoogleSheet();
    } catch (err) {}
    state.chatBusy = false;
  }

  const reply = engine.answerQuery(query, {
    lang: state.language,
    kbIndex: state.kbIndex,
    lookupToken: tok => repo.getByToken(tok)
  });

  state.chatMessages.push({
    role: 'bot',
    title: reply.title,
    text: reply.text,
    sourceLabel: reply.sourceLabel,
    sourceUrl: reply.sourceUrl,
    actions: reply.actions
  });

  renderApp();
  scrollPratibaddhaToBottom();
};

// ============================================================================
// 12. INITIALIZATION & MOBILE BROWSER HISTORY MANAGEMENT (POPSTATE)
// ============================================================================

window.addEventListener('popstate', (event) => {
  if (typeof consumeSuppressedOverlayPop === 'function' && consumeSuppressedOverlayPop()) return;

  // 1. Dismiss topmost open modal/drawer on mobile Back without leaving current tab/step
  const nextOverlay = (event.state && event.state.overlay) || null;
  if (state.erasureConfirmTicketId && nextOverlay !== 'erasure') {
    closeErasureDialog(true);
    return;
  }
  if (state.feedbackModalOpen && nextOverlay !== 'feedback') {
    closeFeedbackModal(true);
    return;
  }
  if (state.chatOpen && nextOverlay !== 'chat') {
    closePratibaddhaChat(true);
    return;
  }
  if (state.welcomeModalOpen && nextOverlay !== 'welcome') {
    closeWelcomeModal(true);
    return;
  }

  // 2. Preserve any Step-2 draft text before navigating across steps/tabs
  if (state.activeTab === 'register' && state.wizardStep === 2) {
    syncDraftInputsToState();
  }

  if (event.state) {
    if (event.state.tab) state.activeTab = event.state.tab;
    if (typeof event.state.step === 'number') state.wizardStep = event.state.step;
    if (event.state.token) {
      state.searchToken = event.state.token;
      state.activeGrievance = repo.getByToken(event.state.token);
    } else if (state.activeTab !== 'track') {
      state.activeGrievance = null;
    }
    renderApp();
    window.scrollTo({ top: 0, behavior: 'auto' });
  } else {
    // Revert to initial registration step 1 without closing the app
    state.activeTab = 'register';
    state.wizardStep = 1;
    renderApp();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
});

window.addEventListener('DOMContentLoaded', () => {
  // Initialize canonical history entry so mobile hardware back button navigates internal steps
  const rawHash = (window.location.hash || '').replace('#', '');
  let initialToken = null;
  if (['register', 'track', 'insights', 'dpdp'].includes(rawHash)) {
    state.activeTab = rawHash;
  } else if (rawHash.startsWith('step-')) {
    const step = parseInt(rawHash.replace('step-', ''), 10);
    if (!isNaN(step) && step >= 1 && step <= 3) {
      state.wizardStep = step;
    }
  } else if (rawHash.startsWith('track-')) {
    state.activeTab = 'track';
    initialToken = rawHash.replace('track-', '').trim().toUpperCase();
    state.searchToken = initialToken;
  }
  if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
    history.replaceState(
      { tab: state.activeTab, step: state.wizardStep, ...(initialToken ? { token: initialToken } : {}) },
      '',
      window.location.hash || `#${state.activeTab}`
    );
  }
  loadSavedDraft();
  const seenWelcome = typeof localStorage !== 'undefined' && localStorage.getItem(WELCOME_SEEN_KEY) === '1';
  if (!seenWelcome && !rawHash.startsWith('track-')) {
    state.welcomeModalOpen = true;
    state.welcomeDontShowAgain = true;
    pushOverlayHistory('welcome');
  }
  renderApp();

  // Asynchronously load grounded Pratibaddha UDSC corpus
  if (typeof fetch !== 'undefined' && typeof window !== 'undefined' && window.PratibaddhaEngine) {
    fetch('./pratibaddha-kb.json?v=6.4.0')
      .then(res => (res.ok ? res.json() : null))
      .then(kb => {
        if (kb && Array.isArray(kb.chunks)) {
          state.kbIndex = window.PratibaddhaEngine.buildBm25Index(kb.chunks);
        }
      })
      .catch(() => {});
  }

  // Asynchronously sync live public transparency ledger on page load
  repo.syncFromGoogleSheet().then(() => {
    renderApp();
  });

  // Background polling every 45 seconds for active insights or track tabs
  setInterval(() => {
    if (state.activeTab === 'insights' || state.activeTab === 'track') {
      repo.syncFromGoogleSheet().then(() => {
        renderApp();
      });
    }
  }, 45000);
});

