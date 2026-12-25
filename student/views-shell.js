// SEWA SAMADHAN — Student State, Presentation Helpers, Shell & Router (load order 3/7)
// ============================================================================
// 4. PRESENTATION ENGINE (STUDENT PORTAL CONTROLLER)
// ============================================================================

const state = {
  activeTab: 'register', // 'register' | 'track' | 'insights' | 'dpdp'
  language: 'en', // 'en' | 'hi'
  theme: localStorage.getItem('samadhan_theme') || 'light',
  
  // Wizard state (persisted across back/toggle actions)
  wizardStep: 1,
  selectedCategory: 'INFRASTRUCTURE',
  severity: 'MEDIUM',
  isAnonymous: false,
  draftTitle: '',
  draftDesc: '',
  draftDept: UDSC_DEPARTMENTS[0].id,
  draftDate: '',
  draftName: '',
  draftEmail: '',
  draftPhone: '',
  formError: null,
  copiedToken: null,
  lastSubmitAt: 0,
  toastMessage: null,
  erasureConfirmTicketId: null,
  
  // Portal UX Feedback Modal state
  feedbackModalOpen: false,
  feedbackUiRating: 0,
  feedbackUxRating: 0,
  feedbackFocusArea: 'General UI/UX',
  feedbackUiNotes: '',
  feedbackFeatures: '',
  feedbackError: null,
  feedbackSubmittedRecord: null,
  lastFeedbackAt: Number((typeof localStorage !== 'undefined' && localStorage.getItem('samadhan_last_feedback_at')) || 0),

  // Pratibaddha (प्रतिबद्ध) Grounded Assistant state
  chatOpen: false,
  chatInput: '',
  chatBusy: false,
  chatMessages: [],
  kbIndex: null,

  // System Highlights Welcome Modal, Draft Recovery & Traffic-Light Submit HUD state
  welcomeModalOpen: false,
  welcomeDontShowAgain: true,
  draftRestored: false,
  submitSignalPhase: null,
  submitCloudStatus: null,
  _submitRunId: 0,
  
  // Track state
  searchToken: '',
  activeGrievance: null,
  trackerNotFound: false
};

// Apply Initial Theme
document.documentElement.setAttribute('data-theme', state.theme);

let toastTimer = null;
function showToast(msg) {
  state.toastMessage = msg;
  if (toastTimer) clearTimeout(toastTimer);
  renderApp();
  toastTimer = setTimeout(() => {
    state.toastMessage = null;
    renderApp();
  }, 3200);
}

// ============================================================================
// 5. MAIN RENDER FUNCTION
// ============================================================================

