// SEWA SAMADHAN — Voice Greeting, Auth Handlers, CSV Export, Popstate & Init (load order 5/5)
// ============================================================================
// 10. AUTHENTICATION & EVENT HANDLERS
// ============================================================================

// ============================================================================
// 9.8 EXECUTIVE SIGN-IN WELCOME ANIMATION & MULTILINGUAL VOICE ENGINE (v6.6.0)
// Plays a cinematic greeting every sign-in for President & Vice-President (and
// whitelisted Union Executives), cycling through 20 unique languages with zero
// back-to-back repeats and speaking the greeting + executive's name aloud.
// ============================================================================

const EXEC_GREETING_DECK_KEY = 'samadhan_exec_greeting_deck_v1';
const EXEC_GREETING_LAST_KEY = 'samadhan_exec_greeting_last_v1';

const EXECUTIVE_GREETINGS = Object.freeze([
  { id: 'hi', lang: 'hi-IN', fallbacks: ['hi', 'en-IN'], word: 'नमस्ते', roman: 'Namaste', languageLabel: 'Hindi • हिन्दी', speakNative: 'नमस्ते', speakSuffix: 'आपके कार्यक्षेत्र में आपका स्वागत है।' },
  { id: 'sa', lang: 'hi-IN', fallbacks: ['hi', 'en-IN'], word: 'स्वागतम्', roman: 'Svāgatam', languageLabel: 'Sanskrit • संस्कृतम्', speakNative: 'स्वागतम्', speakSuffix: '' },
  { id: 'en', lang: 'en-IN', fallbacks: ['en-GB', 'en-US'], word: 'Welcome', roman: 'English', languageLabel: 'English • India', speakNative: 'Welcome', speakSuffix: 'Your workspace is ready.' },
  { id: 'ta', lang: 'ta-IN', fallbacks: ['ta', 'en-IN'], word: 'வணக்கம்', roman: 'Vanakkam', languageLabel: 'Tamil • தமிழ்', speakNative: 'வணக்கம்', speakSuffix: '' },
  { id: 'bn', lang: 'bn-IN', fallbacks: ['bn-BD', 'bn', 'en-IN'], word: 'নমস্কার', roman: 'Nomoshkar', languageLabel: 'Bengali • বাংলা', speakNative: 'নমস্কার', speakSuffix: '' },
  { id: 'te', lang: 'te-IN', fallbacks: ['te', 'en-IN'], word: 'నమస్కారం', roman: 'Namaskaram', languageLabel: 'Telugu • తెలుగు', speakNative: 'నమస్కారం', speakSuffix: '' },
  { id: 'mr', lang: 'mr-IN', fallbacks: ['mr', 'hi-IN', 'en-IN'], word: 'नमस्कार', roman: 'Namaskar', languageLabel: 'Marathi • मराठी', speakNative: 'नमस्कार', speakSuffix: '' },
  { id: 'gu', lang: 'gu-IN', fallbacks: ['gu', 'en-IN'], word: 'નમસ્તે', roman: 'Namaste', languageLabel: 'Gujarati • ગુજરાતી', speakNative: 'નમસ્તે', speakSuffix: '' },
  { id: 'pa', lang: 'pa-IN', fallbacks: ['pa', 'hi-IN', 'en-IN'], word: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ', roman: 'Sat Sri Akal', languageLabel: 'Punjabi • ਪੰਜਾਬੀ', speakNative: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ', speakSuffix: '' },
  { id: 'ml', lang: 'ml-IN', fallbacks: ['ml', 'en-IN'], word: 'നമസ്കാരം', roman: 'Namaskaram', languageLabel: 'Malayalam • മലയാളം', speakNative: 'നമസ്കാരം', speakSuffix: '' },
  { id: 'kn', lang: 'kn-IN', fallbacks: ['kn', 'en-IN'], word: 'ನಮಸ್ಕಾರ', roman: 'Namaskara', languageLabel: 'Kannada • ಕನ್ನಡ', speakNative: 'ನಮಸ್ಕಾರ', speakSuffix: '' },
  { id: 'ur', lang: 'ur-IN', fallbacks: ['ur-PK', 'ur', 'hi-IN', 'en-IN'], word: 'آداب', roman: 'Adaab', languageLabel: 'Urdu • اردو', speakNative: 'آداب', speakSuffix: '' },
  { id: 'fr', lang: 'fr-FR', fallbacks: ['fr-CA', 'fr', 'en-IN'], word: 'Bonjour', roman: 'Bonjour', languageLabel: 'French • Français', speakNative: 'Bonjour', speakSuffix: '' },
  { id: 'es', lang: 'es-ES', fallbacks: ['es-MX', 'es', 'en-IN'], word: '¡Hola!', roman: 'Hola', languageLabel: 'Spanish • Español', speakNative: 'Hola', speakSuffix: '' },
  { id: 'ja', lang: 'ja-JP', fallbacks: ['ja', 'en-IN'], word: 'こんにちは', roman: 'Konnichiwa', languageLabel: 'Japanese • 日本語', speakNative: 'こんにちは', speakSuffix: '' },
  { id: 'ko', lang: 'ko-KR', fallbacks: ['ko', 'en-IN'], word: '안녕하세요', roman: 'Annyeonghaseyo', languageLabel: 'Korean • 한국어', speakNative: '안녕하세요', speakSuffix: '' },
  { id: 'de', lang: 'de-DE', fallbacks: ['de', 'en-IN'], word: 'Willkommen', roman: 'Willkommen', languageLabel: 'German • Deutsch', speakNative: 'Willkommen', speakSuffix: '' },
  { id: 'it', lang: 'it-IT', fallbacks: ['it', 'en-IN'], word: 'Ciao', roman: 'Ciao', languageLabel: 'Italian • Italiano', speakNative: 'Ciao', speakSuffix: '' },
  { id: 'pt', lang: 'pt-BR', fallbacks: ['pt-PT', 'pt', 'en-IN'], word: 'Olá', roman: 'Olá', languageLabel: 'Portuguese • Português', speakNative: 'Olá', speakSuffix: '' },
  { id: 'ar', lang: 'ar-SA', fallbacks: ['ar', 'en-IN'], word: 'مرحباً', roman: 'Marhaban', languageLabel: 'Arabic • العربية', speakNative: 'مرحباً', speakSuffix: '' }
]);

