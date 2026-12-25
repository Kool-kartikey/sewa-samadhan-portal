// SEWA SAMADHAN — Wizard, Status Tracker, Insights & DPDP Rights Views (load order 4/7)
// ============================================================================
// 7. VIEW: 3-STEP LODGE GRIEVANCE WIZARD
// ============================================================================

function renderRegisterWizard() {
  const isHi = state.language === 'hi';
  const progressPct = state.wizardStep === 1 ? '0%' : (state.wizardStep === 2 ? '50%' : '100%');
  return `
    <div class="max-w-4xl mx-auto space-y-3 sm:space-y-4">

      ${state.wizardStep === 1 ? renderPratibaddhaFrontBar() : ''}

      <!-- Unified Compact Assurance & Live Traffic-Signal 3-Step Gantry (Red -> Yellow -> Green) -->
      <nav aria-label="${isHi ? 'शिकायत दर्ज करने की प्रगति' : 'Grievance filing progress'}" class="civic-card py-2.5 sm:py-3.5 px-3.5 sm:px-5 space-y-2.5">
        <!-- Sleek 1-Line Assurance Strip with Live Traffic Signal Indicator -->
        <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-300/80 dark:border-white/15 text-[11px]">
          <span class="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-zinc-200 truncate">
            ${iconSvg('shield', 'w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 flex-shrink-0')}
            <span class="truncate">${isHi ? '24/7 निवारण • ट्रैफ़िक-सिग्नल प्रगति' : '24/7 Grievance Cell • Signal Progression'}</span>
          </span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-900/5 dark:bg-white/5 border border-slate-300 dark:border-emerald-500/30 font-bold flex-shrink-0 text-[10px]">
            <span class="inline-flex items-center gap-1" aria-hidden="true">
              <span class="w-2 h-2 rounded-full ${state.wizardStep === 1 ? 'bg-rose-500 ring-2 ring-rose-500/40' : 'bg-rose-500/25'}"></span>
              <span class="w-2 h-2 rounded-full ${state.wizardStep === 2 ? 'bg-amber-400 ring-2 ring-amber-400/40' : 'bg-amber-400/25'}"></span>
              <span class="w-2 h-2 rounded-full ${state.wizardStep === 3 ? 'bg-emerald-500 ring-2 ring-emerald-500/40' : 'bg-emerald-500/25'}"></span>
            </span>
            <span class="${state.wizardStep === 1 ? 'text-rose-700 dark:text-rose-400' : (state.wizardStep === 2 ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-800 dark:text-emerald-400')}">
              ${state.wizardStep === 1
                ? (isHi ? 'रुकें • श्रेणी चुनें' : 'RED • Select')
                : (state.wizardStep === 2
                  ? (isHi ? 'तैयारी • विवरण' : 'YELLOW • Stage')
                  : (isHi ? 'हरी झंडी • भेजें' : 'GREEN • Ready'))}
            </span>
          </span>
        </div>
      
        <!-- Continuous Traffic-Spectrum Track Bridging Steps 1 (Red) -> 2 (Yellow) -> 3 (Green) -->
        <div class="relative max-w-md mx-auto pt-0.5">
          <div aria-hidden="true" class="absolute top-4 left-7 right-7 h-[3px] bg-slate-300 dark:bg-zinc-800 rounded-full z-0 overflow-hidden">
            <div class="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-500 transition-all duration-300" style="width: ${progressPct}"></div>
          </div>

          <ol class="relative z-10 flex items-center justify-between">
          
            <li class="flex flex-col items-center gap-1 bg-white dark:bg-[#0e1c16] px-2 rounded-lg" ${state.wizardStep === 1 ? 'aria-current="step"' : ''}>
              <div class="tl-step-node tl-red ${state.wizardStep === 1 ? 'is-active' : ''} w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs tabular-nums transition ${state.wizardStep > 1 ? 'bg-emerald-700 text-white shadow-sm' : 'bg-rose-600 text-white shadow-md ring-4 ring-rose-500/20'}">
                ${state.wizardStep > 1 ? iconSvg('check', 'w-3.5 h-3.5') : '1'}
              </div>
              <span class="text-[11px] font-bold ${state.wizardStep > 1 ? 'text-emerald-800 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}">
                ${isHi ? 'श्रेणी' : 'Category'}
              </span>
            </li>

            <li class="flex flex-col items-center gap-1 bg-white dark:bg-[#0e1c16] px-2 rounded-lg" ${state.wizardStep === 2 ? 'aria-current="step"' : ''}>
              <div class="tl-step-node tl-yellow ${state.wizardStep === 2 ? 'is-active' : ''} w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs tabular-nums transition ${state.wizardStep > 2 ? 'bg-emerald-700 text-white shadow-sm' : (state.wizardStep === 2 ? 'bg-amber-400 text-zinc-950 shadow-md ring-4 ring-amber-400/30' : 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-400 border-2 border-slate-300 dark:border-zinc-700')}">
                ${state.wizardStep > 2 ? iconSvg('check', 'w-3.5 h-3.5') : '2'}
              </div>
              <span class="text-[11px] font-bold ${state.wizardStep > 2 ? 'text-emerald-800 dark:text-emerald-400' : (state.wizardStep === 2 ? 'text-amber-700 dark:text-amber-300' : 'text-slate-600 dark:text-zinc-400')}">
                ${isHi ? 'विवरण' : 'Details'}
              </span>
            </li>

            <li class="flex flex-col items-center gap-1 bg-white dark:bg-[#0e1c16] px-2 rounded-lg" ${state.wizardStep === 3 ? 'aria-current="step"' : ''}>
              <div class="tl-step-node tl-green ${state.wizardStep === 3 ? 'is-active' : ''} w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs tabular-nums transition ${state.wizardStep === 3 ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950 shadow-md ring-4 ring-emerald-500/25' : 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-400 border-2 border-slate-300 dark:border-zinc-700'}">
                3
              </div>
              <span class="text-[11px] font-bold ${state.wizardStep === 3 ? 'text-emerald-800 dark:text-emerald-400' : 'text-slate-600 dark:text-zinc-400'}">
                ${isHi ? 'सहमति' : 'Consent'}
              </span>
            </li>
          </ol>
        </div>
      </nav>

      ${state.wizardStep === 1 ? renderWizardStep1() : ''}
      ${state.wizardStep === 2 ? renderWizardStep2() : ''}
      ${state.wizardStep === 3 ? renderWizardStep3() : ''}

    </div>
  `;
}

