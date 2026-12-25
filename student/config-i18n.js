// SEWA SAMADHAN — Constants, Icons, Categories, Depts & EN/HI i18n (load order 1/7)
/**
 * SEWA SAMADHAN Portal — Student Grievance Redressal Portal
 * Managed by: Students' Union, South Delhi Campus, University of Delhi (UDSC Students' Union)
 * Official Contact: studentsunion@south.du.ac.in
 * 
 * Compliance: Digital Personal Data Protection (DPDP) Act 2023 (India)
 * Architectural Principles: Live Telemetry, Privacy-by-Design, Bilingual Localization (English & हिंदी)
 */

// ============================================================================
// 1. CONSTANTS, VECTOR ICONS, CATEGORIES & I18N DICTIONARY
// ============================================================================

/**
 * Clean monochrome UI icons rendered inline for crisp scaling across themes
 */
function iconSvg(name, className = 'w-4 h-4') {
  const icons = {
    edit: '<path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />',
    search: '<path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />',
    chart: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />',
    shield: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />',
    academic: '<path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />',
    building: '<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />',
    bolt: '<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />',
    book: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />',
    bus: '<path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />',
    wallet: '<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />',
    file: '<path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />',
    table: '<path stroke-linecap="round" stroke-linejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125" />',
    sun: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />',
    moon: '<path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />',
    globe: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />',
    copy: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />',
    check: '<path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />',
    printer: '<path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />',
    refresh: '<path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />',
    external: '<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />',
    arrowRight: '<path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />',
    arrowLeft: '<path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />',
    mail: '<path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />',
    trash: '<path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />',
    lock: '<path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />',
    alert: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />',
    chat: '<path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />',
    sparkles: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />'
  };
  return `<svg class="${className}" fill="none" viewBox="0 0 24 24" stroke-width="1.75" stroke="currentColor" aria-hidden="true">${icons[name] || icons.file}</svg>`;
}

const CATEGORIES = {
  ACADEMIC: { id: 'ACADEMIC', iconName: 'academic', label: 'Academic & Examinations', hi: 'अकादमिक एवं परीक्षा' },
  HOSTEL: { id: 'HOSTEL', iconName: 'building', label: 'Hostel & Residential Life', hi: 'छात्रावास एवं आवासीय जीवन' },
  INFRASTRUCTURE: { id: 'INFRASTRUCTURE', iconName: 'bolt', label: 'Campus Infrastructure & Wi-Fi', hi: 'परिसर सुविधाएं एवं इंटरनेट' },
  HARASSMENT_RAGGING: { id: 'HARASSMENT_RAGGING', iconName: 'shield', label: 'Anti-Ragging, POSH & Safety', hi: 'एंटी-रैगिंग, आंतरिक शिकायत एवं सुरक्षा' },
  LIBRARY: { id: 'LIBRARY', iconName: 'book', label: 'South Campus Central Library', hi: 'दक्षिण परिसर केंद्रीय पुस्तकालय' },
  TRANSIT_SECURITY: { id: 'TRANSIT_SECURITY', iconName: 'bus', label: 'Transit, Gates & Security', hi: 'परिवहन, सुरक्षा एवं प्रवेश द्वार' },
  FINANCIAL: { id: 'FINANCIAL', iconName: 'wallet', label: 'Fellowships, Fees & Accounts', hi: 'छात्रवृत्ति, शुल्क एवं लेखा' },
  OTHER: { id: 'OTHER', iconName: 'file', label: 'General / Other Grievances', hi: 'सामान्य / अन्य समस्याएं' }
};

// Phased launch guard: set to false only after ICC signs docs/POSH_ICC_SOP.md
const POSH_DIRECT_REDIRECT_ONLY = true;
const POSH_RESTRICTED_DEPTS = new Set([
  'Internal Complaints Committee (ICC / POSH)',
  'Anti-Ragging Committee & Proctorial Cell'
]);

function isPoshRestrictedDept(deptId) {
  return POSH_RESTRICTED_DEPTS.has(String(deptId || ''));
}