let _execWelcomeTimer = null;
let _execWelcomeHardCapTimer = null;
let _execSpeechProbeTimer = null;
let _execWelcomeCurrent = null;

function getTimeOfDaySalutation() {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good Morning';
  if (hr < 17) return 'Good Afternoon';
  return 'Good Evening';
}

function getNextExecutiveGreeting() {
  const allIds = EXECUTIVE_GREETINGS.map(g => g.id);
  let lastId = null;
  let deck = [];

  try {
    lastId = localStorage.getItem(EXEC_GREETING_LAST_KEY);
    const rawDeck = JSON.parse(localStorage.getItem(EXEC_GREETING_DECK_KEY) || '[]');
    if (Array.isArray(rawDeck)) {
      deck = rawDeck.filter(id => allIds.includes(id));
    }
  } catch (_) {}

  if (deck.length === 0) {
    // Fisher-Yates shuffle so every cycle feels fresh
    deck = allIds.slice();
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = deck[i];
      deck[i] = deck[j];
      deck[j] = tmp;
    }
    // Guarantee zero back-to-back repeat across deck reshuffle boundary
    if (lastId && deck.length > 1 && deck[0] === lastId) {
      const swapIdx = 1 + Math.floor(Math.random() * (deck.length - 1));
      const tmp = deck[0];
      deck[0] = deck[swapIdx];
      deck[swapIdx] = tmp;
    }
  }

  const nextId = deck.shift();
  try {
    localStorage.setItem(EXEC_GREETING_DECK_KEY, JSON.stringify(deck));
    localStorage.setItem(EXEC_GREETING_LAST_KEY, nextId);
  } catch (_) {}

  return EXECUTIVE_GREETINGS.find(g => g.id === nextId) || EXECUTIVE_GREETINGS[0];
}

function resolveBestSpeechVoice(greeting) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    return { supported: false, voice: null, useNative: false };
  }
  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length === 0) {
    // Voices may load lazily — still allow native utterance with BCP-47 lang hint
    return { supported: true, voice: null, useNative: greeting.id === 'en' || greeting.id === 'hi' || greeting.id === 'sa' };
  }

  const targets = [greeting.lang, ...(greeting.fallbacks || [])].map(t => t.toLowerCase());
  const nativePrefix = greeting.lang.split('-')[0].toLowerCase();

  for (const tag of targets) {
    const exact = voices.find(v => (v.lang || '').toLowerCase() === tag);
    if (exact) {
      const isNativeMatch = (exact.lang || '').toLowerCase().startsWith(nativePrefix) && greeting.id !== 'sa';
      const isHindiForSanskrit = greeting.id === 'sa' && (exact.lang || '').toLowerCase().startsWith('hi');
      return { supported: true, voice: exact, useNative: isNativeMatch || isHindiForSanskrit };
    }
    const prefix = voices.find(v => (v.lang || '').toLowerCase().startsWith(tag.split('-')[0]));
    if (prefix) {
      const isNativeMatch = (prefix.lang || '').toLowerCase().startsWith(nativePrefix);
      const isHindiForSanskrit = greeting.id === 'sa' && (prefix.lang || '').toLowerCase().startsWith('hi');
      return { supported: true, voice: prefix, useNative: isNativeMatch || isHindiForSanskrit };
    }
  }

  const enFallback = voices.find(v => (v.lang || '').toLowerCase().startsWith('en-in'))
    || voices.find(v => (v.lang || '').toLowerCase().startsWith('en'))
    || voices[0];
  return { supported: true, voice: enFallback || null, useNative: false };
}

function setExecVoicePillState(mode) {
  const pill = typeof document !== 'undefined' ? document.getElementById('execVoicePill') : null;
  const label = typeof document !== 'undefined' ? document.getElementById('execVoiceLabel') : null;
  if (!pill || !label) return;
  pill.classList.remove('is-speaking', 'needs-tap');
  if (mode === 'speaking') {
    pill.classList.add('is-speaking');
    label.textContent = 'Speaking aloud...';
  } else if (mode === 'blocked') {
    pill.classList.add('needs-tap');
    label.textContent = 'Tap to Hear Greeting';
  } else if (mode === 'unsupported') {
    label.textContent = 'Voice Unavailable';
  } else {
    label.textContent = 'Replay Voice';
  }
}

function cancelExecutiveSpeech() {
  if (_execSpeechProbeTimer) {
    clearTimeout(_execSpeechProbeTimer);
    _execSpeechProbeTimer = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }
}

function speakExecutiveGreeting(greeting, execName) {
  if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
    setExecVoicePillState('unsupported');
    return;
  }
  cancelExecutiveSpeech();

  const resolved = resolveBestSpeechVoice(greeting);
  const speakName = String(execName || 'Executive').trim();
  const phrase = resolved.useNative
    ? `${greeting.speakNative}, ${speakName}${greeting.speakSuffix ? '. ' + greeting.speakSuffix : ''}`
    : `${greeting.roman}, ${speakName}. Welcome to your workspace.`;

  try {
    const utterance = new SpeechSynthesisUtterance(phrase);
    if (resolved.voice) utterance.voice = resolved.voice;
    utterance.lang = resolved.useNative ? (resolved.voice?.lang || greeting.lang) : (resolved.voice?.lang || 'en-IN');
    utterance.rate = 0.94;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    let started = false;
    utterance.onstart = () => {
      started = true;
      if (_execSpeechProbeTimer) {
        clearTimeout(_execSpeechProbeTimer);
        _execSpeechProbeTimer = null;
      }
      setExecVoicePillState('speaking');
    };
    utterance.onend = () => {
      setExecVoicePillState('idle');
      if (_execWelcomeCurrent && _execWelcomeCurrent.waitingForSpeech) {
        dismissExecutiveWelcomeOverlay();
      }
    };
    utterance.onerror = () => {
      setExecVoicePillState('blocked');
    };

    window.speechSynthesis.speak(utterance);

    // Detect delayed autoplay block after OAuth popup and surface a clean tap-to-hear state
    _execSpeechProbeTimer = setTimeout(() => {
      if (!started && !window.speechSynthesis.speaking) {
        setExecVoicePillState('blocked');
      }
    }, 480);
  } catch (_) {
    setExecVoicePillState('blocked');
  }
}