function renderWizardStep1() {
  return `
    <div class="civic-card civic-card-accent space-y-3.5 sm:space-y-5">
      <div class="civic-card-header">
        <h1 class="text-base sm:text-xl font-bold">${t('step_1_title')}</h1>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-0.5">${t('step_1_sub')}</p>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3" role="group" aria-label="${t('step_1_title')}">
        ${Object.values(CATEGORIES).map(cat => {
          const isSelected = state.selectedCategory === cat.id;
          return `
            <button
              type="button"
              onclick="selectCategory('${cat.id}')"
              aria-pressed="${isSelected}"
              class="category-tile ${isSelected ? 'selected' : ''}"
            >
              <div class="flex items-start justify-between w-full mb-1.5 sm:mb-2.5">
                <div class="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center ${isSelected ? 'bg-emerald-700/15 dark:bg-emerald-400/15 text-emerald-800 dark:text-emerald-400' : 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300'}">
                  ${iconSvg(cat.iconName, 'w-3.5 h-3.5 sm:w-4 sm:h-4')}
                </div>
                ${isSelected ? `
                  <span class="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-700 dark:bg-emerald-500 text-white dark:text-zinc-950 flex items-center justify-center">
                    ${iconSvg('check', 'w-2.5 h-2.5 sm:w-3 sm:h-3')}
                  </span>
                ` : ''}
              </div>
              <span class="cat-title">${state.language === 'hi' ? cat.hi : cat.label}</span>
            </button>
          `;
        }).join('')}
      </div>

      ${POSH_DIRECT_REDIRECT_ONLY && state.selectedCategory === 'HARASSMENT_RAGGING' ? renderPoshRedirectAlert(false) : ''}

      <div class="flex justify-end pt-3 sm:pt-4 border-t border-slate-300 dark:border-white/15">
        <button type="button" onclick="goToStep(2)" ${POSH_DIRECT_REDIRECT_ONLY && state.selectedCategory === 'HARASSMENT_RAGGING' ? 'disabled' : ''} class="btn btn-primary w-full sm:w-auto ${POSH_DIRECT_REDIRECT_ONLY && state.selectedCategory === 'HARASSMENT_RAGGING' ? 'opacity-50 cursor-not-allowed' : ''}">
          <span>${t('step_1_next')}</span>
          ${iconSvg('arrowRight', 'w-4 h-4')}
        </button>
      </div>
    </div>
  `;
}

