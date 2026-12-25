// SEWA SAMADHAN — Inspection, Passcode, Whitelist, Succession & Sheet Modals (load order 4/5)
// ============================================================================
// 9. MODALS: CASE INSPECTION, PASSCODE, WHITELIST & SUCCESSION
// ============================================================================

function renderTicketInspectionModal(ticketId) {
  const g = adminRepo.getAll().find(item => item.ticketId === ticketId || item.trackToken === ticketId);
  if (!g) return '';

  return `
    <div class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm samadhan-modal-backdrop flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Inspect Grievance Case" onclick="if (event.target === this) closeInspectionModal()">
      <div id="inspectionModalScroll" class="bg-zinc-900 border border-white/15 rounded-2xl max-w-2xl w-full p-6 space-y-5 max-h-[90dvh] overflow-y-auto overscroll-contain shadow-2xl text-left">
        
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-mono font-black text-emerald-400 text-sm">${escapeHtml(g.trackToken)}</span>
              <span class="badge badge-${(LIFECYCLE_STAGES.find(s => s.key === g.status)?.color) || 'submitted'} text-[10px]">
                ${escapeHtml(LIFECYCLE_STAGES.find(s => s.key === g.status)?.label || g.status)}
              </span>
              ${g.pendingSheetSync ? `
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  Saving to Ledger...
                </span>
              ` : ''}
            </div>
            <h3 class="text-lg font-black text-white mt-1">${escapeHtml(g.title)}</h3>
          </div>
          <button type="button" onclick="closeInspectionModal()" class="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/10 text-slate-400 hover:text-white text-xl font-bold flex items-center justify-center flex-shrink-0" aria-label="Close drawer">
            ✕
          </button>
        </div>

        <!-- Case Details Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div>
            <span class="text-slate-400 block font-bold">Category</span>
            <span class="text-white font-bold">${CATEGORIES[g.category]?.icon || ''} ${escapeHtml(CATEGORIES[g.category]?.label || g.category)}</span>
          </div>
          <div>
            <span class="text-slate-400 block font-bold">Department</span>
            <span class="text-white font-bold">${escapeHtml(g.department)}</span>
          </div>
          <div>
            <span class="text-slate-400 block font-bold">Complainant Identity</span>
            <span class="text-white font-bold">${g.isAnonymous ? '🛡️ Anonymous (Whistleblower Protected)' : escapeHtml(g.studentName || 'Student')}</span>
            ${!g.isAnonymous && (g.studentEmail || g.studentPhone) ? `
              <span class="block text-[11px] text-slate-400 font-mono mt-0.5">
                ${escapeHtml([g.studentEmail, g.studentPhone].filter(v => v && v !== 'N/A').join(' • '))}
              </span>
            ` : ''}
          </div>
          <div>
            <span class="text-slate-400 block font-bold">SLA Target</span>
            <span class="text-rose-400 font-mono font-bold">${escapeHtml(formatSafeDateTime(g.slaDeadline))}</span>
          </div>
        </div>

        <!-- Detailed Description (Confidential Admin Context Vault) -->
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <label class="form-label text-slate-300 font-bold text-xs mb-0">Submitted Grievance Context &amp; Testimony</label>
            ${g.privateContextSynced ? `
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                🔒 Private Admin Context (Zero User PII)
              </span>
            ` : (String(g.description || '').includes('[CONFIDENTIAL_TESTIMONY_WITHHELD_PUBLICLY]') ? `
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                ℹ️ Pre-Vault Public Sheet Record (Full Context Available on New Submissions)
              </span>
            ` : '')}
          </div>
          <div class="p-3.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 leading-relaxed font-sans whitespace-pre-wrap">${escapeHtml(g.description)}</div>
        </div>

        <!-- Optional Local Ollama Triage Advisory (Admin-Only, Disabled by Default) -->
        <div class="p-4 bg-slate-950 border border-indigo-500/30 rounded-xl space-y-2.5">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <span class="text-xs font-bold text-indigo-300 block">Local Ollama Triage Advisory (Optional • Advisory Only)</span>
              <span class="text-[11px] text-slate-400">Disabled by default. PII is stripped locally; no automated status decisions are made.</span>
            </div>
            <div class="flex items-center gap-2">
              <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
                <input type="checkbox" ${typeof SewaOllamaAssist !== 'undefined' && SewaOllamaAssist.isEnabled() ? 'checked' : ''} onchange="toggleOllamaAssist(this.checked)" class="rounded bg-slate-900 border-slate-700 text-indigo-500" />
                <span>Enable Local Opt-In</span>
              </label>
              <button type="button" onclick="runOllamaTriageAdvisory('${escapeHtml(g.ticketId)}')" class="px-2.5 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-200 border border-indigo-500/40 text-xs font-bold">
                Analyze Locally
              </button>
            </div>
          </div>
          ${adminState.ollamaAdvisory && adminState.ollamaAdvisory.ticketId === g.ticketId ? `
            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs space-y-1">
              ${adminState.ollamaAdvisory.ok ? `
                <div class="text-emerald-300 font-bold">✓ Human Review Required — Advisory Suggestion (${escapeHtml(adminState.ollamaAdvisory.model || 'llama3.2')}):</div>
                <div class="text-slate-300">Category: <strong>${escapeHtml(adminState.ollamaAdvisory.advisory.suggestedCategory)}</strong> • Severity: <strong>${escapeHtml(adminState.ollamaAdvisory.advisory.suggestedSeverity)}</strong></div>
                <div class="text-slate-300">Department: <strong>${escapeHtml(adminState.ollamaAdvisory.advisory.suggestedDepartment)}</strong></div>
                <div class="text-slate-400 italic">${escapeHtml(adminState.ollamaAdvisory.advisory.neutralSummary)}</div>
              ` : `
                <div class="text-amber-300">${escapeHtml(adminState.ollamaAdvisory.reason || 'Ollama offline; fallback inactive.')}</div>
              `}
            </div>
          ` : ''}
        </div>

        <!-- Milestone Status Advance Form -->
        <div class="p-4 bg-slate-950 border-2 border-slate-800 rounded-xl space-y-3">
          <div class="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <label class="form-label text-emerald-400 font-black text-xs uppercase tracking-wider mb-0.5 block">
                Update Grievance Status
              </label>
              <p class="text-[11px] text-slate-400">
                Select the next valid stage. Updates publish live to the Public Transparency Sheet and Student Tracker.
              </p>
            </div>
            ${g.pendingSheetSync ? `
              <button type="button" onclick="retryTicketSheetSync('${escapeHtml(g.ticketId)}')" class="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[11px] font-bold">
                ⚡ Retry Sheet Sync
              </button>
            ` : ''}
          </div>
          ${renderSyncBannerBar(true)}
          ${g.status === 'RESOLVED' ? `
            <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-200 flex items-center justify-between gap-2 flex-wrap">
              <span>✓ This case is marked <strong>Resolved &amp; Closed</strong>. Mistakenly closed? Select <strong>Under Union Review</strong>, <strong>Action in Progress</strong>, or <strong>Resolution Proposed</strong> below to reopen with an audit note.</span>
            </div>
          ` : ''}
          ${adminState.pendingConfirmResolve === g.ticketId ? `
            <div class="p-3.5 rounded-xl bg-amber-500/15 border-2 border-amber-500/60 space-y-2.5 text-xs">
              <div class="font-bold text-amber-300">
                Confirm closing ${escapeHtml(g.trackToken)} as Resolved &amp; Closed?
              </div>
              <p class="text-[11px] text-slate-300">
                Confirmation prevents accidental clicks while reviewing cases. You can still Undo or Reopen later if needed.
              </p>
              <div class="flex items-center gap-2 justify-end">
                <button type="button" onclick="cancelResolveConfirmation()" class="btn btn-secondary text-xs">
                  Cancel
                </button>
                <button type="button" onclick="confirmResolveTicket('${escapeHtml(g.ticketId)}')" class="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs">
                  ✓ Confirm Mark Resolved
                </button>
              </div>
            </div>
          ` : ''}
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${LIFECYCLE_STAGES.map(s => {
              const isCurrent = g.status === s.key;
              const isAllowed = isCurrent || (VALID_TRANSITIONS[g.status] || []).includes(s.key);
              const clickAction = (s.key === 'RESOLVED' && !isCurrent)
                ? `requestResolveConfirmation('${escapeHtml(g.ticketId)}')`
                : `updateTicketMilestone('${escapeHtml(g.ticketId)}', '${s.key}')`;
              return `
              <button 
                type="button"
                ${!isAllowed ? 'disabled' : ''}
                onclick="${clickAction}" 
                class="px-2.5 py-2 text-xs font-bold rounded-lg border-2 transition ${isCurrent ? 'bg-emerald-500 text-black border-emerald-400 font-black shadow-sm' : (!isAllowed ? 'bg-slate-950 text-slate-600 border-slate-800 opacity-50 cursor-not-allowed' : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-500/60')}"
              >
                ${escapeHtml(s.label)}
              </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Add Official Action Note -->
        <form onsubmit="addTicketActionNote(event, '${escapeHtml(g.ticketId)}')" class="space-y-2">
          <div>
            <label for="actionNoteInput" class="form-label text-slate-300 font-bold text-xs mb-0.5 block">Add Official Union Action Note</label>
            <p class="text-[11px] text-slate-400">Record steps taken (visible on student tracking timeline; avoid sensitive personal data).</p>
          </div>
          <div class="flex gap-2">
            <input 
              type="text" 
              id="actionNoteInput" 
              required
              maxlength="400"
              placeholder="e.g. Discussed with Department Head; follow-up scheduled for tomorrow..." 
              class="form-input text-xs bg-slate-950 border-slate-700 text-white flex-1"
            />
            <button type="submit" class="btn btn-primary text-xs font-black whitespace-nowrap">
              Save Note ➔
            </button>
          </div>
        </form>

        <!-- Audit Timeline -->
        <div>
          <label class="form-label text-slate-300 font-bold text-xs">Case Timeline &amp; Action Log</label>
          <div class="space-y-2 max-h-40 overflow-y-auto pr-1" tabindex="0" role="region" aria-label="Case timeline and action log">
            ${(g.timeline || []).map(t => `
              <div class="p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-xs space-y-0.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold text-emerald-400">${escapeHtml(t.stage)}</span>
                  <span class="text-[10px] text-slate-400 font-mono tabular-nums">${new Date(t.timestamp).toLocaleString('en-IN')}</span>
                </div>
                <p class="text-slate-300 text-[11px]">${escapeHtml(t.note)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="flex justify-end pt-2 border-t border-slate-800">
          <button type="button" onclick="closeInspectionModal()" class="btn btn-secondary text-xs">
            Close Drawer
          </button>
        </div>

      </div>
    </div>
  `;
}

function renderPasscodeSettingsModal(email) {
  const hasExisting = Boolean(adminRepo.getMasterPasscodeHash(email));
  return `
    <div class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm samadhan-modal-backdrop flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Device Security Key" onclick="if (event.target === this) closePasscodeModal()">
      <div class="bg-zinc-900 border border-emerald-500/40 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl text-left">
        
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-2xl">🔑</span>
            <div>
              <h3 class="text-base font-black text-white">Device Security Key</h3>
              <p class="text-xs text-slate-400">${hasExisting ? 'Update passkey for ' + escapeHtml(email) : 'Set a quick passkey for this browser'}</p>
            </div>
          </div>
          <button type="button" onclick="closePasscodeModal()" aria-label="Close security key dialog" class="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/10 text-slate-400 hover:text-white text-xl font-bold flex items-center justify-center">✕</button>
        </div>

        <form onsubmit="handlePasscodeChange(event)" class="space-y-3.5">
          ${hasExisting ? `
          <div>
            <label for="currentPassInput" class="form-label text-slate-200 font-bold text-xs">Current Device Passkey</label>
            <input 
              type="password" 
              id="currentPassInput" 
              required
              autocomplete="current-password"
              placeholder="Enter current passkey" 
              class="form-input text-xs bg-slate-950 border-slate-700 text-white w-full"
            />
          </div>
          ` : `
          <div class="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-200 text-xs">
            ℹ️ Configure a private passkey stored locally on this browser so you can unlock the cockpit quickly alongside Google Sign-In.
          </div>
          `}

          <div>
            <label for="newPassInput" class="form-label text-slate-200 font-bold text-xs">New Passkey</label>
            <input 
              type="password" 
              id="newPassInput" 
              required
              minlength="8"
              autocomplete="new-password"
              placeholder="Minimum 8 characters" 
              class="form-input text-xs bg-slate-950 border-slate-700 text-white w-full"
            />
          </div>

          <div>
            <label for="confirmPassInput" class="form-label text-slate-200 font-bold text-xs">Confirm New Passkey</label>
            <input 
              type="password" 
              id="confirmPassInput" 
              required
              minlength="8"
              autocomplete="new-password"
              placeholder="Re-enter new passkey" 
              class="form-input text-xs bg-slate-950 border-slate-700 text-white w-full"
            />
          </div>

          <div class="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
            <button type="button" onclick="closePasscodeModal()" class="btn btn-secondary text-xs">
              Cancel
            </button>
            <button type="submit" class="btn btn-primary text-xs font-black">
              ${hasExisting ? 'Update Passkey ➔' : 'Save Passkey ➔'}
            </button>
          </div>
        </form>

      </div>
    </div>
  `;
}

function renderWhitelistManagementModal(whitelistedEmails) {
  return `
    <div class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm samadhan-modal-backdrop flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Executive Access Control" onclick="if (event.target === this) closeWhitelistModal()">
      <div class="bg-zinc-900 border border-white/15 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl text-left">
        
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-2xl">👥</span>
            <div>
              <h3 class="text-base font-black text-white">Executive Access Control (RBAC)</h3>
              <p class="text-xs text-slate-400">Authorized Students' Union accounts for UDSC Cockpit</p>
            </div>
          </div>
          <button type="button" onclick="closeWhitelistModal()" aria-label="Close access control dialog" class="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/10 text-slate-400 hover:text-white text-xl font-bold flex items-center justify-center">✕</button>
        </div>

        <!-- Add Email Form -->
        <form onsubmit="handleAddWhitelistEmail(event)" class="space-y-2">
          <label for="newWhitelistEmailInput" class="form-label text-slate-200 font-bold text-xs">Authorize Additional Executive Email</label>
          <div class="flex gap-2">
            <input 
              type="email" 
              id="newWhitelistEmailInput" 
              required
              placeholder="e.g. executive@south.du.ac.in" 
              class="form-input text-xs bg-slate-950 border-slate-700 text-white flex-1"
            />
            <button type="submit" class="btn btn-primary text-xs font-black">
              Authorize ➔
            </button>
          </div>
        </form>

        <!-- Current Whitelisted List -->
        <div>
          <label class="form-label text-slate-300 font-bold text-xs">Currently Authorized Accounts</label>
          <div class="divide-y divide-slate-800 border border-slate-800 rounded-xl overflow-hidden max-h-56 overflow-y-auto" tabindex="0" role="region" aria-label="Authorized executive accounts">
            ${whitelistedEmails.map(email => {
              const profile = adminRepo.getExecutiveProfile(email);
              const isRoot = email === PRIMARY_ARCHITECT_EMAIL;
              const isPresident = email === PRESIDENT_EMAIL;
              return `
              <div class="p-3 bg-slate-950 flex items-center justify-between gap-2 text-xs">
                <div>
                  <span class="font-mono text-white font-bold">${escapeHtml(email)}</span>
                  ${isRoot ? `
                    <span class="ml-2 px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/40 text-[9px] font-bold">
                      VICE-PRESIDENT • ARCHITECT
                    </span>
                  ` : isPresident ? `
                    <span class="ml-2 px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-bold">
                      PRESIDENT • EXECUTIVE
                    </span>
                  ` : `
                    <span class="ml-2 px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 text-[9px]">
                      UNION EXECUTIVE
                    </span>
                  `}
                </div>
                <div>
                  ${!isRoot && !isPresident ? `
                    <button 
                      type="button"
                      onclick="handleRemoveWhitelistEmail('${escapeHtml(email)}')" 
                      class="min-h-[36px] text-xs font-bold text-rose-400 hover:text-rose-300 hover:underline px-2 py-1"
                    >
                      Revoke ✕
                    </button>
                  ` : `
                    <span class="text-[10px] text-slate-500 italic">Protected</span>
                  `}
                </div>
              </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="flex justify-end pt-2 border-t border-slate-800">
          <button type="button" onclick="closeWhitelistModal()" class="btn btn-secondary text-xs">
            Done
          </button>
        </div>

      </div>
    </div>
  `;
}

function renderSuccessionHandshakeModal(hs) {
  return `
    <div class="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm samadhan-modal-backdrop flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Dual-Custody Succession Protocol" onclick="if (event.target === this) closeSuccessionModal()">
      <div class="bg-zinc-900 border border-emerald-400/50 rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-2xl text-left max-h-[90vh] overflow-y-auto">
        
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <div class="flex items-center gap-3">
            <span class="text-3xl">🤝</span>
            <div>
              <h3 class="text-lg font-black text-white">Dual-Custody Succession Protocol</h3>
              <p class="text-xs text-slate-400">Authentic Union Handover under DPDP Act 2023</p>
            </div>
          </div>
          <button type="button" onclick="closeSuccessionModal()" aria-label="Close succession dialog" class="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/10 text-slate-400 hover:text-slate-200 text-xl font-bold flex items-center justify-center">✕</button>
        </div>

        <div class="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
          <span class="text-xs font-bold text-slate-400 block">Cryptographic Dual-Custody Token</span>
          <div class="p-2.5 bg-slate-900 border border-emerald-500/40 rounded text-emerald-300 font-mono text-xs font-bold text-center select-all">
            ${hs.token}
          </div>
          <p class="text-[11px] text-slate-400">Valid for 48 hours for authorized dual-custody succession execution.</p>
        </div>

        <form onsubmit="handleSuccessionExecution(event)" class="space-y-4">
          <div>
            <label for="succNameInput" class="form-label text-slate-200 font-bold text-xs">Successor Full Name</label>
            <input type="text" id="succNameInput" required placeholder="e.g. Incoming Union Officer" class="form-input text-xs bg-slate-950 border-slate-700 text-white w-full" />
          </div>

          <div>
            <label for="succEmailInput" class="form-label text-slate-200 font-bold text-xs">Successor Institutional Email</label>
            <input type="email" id="succEmailInput" required placeholder="e.g. successor@south.du.ac.in" class="form-input text-xs bg-slate-950 border-slate-700 text-white w-full" />
          </div>

          <div>
            <label for="succDesigInput" class="form-label text-slate-200 font-bold text-xs">Successor Designation</label>
            <input type="text" id="succDesigInput" required placeholder="e.g. Vice-President, UDSC Students' Union 2027/28" class="form-input text-xs bg-slate-950 border-slate-700 text-white w-full" />
          </div>

          <div class="p-3.5 bg-blue-950/40 border border-blue-700 rounded-xl space-y-2">
            <h4 class="font-black text-xs text-blue-300">📜 DPDP ACT 2023 STATUTORY DATA FIDUCIARY UNDERTAKING</h4>
            <p class="text-[11px] text-slate-300 leading-relaxed italic">
              "I formally accept administrative custody of the SEWA SAMADHAN Portal Redressal Cell. Under Sections 8, 9, 12, and 13 of the Digital Personal Data Protection Act, 2023, I undertake to uphold strict confidentiality of student testimonies, protect whistleblower anonymity, and enforce statutory privacy safeguards."
            </p>
            <label for="succOathCheckbox" class="flex items-center gap-2 pt-1 cursor-pointer min-h-[44px]">
              <input type="checkbox" id="succOathCheckbox" required class="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-400 bg-slate-900 border-slate-600 flex-shrink-0" />
              <span class="text-xs text-white font-bold">I formally pledge and sign this statutory oath</span>
            </label>
          </div>

          <div class="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
            <button type="button" onclick="closeSuccessionModal()" class="btn btn-secondary text-xs">
              Cancel
            </button>
            <button type="submit" class="btn btn-primary text-xs font-black">
              Execute Atomic Handover ➔
            </button>
          </div>
        </form>

      </div>
    </div>
  `;
}

function renderSheetConfigModal() {
  return `
    <div class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm samadhan-modal-backdrop flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Public Transparency Ledger Configuration" onclick="if (event.target === this) closeSheetModal()">
      <div class="bg-zinc-900 border border-emerald-500/40 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl text-left">
        
        <div class="flex items-center justify-between border-b border-slate-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="text-2xl">📊</span>
            <div>
              <h3 class="text-base font-black text-white">Public Transparency Ledger (Google Sheet)</h3>
              <p class="text-xs text-slate-400">View-Only Public Spreadsheet & Real-time Webhook</p>
            </div>
          </div>
          <button type="button" onclick="closeSheetModal()" aria-label="Close sheet configuration dialog" class="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/10 text-slate-400 hover:text-white text-xl font-bold flex items-center justify-center">✕</button>
        </div>

        <form onsubmit="handleSaveSheetConfig(event)" class="space-y-4">
          <div>
            <label for="sheetViewUrlInput" class="form-label text-slate-200 font-bold text-xs">Public View-Only Google Spreadsheet URL</label>
            <input 
              type="url" 
              id="sheetViewUrlInput" 
              required
              placeholder="https://docs.google.com/spreadsheets/d/.../edit?usp=sharing"
              value="${getGoogleSheetViewUrl()}" 
              class="form-input text-xs bg-slate-950 border-slate-700 text-white w-full font-mono"
            />
            <span class="text-[10px] text-slate-400 mt-1 block">
              Ensure Google Sheet share permissions are set to: <code class="text-emerald-400 font-bold">Anyone with link > Viewer</code> (so it can NEVER be edited by anyone in the browser).
            </span>
          </div>

          <div>
            <label for="sheetWebhookUrlInput" class="form-label text-slate-200 font-bold text-xs">Google Apps Script Webhook URL (For Real-Time Row Appending)</label>
            <input 
              type="url" 
              id="sheetWebhookUrlInput" 
              placeholder="https://script.google.com/macros/s/.../exec"
              value="${getGoogleSheetWebhookUrl()}" 
              class="form-input text-xs bg-slate-950 border-slate-700 text-white w-full font-mono"
            />
            <span class="text-[10px] text-slate-400 mt-1 block">
              Deploys from <code class="text-emerald-400 font-bold">google-sheets-sync.gs</code>. When saved, grievances are auto-appended to the Google Sheet in real time!
            </span>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-slate-800">
            <a href="${getGoogleSheetViewUrl()}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-emerald-400 hover:underline flex items-center gap-1">
              <span>Open View-Only Sheet</span> ➔
            </a>
            <div class="flex gap-2">
              <button type="button" onclick="closeSheetModal()" class="btn btn-secondary text-xs">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary text-xs font-black">
                Save Configuration ➔
              </button>
            </div>
          </div>
        </form>

      </div>
    </div>
  `;
}