function renderPoshRedirectAlert(compact = false) {
  const isHi = state.language === 'hi';
  return `
    <div role="alert" class="rounded-xl border border-amber-600/45 bg-amber-50 dark:bg-amber-950/35 ${compact ? 'p-3' : 'p-3.5 sm:p-4'} text-xs sm:text-sm text-amber-950 dark:text-amber-100 space-y-2">
      <p class="font-bold flex items-start gap-2 leading-snug text-amber-950 dark:text-amber-100">
        ${iconSvg('alert', 'w-4 h-4 text-amber-700 dark:text-amber-300 flex-shrink-0 mt-0.5')}
        <span>${isHi
          ? 'महत्वपूर्ण सूचना: एंटी-रैगिंग, POSH एवं सुरक्षा शिकायतें सीधे विश्वविद्यालय के वैधानिक प्राधिकरण को भेजें'
          : 'Direct Statutory Reporting Required for Anti-Ragging, POSH & Safety'}</span>
      </p>
      <p class="text-amber-900 dark:text-amber-200 leading-relaxed text-xs">
        ${isHi
          ? 'औपचारिक छात्र संघ–ICC हैंडओवर स्वीकृति लंबित होने के कारण यह पोर्टल वर्तमान में इस श्रेणी की शिकायतें एकत्र या संग्रहित नहीं करता है। कृपया सीधे नीचे दिए गए आधिकारिक विश्वविद्यालय संपर्कों पर संपर्क करें:'
          : 'While formal Students’ Union–ICC handover approval is pending, this portal does not collect or store submissions under this category. Please contact the University’s statutory authorities directly:'}
      </p>
      <ul class="space-y-0.5 font-mono text-xs text-amber-950 dark:text-amber-100">
        <li>• ${isHi ? 'विश्वविद्यालय प्रॉक्टर' : 'University Proctor'}: <a href="mailto:proctor@du.ac.in" class="underline font-semibold text-amber-950 dark:text-amber-100 hover:text-amber-700 dark:hover:text-amber-300 inline-flex items-center min-h-[26px]">proctor@du.ac.in</a></li>
        <li>• ${isHi ? 'दक्षिण परिसर प्रॉक्टोरियल बोर्ड' : 'South Campus Proctorial Board'}: <a href="mailto:krao@south.du.ac.in" class="underline font-semibold text-amber-950 dark:text-amber-100 hover:text-amber-700 dark:hover:text-amber-300 inline-flex items-center min-h-[26px]">krao@south.du.ac.in</a></li>
        <li>• ${isHi ? 'निदेशक, UDSC' : 'Director, UDSC'}: <a href="mailto:dir_udsc@du.ac.in" class="underline font-semibold text-amber-950 dark:text-amber-100 hover:text-amber-700 dark:hover:text-amber-300 inline-flex items-center min-h-[26px]">dir_udsc@du.ac.in</a></li>
        <li>• <a href="https://www.du.ac.in/index.php?page=proctor" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-amber-950 dark:text-amber-100 hover:text-amber-700 dark:hover:text-amber-300 inline-flex items-center min-h-[26px]">${isHi ? 'आधिकारिक DU प्रॉक्टर निर्देशिका ↗' : 'Official DU Proctor Directory ↗'}</a></li>
      </ul>
    </div>
  `;
}

const UDSC_DEPARTMENTS = [
  { id: 'South Campus Central Library', en: 'South Campus Central Library', hi: 'दक्षिण परिसर केंद्रीय पुस्तकालय' },
  { id: 'Department of Biochemistry', en: 'Department of Biochemistry', hi: 'जैव रसायन विभाग' },
  { id: 'Department of Electronic Science', en: 'Department of Electronic Science', hi: 'इलेक्ट्रॉनिक विज्ञान विभाग' },
  { id: 'Department of Genetics', en: 'Department of Genetics', hi: 'आनुवंशिकी विभाग' },
  { id: 'Department of Microbiology', en: 'Department of Microbiology', hi: 'सूक्ष्म जीव विज्ञान विभाग' },
  { id: 'Department of Plant Molecular Biology', en: 'Department of Plant Molecular Biology', hi: 'पादप आण्विक जीव विज्ञान विभाग' },
  { id: 'Department of Biophysics', en: 'Department of Biophysics', hi: 'जैव भौतिकी विभाग' },
  { id: 'Department of Financial Studies (DFS)', en: 'Department of Financial Studies (DFS)', hi: 'वित्तीय अध्ययन विभाग (DFS)' },
  { id: 'Department of Business Economics (DBE)', en: 'Department of Business Economics (DBE)', hi: 'व्यावसायिक अर्थशास्त्र विभाग (DBE)' },
  { id: 'Institute of Informatics and Communication (IIC)', en: 'Institute of Informatics and Communication (IIC)', hi: 'इन्फॉर्मेटिक्स एवं संचार संस्थान (IIC)' },
  { id: 'Saramati Post-Graduate Men\'s Hostel', en: 'Saramati Post-Graduate Men\'s Hostel', hi: 'सरमती स्नातकोत्तर छात्र छात्रावास' },
  { id: 'Aravali Post-Graduate Hostel', en: 'Aravali Post-Graduate Hostel', hi: 'अरावली स्नातकोत्तर छात्रावास' },
  { id: 'Geetanjali Post-Graduate Girls Hostel', en: 'Geetanjali Post-Graduate Girls Hostel', hi: 'गीतांजलि स्नातकोत्तर कन्या छात्रावास' },
  { id: 'Central Administrative Block & Examination Branch', en: 'Central Administrative Block & Examination Branch', hi: 'केंद्रीय प्रशासनिक भवन एवं परीक्षा शाखा' },
  { id: 'Arts Faculty Building / Law Centre II', en: 'Arts Faculty Building / Law Centre II', hi: 'कला संकाय भवन / विधि केंद्र-II' },
  { id: 'Health Centre / WUS Health Centre', en: 'Health Centre / WUS Health Centre', hi: 'डब्ल्यू.यू.एस. स्वास्थ्य केंद्र' },
  { id: 'University Engineering Department (Maintenance)', en: 'University Engineering Department (Maintenance)', hi: 'विश्वविद्यालय इंजीनियरिंग विभाग (रखरखाव)' },
  { id: 'Computer Centre & Campus Wi-Fi', en: 'Computer Centre & Campus Wi-Fi', hi: 'कंप्यूटर केंद्र एवं वाई-फाई नेटवर्क' },
  { id: 'Sports Complex & Gymnasium', en: 'Sports Complex & Gymnasium', hi: 'खेल परिसर एवं व्यायामशाला' },
  { id: 'South Campus Canteen & Cafeteria', en: 'South Campus Canteen & Cafeteria', hi: 'दक्षिण परिसर कैंटीन एवं भोजनालय' },
  { id: 'Internal Complaints Committee (ICC / POSH)', en: 'Internal Complaints Committee (ICC / POSH)', hi: 'आंतरिक शिकायत समिति (आईसीसी / पॉश)' },
  { id: 'Anti-Ragging Committee & Proctorial Cell', en: 'Anti-Ragging Committee & Proctorial Cell', hi: 'एंटी-रैगिंग समिति एवं प्रॉक्टोरियल सेल' },
  { id: 'Equal Opportunity Cell (EOC)', en: 'Equal Opportunity Cell (EOC)', hi: 'समान अवसर प्रकोष्ठ (ईओसी)' },
  { id: 'SC/ST/OBC Grievance Cell', en: 'SC/ST/OBC Grievance Cell', hi: 'अजा/अजजा/अपिव निवारण प्रकोष्ठ' },
  { id: 'Students\' Union Secretariat (UDSC)', en: 'Students\' Union Secretariat (UDSC)', hi: 'छात्र संघ सचिवालय (साउथ कैंपस)' },
  { id: 'Other / Inter-Departmental', en: 'Other / Inter-Departmental', hi: 'अन्य / अंतर-विभागीय' }
];