function renderWizardStep2() {
  const defaultDate = state.draftDate || new Date().toISOString().split('T')[0];
  const descLen = (state.draftDesc || '').length;
  return `
    <div class="civic-card civic-card-accent space-y-5">
      <div class="civic-card-header">
        <h1 class="text-lg sm:text-xl font-bold">${t('step_2_title')}</h1>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-1">${t('step_2_sub')}</p>
      </div>

      ${state.formError ? `
        <div class="p-3.5 rounded-xl bg-rose-500/10 border border-rose-600/35 text-xs text-rose-800 dark:text-rose-300 flex items-center gap-2.5 font-semibold" role="alert">
          ${iconSvg('alert', 'w-4 h-4 flex-shrink-0')}
          <span>${escapeHtml(state.formError)}</span>
        </div>
      ` : ''}

      ${state.draftRestored && ((state.draftTitle || '').trim() || (state.draftDesc || '').trim()) ? `
        <div class="px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs flex flex-wrap items-center justify-between gap-2" role="status">
          <div class="flex items-center gap-2 text-emerald-900 dark:text-emerald-300 font-semibold">
            ${iconSvg('book', 'w-3.5 h-3.5 flex-shrink-0')}
            <span>${state.language === 'hi' ? 'गैर-व्यक्तिगत ड्राफ्ट इस ब्राउज़र से पुनर्स्थापित किया गया।' : 'Restored saved non-PII draft from this browser.'}</span>
          </div>
          <button type="button" onclick="clearSavedDraftHandler()" class="text-[11px] font-bold px-2.5 py-1 rounded-lg border border-emerald-600/30 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/15 transition">
            ${state.language === 'hi' ? 'ड्राफ्ट मिटाएं' : 'Clear Draft'}
          </button>
        </div>
      ` : ''}

      <div class="space-y-5">
        
        <div>
          <label for="incidentTitle" class="form-label">${t('field_subject')} <span class="text-rose-700 dark:text-rose-400" aria-hidden="true">*</span></label>
          <input 
            type="text" 
            id="incidentTitle" 
            required 
            maxlength="200"
            value="${escapeHtml(state.draftTitle || '')}"
            oninput="state.draftTitle = this.value; saveDraftToStorage();"
            placeholder="${t('field_subject_ph')}" 
            class="form-input" 
          />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="departmentSelect" class="form-label">${t('field_dept')} <span class="text-rose-700 dark:text-rose-400" aria-hidden="true">*</span></label>
            <select id="departmentSelect" onchange="syncDraftInputsToState(); renderApp();" class="form-select">
              ${UDSC_DEPARTMENTS.map(d => `
                <option value="${escapeHtml(d.id)}" ${state.draftDept === d.id ? 'selected' : ''}>${escapeHtml(state.language === 'hi' ? d.hi : d.en)}</option>
              `).join('')}
            </select>
          </div>

          <div>
            <label for="incidentDate" class="form-label">${t('field_date')} <span class="text-rose-700 dark:text-rose-400" aria-hidden="true">*</span></label>
            <input 
              type="date" 
              id="incidentDate" 
              value="${escapeHtml(defaultDate)}" 
              onchange="syncDraftInputsToState()"
              class="form-input" 
            />
          </div>
        </div>

        ${POSH_DIRECT_REDIRECT_ONLY && isPoshRestrictedDept(state.draftDept) ? renderPoshRedirectAlert(true) : ''}

        <fieldset>
          <legend class="form-label">${t('field_urgency')} <span class="text-rose-700 dark:text-rose-400" aria-hidden="true">*</span></legend>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <label class="urgency-card ${state.severity === 'LOW' ? 'bg-emerald-500/10 border-emerald-700/60 dark:border-emerald-400/60' : ''}">
              <input type="radio" name="severityRadio" value="LOW" onchange="setSeverity('LOW')" ${state.severity === 'LOW' ? 'checked' : ''} class="sr-only" />
              <span class="flex items-center gap-2.5">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-700 dark:bg-emerald-400 flex-shrink-0" aria-hidden="true"></span>
                <span class="text-xs font-semibold text-slate-900 dark:text-slate-100">${t('urgency_low')}</span>
              </span>
              <span class="font-mono text-[10px] font-bold text-emerald-800 dark:text-emerald-300">7d SLA</span>
            </label>
            <label class="urgency-card ${state.severity === 'MEDIUM' ? 'bg-amber-500/10 border-amber-700/60 dark:border-amber-400/60' : ''}">
              <input type="radio" name="severityRadio" value="MEDIUM" onchange="setSeverity('MEDIUM')" ${state.severity === 'MEDIUM' ? 'checked' : ''} class="sr-only" />
              <span class="flex items-center gap-2.5">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-600 dark:bg-amber-400 flex-shrink-0" aria-hidden="true"></span>
                <span class="text-xs font-semibold text-slate-900 dark:text-slate-100">${t('urgency_med')}</span>
              </span>
              <span class="font-mono text-[10px] font-bold text-amber-800 dark:text-amber-300">72h SLA</span>
            </label>
            <label class="urgency-card ${state.severity === 'CRITICAL' ? 'bg-rose-500/10 border-rose-700/60 dark:border-rose-400/60' : ''}">
              <input type="radio" name="severityRadio" value="CRITICAL" onchange="setSeverity('CRITICAL')" ${state.severity === 'CRITICAL' ? 'checked' : ''} class="sr-only" />
              <span class="flex items-center gap-2.5">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-700 dark:bg-rose-400 flex-shrink-0" aria-hidden="true"></span>
                <span class="text-xs font-semibold text-slate-900 dark:text-slate-100">${t('urgency_crit')}</span>
              </span>
              <span class="font-mono text-[10px] font-bold text-rose-800 dark:text-rose-300">24h SLA</span>
            </label>
          </div>
        </fieldset>

        <div>
          <div class="flex items-center justify-between mb-1.5">
            <label for="incidentDescription" class="form-label mb-0">${t('field_desc')} <span class="text-rose-700 dark:text-rose-400" aria-hidden="true">*</span></label>
            <span id="descCharCount" class="text-[11px] font-mono text-slate-600 dark:text-zinc-400 tabular-nums">${descLen} / 3000</span>
          </div>
          <textarea 
            id="incidentDescription" 
            rows="4" 
            required 
            maxlength="3000"
            oninput="const c = document.getElementById('descCharCount'); if (c) c.textContent = this.value.length + ' / 3000'; state.draftDesc = this.value; saveDraftToStorage();"
            placeholder="${t('field_desc_ph')}" 
            class="form-textarea"
          >${escapeHtml(state.draftDesc || '')}</textarea>
        </div>

        <!-- Privacy / Anonymous Option (Accessible Pill Switch) -->
        <div class="p-4 rounded-xl civic-well space-y-3">
          <label for="anonymousToggle" class="flex items-center justify-between gap-4 cursor-pointer">
            <span class="space-y-0.5">
              <span class="text-sm font-semibold inline-flex items-center gap-1.5 text-slate-900 dark:text-white">
                ${iconSvg('shield', 'w-4 h-4 text-emerald-700 dark:text-emerald-400')}
                <span>${t('anon_toggle_title')}</span>
              </span>
              <span id="anonToggleHelp" class="block text-xs text-slate-600 dark:text-zinc-400">${t('anon_toggle_sub')}</span>
            </span>
            <span class="toggle-pill-wrap">
              <input 
                type="checkbox" 
                id="anonymousToggle" 
                role="switch"
                aria-checked="${state.isAnonymous}"
                aria-describedby="anonToggleHelp"
                onchange="toggleAnonymous(this.checked)"
                ${state.isAnonymous ? 'checked' : ''} 
                class="toggle-pill-input" 
              />
              <span class="toggle-pill-track" aria-hidden="true">
                <span class="toggle-pill-thumb"></span>
              </span>
            </span>
          </label>

          ${state.isAnonymous ? `
            <div class="p-3 bg-emerald-500/10 border border-emerald-600/30 rounded-lg text-xs text-emerald-900 dark:text-emerald-300 flex items-center gap-2 font-medium">
              ${iconSvg('check', 'w-4 h-4 flex-shrink-0')}
              <span>${t('anon_active_notice')}</span>
            </div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-200 dark:border-zinc-800">
              <div>
                <label for="studentName" class="form-label text-xs">${t('field_name')}</label>
                <input type="text" id="studentName" maxlength="100" autocomplete="name" value="${escapeHtml(state.draftName || '')}" placeholder="${t('field_name_ph')}" class="form-input text-sm" />
              </div>
              <div>
                <label for="studentEmail" class="form-label text-xs">${t('field_email')}</label>
                <input type="email" id="studentEmail" maxlength="100" autocomplete="email" value="${escapeHtml(state.draftEmail || '')}" placeholder="${t('field_email_ph')}" class="form-input text-sm" />
              </div>
              <div>
                <label for="studentPhone" class="form-label text-xs">${t('field_phone')}</label>
                <input type="tel" id="studentPhone" maxlength="30" autocomplete="tel" value="${escapeHtml(state.draftPhone || '')}" placeholder="${t('field_phone_ph')}" class="form-input text-sm" />
              </div>
            </div>
          `}
        </div>

      </div>

      <div class="flex items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-zinc-800">
        <button type="button" onclick="goToStep(1)" class="btn btn-secondary">
          ${iconSvg('arrowLeft', 'w-4 h-4')}
          <span>${t('btn_back')}</span>
        </button>
        <button type="button" onclick="goToStep(3)" ${POSH_DIRECT_REDIRECT_ONLY && isPoshRestrictedDept(state.draftDept) ? 'disabled' : ''} class="btn btn-primary ${POSH_DIRECT_REDIRECT_ONLY && isPoshRestrictedDept(state.draftDept) ? 'opacity-50 cursor-not-allowed' : ''}">
          <span>${t('btn_proceed_step3')}</span>
          ${iconSvg('arrowRight', 'w-4 h-4')}
        </button>
      </div>
    </div>
  `;
}

