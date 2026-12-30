/* VIRTUAL SCIENCE LAB 3D - Navigation, Modals, Toasts, Theme, Fullscreen, Reports */
(function (VSL) {
  'use strict';

  const SECTION_TO_SCENE = {
    home: 'home',
    chemistry: 'chemistry',
    physics: 'physics',
    biology: 'biology',
    space: 'space'
  };

  let currentSection = 'home';

  function init() {
    const st = VSL.State.getState();
    document.documentElement.setAttribute('data-theme', st.theme || 'dark');
    updateThemeAndSoundIcons();

    // Navigation click handlers
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-nav');
        VSL.Sound.play('click');
        if (target === 'exhibition') {
          openExhibitionMode();
        } else {
          navigateTo(target);
        }
        closeMobileDrawer();
      });
    });

    // Mobile hamburger
    const hamBtn = document.getElementById('hamburgerBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (hamBtn && drawer) {
      hamBtn.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        hamBtn.setAttribute('aria-expanded', String(open));
        VSL.Sound.play('click');
      });
    }

    // Utility buttons (Theme, Sound, Fullscreen, Glossary, Help, Feedback)
    bindClick('themeToggleBtn', toggleTheme);
    bindClick('themeToggleMobile', toggleTheme);
    bindClick('soundToggleBtn', toggleSound);
    bindClick('soundToggleMobile', toggleSound);
    bindClick('fullscreenBtn', toggleFullscreen);
    bindClick('fullscreenBtnMobile', () => { closeMobileDrawer(); toggleFullscreen(); });
    bindClick('glossaryBtn', openGlossaryModal);
    bindClick('glossaryBtnMobile', () => { closeMobileDrawer(); openGlossaryModal(); });
    bindClick('helpBtn', openHelpModal);
    bindClick('helpBtnMobile', () => { closeMobileDrawer(); openHelpModal(); });
    bindClick('feedbackBtn', openFeedbackModal);
    bindClick('feedbackBtnMobile', () => { closeMobileDrawer(); openFeedbackModal(); });
    bindClick('resetVisitorBtn', promptResetForNextVisitor);
    bindClick('resetVisitorFooterBtn', promptResetForNextVisitor);
    bindClick('modalCloseBtn', closeModal);

    const backdrop = document.getElementById('appModalBackdrop');
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
      });
    }

    // Hash routing
    window.addEventListener('hashchange', () => {
      const hash = (window.location.hash || '#home').replace('#', '');
      if (hash === 'exhibition') openExhibitionMode();
      else if (document.getElementById('section-' + hash)) navigateTo(hash, true);
    });

    // Global error handler
    window.addEventListener('error', (ev) => {
      console.error('Captured runtime error:', ev.message);
      showToast('A minor error occurred and was safely handled.', 'warn');
    });

    const initialHash = (window.location.hash || '#home').replace('#', '');
    if (initialHash && document.getElementById('section-' + initialHash)) {
      navigateTo(initialHash, true);
    } else {
      navigateTo('home', true);
    }
  }

  function bindClick(id, fn) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById('mobileDrawer');
    const ham = document.getElementById('hamburgerBtn');
    if (drawer) drawer.classList.remove('open');
    if (ham) ham.setAttribute('aria-expanded', 'false');
  }

  function navigateTo(sectionId, skipHash) {
    const targetEl = document.getElementById('section-' + sectionId);
    if (!targetEl) sectionId = 'home';

    currentSection = sectionId;
    document.querySelectorAll('.app-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === 'section-' + sectionId);
    });

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-nav') === sectionId);
    });

    if (!skipHash && window.location.hash !== '#' + sectionId) {
      history.replaceState(null, '', '#' + sectionId);
    }

    const sceneId = SECTION_TO_SCENE[sectionId] || null;
    if (VSL.ThreeEngine) {
      VSL.ThreeEngine.setActiveScene(sceneId);
    }

    if (sectionId === 'microscope' && VSL.MicroscopeUI) VSL.MicroscopeUI.render();
    if (sectionId === 'dashboard' && VSL.DashboardUI) VSL.DashboardUI.render();
    if (sectionId === 'home' && VSL.HomeUI) VSL.HomeUI.refreshPreview();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleTheme() {
    const next = VSL.State.toggleTheme();
    VSL.Sound.play('click');
    updateThemeAndSoundIcons();
    showToast(`Switched to ${next === 'dark' ? 'Dark Neon' : 'Light Lab'} mode`, 'success');
  }

  function toggleSound() {
    const enabled = VSL.State.toggleSound();
    updateThemeAndSoundIcons();
    if (enabled) VSL.Sound.play('success');
    showToast(`Lab sound effects ${enabled ? 'enabled' : 'muted'}`);
  }

  function updateThemeAndSoundIcons() {
    const st = VSL.State.getState();
    const tBtn = document.getElementById('themeToggleBtn');
    const sBtn = document.getElementById('soundToggleBtn');
    if (tBtn) {
      tBtn.textContent = st.theme === 'dark' ? '☀️' : '🌙';
      tBtn.setAttribute('data-tooltip', st.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    }
    if (sBtn) {
      sBtn.textContent = st.soundEnabled ? '🔊' : '🔇';
      sBtn.classList.toggle('active', st.soundEnabled);
      sBtn.setAttribute('data-tooltip', st.soundEnabled ? 'Mute Sound' : 'Enable Sound');
    }
    const tm = document.getElementById('themeToggleMobile');
    const sm = document.getElementById('soundToggleMobile');
    if (tm) tm.textContent = st.theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    if (sm) sm.textContent = st.soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
  }

  function toggleFullscreen(targetEl) {
    VSL.Sound.play('click');
    const elem = (targetEl instanceof HTMLElement) ? targetEl : document.documentElement;
    if (!document.fullscreenElement) {
      if (elem.requestFullscreen) {
        elem.requestFullscreen().catch(() => showToast('Fullscreen blocked by browser settings', 'warn'));
      } else {
        showToast('Fullscreen API not supported on this device', 'warn');
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function openModal(title, bodyHtml, footerHtml) {
    const backdrop = document.getElementById('appModalBackdrop');
    const titleEl = document.getElementById('modalTitle');
    const bodyEl = document.getElementById('modalBody');
    const footerEl = document.getElementById('modalFooter');
    if (!backdrop) return;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    footerEl.innerHTML = footerHtml || '<button class="btn btn-primary btn-sm" id="modalOkBtn">Close</button>';
    backdrop.classList.add('open');
    const ok = document.getElementById('modalOkBtn');
    if (ok) ok.addEventListener('click', closeModal);
  }

  function closeModal() {
    const backdrop = document.getElementById('appModalBackdrop');
    if (backdrop) backdrop.classList.remove('open');
  }

  function confirmAction(title, message, onConfirm) {
    openModal(
      title,
      `<p style="color:var(--text-secondary)">${message}</p>`,
      `<button class="btn btn-ghost btn-sm" id="confirmCancelBtn">Cancel</button>
       <button class="btn btn-danger btn-sm" id="confirmProceedBtn">Confirm</button>`
    );
    document.getElementById('confirmCancelBtn').addEventListener('click', closeModal);
    document.getElementById('confirmProceedBtn').addEventListener('click', () => {
      closeModal();
      onConfirm();
    });
  }

  function showToast(msg, type) {
    const wrap = document.getElementById('toastContainer');
    if (!wrap) return;
    const t = document.createElement('div');
    t.className = 'toast ' + (type ? 'toast-' + type : '');
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      setTimeout(() => t.remove(), 260);
    }, 3200);
  }

  function openGlossaryModal() {
    const terms = VSL.GLOSSARY || [];
    const renderList = (query) => {
      const q = (query || '').trim().toLowerCase();
      const filtered = terms.filter((t) => !q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q) || t.field.toLowerCase().includes(q));
      return filtered.map((t) => `
        <div class="control-group" style="margin-bottom:0.55rem">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong>${t.term}</strong>
            <span class="badge">${t.field}</span>
          </div>
          <p style="font-size:0.86rem;color:var(--text-secondary)">${t.def}</p>
        </div>
      `).join('') || '<p>No matching glossary terms found.</p>';
    };

    openModal(
      '📖 Scientific Glossary',
      `<input class="input" id="glossarySearchInput" placeholder="Search scientific terms (e.g. Osmosis, Photon, pH)..." style="margin-bottom:0.9rem"/>
       <div id="glossaryResults">${renderList('')}</div>`
    );

    const input = document.getElementById('glossarySearchInput');
    if (input) {
      input.addEventListener('input', () => {
        document.getElementById('glossaryResults').innerHTML = renderList(input.value);
      });
    }
  }

  function openHelpModal() {
    const items = VSL.HELP_ITEMS || [];
    const html = items.map((h) => `
      <div class="control-group" style="margin-bottom:0.65rem">
        <strong style="color:var(--neon-cyan)">${h.q}</strong>
        <p style="font-size:0.88rem;color:var(--text-secondary)">${h.a}</p>
      </div>
    `).join('');
    openModal('❓ Lab Help Center & Controls Guide', html);
  }

  function openFeedbackModal() {
    const st = VSL.State.getState();
    const recent = st.feedbackList.slice(0, 4).map((f) => `
      <div class="control-group" style="margin-bottom:0.45rem">
        <div style="display:flex;justify-content:space-between">
          <strong>${escapeHtml(f.name)} (${escapeHtml(f.role)})</strong>
          <span>${'★'.repeat(Number(f.rating) || 5)}</span>
        </div>
        <p style="font-size:0.84rem;color:var(--text-secondary)">${escapeHtml(f.message)}</p>
      </div>
    `).join('');

    openModal(
      '💬 Exhibition Visitor & Student Feedback',
      `<form id="feedbackForm" style="display:flex;flex-direction:column;gap:0.75rem">
        <div>
          <label class="control-label">Your Name</label>
          <input class="input" id="fbName" required placeholder="Enter your name" maxlength="60"/>
        </div>
        <div class="grid-2">
          <div>
            <label class="control-label">Role</label>
            <select class="select" id="fbRole">
              <option value="Student">Student</option>
              <option value="Teacher">Teacher / Judge</option>
              <option value="Visitor">Exhibition Visitor</option>
            </select>
          </div>
          <div>
            <label class="control-label">Rating</label>
            <select class="select" id="fbRating">
              <option value="5">5 Stars - Excellent</option>
              <option value="4">4 Stars - Very Good</option>
              <option value="3">3 Stars - Good</option>
              <option value="2">2 Stars - Needs Work</option>
              <option value="1">1 Star - Poor</option>
            </select>
          </div>
        </div>
        <div>
          <label class="control-label">Comments or Suggestions</label>
          <textarea class="textarea" id="fbMsg" rows="3" required placeholder="Share what you liked or what can be improved..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Submit Feedback</button>
      </form>
      ${recent ? `<h4 style="margin:1rem 0 0.5rem;color:var(--neon-cyan)">Recent Saved Feedback (Local)</h4>${recent}` : ''}`,
      '<button class="btn btn-ghost btn-sm" id="modalOkBtn">Close</button>'
    );

    const form = document.getElementById('feedbackForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('fbName').value.trim();
        const role = document.getElementById('fbRole').value;
        const rating = document.getElementById('fbRating').value;
        const message = document.getElementById('fbMsg').value.trim();
        if (!name || !message) {
          showToast('Please fill in your name and feedback message.', 'error');
          return;
        }
        VSL.State.addFeedback({ name, role, rating, message });
        VSL.Sound.play('success');
        closeModal();
        showToast('Thank you! Your feedback has been saved locally.', 'success');
      });
    }
  }

  function printExperimentReport(expId) {
    const exp = (VSL.EXPERIMENTS || []).find((e) => e.id === expId);
    if (!exp) {
      showToast('Experiment data not found for report.', 'error');
      return;
    }
    const sheet = document.getElementById('printReportSheet');
    if (!sheet) return;
    const isCompleted = VSL.State.getState().completedExperiments.includes(exp.id);
    sheet.innerHTML = `
      <h1>VIRTUAL SCIENCE LAB 3D — Experiment Lab Report</h1>
      <p><strong>Tagline:</strong> Explore. Experiment. Discover. | <strong>Generated:</strong> ${new Date().toLocaleString()}</p>
      <hr style="margin:12px 0"/>
      <h2>${escapeHtml(exp.title)}</h2>
      <p><strong>Category:</strong> ${escapeHtml(exp.category)} | <strong>Difficulty:</strong> ${escapeHtml(exp.difficulty)} | <strong>Status:</strong> ${isCompleted ? 'Completed' : 'In Progress'}</p>
      <h3>1. Objective</h3>
      <p>${escapeHtml(exp.objective)}</p>
      <h3>2. Required Virtual Materials</h3>
      <ul>${exp.materials.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
      <h3>3. Procedure Steps</h3>
      <ol>${exp.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol>
      <h3>4. Observations</h3>
      <p>${escapeHtml(exp.observations)}</p>
      <h3>5. Results & Conclusion</h3>
      <p>${escapeHtml(exp.results)}</p>
      <h3>6. Scientific Explanation</h3>
      <p>${escapeHtml(exp.explanation)}</p>
    `;
    VSL.Sound.play('click');
    window.print();
  }

  function openExhibitionMode() {
    if (VSL.ExhibitionUI) {
      VSL.ExhibitionUI.open();
    }
  }

  function promptResetForNextVisitor() {
    confirmAction(
      'Reset for next visitor?',
      'This clears completed experiments, quiz scores, favorites, recent history, and inspected objects so the next exhibition visitor starts fresh. Theme and sound settings stay as they are.',
      () => {
        VSL.State.resetDashboardProgress();
        if (VSL.ExhibitionUI && VSL.ExhibitionUI.exitTour) VSL.ExhibitionUI.exitTour();
        VSL.Sound.play('click');
        showToast('Ready for the next visitor — progress cleared.', 'success');
        if (VSL.DashboardUI) VSL.DashboardUI.render();
        if (VSL.HomeUI) VSL.HomeUI.refreshPreview();
      }
    );
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function runLoadingSequence() {
    const screen = document.getElementById('loadingScreen');
    const bar = document.getElementById('loaderProgressBar');
    if (!screen || !bar) return;
    let p = 0;
    const timer = setInterval(() => {
      p += 25;
      bar.style.width = Math.min(100, p) + '%';
      if (p >= 100) {
        clearInterval(timer);
        setTimeout(() => screen.classList.add('hidden'), 220);
      }
    }, 90);
  }

  VSL.UI = {
    init,
    navigateTo,
    openModal,
    closeModal,
    confirmAction,
    showToast,
    toggleFullscreen,
    printExperimentReport,
    openGlossaryModal,
    openHelpModal,
    openFeedbackModal,
    escapeHtml,
    runLoadingSequence,
    getCurrentSection: () => currentSection
  };
})(window.VSL = window.VSL || {});
