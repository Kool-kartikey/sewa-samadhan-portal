// SEWA SAMADHAN — Admin State, Router, Gatekeeper & Cockpit Views (load order 3/5)
// ============================================================================
// 5. ADMIN STATE
// ============================================================================

const adminState = {
  theme: (typeof localStorage !== 'undefined' && localStorage.getItem('samadhan_admin_theme')) || 'dark',
  filterCategory: 'ALL',
  filterStatus: 'ALL',
  filterQuick: 'ALL', // 'ALL', 'URGENT', 'IN_PROGRESS', 'RESOLVED', 'ANONYMOUS'
  searchQuery: '',
  selectedTicket: null,
  pendingConfirmResolve: null,
  lastStatusChange: null,
  activeHandshake: null,
  isWhitelistModalOpen: false,
  isPasscodeModalOpen: false,
  isSheetModalOpen: false,
  guideDismissed: (typeof localStorage !== 'undefined' && localStorage.getItem('samadhan_admin_guide_dismissed') === '1'),
  syncBanner: null, // { type: 'success' | 'warning' | 'info', message: string, canUndo?: boolean }
  authLoading: false,
  authError: null,
  authSuccess: null,
  showPassword: false
};

if (typeof document !== 'undefined' && document.documentElement) {
  document.documentElement.setAttribute('data-theme', adminState.theme === 'light' ? 'light' : 'dark');
}

function renderAdminThemeToggle() {
  const isLight = adminState.theme === 'light';
  return `
    <div class="theme-switch-container" role="group" aria-label="Admin cockpit color theme">
      <button type="button" onclick="setAdminTheme('light')" aria-pressed="${isLight}" class="theme-switch-btn ${isLight ? 'active' : ''}" title="Switch to Light Mode">
        ☀️ <span class="hidden sm:inline">Light</span>
      </button>
      <button type="button" onclick="setAdminTheme('dark')" aria-pressed="${!isLight}" class="theme-switch-btn ${!isLight ? 'active' : ''}" title="Switch to Dark Mode">
        🌙 <span class="hidden sm:inline">Dark</span>
      </button>
    </div>
  `;
}

function renderSyncBannerBar(inModal = false) {
  if (!adminState.syncBanner) return '';
  const b = adminState.syncBanner;
  const colorCls = b.type === 'success'
    ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-200'
    : (b.type === 'warning'
      ? 'bg-amber-950/70 border-amber-500/40 text-amber-200'
      : 'bg-zinc-900 border-white/10 text-zinc-200');
  const prevLabel = adminState.lastStatusChange
    ? (LIFECYCLE_STAGES.find(s => s.key === adminState.lastStatusChange.prevStatus)?.label || adminState.lastStatusChange.prevStatus)
    : '';
  return `
    <div role="status" aria-live="polite" class="${inModal ? 'p-3' : 'p-3.5'} rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2.5 ${colorCls}">
      <span class="flex-1 min-w-[180px] font-medium leading-snug">${escapeHtml(b.message)}</span>
      <div class="flex items-center gap-2 flex-wrap">
        ${b.needsGoogleReconnect ? `
          <button type="button" onclick="reconnectGoogleForLiveSync()" class="px-3 py-1.5 min-h-[34px] rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-sm">
            🔐 Connect Google &amp; Sync
          </button>
        ` : ''}
        ${b.type === 'success' ? `
          <a href="${getGoogleSheetViewUrl()}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 min-h-[34px] rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-200 font-bold text-xs inline-flex items-center gap-1 transition">
            📊 View Sheet ↗
          </a>
        ` : ''}
        ${b.canUndo && adminState.lastStatusChange ? `
          <button type="button" onclick="undoLastStatusChange()" class="px-3 py-1.5 min-h-[34px] rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-black text-xs transition shadow-sm">
            ↶ Undo (${escapeHtml(prevLabel)})
          </button>
        ` : ''}
        <button type="button" onclick="dismissSyncBanner()" aria-label="Dismiss notification" class="min-w-[40px] min-h-[40px] flex items-center justify-center font-bold px-2 py-0.5 rounded-lg hover:bg-white/10">✕</button>
      </div>
    </div>
  `;
}

function renderInlineStatusDropdown(g) {
  const isLocked = g.status === 'WITHDRAWN_BY_STUDENT';
  const allowedNext = VALID_TRANSITIONS[g.status] || [];
  const options = LIFECYCLE_STAGES.filter(s => s.key === g.status || allowedNext.includes(s.key));
  return `
    <div class="flex flex-col gap-1.5">
      <select
        aria-label="Update status for ${escapeHtml(g.trackToken)}"
        ${isLocked ? 'disabled title="Permanently locked under DPDP Section 12"' : ''}
        onchange="handleInlineStatusChange('${escapeHtml(g.ticketId)}', this.value, this)"
        class="form-select text-[11px] font-bold py-1.5 px-2.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 focus:border-emerald-400 min-w-[155px] ${isLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}"
      >
        ${options.map(s => `
          <option value="${escapeHtml(s.key)}" ${g.status === s.key ? 'selected' : ''}>${escapeHtml(s.label)}</option>
        `).join('')}
      </select>
      ${g.pendingSheetSync ? `
        <button type="button" onclick="retryTicketSheetSync('${escapeHtml(g.ticketId)}')" class="text-[10px] font-bold text-amber-300 hover:text-amber-200 underline text-left">
          ⚡ Pending Sheet Sync — Retry
        </button>
      ` : ''}
    </div>
  `;
}

// ============================================================================
// 6. MAIN RENDER ROUTER
// ============================================================================