function renderWizardStep3() {
  return `
    <div class="civic-card civic-card-accent space-y-5">
      <div class="civic-card-header">
        <h1 class="text-lg sm:text-xl font-bold">${t('step_3_title')}</h1>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-1">${t('step_3_sub')}</p>
      </div>

      ${state.formError ? `
        <div class="p-3.5 rounded-xl bg-rose-500/10 border border-rose-600/35 text-xs text-rose-800 dark:text-rose-300 flex items-center gap-2.5 font-semibold" role="alert">
          ${iconSvg('alert', 'w-4 h-4 flex-shrink-0')}
          <span>${escapeHtml(state.formError)}</span>
        </div>
      ` : ''}

      <!-- Review Summary Strip -->
      <div class="p-4 rounded-xl civic-well text-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <span class="text-slate-600 dark:text-zinc-400 block mb-0.5">${state.language === 'hi' ? 'विषय' : 'Subject'}</span>
          <strong class="text-slate-900 dark:text-white text-sm">${escapeHtml(state.draftTitle || '')}</strong>
        </div>
        <div>
          <span class="text-slate-600 dark:text-zinc-400 block mb-0.5">${state.language === 'hi' ? 'विभाग' : 'Department'}</span>
          <strong class="text-slate-900 dark:text-white text-sm">${escapeHtml(getDepartmentName(state.draftDept || UDSC_DEPARTMENTS[0].id))}</strong>
        </div>
        <div>
          <span class="text-slate-600 dark:text-zinc-400 block mb-0.5">${state.language === 'hi' ? 'गोपनीयता' : 'Privacy Mode'}</span>
          <strong class="text-slate-900 dark:text-white text-sm">${state.isAnonymous ? (state.language === 'hi' ? 'गुमनाम (DPDP धारा 8)' : 'Anonymous (Section 8)') : escapeHtml(state.draftName || (state.language === 'hi' ? 'छात्र' : 'Student'))}</strong>
        </div>
      </div>

      <!-- Statutory Consent Box -->
      <div class="p-5 rounded-xl border border-emerald-600/35 bg-emerald-500/5 space-y-3">
        <span class="badge badge-submitted text-[10px]">
          ${t('dpdp_box_badge')}
        </span>
        <p class="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-zinc-300">
          "${t('dpdp_box_text')}"
        </p>
        <p class="text-[11px] sm:text-xs leading-relaxed text-emerald-900/90 dark:text-emerald-200/90 bg-emerald-500/10 border border-emerald-600/20 rounded-lg px-3 py-2">
          ${t('good_faith_note')}
        </p>

        <label for="consentCheckbox" class="flex items-start gap-3 pt-3 border-t border-slate-200 dark:border-zinc-800 cursor-pointer min-h-[44px]">
          <input type="checkbox" id="consentCheckbox" required class="w-5 h-5 accent-emerald-700 rounded mt-0.5 cursor-pointer flex-shrink-0" />
          <span class="text-xs sm:text-sm font-semibold leading-relaxed text-slate-900 dark:text-white">
            ${t('consent_checkbox_label')}
          </span>
        </label>
      </div>

      <div class="flex items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-zinc-800">
        <button type="button" onclick="goToStep(2)" class="btn btn-secondary">
          ${iconSvg('arrowLeft', 'w-4 h-4')}
          <span>${t('btn_back')}</span>
        </button>
        <button type="button" onclick="submitGrievanceWizard()" class="btn btn-primary">
          <span>${t('btn_submit_final')}</span>
          ${iconSvg('check', 'w-4 h-4')}
        </button>
      </div>
    </div>
  `;
}