function clearExecWelcomeTimers() {
  if (_execWelcomeTimer) {
    clearTimeout(_execWelcomeTimer);
    _execWelcomeTimer = null;
  }
  if (_execWelcomeHardCapTimer) {
    clearTimeout(_execWelcomeHardCapTimer);
    _execWelcomeHardCapTimer = null;
  }
}

function scheduleExecWelcomeAutoDismiss(durationMs = 4900) {
  clearExecWelcomeTimers();
  _execWelcomeTimer = setTimeout(() => {
    const speakingNow = typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.speaking;
    if (speakingNow && _execWelcomeCurrent) {
      _execWelcomeCurrent.waitingForSpeech = true;
      _execWelcomeHardCapTimer = setTimeout(() => dismissExecutiveWelcomeOverlay(), 2600);
      return;
    }
    dismissExecutiveWelcomeOverlay();
  }, durationMs);
}

window.dismissExecutiveWelcomeOverlay = function() {
  clearExecWelcomeTimers();
  cancelExecutiveSpeech();
  _execWelcomeCurrent = null;
  const el = typeof document !== 'undefined' ? document.getElementById('execWelcomeOverlay') : null;
  if (!el) return;
  el.classList.add('is-exiting');
  setTimeout(() => {
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }, 420);
};

window.replayExecutiveVoiceGreeting = function() {
  if (!_execWelcomeCurrent) return;
  speakExecutiveGreeting(_execWelcomeCurrent.greeting, _execWelcomeCurrent.displayName);
  // Give user extra time when manually replaying
  scheduleExecWelcomeAutoDismiss(5200);
};

window.cycleExecutiveWelcomeLanguage = function() {
  if (!_execWelcomeCurrent) return;
  const email = _execWelcomeCurrent.email;
  const nameOverride = _execWelcomeCurrent.displayName;
  showExecutiveWelcomeOverlay(email, nameOverride, { manualReplay: true });
};