function renderAdminApp() {
  const root = document.getElementById('adminRoot');
  if (!root) return;

  // Preserve inspection modal scroll position & draft note input across live re-renders
  const prevModalEl = document.getElementById('inspectionModalScroll');
  const prevModalScroll = prevModalEl ? prevModalEl.scrollTop : null;
  const prevNoteInput = document.getElementById('actionNoteInput');
  const prevNoteDraft = prevNoteInput ? prevNoteInput.value : null;

  const session = adminRepo.getSession();

  // If not authenticated or session expired: RENDER GATEKEEPER SIGN-IN SCREEN
  if (!session) {
    renderAdminSignIn(root);
    return;
  }

  // Otherwise, render full Union Executive Cockpit
  renderAdminCockpit(root, session);

  const nextModalEl = document.getElementById('inspectionModalScroll');
  if (nextModalEl && prevModalScroll !== null) {
    nextModalEl.scrollTop = prevModalScroll;
  }
  const nextNoteInput = document.getElementById('actionNoteInput');
  if (nextNoteInput && prevNoteDraft) {
    nextNoteInput.value = prevNoteDraft;
  }
}

// ============================================================================
// 7. VIEW: ELEVATED GATEKEEPER SIGN-IN SCREEN
// ============================================================================

function renderAdminSignIn(root) {
  const lockout = adminRepo.getLockoutStatus();

  root.innerHTML = `
    <a href="#adminMain" class="skip-link">Skip to sign-in</a>

    <!-- Top Authority Ribbon -->
    <header class="bg-[#0f0f11]/90 backdrop-blur-md border-b border-white/10 text-white shadow-sm sticky top-0 z-50">
      <div class="max-w-5xl mx-auto px-3 sm:px-4 py-3 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <a href="https://kartikey-sewa.web.app/sewa" target="_blank" rel="noopener noreferrer" aria-label="Also featured on Project S.E.W.A." class="flex items-center flex-shrink-0">
            <span class="sm:hidden sewa-symbol-tile w-9 h-9 rounded-xl p-1">
              <img src="./sewa-symbol.svg" alt="Project S.E.W.A." class="w-full h-full object-contain" />
            </span>
            <span class="hidden sm:inline-flex items-center">
              <img src="./sewa-light.svg" alt="Also featured on Project S.E.W.A." class="sewa-logo-light h-8 w-auto" />
              <img src="./sewa-dark.svg" alt="Also featured on Project S.E.W.A." class="sewa-logo-dark h-8 w-auto" />
            </span>
          </a>
          <div class="min-w-0 flex-1 overflow-hidden">
            <span class="text-sm sm:text-base font-extrabold tracking-tight text-white flex items-center gap-1.5 font-display min-w-0">
              <span class="truncate">SEWA SAMADHAN Portal</span>
              <span class="hidden sm:inline-block flex-shrink-0 text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono font-bold">
                GATEKEEPER
              </span>
            </span>
            <p class="text-[10px] sm:text-[11px] text-zinc-400 truncate whitespace-nowrap max-w-full overflow-hidden">
              <a href="https://kartikey-sewa.web.app" target="_blank" rel="noopener noreferrer" class="sm:hidden inline-flex items-center min-h-[26px] underline decoration-dotted hover:text-emerald-300 transition">Project S.E.W.A. • UDSC</a>
              <span class="hidden sm:inline"><a href="https://kartikey-sewa.web.app" target="_blank" rel="noopener noreferrer" class="inline-flex items-center min-h-[26px] underline decoration-dotted underline-offset-2 hover:text-emerald-300 transition">A Project S.E.W.A. Initiative</a> • UDSC Students' Union</span>
            </p>
          </div>
        </div>
        <div class="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          ${renderAdminThemeToggle()}
          <a href="/index.html" aria-label="Public Portal" title="Public Portal" class="min-h-[40px] min-w-[40px] text-xs font-semibold text-teal-300 hover:text-emerald-200 flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full bg-zinc-900 border border-white/10 transition hover:border-emerald-400/50">
            🌐 <span class="hidden sm:inline">Public Portal</span>
          </a>
        </div>
      </div>
    </header>

    <!-- Main Sign-In Center -->
    <main id="adminMain" tabindex="-1" class="min-h-[calc(100dvh-65px)] flex items-center justify-center p-4 sm:p-6 bg-[#0f0f11]">
      <div class="w-full max-w-md bg-zinc-900/95 border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 backdrop-blur-md relative overflow-hidden">
        
        <!-- Ambient Top Accent Line -->
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-green-600"></div>

        <!-- Crest & Title Header -->
        <div class="text-center space-y-2.5 pt-1">
          <div class="w-14 h-14 mx-auto rounded-2xl brand-crest-box p-2 shadow-xl border-2 border-emerald-400">
            ${getTrustCubeSvg("w-full h-full drop-shadow-sm")}
          </div>
          <div>
            <span class="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              🔒 Restricted Executive Access
            </span>
            <h1 class="text-2xl font-black text-white tracking-tight mt-1">Union Executive Sign-In</h1>
            <p class="text-xs text-slate-400 max-w-xs mx-auto mt-1 leading-relaxed">
              Institutional Redressal & Statutory DPDP Oversight for South Delhi Campus (UDSC).
            </p>
          </div>
        </div>

        <!-- Lockout Banner (Anti-Brute-Force) -->
        ${lockout.isLocked ? `
          <div class="p-4 bg-rose-950/90 border-2 border-rose-500 rounded-xl text-xs text-rose-200 space-y-1.5 shadow-lg">
            <div class="flex items-center gap-2 font-black text-rose-400 text-sm">
              <span>🛑 SECURITY LOCKOUT ACTIVE</span>
            </div>
            <p class="leading-relaxed">
              Too many consecutive failed sign-in attempts. For security reasons, authentication is locked for 
              <strong class="font-mono text-white text-sm underline">${lockout.remainingSec}s</strong>.
            </p>
          </div>
        ` : ''}

        <!-- Alerts / Messages -->
        <div id="authAlertArea">
          ${adminState.authError ? `
            <div class="p-3.5 bg-rose-950/80 border-2 border-rose-500 rounded-xl text-xs text-rose-200 space-y-1 shadow-md animate-shake">
              <div class="flex items-center gap-1.5 font-black text-rose-400">
                <span>⛔ ACCESS DENIED</span>
              </div>
              <p class="leading-relaxed">${escapeHtml(adminState.authError)}</p>
            </div>
          ` : ''}

          ${adminState.authSuccess ? `
            <div class="p-3.5 bg-emerald-950/80 border-2 border-emerald-500 rounded-xl text-xs text-emerald-200 space-y-1 shadow-md">
              <div class="flex items-center gap-1.5 font-black text-emerald-400">
                <span>✓ IDENTITY VERIFIED</span>
              </div>
              <p class="leading-relaxed">${escapeHtml(adminState.authSuccess)}</p>
            </div>
          ` : ''}
        </div>

        <!-- Method 1: Official Google Identity Sign-In (Real Firebase OAuth) -->
        <div>
          <button 
            onclick="handleGoogleSignIn()" 
            type="button" 
            ${lockout.isLocked || adminState.authLoading ? 'disabled' : ''}
            class="w-full py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-slate-700 hover:border-emerald-400 text-white text-xs font-black flex items-center justify-center gap-3 transition shadow-lg active:scale-98"
          >
            ${adminState.authLoading ? `
              <span class="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></span>
              <span>Authenticating with Google...</span>
            ` : `
              <svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>Sign In with Verified Google Account</span>
            `}
          </button>
        </div>

        <!-- High-Contrast Divider -->
        <div class="relative flex items-center justify-center my-2">
          <div class="border-t border-slate-700 w-full"></div>
          <span class="auth-divider-label bg-zinc-900 px-3 text-[10px] font-black text-slate-400 uppercase tracking-widest absolute">
            OR SIGN IN WITH EMAIL &amp; PASSKEY
          </span>
        </div>

        <!-- Method 2: Authorized Email + Password / Workstation Passkey -->
        <form onsubmit="handleAdminPasscodeSignIn(event)" class="space-y-4">
          <div>
            <label for="adminEmailInput" class="form-label text-slate-200 font-bold text-xs flex items-center justify-between gap-2">
              <span>Authorized Executive Email</span>
              <span class="text-[10px] text-teal-400 font-normal shrink-0">President &amp; Union Desk</span>
            </label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-xs" aria-hidden="true">
                ✉️
              </span>
              <input 
                type="email" 
                id="adminEmailInput" 
                required
                autocomplete="email"
                placeholder="Enter authorized Union email"
                value=""
                class="form-input text-xs pl-8 bg-slate-950 border-slate-700 text-white font-mono focus:border-emerald-400 w-full"
              />
            </div>
          </div>

          <div>
            <label for="adminPasscodeInput" class="form-label text-slate-200 font-bold text-xs flex items-center justify-between gap-2">
              <span>Account Password or Device Passkey</span>
              <button type="button" onclick="togglePasswordVisibility()" aria-label="${adminState.showPassword ? 'Hide password' : 'Show password'}" class="min-h-[32px] min-w-[44px] px-2 rounded-md text-[11px] font-semibold text-slate-400 hover:text-emerald-400 hover:bg-white/5 whitespace-nowrap flex-shrink-0 transition">
                ${adminState.showPassword ? 'Hide 🙈' : 'Show 👁️'}
              </button>
            </label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-xs" aria-hidden="true">
                🔑
              </span>
              <input 
                type="${adminState.showPassword ? 'text' : 'password'}" 
                id="adminPasscodeInput" 
                required
                autocomplete="current-password"
                placeholder="Enter password or configured device passkey"
                value=""
                class="form-input text-xs pl-8 bg-slate-950 border-slate-700 text-white font-mono focus:border-emerald-400 w-full"
              />
            </div>
          </div>

          <button 
            type="submit" 
            ${lockout.isLocked || adminState.authLoading ? 'disabled' : ''}
            class="w-full py-3 text-xs font-black uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed text-white border-2 border-emerald-400/50 rounded-xl shadow-lg transition active:scale-98"
          >
            Sign In to Executive Cockpit ➔
          </button>

          <p class="text-[11px] text-slate-400 leading-relaxed bg-slate-950/70 border border-slate-800 rounded-xl p-2.5">
            💡 <strong class="text-slate-200">First-time setup:</strong> Click <em>Sign In with Verified Google Account</em> above with your authorized Gmail. You can also configure a quick local device passkey from <strong>Security Key</strong> once signed in.
          </p>
        </form>

        <!-- Statutory DPDP & Governance Trust Footnote -->
        <div class="pt-3 border-t border-slate-800 text-[10px] text-slate-400 text-center space-y-1">
          <p class="font-bold text-slate-300">⚖️ DPDP Act 2023 Statutory Administrative Gatekeeper</p>
          <p>
            All logins are cryptographically logged with 256-bit entropy. Unauthorized attempts are subject to disciplinary referral under University of Delhi Statutes.
          </p>
        </div>

      </div>
    </main>
  `;
}