function renderSuccessScreen(g) {
  const isCopied = state.copiedToken === g.trackToken;
  const isHi = state.language === 'hi';
  const isOfflineQueue = state.submitCloudStatus === 'offline';
  return `
    <div class="civic-card civic-card-accent receipt-reveal-pop max-w-2xl mx-auto text-center py-8 space-y-6">
      <div class="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-emerald-700 dark:text-emerald-400 border-2 border-emerald-500/40 flex items-center justify-center mx-auto shadow-md">
        ${iconSvg('check', 'w-7 h-7')}
      </div>

      <div>
        <span class="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 mb-2">
          <span class="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
          <span>${isHi ? 'ग्रीन सिग्नल • टोकन जारी' : 'GREENLIGHT CONFIRMED • TOKEN MINTED'}</span>
        </span>
        <h1 class="text-xl sm:text-2xl font-bold">${t('success_heading')}</h1>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-1 max-w-md mx-auto">${t('success_sub')}</p>
      </div>

      <div class="p-5 rounded-xl civic-well max-w-md mx-auto space-y-1.5 border border-emerald-500/25">
        <span class="text-[11px] font-bold text-emerald-800 dark:text-emerald-400 tracking-wider uppercase block">
          ${t('token_box_title')}
        </span>
        <div class="font-mono text-2xl font-extrabold text-emerald-900 dark:text-emerald-300 select-all tracking-wider py-1">
          ${escapeHtml(g.trackToken)}
        </div>
        <p class="text-[11px] text-slate-600 dark:text-zinc-300">
          ${t('token_box_help')}
        </p>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-2.5">
        <button type="button" onclick="copyToClipboard('${escapeHtml(g.trackToken)}')" class="btn btn-secondary btn-sm text-xs">
          ${iconSvg(isCopied ? 'check' : 'copy', 'w-4 h-4')}
          <span>${isCopied ? t('btn_copied_token') : t('btn_copy_token')}</span>
        </button>
        <button type="button" onclick="printStatutoryReceipt('${escapeHtml(g.ticketId)}')" class="btn btn-secondary btn-sm text-xs">
          ${iconSvg('printer', 'w-4 h-4')}
          <span>${t('btn_print_receipt')}</span>
        </button>
        <button type="button" onclick="trackSpecificTicket('${escapeHtml(g.trackToken)}')" class="btn btn-primary btn-sm text-xs">
          <span>${t('btn_track_this')}</span>
          ${iconSvg('arrowRight', 'w-4 h-4')}
        </button>
      </div>

      <div class="p-3.5 bg-emerald-500/5 border border-emerald-500/25 rounded-lg text-xs text-slate-700 dark:text-zinc-300 flex items-center justify-between gap-3 max-w-md mx-auto">
        <div class="flex items-center gap-2.5 text-left">
          <span class="text-emerald-700 dark:text-emerald-400">${iconSvg('table', 'w-5 h-5')}</span>
          <div>
            <span class="font-semibold block text-slate-900 dark:text-white">
              ${isOfflineQueue
                ? (isHi ? 'स्थानीय ब्राउज़र में सहेजा गया (ऑफ़लाइन कतार)' : 'Saved Locally (Offline Dispatch Queued)')
                : (isHi ? 'सार्वजनिक पारदर्शिता लेज़र में दर्ज' : 'Dispatched to Transparency Ledger')}
            </span>
            <span class="text-[11px] text-slate-600 dark:text-zinc-300">
              ${g.isAnonymous ? (isHi ? 'गोपनीयता: गुमनाम (पहचान सुरक्षित)' : 'Privacy: Anonymous (Protected)') : (isHi ? 'गोपनीयता: छात्र पहचान सहित' : 'Privacy: Consented Identity')}
            </span>
          </div>
        </div>
        <a href="${getGoogleSheetViewUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm text-[11px] whitespace-nowrap">
          <span>${isHi ? 'शीट देखें' : 'View Sheet'}</span>
          ${iconSvg('external', 'w-3 h-3')}
        </a>
      </div>

      <div class="p-3.5 bg-teal-500/5 border border-teal-500/25 rounded-lg text-xs text-slate-700 dark:text-zinc-300 flex flex-wrap items-center justify-between gap-3 max-w-md mx-auto">
        <div class="flex items-center gap-2.5 text-left min-w-0 flex-1">
          <span class="text-teal-700 dark:text-teal-400 flex-shrink-0">${iconSvg('chat', 'w-5 h-5')}</span>
          <div class="min-w-0">
            <span class="font-semibold block text-slate-900 dark:text-white">${t('feedback_strip_title')}</span>
            <span class="text-[11px] text-slate-600 dark:text-zinc-300 block">${t('feedback_strip_sub')}</span>
          </div>
        </div>
        <button type="button" onclick="openFeedbackModal('Submission Receipt')" class="btn btn-secondary btn-sm text-[11px] whitespace-nowrap">
          ${iconSvg('sparkles', 'w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400')}
          <span>${t('feedback_strip_btn')}</span>
        </button>
      </div>

      <div class="pt-4 border-t border-slate-200 dark:border-zinc-800">
        <button type="button" onclick="resetWizard()" class="min-h-[44px] px-4 py-2 rounded-lg text-xs text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:underline font-semibold transition">
          ${t('btn_lodge_another')}
        </button>
      </div>
    </div>
  `;
}