window.showExecutiveWelcomeOverlay = function(email, displayNameOverride = null, options = {}) {
  if (typeof document === 'undefined' || !document.body) return;
  const normalized = String(email || '').trim().toLowerCase();
  const profile = adminRepo.getExecutiveProfile(normalized);
  const displayName = (profile.name && profile.name !== 'Union Executive')
    ? profile.name
    : (displayNameOverride || 'Union Executive');
  const isPresident = normalized === PRESIDENT_EMAIL;
  const isVP = normalized === PRIMARY_ARCHITECT_EMAIL;
  const roleTag = isPresident
    ? "President • SDC Students' Union 2026/27"
    : (isVP
      ? 'Vice-President • Lead System Architect'
      : (profile.badgeLabel || 'Union Executive'));
  const greeting = getNextExecutiveGreeting();
  const timeSalutation = getTimeOfDaySalutation();
  const isReducedMotion = typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const autoMs = isReducedMotion ? 3600 : 4900;

  const prevEl = document.getElementById('execWelcomeOverlay');
  if (prevEl && prevEl.parentNode) prevEl.parentNode.removeChild(prevEl);
  clearExecWelcomeTimers();
  cancelExecutiveSpeech();

  _execWelcomeCurrent = {
    email: normalized,
    displayName,
    greeting,
    waitingForSpeech: false
  };

  const nameWordsHtml = displayName
    .split(/\s+/)
    .filter(Boolean)
    .map((word, idx) => `<span class="exec-name-word" style="--wi:${idx}">${escapeHtml(word)}</span>`)
    .join('');

  const overlay = document.createElement('div');
  overlay.id = 'execWelcomeOverlay';
  overlay.className = `exec-welcome-overlay ${isPresident ? 'role-president' : 'role-vp'}`;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', `${greeting.roman}, ${displayName}`);
  overlay.style.setProperty('--exec-dur', `${autoMs}ms`);

  overlay.innerHTML = `
    <div class="exec-aurora-orb exec-aurora-orb-a" aria-hidden="true"></div>
    <div class="exec-aurora-orb exec-aurora-orb-b" aria-hidden="true"></div>
    <div class="exec-grid-sheen" aria-hidden="true"></div>

    <div class="exec-welcome-stage">
      <!-- Orbital Trust Cube Crest -->
      <div class="exec-crest-orbit" aria-hidden="true">
        <div class="exec-orbit-ring"></div>
        <div class="exec-orbit-ring-inner"></div>
        <div class="exec-crest-core">
          ${getTrustCubeSvg('w-full h-full drop-shadow-md')}
        </div>
      </div>

      <!-- Dynamic Language & Time Pill -->
      <div class="exec-lang-pill">
        <span>${escapeHtml(timeSalutation)}</span>
        <span aria-hidden="true">•</span>
        <span>${escapeHtml(greeting.languageLabel)}</span>
      </div>

      <!-- Kinetic Shimmering Greeting Word -->
      <div class="exec-greeting-word" lang="${escapeHtml(greeting.lang)}">
        ${escapeHtml(greeting.word)}
      </div>
      ${greeting.roman.toLowerCase() !== greeting.word.toLowerCase() ? `
        <div class="exec-greeting-roman">${escapeHtml(greeting.roman)}</div>
      ` : ''}

      <!-- Staggered Executive Name Reveal -->
      <div class="exec-name-wrap">
        <h1 class="exec-name-display" aria-label="${escapeHtml(displayName)}">
          ${nameWordsHtml}
        </h1>
        <div class="exec-name-underline" aria-hidden="true"></div>
        <div class="exec-role-badge">
          <span>${isPresident ? '👑' : (isVP ? '⚡' : '🛡️')}</span>
          <span>${escapeHtml(roleTag)}</span>
        </div>
      </div>

      <!-- Interactive Voice Visualizer & Controls -->
      <div class="exec-controls-row">
        <button id="execVoicePill" type="button" onclick="replayExecutiveVoiceGreeting()" class="exec-voice-pill" aria-live="polite">
          <span class="exec-voice-bar-row" aria-hidden="true">
            <span class="exec-wave-bar"></span>
            <span class="exec-wave-bar"></span>
            <span class="exec-wave-bar"></span>
            <span class="exec-wave-bar"></span>
            <span class="exec-wave-bar"></span>
          </span>
          <span id="execVoiceLabel">Preparing Voice...</span>
        </button>

        <button type="button" onclick="cycleExecutiveWelcomeLanguage()" class="exec-voice-pill" title="Show another language greeting">
          <span>🌐</span>
          <span>New Language</span>
        </button>

        <button type="button" onclick="dismissExecutiveWelcomeOverlay()" class="exec-enter-btn">
          <span>Enter Cockpit</span>
          <span aria-hidden="true">➔</span>
        </button>
      </div>

      <!-- Auto-Advance Progress Line -->
      <div class="exec-progress-rail" aria-hidden="true">
        <div class="exec-progress-fill"></div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Speak greeting + executive's name aloud
  speakExecutiveGreeting(greeting, displayName);

  // Smoothly auto-dismiss into cockpit (waits cleanly if voice is mid-sentence)
  scheduleExecWelcomeAutoDismiss(options.manualReplay ? 5400 : autoMs);
};

window.triggerExecutiveWelcomeReplay = function() {
  const session = adminRepo.getSession();
  if (!session) return;
  showExecutiveWelcomeOverlay(session.email, session.name, { manualReplay: true });
};

// Method 1: Real Firebase Google OAuth Sign-In
window.handleGoogleSignIn = async function(options = {}) {
  adminState.authLoading = true;
  adminState.authError = null;
  adminState.authSuccess = null;
  renderAdminApp();

  try {
    const auth = getFirebaseAuth();
    if (!auth) {
      throw new Error("Firebase Authentication SDK is not loaded. Please use your Executive Security Passkey below.");
    }

    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    
    const result = await auth.signInWithPopup(provider);
    const user = result.user;
    const email = (user.email || '').trim().toLowerCase();

    // Verify authenticated Google Account against authorized admin whitelist
    if (!adminRepo.isEmailWhitelisted(email)) {
      await auth.signOut();
      adminState.authLoading = false;
      adminState.authError = `Access Denied: The Google Account "${email}" is NOT an authorized Union Administrator.`;
      renderAdminApp();
      return;
    }

    // Success: Create verified session
    adminRepo.setSession(email, {
      provider: 'google.com',
      displayName: user.displayName || 'Union Executive',
      photoURL: user.photoURL
    });

    // Synchronize live sheet
    adminRepo.syncFromGoogleSheet().then(() => renderAdminApp());

    adminState.authLoading = false;
    adminState.authSuccess = `Google Identity Verified: Welcome, ${user.displayName || email}!`;
    renderAdminApp();

    setTimeout(() => {
      adminState.authSuccess = null;
      renderAdminApp();
    }, 400);

    // Trigger personalized multilingual sign-in greeting animation + spoken name
    if (!options || !options.suppressWelcome) {
      showExecutiveWelcomeOverlay(email, user.displayName || 'Union Executive');
    }

  } catch (err) {
    console.error("Google Auth Exception:", err);
    adminState.authLoading = false;
    let msg = err.message || "Failed to authenticate with Google.";
    if (err.code === 'auth/popup-closed-by-user') {
      msg = "Google Sign-In popup was closed before authentication finished.";
    } else if (err.code === 'auth/popup-blocked') {
      msg = "Browser blocked the Google popup window. Please allow popups or use your Executive Security Passkey below.";
    } else if (err.code === 'auth/unauthorized-domain') {
      msg = "Firebase Auth: Domain not yet whitelisted in Firebase Console. Please use your Executive Security Passkey below.";
    }
    adminState.authError = msg;
    renderAdminApp();
  }
};

// Method 2: Email + Firebase Password or Workstation Passkey Sign-In
window.handleAdminPasscodeSignIn = async function(e) {
  if (e) e.preventDefault();
  
  const lockout = adminRepo.getLockoutStatus();
  if (lockout.isLocked) {
    adminState.authError = `Security Lockout Active. Please wait ${lockout.remainingSec}s before retrying.`;
    renderAdminApp();
    return;
  }

  const emailInput = document.getElementById('adminEmailInput');
  const passInput = document.getElementById('adminPasscodeInput');
  const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
  const password = passInput ? passInput.value : '';

  if (!email) {
    adminState.authError = 'Please enter an authorized email address.';
    renderAdminApp();
    return;
  }

  if (!password) {
    adminState.authError = 'Please enter your account password or device passkey.';
    renderAdminApp();
    return;
  }

  // 1. Verify Whitelist
  if (!adminRepo.isEmailWhitelisted(email)) {
    adminRepo.recordFailedAttempt();
    adminState.authError = `Access Denied: "${escapeHtml(email)}" is not on the authorized Union Executive roster.`;
    renderAdminApp();
    return;
  }

  adminState.authLoading = true;
  adminState.authError = null;
  renderAdminApp();

  // 2A. Try real Firebase Email/Password authentication first (gives live Google JWT across any device)
  let authenticatedProvider = null;
  const auth = getFirebaseAuth();
  if (auth) {
    try {
      await auth.signInWithEmailAndPassword(email, password);
      authenticatedProvider = 'firebase_password';
    } catch (_) {
      // Fall through cleanly to workstation SHA-256 passkey verification
    }
  }

  // 2B. Fallback to per-email workstation passkey hash stored in local browser
  if (!authenticatedProvider) {
    const storedHash = adminRepo.getMasterPasscodeHash(email);
    if (!storedHash) {
      adminState.authLoading = false;
      adminState.authError = 'No password or device passkey is active on this browser for this email. Click "Sign In with Verified Google Account" above to sign in with Google.';
      renderAdminApp();
      return;
    }

    const isMatch = await adminRepo.verifyPasscode(password, email);
    if (!isMatch) {
      adminState.authLoading = false;
      const res = adminRepo.recordFailedAttempt();
      if (res.lockoutUntil > 0) {
        adminState.authError = 'Access Denied: 3 consecutive failed attempts. Security Lockout active for 5 minutes.';
      } else {
        adminState.authError = `Access Denied: Incorrect password or device passkey. Attempt ${res.attempts} of 3.`;
      }
      renderAdminApp();
      return;
    }
    authenticatedProvider = 'device_passkey';
  }

  // Success: Set authenticated session
  const profile = adminRepo.getExecutiveProfile(email);
  adminState.authLoading = false;
  adminState.authError = null;
  adminState.authSuccess = `Access Verified: Welcome, ${profile.name}.`;
  adminRepo.setSession(email, {
    provider: authenticatedProvider,
    displayName: profile.name
  });

  // Synchronize live sheet
  adminRepo.syncFromGoogleSheet().then(() => renderAdminApp());

  setTimeout(() => {
    adminState.authSuccess = null;
    renderAdminApp();
  }, 400);

  // Trigger personalized multilingual sign-in greeting animation + spoken name
  showExecutiveWelcomeOverlay(email, profile.name);
};

window.togglePasswordVisibility = function() {
  adminState.showPassword = !adminState.showPassword;
  renderAdminApp();
};

window.dismissAdminGuide = function() {
  adminState.guideDismissed = true;
  localStorage.setItem('samadhan_admin_guide_dismissed', '1');
  renderAdminApp();
};

window.dismissSyncBanner = function() {
  adminState.syncBanner = null;
  renderAdminApp();
};

window.handleAdminSignOut = function() {
  dismissExecutiveWelcomeOverlay();
  adminRepo.clearSession();
  const auth = getFirebaseAuth();
  if (auth && auth.currentUser) {
    auth.signOut().catch(() => {});
  }
  adminState.authError = null;
  adminState.authSuccess = null;
  adminState.syncBanner = null;
  renderAdminApp();
};

window.setQuickFilter = function(filterKey) {
  adminState.filterQuick = filterKey;
  renderAdminApp();
};

window.handleAdminSearch = function(query) {
  adminState.searchQuery = query || '';
  renderAdminApp();
};

window.handleAdminFilterCategory = function(cat) {
  adminState.filterCategory = cat;
  renderAdminApp();
};

window.handleAdminFilterStatus = function(status) {
  adminState.filterStatus = status;
  renderAdminApp();
};

window.setAdminTheme = function(newTheme) {
  const safeTheme = newTheme === 'light' ? 'light' : 'dark';
  adminState.theme = safeTheme;
  try {
    localStorage.setItem('samadhan_admin_theme', safeTheme);
  } catch (e) {}
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.setAttribute('data-theme', safeTheme);
  }
  renderAdminApp();
};

window.inspectTicket = function(ticketId) {
  adminState.selectedTicket = ticketId;
  adminState.pendingConfirmResolve = null;
  pushOverlayHistory('inspection');
  renderAdminApp();
};

window.closeInspectionModal = function(fromPopState = false) {
  adminState.selectedTicket = null;
  adminState.pendingConfirmResolve = null;
  clearOverlayHistory('inspection', fromPopState);
  renderAdminApp();
};

window.requestResolveConfirmation = function(ticketId) {
  adminState.pendingConfirmResolve = ticketId;
  renderAdminApp();
};

window.cancelResolveConfirmation = function() {
  adminState.pendingConfirmResolve = null;
  renderAdminApp();
};

window.confirmResolveTicket = function(ticketId) {
  adminState.pendingConfirmResolve = null;
  updateTicketMilestone(ticketId, 'RESOLVED');
};

window.toggleOllamaAssist = function(checked) {
  if (typeof SewaOllamaAssist !== 'undefined') {
    SewaOllamaAssist.setEnabled(Boolean(checked));
  }
  adminState.ollamaAdvisory = null;
  renderAdminApp();
};

window.runOllamaTriageAdvisory = async function(ticketId) {
  const g = adminRepo.getAll().find(item => item.ticketId === ticketId || item.trackToken === ticketId);
  if (!g || typeof SewaOllamaAssist === 'undefined') return;
  const result = await SewaOllamaAssist.requestLocalOllamaTriage(g);
  adminState.ollamaAdvisory = { ticketId: g.ticketId, ...result };
  renderAdminApp();
};

async function applyMilestoneTransition(ticketId, newStage, options = {}) {
  const session = adminRepo.getSession();
  if (!session) return;
  const existing = adminRepo.getAll().find(item => item.ticketId === ticketId || item.trackToken === ticketId);
  if (!existing) return;

  const prevStage = existing.status;
  if (prevStage !== newStage) {
    const allowed = VALID_TRANSITIONS[prevStage] || [];
    if (!allowed.includes(newStage)) {
      adminState.syncBanner = {
        type: 'warning',
        message: `Blocked invalid lifecycle transition from ${prevStage} to ${newStage}.`
      };
      renderAdminApp();
      return;
    }
  }

  const profile = adminRepo.getExecutiveProfile(session.email);
  const stageObj = LIFECYCLE_STAGES.find(s => s.key === newStage);
  const stageLabel = stageObj ? stageObj.label : newStage;
  const prevObj = LIFECYCLE_STAGES.find(s => s.key === prevStage);
  const prevLabel = prevObj ? prevObj.label : prevStage;
  const isReopenOrUndo = Boolean(options.isUndo || prevStage === 'RESOLVED');
  const noteText = options.isUndo
    ? `Status reverted (Undo) from ${prevLabel} back to ${stageLabel} by ${profile.name}.`
    : (prevStage === 'RESOLVED' && newStage !== 'RESOLVED'
        ? `Case reopened from Resolved to ${stageLabel} by ${profile.name}.`
        : `Status updated to ${stageLabel} by ${profile.name}.`);

  const updated = adminRepo.update(ticketId, g => {
    g.status = newStage;
    if (newStage === 'RESOLVED' || newStage === 'WITHDRAWN_BY_STUDENT') {
      g.closedAt = new Date().toISOString();
    } else {
      delete g.closedAt;
    }
    g.pendingSheetSync = true;
    g.localModifiedAt = Date.now();
    g.timeline = g.timeline || [];
    g.timeline.push({
      stage: newStage,
      timestamp: new Date().toISOString(),
      note: noteText
    });
    return g;
  });

  if (prevStage !== newStage && !options.isUndo) {
    adminState.lastStatusChange = {
      ticketId: updated ? updated.ticketId : ticketId,
      trackToken: updated ? updated.trackToken : ticketId,
      prevStatus: prevStage,
      newStatus: newStage,
      timestamp: Date.now()
    };
  } else if (options.isUndo) {
    adminState.lastStatusChange = null;
  }

  adminState.syncBanner = {
    type: 'info',
    message: `${isReopenOrUndo ? 'Reverting' : 'Updating'} ${updated ? updated.trackToken : ticketId} status to ${stageLabel}...`
  };
  renderAdminApp();

  if (updated) {
    const [syncRes] = await Promise.all([
      adminRepo.syncCaseUpdateToGoogleSheet({
        action: 'updateStatus',
        trackToken: updated.trackToken,
        status: newStage,
        note: noteText,
        actorName: profile.name,
        actorEmail: session.email
      }),
      adminRepo.syncCaseStatusToFirestore(updated.trackToken, newStage)
    ]);

    if (syncRes.synced) {
      adminRepo.update(ticketId, g => {
        g.pendingSheetSync = false;
        return g;
      });
      adminState.syncBanner = {
        type: 'success',
        message: `✓ ${updated.trackToken} updated to ${stageLabel} and synced live.`,
        canUndo: Boolean(adminState.lastStatusChange && !options.isUndo)
      };
    } else if (syncRes.reason === 'no_firebase_token') {
      adminState.syncBanner = {
        type: 'warning',
        needsGoogleReconnect: true,
        message: `Saved locally for ${updated.trackToken}, NOT on Google Sheet yet — click "Connect Google & Sync" to publish live.`,
        canUndo: Boolean(adminState.lastStatusChange && !options.isUndo)
      };
    } else {
      adminState.syncBanner = {
        type: 'warning',
        message: `Saved locally for ${updated.trackToken}. Sheet sync pending (${syncRes.message || syncRes.reason || 're-deploy Apps Script to enable write sync'}).`,
        canUndo: Boolean(adminState.lastStatusChange && !options.isUndo)
      };
    }
    renderAdminApp();
  }
}

window.handleInlineStatusChange = async function(ticketId, newStage, selectEl) {
  const existing = adminRepo.getAll().find(item => item.ticketId === ticketId || item.trackToken === ticketId);
  if (!existing || !newStage || newStage === existing.status) return;
  if (newStage === 'RESOLVED') {
    if (selectEl) selectEl.value = existing.status;
    adminState.selectedTicket = existing.ticketId;
    adminState.pendingConfirmResolve = existing.ticketId;
    renderAdminApp();
    return;
  }
  await applyMilestoneTransition(ticketId, newStage, { isUndo: false });
};

window.retryTicketSheetSync = async function(ticketId) {
  const g = adminRepo.getAll().find(item => item.ticketId === ticketId || item.trackToken === ticketId);
  const session = adminRepo.getSession();
  if (!g || !session) return;
  const profile = adminRepo.getExecutiveProfile(session.email);
  const lastNote = (g.timeline && g.timeline.length) ? g.timeline[g.timeline.length - 1].note : '';

  adminState.syncBanner = { type: 'info', message: `Retrying live Google Sheet sync for ${g.trackToken}...` };
  renderAdminApp();

  const [syncRes] = await Promise.all([
    adminRepo.syncCaseUpdateToGoogleSheet({
      action: 'updateStatus',
      trackToken: g.trackToken,
      status: g.status,
      note: lastNote || `Status synced to ${g.status} by ${profile.name}.`,
      actorName: profile.name,
      actorEmail: session.email
    }),
    adminRepo.syncCaseStatusToFirestore(g.trackToken, g.status)
  ]);

  if (syncRes.synced) {
    adminRepo.update(g.ticketId, item => ({ ...item, pendingSheetSync: false }));
    adminState.syncBanner = { type: 'success', message: `✓ ${g.trackToken} synced live to Google Sheet.` };
  } else if (syncRes.reason === 'no_firebase_token') {
    adminState.syncBanner = {
      type: 'warning',
      needsGoogleReconnect: true,
      message: `Cannot push ${g.trackToken} to Google Sheet yet — click "Connect Google & Sync" to verify your Google session.`
    };
  } else {
    adminState.syncBanner = {
      type: 'warning',
      message: `Sheet retry failed for ${g.trackToken}: ${syncRes.message || syncRes.reason || 'network/webhook error'}.`
    };
  }
  renderAdminApp();
};

window.reconnectGoogleForLiveSync = async function() {
  const prevSelected = adminState.selectedTicket;
  await window.handleGoogleSignIn({ suppressWelcome: true });
  adminState.selectedTicket = prevSelected;
  const auth = getFirebaseAuth();
  if (auth && auth.currentUser) {
    const pendingItems = adminRepo.getAll().filter(item => item.pendingSheetSync);
    for (const item of pendingItems) {
      await window.retryTicketSheetSync(item.ticketId);
    }
  }
  renderAdminApp();
};

window.updateTicketMilestone = async function(ticketId, newStage) {
  await applyMilestoneTransition(ticketId, newStage, { isUndo: false });
};

window.undoLastStatusChange = async function() {
  const last = adminState.lastStatusChange;
  if (!last) return;
  await applyMilestoneTransition(last.ticketId || last.trackToken, last.prevStatus, { isUndo: true });
};

window.addTicketActionNote = async function(eventOrId, maybeTicketId) {
  if (eventOrId && typeof eventOrId === 'object' && eventOrId.preventDefault) {
    eventOrId.preventDefault();
  }
  const ticketId = typeof eventOrId === 'string' ? eventOrId : maybeTicketId;
  const session = adminRepo.getSession();
  if (!session) return;

  const input = document.getElementById('actionNoteInput');
  const noteText = input ? input.value.trim() : '';
  if (!noteText) return;

  const profile = adminRepo.getExecutiveProfile(session.email);
  const formattedNote = `[${profile.name}] ${noteText}`;

  const updated = adminRepo.update(ticketId, g => {
    g.pendingSheetSync = true;
    g.localModifiedAt = Date.now();
    g.timeline = g.timeline || [];
    g.timeline.push({
      stage: g.status,
      timestamp: new Date().toISOString(),
      note: formattedNote
    });
    return g;
  });

  if (input) input.value = '';
  adminState.syncBanner = {
    type: 'info',
    message: `Saving action note for ${updated ? updated.trackToken : ticketId}...`
  };
  renderAdminApp();

  if (updated) {
    const syncRes = await adminRepo.syncCaseUpdateToGoogleSheet({
      action: 'addNote',
      trackToken: updated.trackToken,
      status: updated.status,
      note: formattedNote,
      actorName: profile.name,
      actorEmail: session.email
    });

    if (syncRes.synced) {
      adminRepo.update(ticketId, g => {
        g.pendingSheetSync = false;
        return g;
      });
      adminState.syncBanner = {
        type: 'success',
        message: `✓ Action note for ${updated.trackToken} saved and synced live to the Google Sheet.`
      };
    } else if (syncRes.reason === 'no_firebase_token') {
      adminState.syncBanner = {
        type: 'warning',
        needsGoogleReconnect: true,
        message: `Note saved locally for ${updated.trackToken}, NOT on Google Sheet yet — click "Connect Google & Sync" to publish live.`
      };
    } else {
      adminState.syncBanner = {
        type: 'warning',
        message: `Note saved locally for ${updated.trackToken} (${syncRes.message || syncRes.reason || 'sign in via Google to sync live'}).`
      };
    }
    renderAdminApp();
  }
};

window.openSheetModal = function() {
  const session = adminRepo.getSession();
  if (!session || !adminRepo.isArchitect(session.email)) return;
  adminState.isSheetModalOpen = true;
  pushOverlayHistory('sheet');
  renderAdminApp();
};

window.closeSheetModal = function(fromPopState = false) {
  adminState.isSheetModalOpen = false;
  clearOverlayHistory('sheet', fromPopState);
  renderAdminApp();
};

window.handleSaveSheetConfig = function(e) {
  if (e) e.preventDefault();
  const session = adminRepo.getSession();
  if (!session || !adminRepo.isArchitect(session.email)) return;
  const viewUrl = document.getElementById('sheetViewUrlInput')?.value;
  const webhookUrl = document.getElementById('sheetWebhookUrlInput')?.value;
  setGoogleSheetConfig(viewUrl, webhookUrl);
  alert("Google Sheet Public Transparency Ledger configuration saved!");
  adminState.isSheetModalOpen = false;
  clearOverlayHistory('sheet');
  adminRepo.syncFromGoogleSheet().then(() => renderAdminApp());
  renderAdminApp();
};

window.handleManualSheetSync = async function(e) {
  const btn = e?.currentTarget;
  const origHtml = btn ? btn.innerHTML : '';
  if (btn) btn.innerHTML = '⏳ Syncing...';
  try {
    const list = await adminRepo.syncFromGoogleSheet();
    adminState.syncBanner = {
      type: 'success',
      message: `✓ Synced ${list.length} campus grievances from the live Google Sheet.`
    };
    renderAdminApp();
  } catch (err) {
    alert('Sync error: ' + err.message);
  } finally {
    if (btn && origHtml) btn.innerHTML = origHtml;
  }
};

window.openPasscodeModal = function() {
  adminState.isPasscodeModalOpen = true;
  pushOverlayHistory('passcode');
  renderAdminApp();
};

window.closePasscodeModal = function(fromPopState = false) {
  adminState.isPasscodeModalOpen = false;
  clearOverlayHistory('passcode', fromPopState);
  renderAdminApp();
};

window.handlePasscodeChange = async function(e) {
  if (e) e.preventDefault();
  const session = adminRepo.getSession();
  const targetEmail = session ? session.email : '';
  const hasExisting = Boolean(adminRepo.getMasterPasscodeHash(targetEmail));
  const currentPass = hasExisting ? document.getElementById('currentPassInput')?.value : '';
  const newPass = document.getElementById('newPassInput')?.value;
  const confirmPass = document.getElementById('confirmPassInput')?.value;

  if (hasExisting && !currentPass) {
    alert("Please enter your current device passkey.");
    return;
  }

  if (newPass !== confirmPass) {
    alert("New Passkey and Confirm Passkey do not match.");
    return;
  }

  const result = await adminRepo.updateMasterPasscode(currentPass, newPass, targetEmail);
  alert(result.message);
  if (result.success) {
    adminState.isPasscodeModalOpen = false;
    clearOverlayHistory('passcode');
    renderAdminApp();
  }
};

window.openWhitelistModal = function() {
  const session = adminRepo.getSession();
  if (!session || !adminRepo.isArchitect(session.email)) return;
  adminState.isWhitelistModalOpen = true;
  pushOverlayHistory('whitelist');
  renderAdminApp();
};

window.closeWhitelistModal = function(fromPopState = false) {
  adminState.isWhitelistModalOpen = false;
  clearOverlayHistory('whitelist', fromPopState);
  renderAdminApp();
};

window.handleAddWhitelistEmail = function(e) {
  if (e) e.preventDefault();
  const session = adminRepo.getSession();
  if (!session || !adminRepo.isArchitect(session.email)) return;
  const input = document.getElementById('newWhitelistEmailInput');
  const email = input ? input.value.trim() : '';
  const result = adminRepo.addWhitelistedEmail(email, session.email);
  alert(result.message);
  renderAdminApp();
};

window.handleRemoveWhitelistEmail = function(email) {
  const session = adminRepo.getSession();
  if (!session || !adminRepo.isArchitect(session.email)) return;
  const confirmed = confirm(`Are you sure you want to revoke administrative access for ${email}?`);
  if (confirmed) {
    const result = adminRepo.removeWhitelistedEmail(email, session.email);
    alert(result.message);
    renderAdminApp();
  }
};

window.openSuccessionModal = function() {
  const session = adminRepo.getSession();
  if (!session || !adminRepo.isArchitect(session.email)) return;
  adminState.activeHandshake = {
    token: 'SUCC-2026-' + generateSecureToken(8),
    createdAt: new Date().toISOString()
  };
  pushOverlayHistory('succession');
  renderAdminApp();
};

window.closeSuccessionModal = function(fromPopState = false) {
  adminState.activeHandshake = null;
  clearOverlayHistory('succession', fromPopState);
  renderAdminApp();
};

window.handleSuccessionExecution = async function(e) {
  if (e) e.preventDefault();
  const session = adminRepo.getSession();
  if (!session || !adminRepo.isArchitect(session.email)) return;
  const name = document.getElementById('succNameInput')?.value.trim();
  const email = document.getElementById('succEmailInput')?.value.trim().toLowerCase();
  const desig = document.getElementById('succDesigInput')?.value.trim();
  const oathSigned = document.getElementById('succOathCheckbox')?.checked;

  if (!oathSigned) {
    alert("Statutory DPDP oath is mandatory for administrative transfer.");
    return;
  }

  const certHash = await sha256Hex(name + email + Date.now().toString());
  const entry = {
    token: adminState.activeHandshake.token,
    previousAdmin: adminRepo.getActiveAdmin(),
    successor: { name, email, designation: desig },
    timestamp: new Date().toISOString(),
    certificateHash: certHash,
    oathSigned: true
  };

  adminRepo.recordSuccession(entry);
  adminRepo.setActiveAdmin({
    id: 'SUCCESSOR',
    name,
    email,
    designation: desig
  });
  adminRepo.addWhitelistedEmail(email, session.email);

  alert(`✓ Local Dual-Custody Succession Entry Recorded!\n\nSHA-256 Digest: ${certHash.substring(0, 24)}...\nWorkstation registry updated for ${name}.\n\nNote: Live Firestore /admin_succession_ledger persistence requires Firebase Admin Console / backend write authorization.`);
  adminState.activeHandshake = null;
  clearOverlayHistory('succession');
  renderAdminApp();
};

function sanitizeCsvField(val) {
  let s = String(val === null || val === undefined ? '' : val);
  if (/^[=\+\-\@\t\r]/.test(s)) {
    s = "'" + s;
  }
  return `"${s.replace(/"/g, '""')}"`;
}