// ============================================================================
// 8. VIEW: EXECUTIVE COMMAND COCKPIT (MODERN & ELEVATED)
// ============================================================================

function renderAdminCockpit(root, session) {
  const allGrievances = adminRepo.getAll();
  const activeAdmin = adminRepo.getActiveAdmin();
  const whitelistedEmails = adminRepo.getWhitelistedEmails();

  // Metrics calculation
  const total = allGrievances.length;
  const critical = allGrievances.filter(g => g.severity === 'CRITICAL' && g.status !== 'RESOLVED').length;
  const resolved = allGrievances.filter(g => g.status === 'RESOLVED').length;
  const inProgress = total - resolved;
  const anonymousCount = allGrievances.filter(g => g.isAnonymous).length;

  // Filter logic
  let filtered = allGrievances;

  // Quick Filter Tabs
  if (adminState.filterQuick === 'URGENT') {
    filtered = filtered.filter(g => g.severity === 'CRITICAL' && g.status !== 'RESOLVED');
  } else if (adminState.filterQuick === 'IN_PROGRESS') {
    filtered = filtered.filter(g => g.status !== 'RESOLVED');
  } else if (adminState.filterQuick === 'RESOLVED') {
    filtered = filtered.filter(g => g.status === 'RESOLVED');
  } else if (adminState.filterQuick === 'ANONYMOUS') {
    filtered = filtered.filter(g => g.isAnonymous);
  }

  // Dropdown Category Filter
  if (adminState.filterCategory !== 'ALL') {
    filtered = filtered.filter(g => g.category === adminState.filterCategory);
  }

  // Dropdown Status Filter
  if (adminState.filterStatus !== 'ALL') {
    filtered = filtered.filter(g => g.status === adminState.filterStatus);
  }

  // Search Query
  if (adminState.searchQuery) {
    const q = adminState.searchQuery.toLowerCase();
    filtered = filtered.filter(g => 
      g.trackToken.toLowerCase().includes(q) || 
      g.title.toLowerCase().includes(q) ||
      g.department.toLowerCase().includes(q) ||
      (!g.isAnonymous && g.studentName && g.studentName.toLowerCase().includes(q))
    );
  }

  // Recurring Department Summaries
  const departmentCounts = {};
  allGrievances.forEach(g => {
    departmentCounts[g.department] = (departmentCounts[g.department] || 0) + 1;
  });

  const dynamicClusters = [];
  Object.keys(departmentCounts).forEach((dept, idx) => {
    if (departmentCounts[dept] >= 2) {
      dynamicClusters.push({
        id: `ISSUE BRIEF #${idx + 1}`,
        department: dept,
        count: departmentCounts[dept],
        description: `${departmentCounts[dept]} complaints registered regarding ${dept}. Grouped for Students' Union review and representation.`
      });
    }
  });

  // Calculate session remaining time & role-scoped UI permissions
  const sessionRemainingMin = Math.max(0, Math.ceil((session.expiresAt - Date.now()) / 60000));
  const isArchitect = adminRepo.isArchitect(session.email);
  const sessionProfile = adminRepo.getExecutiveProfile(session.email);
  const displayName = sessionProfile.name !== 'Union Executive' ? sessionProfile.name : (session.name || activeAdmin.name);
  const displayDesignation = sessionProfile.designation || activeAdmin.designation;
  const authInstance = getFirebaseAuth();
  const hasLiveFirebaseUser = Boolean(authInstance && authInstance.currentUser && (authInstance.currentUser.email || '').toLowerCase() === session.email);

  root.innerHTML = `
    <a href="#adminCockpitMain" class="skip-link">Skip to dashboard</a>

    <!-- Top Executive Command Header (2 clean rows across all widths: zero title crushing, static on mobile/tablet) -->
    <header class="bg-[#0f0f11]/90 backdrop-blur-md border-b border-white/10 text-white lg:sticky lg:top-0 z-40 shadow-sm">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col gap-2.5">
        
        <!-- Row 1: Brand Crest, Full Title & Primary Utility Controls -->
        <div class="flex items-center justify-between gap-2.5 min-w-0">
          <div class="flex items-center gap-2.5 min-w-0 flex-1">
            <a href="https://kartikey-sewa.web.app/sewa" target="_blank" rel="noopener noreferrer" aria-label="Also featured on Project S.E.W.A." class="flex items-center flex-shrink-0">
              <span class="sm:hidden sewa-symbol-tile w-9 h-9 rounded-xl p-1">
                <img src="./sewa-symbol.svg" alt="Project S.E.W.A." class="w-full h-full object-contain" />
              </span>
              <span class="hidden sm:inline-flex items-center">
                <img src="./sewa-light.svg" alt="Also featured on Project S.E.W.A." class="sewa-logo-light h-8 w-auto" />
                <img src="./sewa-dark.svg" alt="Also featured on Project S.E.W.A." class="sewa-logo-dark h-8 w-auto" />
              </span>
            </a>
            <div class="min-w-0">
              <div class="flex items-center gap-2 min-w-0">
                <h1 class="text-sm sm:text-base md:text-lg font-extrabold tracking-tight text-white font-display whitespace-nowrap truncate">
                  <span class="sm:hidden">Cockpit</span>
                  <span class="hidden sm:inline md:hidden">Executive Cockpit</span>
                  <span class="hidden md:inline">Union Executive Cockpit</span>
                </h1>
                <span class="hidden md:inline-flex flex-shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  OFFICIAL DESK
                </span>
              </div>
              <p class="text-[11px] text-zinc-400 truncate whitespace-nowrap">
                <a href="https://kartikey-sewa.web.app" target="_blank" rel="noopener noreferrer" class="sm:hidden inline-flex items-center min-h-[26px] underline decoration-dotted hover:text-emerald-300 transition">Project S.E.W.A. • UDSC</a>
                <span class="hidden sm:inline"><a href="https://kartikey-sewa.web.app" target="_blank" rel="noopener noreferrer" class="inline-flex items-center min-h-[26px] underline decoration-dotted underline-offset-2 hover:text-emerald-300 transition">A Project S.E.W.A. Initiative</a> • UDSC Students' Union</span>
              </p>
            </div>
          </div>
          <div class="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            ${renderAdminThemeToggle()}
            <button type="button" onclick="handleAdminSignOut()" class="min-h-[38px] text-xs font-semibold px-3 py-1.5 rounded-full bg-rose-950/70 hover:bg-rose-900 text-rose-300 border border-rose-500/40 whitespace-nowrap transition">
              Sign Out
            </button>
          </div>
        </div>

        <!-- Row 2: Clean Role-Scoped Action Toolbar -->
        <div class="flex items-center gap-1.5 sm:gap-2 overflow-x-auto lg:overflow-visible lg:flex-wrap pratibaddha-chip-scroll pt-2 border-t border-white/10">
          
          <!-- Active Executive Identity Pill -->
          <div class="flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-full bg-zinc-900 border border-white/10 text-xs whitespace-nowrap flex-shrink-0">
            <span class="text-emerald-400 font-semibold">${escapeHtml(displayName)}</span>
            <span class="text-[10px] text-teal-400 font-mono font-bold tabular-nums">(${sessionRemainingMin}m)</span>
          </div>

          <!-- Workstation Security Key -->
          <button type="button" onclick="openPasscodeModal()" class="min-h-[38px] text-xs font-semibold px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-teal-300 border border-teal-500/30 flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 transition" title="Configure quick sign-in passkey for this browser">
            <span aria-hidden="true">🔑</span> <span>Security Key</span>
          </button>

          <!-- Live Sync with Google Sheet Button -->
          <button type="button" onclick="handleManualSheetSync(event)" class="min-h-[38px] text-xs font-bold px-3.5 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 transition shadow-sm" title="Fetch latest grievance submissions from Google Sheet">
            <span class="inline-block w-2 h-2 rounded-full bg-white animate-pulse" aria-hidden="true"></span>
            <span>Live Sync (${total})</span>
          </button>

          <!-- Public View-Only Google Sheet Ledger -->
          <a href="${getGoogleSheetViewUrl()}" target="_blank" rel="noopener noreferrer" class="min-h-[38px] text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-950/60 hover:bg-emerald-900/70 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 transition" title="Open public read-only transparency spreadsheet">
            <span aria-hidden="true">📊</span> <span>Public Sheet</span>
          </a>

          <!-- Export CSV -->
          <button type="button" onclick="exportGrievancesCSV()" class="min-h-[38px] text-xs font-semibold px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 transition" title="Download complaints register as CSV">
            <span aria-hidden="true">📥</span> <span>Export CSV</span>
          </button>

          ${isArchitect ? `
          <!-- System Architect Only: Sheet Webhook Config, Access Control & Succession -->
          <button type="button" onclick="openSheetModal()" class="min-h-[38px] text-xs font-semibold px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 whitespace-nowrap flex-shrink-0 transition" title="Configure Google Sheet & Apps Script Webhook URLs">
            <span aria-hidden="true">⚙️</span> <span>Sheet Sync</span>
          </button>

          <button type="button" onclick="openWhitelistModal()" class="min-h-[38px] text-xs font-semibold px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 transition" title="Manage authorized executive accounts">
            <span aria-hidden="true">👥</span> <span>Access (${whitelistedEmails.length})</span>
          </button>

          <button type="button" onclick="openSuccessionModal()" class="min-h-[38px] text-xs font-bold px-3.5 py-1.5 rounded-full bg-teal-500 hover:bg-teal-400 text-zinc-950 shadow-sm whitespace-nowrap flex-shrink-0 transition" title="Execute formal executive handover protocol">
            <span aria-hidden="true">🤝</span> <span>Handover</span>
          </button>
          ` : ''}

          <!-- Public Student Portal Link -->
          <a href="/index.html" class="min-h-[38px] text-xs font-semibold px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-white/10 flex items-center gap-1 whitespace-nowrap flex-shrink-0 transition">
            <span aria-hidden="true">🌐</span> <span>Public Portal</span>
          </a>
        </div>

      </div>
    </header>

    <!-- Main Admin Workspace -->
    <main id="adminCockpitMain" tabindex="-1" class="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 bg-[#0f0f11]">
      
      <!-- Executive Bearer Banner -->
      <div class="bg-zinc-900/95 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div class="flex items-center gap-3.5">
          <div class="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center text-2xl">
            🏛️
          </div>
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h2 class="text-lg font-bold text-white font-display">${escapeHtml(displayName)}</h2>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/30">
                ${escapeHtml(displayDesignation)}
              </span>
            </div>
            <p class="text-xs text-zinc-400 mt-1">
              Signed in as <strong class="text-emerald-400 font-mono">${escapeHtml(session.email)}</strong> • South Delhi Campus Grievance Cell
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2 text-xs font-semibold text-zinc-300 flex-wrap">
          <button type="button" onclick="triggerExecutiveWelcomeReplay()" class="px-3 py-1 rounded-full bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/35 text-teal-300 transition cursor-pointer inline-flex items-center gap-1.5" title="Replay personalized multilingual voice greeting">
            <span>✨</span>
            <span>Greet Me</span>
          </button>
          ${hasLiveFirebaseUser ? `
            <span class="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300" title="Verified Google session active — status changes sync directly to Public Sheet">
              ✓ Live Sheet Sync Ready
            </span>
          ` : `
            <button type="button" onclick="reconnectGoogleForLiveSync()" class="px-3 py-1 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 transition cursor-pointer" title="Local passkey session active — click to connect Google Identity and push updates live to Sheet">
              🔐 Local Session — Connect Google for Sheet Sync
            </button>
          `}
          <span class="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
            ✓ DPDP Act 2023 Compliant
          </span>
        </div>
      </div>

      ${renderSyncBannerBar(false)}

      ${!adminState.guideDismissed ? `
        <!-- Quick Executive Workflow Guide -->
        <div class="p-4 sm:p-5 rounded-2xl bg-zinc-900/90 border border-emerald-500/25 shadow-sm">
          <div class="flex items-start justify-between gap-3">
            <div class="space-y-2.5 w-full">
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold uppercase tracking-wider text-emerald-400">Executive Quick Guide</span>
                <span class="text-[11px] text-zinc-400">How grievance review and status updates work</span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div class="p-3 rounded-xl bg-zinc-950/70 border border-white/5">
                  <strong class="text-white block mb-0.5">1. Filter or Search Cases</strong>
                  <span class="text-zinc-400">Use priority chips or search by token (e.g. UDSC-2026-HOSTEL-421), department, or title.</span>
                </div>
                <div class="p-3 rounded-xl bg-zinc-950/70 border border-white/5">
                  <strong class="text-white block mb-0.5">2. Inspect Complaint Details</strong>
                  <span class="text-zinc-400">Click <em>Inspect &amp; Update</em> to read the testimony and SLA target. Anonymous IDs stay protected.</span>
                </div>
                <div class="p-3 rounded-xl bg-zinc-950/70 border border-white/5">
                  <strong class="text-white block mb-0.5">3. Update Status &amp; Add Note</strong>
                  <span class="text-zinc-400">Select the new lifecycle stage and record a short action note. Updates publish to the live tracker.</span>
                </div>
              </div>
            </div>
            <button type="button" onclick="dismissAdminGuide()" class="min-h-[36px] text-zinc-400 hover:text-white text-xs font-semibold px-2.5 py-1 rounded-lg hover:bg-white/10 shrink-0" title="Hide guide">Hide ✕</button>
          </div>
        </div>
      ` : ''}

      <!-- Command Overview KPI Metric Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        
        <!-- Metric 1: Active Cases -->
        <div class="p-4 sm:p-5 bg-zinc-900/95 border border-white/10 rounded-2xl space-y-1.5">
          <span class="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Active Caseload</span>
          <p class="text-3xl sm:text-4xl font-extrabold text-white leading-none my-1 tabular-nums">${inProgress}</p>
          <div class="flex items-center justify-between text-[11px] font-semibold text-zinc-400 pt-2 border-t border-white/10">
            <span>Total Received</span>
            <span class="font-mono text-emerald-400 tabular-nums">${total}</span>
          </div>
        </div>

        <!-- Metric 2: Critical Urgent 24h -->
        <div class="p-4 sm:p-5 bg-zinc-900/95 border border-rose-500/25 rounded-2xl space-y-1.5">
          <span class="text-[11px] font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-rose-500 animate-pulse" aria-hidden="true"></span>
            Critical Priority
          </span>
          <p class="text-3xl sm:text-4xl font-extrabold text-rose-400 leading-none my-1 tabular-nums">${critical}</p>
          <div class="flex items-center justify-between text-[11px] font-semibold text-rose-300/90 pt-2 border-t border-white/10">
            <span>24h SLA Target</span>
            <span>Immediate</span>
          </div>
        </div>

        <!-- Metric 3: Resolved by Union -->
        <div class="p-4 sm:p-5 bg-zinc-900/95 border border-emerald-500/25 rounded-2xl space-y-1.5">
          <span class="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">Resolved by Union</span>
          <p class="text-3xl sm:text-4xl font-extrabold text-emerald-400 leading-none my-1 tabular-nums">${resolved}</p>
          <div class="flex items-center justify-between text-[11px] font-semibold text-emerald-300/90 pt-2 border-t border-white/10">
            <span>Resolution Rate</span>
            <span class="font-mono tabular-nums">${total > 0 ? Math.round((resolved / total) * 100) : 100}%</span>
          </div>
        </div>

        <!-- Metric 4: Privacy & Whistleblower Shield -->
        <div class="p-4 sm:p-5 bg-zinc-900/95 border border-blue-500/25 rounded-2xl space-y-1.5">
          <span class="text-[11px] font-bold text-blue-400 uppercase tracking-wider">Privacy Safeguards</span>
          <p class="text-3xl sm:text-4xl font-extrabold text-blue-400 leading-none my-1 tabular-nums">${anonymousCount}</p>
          <div class="flex items-center justify-between text-[11px] font-semibold text-zinc-400 pt-2 border-t border-white/10">
            <span>Anonymous</span>
            <span class="text-blue-300 font-semibold">100% Shielded</span>
          </div>
        </div>

      </div>

      <!-- YouTube-Style Quick Filter Chips & Search Bar -->
      <div class="p-4 bg-zinc-900/95 border border-white/10 rounded-2xl space-y-3">
        
        <!-- Row 1: Quick Filter Chips -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter cases by status">
          <button 
            type="button"
            onclick="setQuickFilter('ALL')" 
            aria-pressed="${adminState.filterQuick === 'ALL'}"
            class="chip-filter ${adminState.filterQuick === 'ALL' ? 'active-default' : ''}"
          >
            All Cases (${total})
          </button>
          <button 
            type="button"
            onclick="setQuickFilter('URGENT')" 
            aria-pressed="${adminState.filterQuick === 'URGENT'}"
            class="chip-filter ${adminState.filterQuick === 'URGENT' ? 'active-rose' : ''}"
          >
            Critical (${critical})
          </button>
          <button 
            type="button"
            onclick="setQuickFilter('IN_PROGRESS')" 
            aria-pressed="${adminState.filterQuick === 'IN_PROGRESS'}"
            class="chip-filter ${adminState.filterQuick === 'IN_PROGRESS' ? 'active-amber' : ''}"
          >
            In Review (${inProgress})
          </button>
          <button 
            type="button"
            onclick="setQuickFilter('RESOLVED')" 
            aria-pressed="${adminState.filterQuick === 'RESOLVED'}"
            class="chip-filter ${adminState.filterQuick === 'RESOLVED' ? 'active-emerald' : ''}"
          >
            Resolved (${resolved})
          </button>
          <button 
            type="button"
            onclick="setQuickFilter('ANONYMOUS')" 
            aria-pressed="${adminState.filterQuick === 'ANONYMOUS'}"
            class="chip-filter ${adminState.filterQuick === 'ANONYMOUS' ? 'active-blue' : ''}"
          >
            Whistleblowers (${anonymousCount})
          </button>
        </div>

        <!-- Row 2: Search & Dropdowns -->
        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
          
          <div class="relative w-full sm:w-auto flex-1 min-w-0 sm:min-w-[240px]">
            <label for="adminSearchInput" class="sr-only">Search grievances</label>
            <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400 text-xs" aria-hidden="true">
              🔍
            </span>
            <input 
              type="text" 
              id="adminSearchInput"
              placeholder="Search by Token, Department, Title, or Complainant..." 
              value="${escapeHtml(adminState.searchQuery)}"
              oninput="handleAdminSearch(this.value)"
              class="form-input text-sm pl-9 bg-zinc-950 border border-white/15 text-white w-full rounded-xl focus:border-emerald-400" 
            />
          </div>

          <div class="flex items-center gap-2 flex-wrap">
            <select aria-label="Filter by category" onchange="handleAdminFilterCategory(this.value)" class="form-select text-xs py-2 px-3 bg-zinc-950 border border-white/15 text-white rounded-xl focus:border-emerald-400">
              <option value="ALL">All Categories (${Object.keys(CATEGORIES).length})</option>
              ${Object.values(CATEGORIES).map(c => `
                <option value="${c.id}" ${adminState.filterCategory === c.id ? 'selected' : ''}>${c.icon} ${c.label}</option>
              `).join('')}
            </select>

            <select aria-label="Filter by lifecycle status" onchange="handleAdminFilterStatus(this.value)" class="form-select text-xs py-2 px-3 bg-zinc-950 border border-white/15 text-white rounded-xl focus:border-emerald-400">
              <option value="ALL">All Statuses (${LIFECYCLE_STAGES.length})</option>
              ${LIFECYCLE_STAGES.map(s => `
                <option value="${s.key}" ${adminState.filterStatus === s.key ? 'selected' : ''}>${s.label}</option>
              `).join('')}
            </select>
          </div>

        </div>
      </div>

      <!-- Recurring Departmental Issues & Action Briefs Section -->
      ${dynamicClusters.length > 0 ? `
        <div class="p-4 sm:p-5 bg-zinc-900/95 border border-white/10 rounded-2xl space-y-3">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h2 class="font-bold text-sm text-white flex items-center gap-2">
                <span>📋</span>
                <span>Recurring Departmental Issues &amp; Action Briefs</span>
              </h2>
              <p class="text-xs text-zinc-400">
                Departments with 2 or more registered grievances. Grouped to coordinate institutional representations.
              </p>
            </div>
            <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/30">
              ${dynamicClusters.length} Systemic Issues Flagged
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${dynamicClusters.map(c => `
              <div class="p-3.5 bg-zinc-950/80 border border-white/10 rounded-xl space-y-1.5 hover:border-emerald-400/50 transition">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-bold text-emerald-400">${escapeHtml(c.department)}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30 font-mono shrink-0">
                    ${c.count} Complaints
                  </span>
                </div>
                <p class="text-xs text-zinc-300 leading-snug">
                  ${escapeHtml(c.description)}
                </p>
                <button type="button" data-dept="${escapeHtml(c.department)}" onclick="handleAdminSearch(this.dataset.dept)" class="min-h-[36px] text-[11px] font-semibold text-teal-400 hover:text-teal-300 hover:underline pt-1 flex items-center gap-1">
                  Filter Cases for this Department ➔
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Grievance Management Table & Mobile Cards -->
      <div class="overflow-hidden bg-zinc-900/95 border border-white/10 rounded-2xl shadow-sm">
        
        <!-- Table Header Bar -->
        <div class="p-4 bg-zinc-950/60 border-b border-white/10 flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 class="font-bold text-sm text-white">Registered Student Grievances (${filtered.length})</h2>
            <p class="text-xs text-zinc-400">Real-time repository under UDSC Students' Union administrative oversight.</p>
          </div>
          <span class="text-xs text-zinc-400 tabular-nums">
            Showing <strong class="text-white">${filtered.length}</strong> of <strong class="text-white">${total}</strong> total cases
          </span>
        </div>

        <!-- Desktop View Table -->
        <div class="hidden md:block overflow-x-auto rounded-xl border border-slate-800" tabindex="0" role="region" aria-label="Registered student grievances table">
          <table class="civic-table w-full text-left text-xs">
            <thead class="bg-slate-950/90 text-slate-300 border-b border-slate-800">
              <tr>
                <th scope="col" class="py-3.5 px-4 font-black whitespace-nowrap min-w-[170px]">Tracking Token</th>
                <th scope="col" class="py-3.5 px-4 font-black whitespace-nowrap min-w-[190px]">Category</th>
                <th scope="col" class="py-3.5 px-4 font-black whitespace-nowrap min-w-[240px]">Department</th>
                <th scope="col" class="py-3.5 px-4 font-black whitespace-nowrap min-w-[170px]">Complainant</th>
                <th scope="col" class="py-3.5 px-4 font-black whitespace-nowrap min-w-[120px]">Urgency</th>
                <th scope="col" class="py-3.5 px-4 font-black whitespace-nowrap min-w-[160px]">Status</th>
                <th scope="col" class="py-3.5 px-4 font-black whitespace-nowrap text-right min-w-[140px]">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800">
              ${filtered.length > 0 ? filtered.map(g => `
                <tr class="hover:bg-slate-800/50 transition">
                  <td class="py-3.5 px-4 font-mono font-black text-emerald-400 whitespace-nowrap">
                    ${escapeHtml(g.trackToken)}
                  </td>
                  <td class="py-3.5 px-4 font-bold text-slate-200">
                    ${CATEGORIES[g.category]?.icon || '📋'} ${escapeHtml(CATEGORIES[g.category]?.label || g.category)}
                  </td>
                  <td class="py-3.5 px-4 text-slate-300 leading-snug">
                    ${escapeHtml(g.department)}
                  </td>
                  <td class="py-3.5 px-4 whitespace-nowrap">
                    ${g.isAnonymous ? `
                      <span class="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40">
                        🛡️ ANONYMOUS
                      </span>
                    ` : `
                      <span class="font-bold text-slate-200">${escapeHtml(g.studentName || 'Student')}</span>
                    `}
                  </td>
                  <td class="py-3.5 px-4 whitespace-nowrap">
                    <span class="text-[10px] font-black px-2.5 py-1 rounded ${g.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50' : 'bg-slate-800 text-slate-300 border border-slate-700'}">
                      ${escapeHtml(g.severity)}
                    </span>
                  </td>
                  <td class="py-3.5 px-4 whitespace-nowrap">
                    ${renderInlineStatusDropdown(g)}
                  </td>
                  <td class="py-3.5 px-4 text-right whitespace-nowrap">
                    <button type="button" onclick="inspectTicket('${escapeHtml(g.ticketId)}')" class="px-3 py-1.5 min-h-[36px] text-xs font-black rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-black border border-emerald-500/40 transition">
                      Inspect &amp; Update ➔
                    </button>
                  </td>
                </tr>
              `).join('') : `
                <tr>
                  <td colspan="7" class="py-12 text-center text-slate-400">
                    <span class="text-3xl block mb-2">📭</span>
                    <p class="font-bold text-sm text-slate-300">No grievances matching your current filter criteria.</p>
                    <p class="text-xs text-slate-500 mt-1">Try resetting search keywords or selecting "All Cases".</p>
                  </td>
                </tr>
              `}
            </tbody>
          </table>
        </div>

        <!-- Mobile Card View (For Phones & Tablets) -->
        <div class="block md:hidden divide-y divide-slate-800">
          ${filtered.length > 0 ? filtered.map(g => `
            <div class="p-4 space-y-2.5 hover:bg-slate-800/40 transition">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono font-black text-emerald-400 text-xs">${escapeHtml(g.trackToken)}</span>
                <span class="badge badge-${(LIFECYCLE_STAGES.find(s => s.key === g.status)?.color) || 'submitted'} text-[10px] font-black">
                  ${escapeHtml(LIFECYCLE_STAGES.find(s => s.key === g.status)?.label || g.status)}
                </span>
              </div>
              <h3 class="font-black text-sm text-white">${escapeHtml(g.title)}</h3>
              <p class="text-xs text-slate-300">
                <strong>Dept:</strong> ${escapeHtml(g.department)}
              </p>
              <div class="pt-1">
                ${renderInlineStatusDropdown(g)}
              </div>
              <div class="flex items-center justify-between text-xs pt-1">
                <div>
                  ${g.isAnonymous ? `
                    <span class="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40">
                      🛡️ ANONYMOUS
                    </span>
                  ` : `
                    <span class="text-slate-300 font-bold">${escapeHtml(g.studentName || 'Student')}</span>
                  `}
                </div>
                <button type="button" onclick="inspectTicket('${escapeHtml(g.ticketId)}')" class="px-3 py-1.5 min-h-[38px] text-xs font-black rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-black border border-emerald-500/40 transition">
                  Inspect &amp; Update ➔
                </button>
              </div>
            </div>
          `).join('') : `
            <div class="p-8 text-center text-slate-400">
              <span class="text-3xl block mb-2">📭</span>
              <p class="font-bold text-sm text-slate-300">No grievances found matching criteria.</p>
            </div>
          `}
        </div>

      </div>

    </main>

    <!-- Modals Container -->
    <div id="adminModalContainer">
      ${adminState.selectedTicket ? renderTicketInspectionModal(adminState.selectedTicket) : ''}
      ${isArchitect && adminState.isWhitelistModalOpen ? renderWhitelistManagementModal(whitelistedEmails) : ''}
      ${adminState.isPasscodeModalOpen ? renderPasscodeSettingsModal(session.email) : ''}
      ${isArchitect && adminState.isSheetModalOpen ? renderSheetConfigModal() : ''}
      ${isArchitect && adminState.activeHandshake ? renderSuccessionHandshakeModal(adminState.activeHandshake) : ''}
    </div>
  `;
}