// ============================================================================
// 8. VIEW: 24/7 REDRESSAL STATUS TRACKER
// ============================================================================

function renderTracker() {
  const g = state.activeGrievance;
  const myTokens = repo.getAll().filter(item => item.filedLocally && !item.dpdpPurged && item.trackToken).slice(0, 6);

  return `
    <div class="max-w-4xl mx-auto space-y-5">
      
      ${renderTransparencyLedgerBanner()}

      <div class="civic-card space-y-4">
        <div>
          <h1 class="text-lg sm:text-xl font-bold">${t('tracker_heading')}</h1>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-1">${t('tracker_sub')}</p>
        </div>

        <form onsubmit="handleTrackerSearch(event)" class="flex flex-col sm:flex-row gap-2.5">
          <label for="trackerSearchInput" class="sr-only">${t('tracker_heading')}</label>
          <input 
            type="text" 
            id="trackerSearchInput" 
            placeholder="${t('tracker_input_ph')}" 
            value="${escapeHtml(state.searchToken)}"
            class="form-input tracking-input font-mono text-sm flex-1" 
          />
          <button type="submit" class="btn btn-primary px-6 whitespace-nowrap">
            ${iconSvg('search', 'w-4 h-4')}
            <span>${t('tracker_btn_search')}</span>
          </button>
        </form>

        ${myTokens.length > 0 ? `
          <div class="pt-3 border-t border-slate-200 dark:border-zinc-800 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-zinc-400">
                ${state.language === 'hi' ? 'इस ब्राउज़र में दर्ज आपके टोकन' : 'My Filed Tokens (This Browser)'}
              </span>
              <span class="text-[10px] font-mono text-slate-500 dark:text-zinc-500">${myTokens.length}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${myTokens.map(tok => {
                const activeChip = (state.searchToken || '').toUpperCase() === tok.trackToken.toUpperCase();
                return `
                  <button type="button" onclick="trackSpecificTicket('${escapeHtml(tok.trackToken)}')" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-bold border transition min-h-[34px] ${activeChip ? 'bg-emerald-700 text-white border-emerald-700 dark:bg-emerald-500 dark:text-zinc-950' : 'bg-slate-100 dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 border-slate-300 dark:border-zinc-700 hover:border-emerald-500'}">
                    <span>${escapeHtml(tok.trackToken)}</span>
                    <span class="text-[9px] uppercase font-sans opacity-80">${escapeHtml(getStageLabel(tok.status))}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      ${g ? renderTicketDetails(g) : state.trackerNotFound ? `
        <div class="civic-card text-center py-10 space-y-2 border border-rose-600/30" role="status">
          <div class="w-11 h-11 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 flex items-center justify-center mx-auto mb-1">
            ${iconSvg('alert', 'w-5 h-5')}
          </div>
          <h2 class="font-bold text-base">${t('tracker_not_found')}: <span class="font-mono text-rose-700 dark:text-rose-400">${escapeHtml(state.searchToken)}</span></h2>
          <p class="text-xs text-slate-600 dark:text-zinc-400 max-w-md mx-auto">
            ${t('tracker_not_found_desc')}
          </p>
        </div>
      ` : `
        <div class="civic-card text-center py-10 space-y-2">
          <div class="w-11 h-11 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 flex items-center justify-center mx-auto mb-1">
            ${iconSvg('search', 'w-5 h-5')}
          </div>
          <h2 class="font-bold text-base">${t('tracker_empty_title')}</h2>
          <p class="text-xs text-slate-600 dark:text-zinc-400 max-w-md mx-auto">
            ${t('tracker_empty_desc')}
          </p>
        </div>
      `}

    </div>
  `;
}

function renderTicketDetails(g) {
  const currentStageIndex = LIFECYCLE_STAGES.findIndex(s => s.key === g.status);

  return `
    <div class="civic-card civic-card-accent space-y-6">
      
      <!-- Case Meta Header -->
      <div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-zinc-800">
        <div>
          <span class="font-mono text-xs font-bold text-emerald-800 dark:text-emerald-400">${escapeHtml(g.trackToken)}</span>
          <h2 class="text-lg font-bold mt-0.5">${escapeHtml(g.title)}</h2>
          <p class="text-xs text-slate-600 dark:text-zinc-400 mt-1">
            ${t('tracker_dept')}: <strong class="text-slate-900 dark:text-zinc-200">${escapeHtml(getDepartmentName(g.department))}</strong>
          </p>
        </div>

        <div class="flex flex-col sm:items-end gap-1.5">
          <span class="badge badge-${LIFECYCLE_STAGES.find(s => s.key === g.status)?.color || 'submitted'} text-xs">
            ${escapeHtml(getStageLabel(g.status))}
          </span>
          <span class="text-[11px] text-slate-600 dark:text-zinc-400">
            ${t('tracker_sla')}: <strong class="text-teal-800 dark:text-teal-400 font-mono tabular-nums">${new Date(g.slaDeadline).toLocaleDateString('en-IN')}</strong>
          </span>
        </div>
      </div>

      <!-- 5-Stage Visual Redressal Lifecycle Tracker -->
      <ol class="space-y-4 py-2" aria-label="Grievance lifecycle stages">
        ${LIFECYCLE_STAGES.map((s, idx) => {
          const isDone = idx < currentStageIndex;
          const isCurrent = idx === currentStageIndex;
          const historyItem = g.timeline.find(t => t.stage === s.key);

          return `
            <li class="stepper-node ${isDone ? 'completed' : (isCurrent ? 'current' : '')}" ${isCurrent ? 'aria-current="step"' : ''}>
              <div class="stepper-line" aria-hidden="true"></div>
              <div class="stepper-circle" aria-hidden="true">
                ${isDone ? '✓' : (idx + 1)}
              </div>
              <div class="pt-0.5 space-y-0.5 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="font-bold text-sm">${state.language === 'hi' ? s.hi : s.label}</h3>
                  ${historyItem ? `<span class="text-[11px] text-slate-600 dark:text-zinc-400 font-mono tabular-nums">${new Date(historyItem.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>` : ''}
                </div>
                <p class="text-xs text-slate-600 dark:text-zinc-400">
                  ${historyItem ? escapeHtml(historyItem.note) : (isCurrent
                    ? (state.language === 'hi' ? 'दक्षिण परिसर छात्र संघ निवारण पैनल द्वारा समीक्षाधीन।' : 'Under active review by the UDSC Students\' Union redressing panel.')
                    : (state.language === 'hi' ? 'अगले चरण के लिए प्रतीक्षारत।' : 'Pending progression.'))}
                </p>
              </div>
            </li>
          `;
        }).join('')}
      </ol>

      <!-- Official Union Action Notes -->
      <div class="p-4 rounded-xl civic-well space-y-1.5">
        <h3 class="text-xs font-bold uppercase text-emerald-800 dark:text-emerald-400 tracking-wider">${t('tracker_official_log')}</h3>
        <p class="text-xs text-slate-800 dark:text-zinc-200 leading-relaxed">
          ${g.assignedOfficer ? `${state.language === 'hi' ? 'संपर्क अधिकारी' : 'Liaison Officer'}: <strong>${escapeHtml(g.assignedOfficer)}</strong> • ` : ''}
          ${escapeHtml(g.timeline.slice(-1)[0]?.note || t('tracker_no_notes'))}
        </p>
      </div>

      <!-- DPDP Section 12 Right to Erasure Action -->
      <div class="pt-2 flex justify-end">
        <button type="button" onclick="exerciseRightToErasure('${escapeHtml(g.ticketId)}')" class="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-500/10 inline-flex items-center gap-1.5 transition">
          ${iconSvg('trash', 'w-3.5 h-3.5')}
          <span>${t('tracker_erasure_btn')}</span>
        </button>
      </div>

    </div>
  `;
}

// ============================================================================
// 9. VIEW: PUBLIC TELEMETRY (LIVE TRANSPARENCY METRICS)
// ============================================================================

function renderPublicTelemetry() {
  const all = repo.getAll();
  const total = all.length;
  const resolved = all.filter(g => g.status === 'RESOLVED').length;

  const deptCounts = {};
  all.forEach(g => {
    deptCounts[g.department] = (deptCounts[g.department] || 0) + 1;
  });

  const deptList = Object.keys(deptCounts).map(deptId => {
    const deptTotal = deptCounts[deptId];
    const deptResolved = all.filter(g => g.department === deptId && g.status === 'RESOLVED').length;
    const pct = Math.round((deptResolved / deptTotal) * 100);
    return { id: deptId, name: getDepartmentName(deptId), count: deptTotal, pct };
  });

  return `
    <div class="max-w-4xl mx-auto space-y-5">
      
      <div class="civic-card py-6 sm:py-7">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-slate-200 dark:border-zinc-800">
          <div>
            <span class="badge badge-submitted text-[10px]">
              ${t('telemetry_badge')}
            </span>
            <h1 class="text-xl sm:text-2xl font-bold mt-2">${t('telemetry_heading')}</h1>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 max-w-2xl mt-1 leading-relaxed">
              ${t('telemetry_sub')}
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          <div class="p-4 civic-well rounded-xl">
            <span class="text-xs text-slate-600 dark:text-zinc-400 font-semibold">${t('telemetry_total')}</span>
            <p class="text-2xl font-bold mt-1 text-slate-900 dark:text-white tabular-nums">${total}</p>
          </div>
          <div class="p-4 civic-well rounded-xl">
            <span class="text-xs text-emerald-800 dark:text-emerald-400 font-semibold">${t('telemetry_resolved')}</span>
            <p class="text-2xl font-bold text-emerald-800 dark:text-emerald-400 mt-1 tabular-nums">${resolved}</p>
          </div>
          <div class="p-4 civic-well rounded-xl">
            <span class="text-xs text-slate-600 dark:text-zinc-400 font-semibold">${t('telemetry_status')}</span>
            <p class="text-sm font-semibold text-emerald-800 dark:text-emerald-400 mt-2 flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true"></span>
              <span>${t('telemetry_live')}</span>
            </p>
          </div>
        </div>
      </div>

      ${renderTransparencyLedgerBanner()}

      <div class="civic-card space-y-4">
        <div>
          <h2 class="text-base font-bold">${t('telemetry_dept_title')}</h2>
          <p class="text-xs text-slate-600 dark:text-zinc-400 mt-0.5">${t('telemetry_dept_sub')}</p>
        </div>

        ${deptList.length > 0 ? `
          <div class="space-y-4 pt-2">
            ${deptList.map(d => `
              <div>
                <div class="flex items-center justify-between text-xs font-semibold mb-1.5 gap-2">
                  <span class="text-slate-900 dark:text-zinc-200">${escapeHtml(d.name)} (${d.count} ${state.language === 'hi' ? (d.count === 1 ? 'मामला' : 'मामले') : (d.count === 1 ? 'case' : 'cases')})</span>
                  <span class="text-emerald-800 dark:text-emerald-400 tabular-nums shrink-0">${d.pct}% ${t('telemetry_in_sla')}</span>
                </div>
                <div class="w-full h-2.5 bg-slate-200 dark:bg-zinc-800 rounded-full overflow-hidden" role="progressbar" aria-valuenow="${d.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(d.name)} resolution rate">
                  <div class="h-full bg-emerald-700 dark:bg-emerald-500 rounded-full transition-all" style="width: ${d.pct}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="text-center py-8 civic-well rounded-xl space-y-2">
            <div class="w-10 h-10 rounded-full bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 flex items-center justify-center mx-auto">
              ${iconSvg('chart', 'w-4 h-4')}
            </div>
            <h3 class="font-semibold text-sm">${t('telemetry_zero_title')}</h3>
            <p class="text-xs text-slate-600 dark:text-zinc-400 max-w-md mx-auto">
              ${t('telemetry_zero_desc')}
            </p>
          </div>
        `}
      </div>

    </div>
  `;
}

// ============================================================================
// 10. VIEW: STUDENT RIGHTS UNDER DPDP ACT 2023
// ============================================================================

function renderStudentRights() {
  return `
    <div class="max-w-4xl mx-auto space-y-5">
      
      <div class="civic-card space-y-2">
        <span class="badge badge-submitted text-[10px]">
          ${t('rights_badge')}
        </span>
        <h1 class="text-xl sm:text-2xl font-bold">${t('rights_heading')}</h1>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">${t('rights_sub')}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="civic-card space-y-1.5">
          <h2 class="font-bold text-sm text-emerald-900 dark:text-emerald-400">${t('sec_6_title')}</h2>
          <p class="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed">${t('sec_6_desc')}</p>
        </div>

        <div class="civic-card space-y-1.5">
          <h2 class="font-bold text-sm text-emerald-900 dark:text-emerald-400">${t('sec_8_title')}</h2>
          <p class="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed">${t('sec_8_desc')}</p>
        </div>

        <div class="civic-card space-y-1.5">
          <h2 class="font-bold text-sm text-emerald-900 dark:text-emerald-400">${t('sec_12_title')}</h2>
          <p class="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed">${t('sec_12_desc')}</p>
        </div>

        <div class="civic-card space-y-1.5">
          <h2 class="font-bold text-sm text-emerald-900 dark:text-emerald-400">${t('sec_13_title')}</h2>
          <p class="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed">${t('sec_13_desc')}</p>
        </div>
      </div>

      ${POSH_DIRECT_REDIRECT_ONLY ? renderPoshRedirectAlert(false) : ''}

      <div class="civic-card civic-well space-y-1.5 text-xs">
        <h2 class="font-bold uppercase text-[11px] tracking-wider text-emerald-800 dark:text-emerald-400">
          ${t('rights_contact_box_title')}
        </h2>
        <p class="font-semibold text-slate-900 dark:text-white">${t('rights_office')}</p>
        <p class="text-slate-600 dark:text-zinc-400">${t('rights_address')}</p>
        <p class="text-slate-600 dark:text-zinc-400 pt-1">
          ${t('rights_email_label')} <a href="mailto:studentsunion@south.du.ac.in" class="text-emerald-800 dark:text-teal-400 font-semibold underline font-mono">studentsunion@south.du.ac.in</a>
        </p>
      </div>

    </div>
  `;
}