window.exportGrievancesCSV = function() {
  const all = adminRepo.getAll();
  if (all.length === 0) {
    alert("No grievances available to export.");
    return;
  }

  const headers = ["Ticket ID", "Token", "Category", "Department", "Urgency", "Status", "Complainant", "Submitted At", "SLA Deadline", "Title"];
  const rows = all.map(g => [
    sanitizeCsvField(g.ticketId),
    sanitizeCsvField(g.trackToken),
    sanitizeCsvField(g.category),
    sanitizeCsvField(g.department || ''),
    sanitizeCsvField(g.severity),
    sanitizeCsvField(g.status),
    sanitizeCsvField(g.isAnonymous ? "ANONYMOUS" : (g.studentName || 'Student')),
    sanitizeCsvField(g.submittedAt),
    sanitizeCsvField(g.slaDeadline),
    sanitizeCsvField(g.title || '')
  ]);

  const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", blobUrl);
  link.setAttribute("download", `SAMADHAN_UDSC_Grievances_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(blobUrl);
};

// ============================================================================
// 11. INITIALIZATION & LIVE CONTINUOUS SYNC
// ============================================================================

window.addEventListener('DOMContentLoaded', () => {
  // Eagerly warm browser SpeechSynthesis voices for crisp multilingual spoken greetings
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.getVoices();
      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = () => {
          try { window.speechSynthesis.getVoices(); } catch (_) {}
        };
      }
    } catch (_) {}
  }

  if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
    history.replaceState({ adminRoot: true }, '', window.location.hash || '#cockpit');
  }

  renderAdminApp();

  // Hydrate Firebase Auth state cleanly across reloads so live Sheet & Vault tokens work reliably
  const auth = getFirebaseAuth();
  if (auth && typeof auth.onAuthStateChanged === 'function') {
    auth.onAuthStateChanged((user) => {
      const session = adminRepo.getSession();
      if (user && user.emailVerified && adminRepo.isEmailWhitelisted(user.email)) {
        if (!session || session.email === user.email.trim().toLowerCase()) {
          if (!session || session.provider !== 'google.com') {
            adminRepo.setSession(user.email, {
              provider: 'google.com',
              displayName: user.displayName || 'Union Executive',
              photoURL: user.photoURL
            });
          }
        }
      }
      adminRepo.syncFromGoogleSheet().then(() => renderAdminApp());
    });
  } else {
    adminRepo.syncFromGoogleSheet().then(() => {
      renderAdminApp();
    });
  }

  // Continuous background polling every 30 seconds (paused while actively typing or confirming status)
  if (!window._adminSyncInterval) {
    window._adminSyncInterval = setInterval(() => {
      const activeId = typeof document !== 'undefined' && document.activeElement ? document.activeElement.id : '';
      if (activeId === 'actionNoteInput' || adminState.pendingConfirmResolve) return;
      adminRepo.syncFromGoogleSheet().then(() => {
        renderAdminApp();
      });
    }, 30000);
  }
});

// Mobile Hardware Back Button support for all Executive Cockpit modals
window.addEventListener('popstate', (event) => {
  if (typeof consumeSuppressedOverlayPop === 'function' && consumeSuppressedOverlayPop()) return;
  const nextOverlay = (event.state && event.state.overlay) || null;
  if (document.getElementById('execWelcomeOverlay')) {
    dismissExecutiveWelcomeOverlay();
    return;
  }
  if (adminState.selectedTicket && nextOverlay !== 'inspection') {
    closeInspectionModal(true);
    return;
  }
  if (adminState.isPasscodeModalOpen && nextOverlay !== 'passcode') {
    closePasscodeModal(true);
    return;
  }
  if (adminState.isWhitelistModalOpen && nextOverlay !== 'whitelist') {
    closeWhitelistModal(true);
    return;
  }
  if (adminState.isSheetModalOpen && nextOverlay !== 'sheet') {
    closeSheetModal(true);
    return;
  }
  if (adminState.activeHandshake && nextOverlay !== 'succession') {
    closeSuccessionModal(true);
    return;
  }
});

// WCAG 2.2 Escape key dismissal for all Executive Cockpit modals
window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (document.getElementById('execWelcomeOverlay')) dismissExecutiveWelcomeOverlay();
  else if (adminState.selectedTicket) closeInspectionModal();
  else if (adminState.isPasscodeModalOpen) closePasscodeModal();
  else if (adminState.isWhitelistModalOpen) closeWhitelistModal();
  else if (adminState.isSheetModalOpen) closeSheetModal();
  else if (adminState.activeHandshake) closeSuccessionModal();
});

