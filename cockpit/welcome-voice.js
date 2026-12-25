// SEWA SAMADHAN — Executive Welcome Animation & Multilingual Voice Engine (load order 5/6)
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