function renderApp() {
  const root = document.getElementById('root');
  if (!root) return;
  const isHi = state.language === 'hi';
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = isHi ? 'hi' : 'en';
  }

  root.innerHTML = `
    <!-- WCAG 2.2 SC 2.4.1 Skip Link -->
    <a href="#main-content" class="skip-link">
      ${isHi ? 'मुख्य सामग्री पर जाएं' : 'Skip to main content'}
    </a>

    <!-- Clean Institutional Glass Header -->
    <header class="site-header sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 xl:gap-4">
        
        <!-- Left: Brand Identity (compact at mobile/tablet/lg so zero overlap or clipping at 768-1280px) -->
        <div class="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 lg:flex-initial">
          <a href="https://kartikey-sewa.web.app/sewa" target="_blank" rel="noopener noreferrer" aria-label="Also featured on Project S.E.W.A." title="Visit Project S.E.W.A." class="flex items-center flex-shrink-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
            <span class="sm:hidden sewa-symbol-tile w-8 h-8 rounded-xl p-1 flex-shrink-0">
              <img src="./sewa-symbol.svg" alt="Project S.E.W.A." class="w-full h-full object-contain" />
            </span>
            <span class="hidden sm:inline-flex items-center flex-shrink-0">
              <img src="./sewa-light.svg" alt="Also featured on Project S.E.W.A." class="sewa-logo-light h-7 xl:h-8 w-auto" />
              <img src="./sewa-dark.svg" alt="Also featured on Project S.E.W.A." class="sewa-logo-dark h-7 xl:h-8 w-auto" />
            </span>
          </a>
          <button type="button" onclick="navigateTab('register')" class="text-left cursor-pointer select-none bg-transparent border-0 p-1 -ml-1 rounded-xl min-h-[44px] min-w-0 flex-1 lg:flex-initial flex flex-col justify-center">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="sm:hidden text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-none font-display whitespace-nowrap">
                ${t('brand_title_short')}
              </span>
              <span class="hidden sm:inline xl:hidden text-base font-extrabold tracking-tight text-slate-900 dark:text-white leading-none font-display truncate">
                ${t('brand_title_short')}
              </span>
              <span class="hidden xl:inline text-lg font-extrabold tracking-tight text-slate-900 dark:text-white leading-none font-display whitespace-nowrap">
                ${t('brand_title')}
              </span>
              <span class="inline-flex text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-600/30 items-center gap-1 flex-shrink-0">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-700 dark:bg-emerald-400" aria-hidden="true"></span>
                <span class="hidden xl:inline">${t('brand_status')}</span>
              </span>
            </div>
            <p class="text-[11px] text-slate-700 dark:text-zinc-300 font-medium mt-0.5 truncate whitespace-nowrap">
              <span class="xl:hidden">${t('brand_sub_mobile')}</span>
              <span class="hidden xl:inline">${t('brand_sub')}</span>
            </p>
          </button>
        </div>

        <!-- Center (Desktop lg+): Segmented Pill Navigation -->
        <nav class="hidden lg:inline-flex nav-pill-group flex-shrink-0" aria-label="Primary">
          <button type="button" onclick="navigateTab('register')" aria-current="${state.activeTab === 'register' ? 'page' : 'false'}" class="nav-tab-btn ${state.activeTab === 'register' ? 'active' : ''}">
            ${iconSvg('edit', 'w-4 h-4')}
            <span>${t('nav_lodge')}</span>
          </button>
          <button type="button" onclick="navigateTab('track')" aria-current="${state.activeTab === 'track' ? 'page' : 'false'}" class="nav-tab-btn ${state.activeTab === 'track' ? 'active' : ''}">
            ${iconSvg('search', 'w-4 h-4')}
            <span>${t('nav_track')}</span>
          </button>
          <button type="button" onclick="navigateTab('insights')" aria-current="${state.activeTab === 'insights' ? 'page' : 'false'}" class="nav-tab-btn ${state.activeTab === 'insights' ? 'active' : ''}">
            ${iconSvg('chart', 'w-4 h-4')}
            <span>${t('nav_telemetry')}</span>
          </button>
          <button type="button" onclick="navigateTab('dpdp')" aria-current="${state.activeTab === 'dpdp' ? 'page' : 'false'}" class="nav-tab-btn ${state.activeTab === 'dpdp' ? 'active' : ''}">
            ${iconSvg('shield', 'w-4 h-4')}
            <span>${t('nav_rights')}</span>
          </button>
        </nav>

        <!-- Right: Language & Theme Controls -->
        <div class="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <button type="button" onclick="openWelcomeModal()" aria-label="${t('welcome_title')}" class="hidden sm:inline-flex px-2.5 py-1.5 min-h-[38px] text-xs font-semibold rounded-full border border-emerald-600/35 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/20 transition items-center gap-1" title="${t('welcome_title')}">
            <span>${iconSvg('sparkles', 'w-3.5 h-3.5')}</span>
            <span class="hidden xl:inline">${t('guide_btn_label')}</span>
          </button>

          <button type="button" onclick="toggleLanguage()" aria-label="${isHi ? 'Switch language to English' : 'भाषा हिंदी में बदलें'}" class="px-2.5 sm:px-3 py-1.5 min-h-[38px] text-xs font-semibold rounded-full border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 transition inline-flex items-center gap-1.5 whitespace-nowrap">
            ${iconSvg('globe', 'w-3.5 h-3.5 text-emerald-700 dark:text-teal-400')}
            <span>${t('lang_toggle')}</span>
          </button>

          <!-- Mobile Single-Tap Theme Toggle (< sm: saves horizontal space so nothing clips) -->
          <button type="button" onclick="setTheme('${state.theme === 'dark' ? 'light' : 'dark'}')" aria-label="${state.theme === 'dark' ? t('theme_light') : t('theme_dark')}" class="sm:hidden w-[40px] h-[40px] rounded-full border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-800 dark:text-emerald-400 flex items-center justify-center transition active:scale-95">
            ${iconSvg(state.theme === 'dark' ? 'sun' : 'moon', 'w-4 h-4')}
          </button>

          <!-- Tablet/Desktop Segmented Theme Switch (sm+) -->
          <div class="hidden sm:inline-flex theme-switch-container" role="group" aria-label="Color theme">
            <button type="button" onclick="setTheme('light')" aria-pressed="${state.theme === 'light'}" aria-label="${t('theme_light')}" class="theme-switch-btn ${state.theme === 'light' ? 'active' : ''}">
              ${iconSvg('sun', 'w-3.5 h-3.5')}
              <span class="hidden 2xl:inline">${t('theme_light')}</span>
            </button>
            <button type="button" onclick="setTheme('dark')" aria-pressed="${state.theme === 'dark'}" aria-label="${t('theme_dark')}" class="theme-switch-btn ${state.theme === 'dark' ? 'active' : ''}">
              ${iconSvg('moon', 'w-3.5 h-3.5')}
              <span class="hidden 2xl:inline">${t('theme_dark')}</span>
            </button>
          </div>
        </div>

      </div>
    </header>

    <!-- Main Container (pb-24 lg:pb-24 clears mobile/tablet dock & orb and desktop floating pill cleanly) -->
    <main id="main-content" tabindex="-1" class="max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-7 pb-10 sm:pb-14">
      ${renderActiveTab()}
      ${renderMobileFeedbackStrip()}
    </main>

    <!-- Desktop Unified Floating Pratibaddha Assistant Pill (Hidden on < md) -->
    <button type="button" onclick="openPratibaddhaChat()" class="feedback-fab hidden md:inline-flex" aria-label="${t('chat_fab_label')}">
      ${iconSvg('sparkles', 'w-4 h-4 text-emerald-300 dark:text-zinc-950')}
      <span>${t('chat_fab_label')}</span>
      <span class="w-2 h-2 rounded-full bg-teal-300 dark:bg-emerald-950" aria-hidden="true"></span>
    </button>

    <!-- Mobile High-Contrast Circular Pratibaddha Launcher Orb (< md) -->
    <button type="button" onclick="openPratibaddhaChat()" class="pratibaddha-mobile-orb md:hidden flex" aria-label="${t('chat_fab_label')}">
      <span class="relative inline-flex items-center justify-center">
        ${iconSvg('sparkles', 'w-5 h-5 text-emerald-300 dark:text-zinc-950')}
        <span class="absolute -top-0.5 -right-1.5 w-2 h-2 rounded-full bg-teal-300 dark:bg-emerald-950 ring-1 ring-emerald-950 dark:ring-emerald-200" aria-hidden="true"></span>
      </span>
      <span class="${isHi ? 'pratibaddha-orb-label-hi' : 'pratibaddha-orb-label-en'}">
        ${isHi ? 'प्रतिबद्ध' : 'Pratibaddha'}
      </span>
    </button>

    <!-- Mobile/Tablet Thumb-Zone Bottom Dock (< lg) -->
    <nav class="mobile-bottom-dock lg:hidden grid grid-cols-4 gap-1" aria-label="Mobile">
      <button type="button" onclick="navigateTab('register')" aria-current="${state.activeTab === 'register' ? 'page' : 'false'}" class="mobile-dock-btn ${state.activeTab === 'register' ? 'active' : ''}">
        <span class="mobile-dock-pill">${iconSvg('edit', 'w-5 h-5')}</span>
        <span>${isHi ? 'दर्ज करें' : 'Lodge'}</span>
      </button>
      <button type="button" onclick="navigateTab('track')" aria-current="${state.activeTab === 'track' ? 'page' : 'false'}" class="mobile-dock-btn ${state.activeTab === 'track' ? 'active' : ''}">
        <span class="mobile-dock-pill">${iconSvg('search', 'w-5 h-5')}</span>
        <span>${isHi ? 'स्थिति' : 'Track'}</span>
      </button>
      <button type="button" onclick="navigateTab('insights')" aria-current="${state.activeTab === 'insights' ? 'page' : 'false'}" class="mobile-dock-btn ${state.activeTab === 'insights' ? 'active' : ''}">
        <span class="mobile-dock-pill">${iconSvg('chart', 'w-5 h-5')}</span>
        <span>${isHi ? 'आंकड़े' : 'Stats'}</span>
      </button>
      <button type="button" onclick="navigateTab('dpdp')" aria-current="${state.activeTab === 'dpdp' ? 'page' : 'false'}" class="mobile-dock-btn ${state.activeTab === 'dpdp' ? 'active' : ''}">
        <span class="mobile-dock-pill">${iconSvg('shield', 'w-5 h-5')}</span>
        <span>${isHi ? 'अधिकार' : 'Rights'}</span>
      </button>
    </nav>

    <!-- Accessible Live Toast Feedback -->
    <div role="status" aria-live="polite" class="${state.toastMessage ? '' : 'sr-only'}">
      ${state.toastMessage ? `
        <div class="samadhan-toast">
          ${iconSvg('check', 'w-4 h-4 text-emerald-400 flex-shrink-0')}
          <span>${escapeHtml(state.toastMessage)}</span>
        </div>
      ` : ''}
    </div>

    <!-- Accessible Section 12 Right-to-Erasure Dialog -->
    ${state.erasureConfirmTicketId ? renderErasureConfirmDialog(state.erasureConfirmTicketId) : ''}

    <!-- Accessible Portal UI/UX Feedback & Feature Request Modal -->
    ${state.feedbackModalOpen ? renderFeedbackModal() : ''}

    <!-- Accessible Pratibaddha (प्रतिबद्ध) Grounded Chat Drawer -->
    ${state.chatOpen ? renderPratibaddhaDrawer() : ''}

    <!-- Accessible System Highlights & Guide Welcome Modal -->
    ${state.welcomeModalOpen ? renderWelcomeHighlightsModal() : ''}

    <!-- Institutional Footer -->
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          
          <!-- Column 1: Brand & Union Info -->
          <div class="footer-brand">
            <div class="flex items-center gap-2.5 mb-2">
              <div class="w-8 h-8 flex-shrink-0 brand-crest-box rounded-lg p-1">
                ${getTrustCubeSvg("w-full h-full")}
              </div>
              <h2 class="tracking-tight">${t('brand_title')}</h2>
            </div>
            <p class="text-xs text-emerald-400 font-semibold">
              ${t('footer_tagline')}
            </p>
            <p class="text-xs text-zinc-400 mt-2 leading-relaxed">
              ${t('footer_desc')}
            </p>
            <p class="text-[11px] text-zinc-400 mt-3 font-mono">
              ${t('footer_db_note')}
            </p>
          </div>

          <!-- Column 2: Quick Links (Hidden on Mobile since Bottom Dock handles navigation) -->
          <div class="footer-col hidden sm:block">
            <h3>${t('footer_quick_services')}</h3>
            <ul>
              <li><a href="#" onclick="navigateTab('register'); return false;">${iconSvg('edit', 'w-3.5 h-3.5')}<span>${t('footer_service_lodge')}</span></a></li>
              <li><a href="#" onclick="navigateTab('track'); return false;">${iconSvg('search', 'w-3.5 h-3.5')}<span>${t('footer_service_track')}</span></a></li>
              <li><a href="#" onclick="navigateTab('insights'); return false;">${iconSvg('chart', 'w-3.5 h-3.5')}<span>${t('footer_service_telemetry')}</span></a></li>
              <li><a href="#" onclick="navigateTab('dpdp'); return false;">${iconSvg('shield', 'w-3.5 h-3.5')}<span>${t('footer_service_rights')}</span></a></li>
              <li><a href="#" onclick="openWelcomeModal(); return false;">${iconSvg('book', 'w-3.5 h-3.5')}<span>${t('guide_btn_label')}</span></a></li>
              <li><a href="#" onclick="openFeedbackModal('Footer Quick Link'); return false;">${iconSvg('chat', 'w-3.5 h-3.5')}<span>${t('feedback_fab_label')}</span></a></li>
            </ul>
          </div>

          <!-- Column 3: Union Secretariat & Office Bearers -->
          <div class="footer-col">
            <h3>${t('footer_contact_title')}</h3>
            <div class="space-y-3.5 text-xs">
              <div class="bg-zinc-900/70 p-2.5 rounded-lg border border-zinc-800">
                <span class="text-zinc-400 font-semibold uppercase text-[10px] tracking-wider block mb-1">
                  ${t('footer_official_mail_label')}
                </span>
                <a href="mailto:studentsunion@south.du.ac.in" class="text-emerald-400 hover:text-teal-300 font-semibold font-mono text-xs inline-flex items-center gap-1.5 transition">
                  ${iconSvg('mail', 'w-3.5 h-3.5')}
                  <span>studentsunion@south.du.ac.in</span>
                </a>
              </div>

              <div>
                <span class="text-teal-400 font-bold uppercase text-[10px] tracking-wider block mb-2">
                  ${t('footer_exec_committee')}
                </span>
                <div class="space-y-1.5 text-xs">
                  <div class="flex items-center justify-between text-zinc-200 py-0.5 border-b border-zinc-800/50">
                    <span class="font-semibold text-white">Rawal Singh</span>
                    <span class="text-zinc-400 text-[11px]">${t('role_president')}</span>
                  </div>
                  <div class="flex items-center justify-between text-zinc-200 py-0.5 border-b border-zinc-800/50">
                    <span class="font-semibold text-white">Kartikey Tiwari</span>
                    <span class="text-zinc-400 text-[11px]">${t('role_vice_president')}</span>
                  </div>
                  <div class="flex items-center justify-between text-zinc-200 py-0.5 border-b border-zinc-800/50">
                    <span class="font-semibold text-white">Ujjwal Yadav</span>
                    <span class="text-zinc-400 text-[11px]">${t('role_secretary')}</span>
                  </div>
                  <div class="flex items-center justify-between text-zinc-200 py-0.5 border-b border-zinc-800/50">
                    <span class="font-semibold text-white">Babulal Saran</span>
                    <span class="text-zinc-400 text-[11px]">${t('role_joint_secretary')}</span>
                  </div>
                  <div class="flex items-center justify-between text-zinc-200 py-0.5 border-b border-zinc-800/50">
                    <span class="font-semibold text-white">Anuj Kumar</span>
                    <span class="text-zinc-400 text-[11px]">${t('role_councilor')}</span>
                  </div>
                  <div class="flex items-center justify-between text-zinc-200 py-0.5">
                    <span class="font-semibold text-white">Shraddha Choudhary</span>
                    <span class="text-zinc-400 text-[11px]">${t('role_councilor')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div class="footer-bottom">
          <p>${t('footer_rights_reserved')}</p>
          <div class="flex items-center gap-2.5 sm:gap-3 text-xs flex-wrap">
            <button type="button" onclick="openFeedbackModal('Footer Bottom')" class="min-h-[28px] text-emerald-400 hover:text-teal-300 font-semibold inline-flex items-center gap-1.5 underline underline-offset-4 bg-transparent border-0 cursor-pointer p-0">
              ${iconSvg('chat', 'w-3.5 h-3.5')}
              <span>${t('feedback_fab_label')}</span>
            </button>
            <span class="text-zinc-400" aria-hidden="true">•</span>
            <a href="https://kartikey-sewa.web.app" target="_blank" rel="noopener noreferrer" class="min-h-[28px] inline-flex items-center text-teal-400 hover:text-emerald-300 font-semibold underline decoration-dotted underline-offset-4 transition" title="View Project S.E.W.A. Architecture &amp; Portfolio">A Project S.E.W.A. Initiative</a>
            <span class="text-zinc-400" aria-hidden="true">•</span>
            <span class="text-emerald-400 font-semibold">DPDP Act 2023 Compliant</span>
            <span class="text-zinc-400" aria-hidden="true">•</span>
            <span class="text-zinc-300">${t('footer_iso')}</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// ============================================================================
// 6. ROUTER & TAB SWITCHING
// ============================================================================

function renderActiveTab() {
  switch (state.activeTab) {
    case 'register':
      return renderRegisterWizard();
    case 'track':
      return renderTracker();
    case 'insights':
      return renderPublicTelemetry();
    case 'dpdp':
      return renderStudentRights();
    default:
      return renderRegisterWizard();
  }
}