const LIFECYCLE_STAGES = [
  { key: 'SUBMITTED', label: 'Submitted & Registered', hi: 'दर्ज एवं पंजीकृत', color: 'submitted' },
  { key: 'TRIAGED', label: 'Under Union Review', hi: 'छात्र संघ समीक्षाधीन', color: 'triaged' },
  { key: 'INVESTIGATING', label: 'Action in Progress', hi: 'जांच एवं विभागीय कार्रवाई जारी', color: 'investigating' },
  { key: 'ACTION_PROPOSED', label: 'Resolution Proposed', hi: 'समाधान प्रस्तावित', color: 'action-proposed' },
  { key: 'RESOLVED', label: 'Resolved & Closed', hi: 'निस्तारित एवं बंद', color: 'resolved' }
];

const I18N = {
  en: {
    brand_title: "SEWA SAMADHAN Portal",
    brand_title_short: "SAMADHAN",
    brand_status: "Online",
    brand_sub: "A Project S.E.W.A. Initiative • UDSC Students' Union",
    brand_sub_mobile: "Project S.E.W.A. • UDSC",
    nav_lodge: "Lodge Grievance",
    nav_track: "Track Status",
    nav_telemetry: "Statistics",
    nav_rights: "DPDP Rights",
    lang_toggle: "हिन्दी",
    theme_light: "Light",
    theme_dark: "Dark",

    // Step 1
    step_1_title: "Step 1 of 3: Select Grievance Category",
    step_1_sub: "Choose the area that best describes your issue so the Students' Union can direct it to the right office.",
    step_1_next: "Continue to Details",

    // Step 2
    step_2_title: "Step 2 of 3: Incident Details",
    step_2_sub: "Share clear, factual details. Specific locations and dates help the Union follow up directly with campus officials.",
    field_subject: "Subject / Short Summary",
    field_subject_ph: "e.g., Reading hall AC not working on the 2nd floor, Central Library",
    field_dept: "Department / Campus Facility",
    field_dept_ph: "Select Department or Facility...",
    field_date: "Date Observed",
    field_urgency: "Priority Level",
    urgency_low: "Routine (7-Day Response)",
    urgency_med: "Standard (72-Hour Response)",
    urgency_crit: "Urgent / Safety (24-Hour Response)",
    field_desc: "Detailed Description",
    field_desc_ph: "Describe where the issue occurred, what happened, and any prior complaints made...",
    anon_toggle_title: "Submit Anonymously (DPDP Act Section 8)",
    anon_toggle_sub: "No name, email, or phone number will be collected or published in the transparency ledger.",
    anon_active_notice: "Anonymous mode is on. Save your tracking token on the final screen to check progress later.",
    field_name: "Your Name",
    field_name_ph: "e.g., Ananya Sharma",
    field_email: "Email Address",
    field_email_ph: "e.g., name@south.du.ac.in",
    field_phone: "Phone Number (Optional)",
    field_phone_ph: "e.g., +91 98765 43210",
    btn_back: "Back",
    btn_proceed_step3: "Review & Consent",

    // Step 3
    step_3_title: "Step 3 of 3: Data Consent & Submission",
    step_3_sub: "Under Section 6 of the Digital Personal Data Protection (DPDP) Act, 2023, submitted information is used strictly for resolving your grievance.",
    dpdp_box_badge: "DPDP Act 2023 Notice (Section 6)",
    dpdp_box_text: "I consent to the Students' Union, University of Delhi South Campus (UDSC) processing this grievance to review the issue, coordinate with University officials, and publish progress updates. Data is retained under Section 8(7) and erased upon resolution or withdrawal under Section 12.",
    good_faith_note: "Good-faith submissions are protected. Please share truthful details to help the Union act fairly; honest mistakes or partial information are always welcome.",
    consent_checkbox_label: "I confirm the details entered are accurate and grant consent for processing under the DPDP Act 2023.",
    btn_submit_final: "Submit Grievance",

    // Success
    success_heading: "Grievance Registered",
    success_sub: "Your submission has been logged with the UDSC Students' Union Grievance Redressal Cell.",
    token_box_title: "Tracking Token",
    token_box_help: "Save this token to trace your grievance anytime. No account or password required.",
    btn_copy_token: "Copy Token",
    btn_copied_token: "Copied",
    btn_print_receipt: "Print Receipt",
    btn_track_this: "Track Case Status",
    btn_lodge_another: "Submit Another Grievance",

    // Tracker
    tracker_heading: "Grievance Status Tracker",
    tracker_sub: "Look up live progress and action notes using your tracking token.",
    tracker_input_ph: "Enter token (e.g. UDSC-2026-LIB-102)",
    tracker_btn_search: "Check Status",
    tracker_empty_title: "Enter a Tracking Token",
    tracker_empty_desc: "Type your UDSC tracking token above to view the current redressal stage and Union notes.",
    tracker_not_found: "No matching record found",
    tracker_not_found_desc: "Double-check the token format (for example, UDSC-2026-HOSTEL-421) or sync with the latest sheet.",
    tracker_dept: "Department / Facility",
    tracker_sla: "Target Response Date",
    tracker_official_log: "Latest Union Update",
    tracker_no_notes: "Grievance logged and awaiting initial committee review.",
    tracker_erasure_btn: "Withdraw Case & Erase Personal Data (DPDP Sec 12)",

    // Statistics
    telemetry_badge: "Public Transparency Report",
    telemetry_heading: "South Campus Redressal Statistics",
    telemetry_sub: "Live counts compiled directly from the public transparency ledger. Anonymous submissions exclude personal identifiers under the DPDP Act 2023.",
    telemetry_total: "Total Logged",
    telemetry_resolved: "Resolved",
    telemetry_status: "Ledger Sync",
    telemetry_live: "Live",
    telemetry_dept_title: "Department Breakdown",
    telemetry_dept_sub: "Registered cases and resolution rates across South Campus facilities:",
    telemetry_zero_title: "No Grievances Logged Yet",
    telemetry_zero_desc: "Counts update automatically from the transparency sheet once cases are recorded.",
    telemetry_in_sla: "Resolved",

    // Rights
    rights_badge: "Statutory Framework",
    rights_heading: "Student Privacy Rights (DPDP Act 2023)",
    rights_sub: "Grievances handled on this portal follow the Digital Personal Data Protection Act, 2023 and UGC Student Grievance guidelines.",
    sec_6_title: "1. Informed Consent (Section 6)",
    sec_6_desc: "Submissions require explicit user consent specifying the purpose of collection before any case is logged.",
    sec_8_title: "2. Anonymous Filing (Section 8)",
    sec_8_desc: "Students may withhold names, emails, and phone numbers. Anonymous submissions retain only the category, department, and issue summary.",
    sec_12_title: "3. Right to Erasure (Section 12)",
    sec_12_desc: "Complainants can withdraw a case or request deletion of identifying records from the local tracker at any time.",
    sec_13_title: "4. Escalation & Appeal (Section 13)",
    sec_13_desc: "Unresolved matters can be escalated to University statutory bodies or the Data Protection Board of India (DPBI).",
    rights_contact_box_title: "Grievance Redressal Cell Contact",
    rights_office: "Office of the Students' Union, South Delhi Campus (UDSC)",
    rights_address: "Central Students' Amenities Block, South Delhi Campus, Benito Juarez Road, New Delhi 110021",
    rights_email_label: "Official Email:",

    // Footer
    footer_tagline: "Student Advocacy, Monitoring, Analytics & Digital Heeding of All Needs",
    footer_desc: "Official Student Grievance Redressal portal engineered under Project S.E.W.A. (Systematically Eliminating Worrisome Anomalies) • Maintained by the Students' Union, University of Delhi South Campus (UDSC).",
    footer_db_note: "Isolated Infrastructure (udsc-samadhan-2026) • DPDP Act 2023",
    footer_quick_services: "Portal Sections",
    footer_service_lodge: "Lodge a Grievance",
    footer_service_track: "Track by Token",
    footer_service_telemetry: "Campus Statistics",
    footer_service_rights: "DPDP Student Rights",
    footer_contact_title: "UDSC Students' Union Office",
    footer_official_mail_label: "Official Union Email",
    footer_exec_committee: "Students' Union Executive (2026/27)",
    role_president: "President",
    role_vice_president: "Vice-President",
    role_secretary: "Secretary",
    role_joint_secretary: "Joint Secretary",
    role_councilor: "Central Councilor",
    footer_rights_reserved: "© 2026 Students' Union, South Delhi Campus (UDSC), University of Delhi.",
    footer_iso: "ISO 10002:2018 Quality Standard",

    // Portal UI/UX Feedback & Feature Wishlist
    feedback_fab_label: "Portal Feedback",
    feedback_strip_badge: "Portal Improvement",
    feedback_strip_title: "Rate SEWA SAMADHAN Portal UI/UX & Suggest Features",
    feedback_strip_sub: "Takes 15 seconds. Tell the Union team how the layout feels and what tools you want added.",
    feedback_strip_btn: "Share Feedback",
    feedback_badge: "Civic UX Survey • Project S.E.W.A.",
    feedback_modal_title: "Portal UI/UX Feedback & Feature Requests",
    feedback_modal_sub: "Help the UDSC Students' Union refine accessibility, mobile clarity, and citizen tools.",
    feedback_privacy_notice: "Anonymous Usability Feedback: Please do not include your name, email, phone number, or private grievance specifics here. Entries log to the Portal_Feedback sheet tab.",
    feedback_ui_label: "1. Interface & Visual Clarity (UI) — Scale 1 to 5",
    feedback_ui_hint: "Readability, typography, contrast, and layout balance.",
    feedback_ux_label: "2. Overall Portal Experience (UX) — Scale 1 to 5",
    feedback_ux_hint: "Ease of filing, tracking speed, and smooth mobile/desktop navigation.",
    feedback_focus_label: "Which area are you commenting on?",
    feedback_notes_label: "UI / UX Observations (What worked well or felt confusing?)",
    feedback_notes_ph: "Share thoughts on button placement, readability, Hindi/English labels, dark mode, or mobile comfort...",
    feedback_features_label: "Requested Features (What would make SEWA SAMADHAN Portal even better?)",
    feedback_features_ph: "e.g., WhatsApp/SMS status alerts, hostel notice tracker, photo evidence preview, SLA countdown reminder...",
    feedback_submit_btn: "Submit Feedback",
    feedback_cancel_btn: "Cancel",
    feedback_err_ratings: "Please select a score (1 to 5) for both Interface Clarity (UI) and Overall Experience (UX).",
    feedback_err_cooldown: "Please wait 20 seconds before submitting another feedback response.",
    feedback_success_title: "Feedback Recorded — Thank You!",
    feedback_success_desc: "Your ratings and feature suggestions have been logged to improve future UDSC Students' Union releases.",
    feedback_success_id: "Feedback Reference ID",
    feedback_done_btn: "Return to Portal",

    // Pratibaddha (Grounded UDSC Civic Assistant)
    chat_name: "Pratibaddha",
    chat_fab_label: "Ask Pratibaddha • प्रतिबद्ध",
    chat_front_badge: "Pratibaddha • Grounded UDSC Assistant",
    chat_front_desc: "Ask about UDSC Director, Students' Union 2026/27, grievance status, or share portal feedback.",
    chat_input_ph: "Ask about Director, Union 2026/27, or paste UDSC-2026-... token",
    chat_open_btn: "Open Chat",
    chat_send_btn: "Ask",
    chat_close_btn: "Close Pratibaddha",

    // System Highlights Modal & Quick Guide
    guide_btn_label: "Guide",
    welcome_badge: "Welcome to SEWA SAMADHAN Portal • UDSC 24/7",
    welcome_title: "How This Portal Protects & Serves You",
    welcome_sub: "Engineered under Project S.E.W.A. by the SDC Students' Union (2026/27) for fast, accountable campus grievance redressal.",
    welcome_dont_show: "Don't show automatically on next visit (always accessible via Guide)",
    welcome_cta: "Start Using Portal"
  },
  hi: {
    brand_title: "समाधान (SEWA SAMADHAN Portal)",
    brand_title_short: "समाधान",
    brand_status: "सक्रिय",
    brand_sub: "प्रोजेक्ट S.E.W.A पहल • दक्षिण परिसर छात्र संघ (UDSC)",
    brand_sub_mobile: "प्रोजेक्ट S.E.W.A. • UDSC",
    nav_lodge: "शिकायत दर्ज करें",
    nav_track: "स्थिति देखें",
    nav_telemetry: "आंकड़े",
    nav_rights: "DPDP अधिकार",
    lang_toggle: "English",
    theme_light: "लाइट",
    theme_dark: "डार्क",

    // Step 1
    step_1_title: "चरण 1/3: शिकायत श्रेणी चुनें",
    step_1_sub: "अपनी समस्या से संबंधित सही श्रेणी चुनें ताकि इसे संबंधित छात्र संघ प्रतिनिधि तक पहुँचाया जा सके।",
    step_1_next: "आगे बढ़ें",

    // Step 2
    step_2_title: "चरण 2/3: समस्या का विवरण",
    step_2_sub: "स्पष्ट एवं तथ्यात्मक जानकारी दें। सटीक स्थान और तिथि लिखने से विश्वविद्यालय प्रशासन से त्वरित समाधान कराने में सहायता मिलती है।",
    field_subject: "संक्षिप्त विषय / शीर्षक",
    field_subject_ph: "उदा. केंद्रीय पुस्तकालय की दूसरी मंजिल पर एयर कंडीशनिंग खराब होना",
    field_dept: "संबंधित विभाग / छात्रावास / सुविधा",
    field_dept_ph: "संबंधित विभाग या सुविधा चुनें...",
    field_date: "घटना की तिथि",
    field_urgency: "प्राथमिकता स्तर",
    urgency_low: "सामान्य (7 दिन लक्ष्य)",
    urgency_med: "मानक (72 घंटे लक्ष्य)",
    urgency_crit: "आपात / सुरक्षा (24 घंटे लक्ष्य)",
    field_desc: "विस्तृत विवरण",
    field_desc_ph: "समस्या कहाँ हुई, क्या परेशानी आ रही है और पहले किए गए अनुरोधों का विवरण लिखें...",
    anon_toggle_title: "गुमनाम रूप से दर्ज करें (DPDP धारा 8)",
    anon_toggle_sub: "इसे चुनने पर आपका नाम, ईमेल या फोन नंबर दर्ज या प्रकाशित नहीं किया जाएगा।",
    anon_active_notice: "गुमनाम मोड सक्रिय है। स्थिति जांचने के लिए अंतिम स्क्रीन पर मिलने वाला टोकन सुरक्षित रखें।",
    field_name: "आपका नाम",
    field_name_ph: "उदा. अनन्या शर्मा",
    field_email: "ईमेल पता",
    field_email_ph: "उदा. name@south.du.ac.in",
    field_phone: "फोन नंबर (वैकल्पिक)",
    field_phone_ph: "उदा. +91 98765 43210",
    btn_back: "पिछला",
    btn_proceed_step3: "समीक्षा और सहमति",

    // Step 3
    step_3_title: "चरण 3/3: डेटा सहमति एवं पुष्टि",
    step_3_sub: "डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम 2023 की धारा 6 के अनुसार डेटा केवल शिकायत निवारण के लिए उपयोग होता है।",
    dpdp_box_badge: "DPDP अधिनियम 2023 सूचना (धारा 6)",
    dpdp_box_text: "मैं छात्र संघ, दक्षिण परिसर (UDSC) को इस शिकायत की जांच, विश्वविद्यालय अधिकारियों से समन्वय एवं निवारण स्थिति साझा करने हेतु डेटा प्रसंस्करण की सहमति देता/देती हूँ। धारा 8(7) के तहत डेटा सुरक्षित रहेगा और समाधान या धारा 12 अनुरोध पर हटा दिया जाएगा।",
    good_faith_note: "सद्भावना से की गई शिकायतें सुरक्षित हैं। निष्पक्ष कार्रवाई में सहायता हेतु कृपया सही जानकारी साझा करें; अनजाने में हुई त्रुटि या आंशिक विवरण के लिए कोई दंड नहीं है।",
    consent_checkbox_label: "मैं पुष्टि करता/करती हूँ कि दी गई जानकारी सही है और मैं DPDP अधिनियम 2023 के तहत सहमति प्रदान करता/करती हूँ।",
    btn_submit_final: "शिकायत दर्ज करें",

    // Success
    success_heading: "शिकायत दर्ज हो गई",
    success_sub: "आपकी शिकायत दक्षिण परिसर छात्र संघ निवारण प्रकोष्ठ में रिकॉर्ड कर ली गई है।",
    token_box_title: "ट्रैकिंग टोकन",
    token_box_help: "इस टोकन को सुरक्षित रखें। अपनी शिकायत की स्थिति देखने के लिए किसी पासवर्ड या खाते की आवश्यकता नहीं है।",
    btn_copy_token: "टोकन कॉपी करें",
    btn_copied_token: "कॉपी हो गया",
    btn_print_receipt: "पावती प्रिंट करें",
    btn_track_this: "स्थिति अभी देखें",
    btn_lodge_another: "नई शिकायत दर्ज करें",

    // Tracker
    tracker_heading: "शिकायत स्थिति ट्रैकर",
    tracker_sub: "अपने ट्रैकिंग टोकन से शिकायत की वर्तमान स्थिति और कार्रवाई टिप्पणी देखें।",
    tracker_input_ph: "टोकन दर्ज करें (उदा. UDSC-2026-LIB-102)",
    tracker_btn_search: "स्थिति जांचें",
    tracker_empty_title: "ट्रैकिंग टोकन दर्ज करें",
    tracker_empty_desc: "वर्तमान स्थिति और छात्र संघ टिप्पणी देखने के लिए ऊपर अपना UDSC टोकन दर्ज करें।",
    tracker_not_found: "कोई मेल खाने वाला रिकॉर्ड नहीं मिला",
    tracker_not_found_desc: "कृपया टोकन प्रारूप जांचें (जैसे UDSC-2026-HOSTEL-421) या शीट सिंक करें।",
    tracker_dept: "विभाग / सुविधा",
    tracker_sla: "अपेक्षित समाधान तिथि",
    tracker_official_log: "छात्र संघ अद्यतन",
    tracker_no_notes: "शिकायत प्राप्त हुई है और प्रारंभिक समीक्षा के लिए प्रतीक्षारत है।",
    tracker_erasure_btn: "शिकायत वापस लें एवं व्यक्तिगत डेटा मिटाएं (DPDP धारा 12)",

    // Statistics
    telemetry_badge: "सार्वजनिक पारदर्शिता रिपोर्ट",
    telemetry_heading: "दक्षिण परिसर निवारण आंकड़े",
    telemetry_sub: "सार्वजनिक पारदर्शिता लेज़र से सीधे संकलित लाइव आंकड़े। DPDP अधिनियम 2023 के तहत गुमनाम शिकायतों की पहचान गोपनीय रहती है।",
    telemetry_total: "कुल दर्ज",
    telemetry_resolved: "निस्तारित",
    telemetry_status: "लेज़र सिंक",
    telemetry_live: "लाइव",
    telemetry_dept_title: "विभागवार विवरण",
    telemetry_dept_sub: "दक्षिण परिसर के विभागों और सुविधाओं में दर्ज मामले और समाधान दर:",
    telemetry_zero_title: "अभी कोई शिकायत दर्ज नहीं है",
    telemetry_zero_desc: "लेज़र में मामले दर्ज होते ही आंकड़े स्वतः अपडेट होते हैं।",
    telemetry_in_sla: "निस्तारित",

    // Rights
    rights_badge: "वैधानिक रूपरेखा",
    rights_heading: "छात्र गोपनीयता अधिकार (DPDP अधिनियम 2023)",
    rights_sub: "इस पोर्टल पर दर्ज शिकायतें डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम 2023 और UGC दिशानिर्देशों का पालन करती हैं।",
    sec_6_title: "1. सूचित सहमति (धारा 6)",
    sec_6_desc: "कोई भी शिकायत दर्ज करने से पहले उपयोगकर्ता की स्पष्ट सहमति आवश्यक है।",
    sec_8_title: "2. गुमनाम शिकायत (धारा 8)",
    sec_8_desc: "छात्र अपना नाम, ईमेल और फोन नंबर गोपनीय रख सकते हैं। केवल श्रेणी, विभाग और समस्या विवरण दर्ज होता है।",
    sec_12_title: "3. डेटा मिटाने का अधिकार (धारा 12)",
    sec_12_desc: "शिकायतकर्ता किसी भी समय केस वापस ले सकते हैं और स्थानीय ट्रैकर से व्यक्तिगत डेटा हटाने का अनुरोध कर सकते हैं।",
    sec_13_title: "4. अपील और निवारण (धारा 13)",
    sec_13_desc: "असंतुष्ट होने पर छात्र विश्वविद्यालय समितियों या भारतीय डेटा संरक्षण बोर्ड (DPBI) से संपर्क कर सकते हैं।",
    rights_contact_box_title: "शिकायत निवारण प्रकोष्ठ संपर्क",
    rights_office: "छात्र संघ कार्यालय, दक्षिण परिसर (UDSC), दिल्ली विश्वविद्यालय",
    rights_address: "केंद्रीय छात्र सुविधा ब्लॉक, बेनिटो जुआरेज़ मार्ग, नई दिल्ली 110021",
    rights_email_label: "आधिकारिक ईमेल:",

    // Footer
    footer_tagline: "छात्र अधिकार, सतत निगरानी, विश्लेषण एवं त्वरित समाधान पहल",
    footer_desc: "प्रोजेक्ट S.E.W.A (Systematically Eliminating Worrisome Anomalies) के अंतर्गत छात्र संघ, दक्षिण परिसर (दिल्ली विश्वविद्यालय) द्वारा संचालित आधिकारिक शिकायत निवारण पोर्टल।",
    footer_db_note: "पृथक डेटाबेस (udsc-samadhan-2026) • DPDP अधिनियम 2023",
    footer_quick_services: "पोर्टल अनुभाग",
    footer_service_lodge: "शिकायत दर्ज करें",
    footer_service_track: "टोकन से स्थिति देखें",
    footer_service_telemetry: "परिसर आंकड़े",
    footer_service_rights: "DPDP छात्र अधिकार",
    footer_contact_title: "छात्र संघ कार्यालय (UDSC)",
    footer_official_mail_label: "आधिकारिक ईमेल",
    footer_exec_committee: "छात्र संघ कार्यकारिणी (2026/27)",
    role_president: "अध्यक्ष",
    role_vice_president: "उपाध्यक्ष",
    role_secretary: "सचिव",
    role_joint_secretary: "संयुक्त सचिव",
    role_councilor: "केंद्रीय परिषद सदस्य",
    footer_rights_reserved: "© 2026 छात्र संघ, दक्षिण परिसर (UDSC), दिल्ली विश्वविद्यालय।",
    footer_iso: "ISO 10002:2018 गुणवत्ता मानक",

    // Portal UI/UX Feedback & Feature Wishlist
    feedback_fab_label: "पोर्टल प्रतिक्रिया",
    feedback_strip_badge: "पोर्टल सुधार पहल",
    feedback_strip_title: "SEWA SAMADHAN Portal UI/UX रेट करें एवं नई सुविधा सुझाएं",
    feedback_strip_sub: "केवल 15 सेकंड में बताएं कि मोबाइल/डेस्कटॉप अनुभव कैसा रहा और आप कौन-सी नई सुविधाएं चाहते हैं।",
    feedback_strip_btn: "प्रतिक्रिया दें",
    feedback_badge: "नागरिक अनुभव सर्वेक्षण • प्रोजेक्ट S.E.W.A.",
    feedback_modal_title: "पोर्टल UI/UX प्रतिक्रिया एवं नई सुविधा सुझाव",
    feedback_modal_sub: "मोबाइल स्पष्टता, सुगमता और छात्र सुविधाओं को बेहतर बनाने में हमारी सहायता करें।",
    feedback_privacy_notice: "गोपनीयता सूचना: कृपया यहाँ अपना नाम, ईमेल, फ़ोन नंबर या व्यक्तिगत शिकायत का विवरण न लिखें। यह प्रविष्टि Portal_Feedback टैब में दर्ज होती है।",
    feedback_ui_label: "1. इंटरफ़ेस और स्पष्टता (UI) — 1 से 5 रेटिंग",
    feedback_ui_hint: "पठनीयता, रंग संयोजन, लेआउट और फ़ॉन्ट स्पष्टता।",
    feedback_ux_label: "2. समग्र उपयोगकर्ता अनुभव (UX) — 1 से 5 रेटिंग",
    feedback_ux_hint: "शिकायत दर्ज करने की गति, ट्रैकिंग सरलता और मोबाइल/डेस्कटॉप सहजता।",
    feedback_focus_label: "आप किस भाग पर प्रतिक्रिया दे रहे हैं?",
    feedback_notes_label: "UI / UX अनुभव टिप्पणी (क्या अच्छा लगा या क्या कठिन लगा?)",
    feedback_notes_ph: "बटन की स्थिति, पठनीयता, हिंदी/अंग्रेज़ी विकल्प, डार्क मोड या मोबाइल अनुभव पर अपने विचार लिखें...",
    feedback_features_label: "नई सुविधा अनुरोध (आप पोर्टल में कौन-सी नई सुविधा चाहते हैं?)",
    feedback_features_ph: "जैसे: WhatsApp/ईमेल अलर्ट, छात्रावास नोटिस बोर्ड, दस्तावेज़ अपलोड या SLA रिमाइंडर...",
    feedback_submit_btn: "प्रतिक्रिया भेजें",
    feedback_cancel_btn: "रद्द करें",
    feedback_err_ratings: "कृपया आगे बढ़ने के लिए UI और समग्र UX दोनों के लिए 1 से 5 के बीच रेटिंग चुनें।",
    feedback_err_cooldown: "कृपया अगली प्रतिक्रिया भेजने से पहले 20 सेकंड प्रतीक्षा करें।",
    feedback_success_title: "प्रतिक्रिया दर्ज हो गई — धन्यवाद!",
    feedback_success_desc: "आपके सुझाव और रेटिंग भविष्य के पोर्टल सुधारों के लिए रिकॉर्ड कर लिए गए हैं।",
    feedback_success_id: "प्रतिक्रिया संदर्भ आईडी",
    feedback_done_btn: "पोर्टल पर लौटें",

    // प्रतिबद्ध (सत्यापित UDSC सहायक)
    chat_name: "प्रतिबद्ध",
    chat_fab_label: "प्रतिबद्ध से पूछें • AI",
    chat_front_badge: "प्रतिबद्ध • सत्यापित UDSC सहायक",
    chat_front_desc: "दक्षिण परिसर निदेशक, छात्र संघ 2026/27, शिकायत अपडेट पूछें या पोर्टल प्रतिक्रिया दें।",
    chat_input_ph: "निदेशक, छात्र संघ 2026/27 या UDSC-2026-... टोकन लिखें",
    chat_open_btn: "चैट खोलें",
    chat_send_btn: "पूछें",
    chat_close_btn: "प्रतिबद्ध बंद करें",

    // सिस्टम हाइलाइट्स व गाइड
    guide_btn_label: "गाइड",
    welcome_badge: "समाधान पोर्टल में स्वागत है • UDSC 24/7",
    welcome_title: "यह पोर्टल आपकी सुरक्षा व सहायता कैसे करता है",
    welcome_sub: "दक्षिण परिसर छात्र संघ (2026/27) की प्रोजेक्ट S.E.W.A. पहल — पारदर्शी, तेज़ और गोपनीय निवारण के लिए।",
    welcome_dont_show: "अगली बार अपने-आप न दिखाएं (आप ऊपर 'गाइड' से कभी भी खोल सकते हैं)",
    welcome_cta: "पोर्टल शुरू करें"
  }
};

function t(key) {
  const lang = state.language || 'en';
  return (I18N[lang] && I18N[lang][key]) || (I18N['en'] && I18N['en'][key]) || key;
}

function getDepartmentName(deptId) {
  const dept = UDSC_DEPARTMENTS.find(d => d.id === deptId || d.en === deptId);
  if (!dept) return deptId;
  return state.language === 'hi' ? dept.hi : dept.en;
}

function getCategoryLabel(catId) {
  const cat = CATEGORIES[catId];
  if (!cat) return catId;
  return state.language === 'hi' ? cat.hi : cat.label;
}

function getStageLabel(stageKey) {
  const stage = LIFECYCLE_STAGES.find(s => s.key === stageKey);
  if (!stage) return stageKey;
  return state.language === 'hi' ? stage.hi : stage.label;
}

