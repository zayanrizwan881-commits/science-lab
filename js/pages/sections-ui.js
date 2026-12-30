/* VIRTUAL SCIENCE LAB 3D - Home, Experiments Catalog, Quiz, Dashboard & About Controllers */
(function (VSL) {
  'use strict';

  /* ---------------- HOME UI ---------------- */
  VSL.HomeUI = (function () {
    let factIdx = 0;

    function init() {
      const heroWrap = document.getElementById('homeHeroViewport');
      if (heroWrap && VSL.HomeScene) VSL.HomeScene.init(heroWrap);

      // Experiment counter based on ACTUAL experiments array
      const countEl = document.getElementById('homeExpCounter');
      if (countEl) countEl.textContent = String((VSL.EXPERIMENTS || []).length);

      const quizCountEl = document.getElementById('homeQuizCounter');
      if (quizCountEl) {
        let totalQ = 0;
        Object.values(VSL.QUIZ_BANK || {}).forEach((sub) => {
          Object.values(sub).forEach((arr) => { totalQ += arr.length; });
        });
        quizCountEl.textContent = String(totalQ);
      }

      // Featured experiments
      const featGrid = document.getElementById('homeFeaturedGrid');
      if (featGrid) {
        const featured = (VSL.EXPERIMENTS || []).filter((e) => e.featured).slice(0, 6);
        featGrid.innerHTML = featured.map((exp) => `
          <div class="glass-panel exp-card">
            <div>
              <div class="exp-card-top">
                <span class="badge">${exp.category}</span>
                <span class="badge badge-purple">${exp.difficulty}</span>
              </div>
              <h3 style="margin-top:0.55rem">${exp.title}</h3>
              <p style="font-size:0.85rem;color:var(--text-secondary)">${exp.objective}</p>
            </div>
            <div class="exp-card-actions">
              <button class="btn btn-primary btn-sm" data-launch-exp="${exp.id}">Launch Lab</button>
              <button class="btn btn-ghost btn-sm" data-print-exp="${exp.id}">🖨 Report</button>
            </div>
          </div>
        `).join('');

        featGrid.querySelectorAll('[data-launch-exp]').forEach((b) => {
          b.addEventListener('click', () => launchExperimentById(b.getAttribute('data-launch-exp')));
        });
        featGrid.querySelectorAll('[data-print-exp]').forEach((b) => {
          b.addEventListener('click', () => VSL.UI.printExperimentReport(b.getAttribute('data-print-exp')));
        });
      }

      // Science Facts rotator
      showFact(0);
      document.getElementById('nextFactBtn').addEventListener('click', () => {
        factIdx = (factIdx + 1) % VSL.SCIENCE_FACTS.length;
        showFact(factIdx);
        VSL.Sound.play('click');
      });

      refreshPreview();
      VSL.State.subscribe(refreshPreview);
    }

    function showFact(idx) {
      const el = document.getElementById('homeScienceFact');
      if (el && VSL.SCIENCE_FACTS[idx]) el.textContent = VSL.SCIENCE_FACTS[idx];
    }

    function refreshPreview() {
      const st = VSL.State.getState();
      const total = (VSL.EXPERIMENTS || []).length || 1;
      const done = st.completedExperiments.length;
      const avg = st.quizHistory.length
        ? Math.round(st.quizHistory.reduce((a, b) => a + b.percentage, 0) / st.quizHistory.length)
        : 0;
      const badges = VSL.State.getBadges().filter((b) => b.unlocked).length;

      const dEl = document.getElementById('homePreviewDone');
      const qEl = document.getElementById('homePreviewQuiz');
      const bEl = document.getElementById('homePreviewBadges');
      const bar = document.getElementById('homePreviewBar');
      if (dEl) dEl.textContent = `${done}/${total}`;
      if (qEl) qEl.textContent = st.quizHistory.length ? `${avg}%` : '—';
      if (bEl) bEl.textContent = `${badges}/${VSL.State.getBadges().length}`;
      if (bar) bar.style.width = Math.round((done / total) * 100) + '%';
    }

    return { init, refreshPreview };
  })();

  function launchExperimentById(expId) {
    const exp = (VSL.EXPERIMENTS || []).find((e) => e.id === expId);
    if (!exp) return;
    VSL.Sound.play('click');
    VSL.State.recordRecentExperiment(exp.id);
    VSL.UI.navigateTo(exp.lab);

    if (exp.lab === 'chemistry' && VSL.ChemistryUI) {
      if (exp.preset) document.getElementById('chemMixPreset').value = exp.preset;
      VSL.ChemistryUI.setTab(exp.mode || 'mixing');
    } else if (exp.lab === 'physics' && VSL.PhysicsUI) {
      VSL.PhysicsUI.setTab(exp.mode || 'circuit');
    } else if (exp.lab === 'biology' && VSL.BiologyUI) {
      VSL.BiologyUI.selectModel(exp.mode || 'human_body');
    }
  }

  /* ---------------- EXPERIMENTS CATALOG UI ---------------- */
  VSL.ExperimentsUI = (function () {
    function init() {
      const search = document.getElementById('expSearchInput');
      const cat = document.getElementById('expCatFilter');
      const diff = document.getElementById('expDiffFilter');
      const clearBtn = document.getElementById('expClearFilters');

      [search, cat, diff].forEach((el) => {
        if (el) el.addEventListener('input', render);
        if (el) el.addEventListener('change', render);
      });
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          search.value = '';
          cat.value = 'all';
          diff.value = 'all';
          VSL.Sound.play('click');
          render();
        });
      }
      VSL.State.subscribe(render);
      render();
    }

    function render() {
      const grid = document.getElementById('experimentsCatalogGrid');
      if (!grid) return;
      const q = (document.getElementById('expSearchInput').value || '').trim().toLowerCase();
      const cat = document.getElementById('expCatFilter').value;
      const diff = document.getElementById('expDiffFilter').value;
      const st = VSL.State.getState();

      const list = (VSL.EXPERIMENTS || []).filter((e) => {
        const matchQ = !q || e.title.toLowerCase().includes(q) || e.objective.toLowerCase().includes(q) || e.category.toLowerCase().includes(q);
        const matchC = cat === 'all' || e.category === cat;
        const matchD = diff === 'all' || e.difficulty === diff;
        return matchQ && matchC && matchD;
      });

      document.getElementById('expMatchCount').textContent = `${list.length} of ${VSL.EXPERIMENTS.length} experiments`;

      if (!list.length) {
        grid.innerHTML = '<div class="glass-panel" style="padding:1.5rem;grid-column:1/-1;text-align:center">No experiments match your search/filter criteria.</div>';
        return;
      }

      grid.innerHTML = list.map((exp) => {
        const isDone = st.completedExperiments.includes(exp.id);
        const isFav = st.favoriteExperiments.includes(exp.id);
        return `
          <div class="glass-panel exp-card">
            <div>
              <div class="exp-card-top">
                <div style="display:flex;gap:0.35rem;flex-wrap:wrap">
                  <span class="badge">${exp.category}</span>
                  <span class="badge badge-purple">${exp.difficulty}</span>
                  ${isDone ? '<span class="badge badge-green">✓ Done</span>' : ''}
                </div>
                <button class="icon-btn" style="width:30px;height:30px" data-cat-fav="${exp.id}" title="Toggle Favorite">${isFav ? '★' : '☆'}</button>
              </div>
              <h3 style="margin-top:0.55rem">${exp.title}</h3>
              <p style="font-size:0.86rem;color:var(--text-secondary)">${exp.objective}</p>
            </div>
            <div class="exp-card-actions">
              <button class="btn btn-primary btn-sm" data-cat-launch="${exp.id}">Open Simulation</button>
              <button class="btn btn-ghost btn-sm" data-cat-print="${exp.id}">🖨 Print Report</button>
            </div>
          </div>
        `;
      }).join('');

      grid.querySelectorAll('[data-cat-launch]').forEach((b) => {
        b.addEventListener('click', () => launchExperimentById(b.getAttribute('data-cat-launch')));
      });
      grid.querySelectorAll('[data-cat-print]').forEach((b) => {
        b.addEventListener('click', () => VSL.UI.printExperimentReport(b.getAttribute('data-cat-print')));
      });
      grid.querySelectorAll('[data-cat-fav]').forEach((b) => {
        b.addEventListener('click', () => {
          VSL.State.toggleFavoriteExperiment(b.getAttribute('data-cat-fav'));
          VSL.Sound.play('click');
        });
      });
    }

    return { init, render };
  })();

  /* ---------------- SCIENCE QUIZ UI ---------------- */
  VSL.QuizUI = (function () {
    let subject = 'Physics';
    let difficulty = 'Easy';
    let questions = [];
    let currentIdx = 0;
    let userAnswers = [];
    let finished = false;

    function init() {
      document.getElementById('quizStartBtn').addEventListener('click', startQuiz);
      document.getElementById('quizPrevBtn').addEventListener('click', () => {
        if (currentIdx > 0) {
          currentIdx--;
          VSL.Sound.play('click');
          renderQuestion();
        }
      });
      document.getElementById('quizNextBtn').addEventListener('click', () => {
        if (currentIdx < questions.length - 1) {
          currentIdx++;
          VSL.Sound.play('click');
          renderQuestion();
        } else {
          finishQuiz();
        }
      });
      document.getElementById('quizRestartBtn').addEventListener('click', () => {
        VSL.Sound.play('click');
        showSetup();
      });
      document.getElementById('quizRetrySameBtn').addEventListener('click', () => {
        VSL.Sound.play('click');
        startQuiz();
      });
      showSetup();
    }

    function showSetup() {
      document.getElementById('quizSetupView').style.display = 'block';
      document.getElementById('quizActiveView').style.display = 'none';
      document.getElementById('quizResultView').style.display = 'none';
    }

    function startQuiz() {
      subject = document.getElementById('quizSubjectSelect').value;
      difficulty = document.getElementById('quizDiffSelect').value;
      const pool = (VSL.QUIZ_BANK[subject] && VSL.QUIZ_BANK[subject][difficulty]) || [];
      questions = pool.slice();
      currentIdx = 0;
      userAnswers = new Array(questions.length).fill(null);
      finished = false;

      VSL.Sound.play('click');
      document.getElementById('quizSetupView').style.display = 'none';
      document.getElementById('quizActiveView').style.display = 'block';
      document.getElementById('quizResultView').style.display = 'none';
      renderQuestion();
    }

    function renderQuestion() {
      const q = questions[currentIdx];
      if (!q) return;
      const chosen = userAnswers[currentIdx];
      const answered = chosen !== null;

      document.getElementById('quizMetaBadge').textContent = `${subject} • ${difficulty}`;
      document.getElementById('quizCounter').textContent = `Question ${currentIdx + 1} of ${questions.length}`;
      const scoreSoFar = userAnswers.reduce((acc, ans, i) => acc + (ans === questions[i].answer ? 1 : 0), 0);
      document.getElementById('quizLiveScore').textContent = `Score: ${scoreSoFar}`;
      document.getElementById('quizProgressFill').style.width = `${((currentIdx + 1) / questions.length) * 100}%`;
      document.getElementById('quizQuestionText').textContent = q.q;

      const optWrap = document.getElementById('quizOptionsList');
      optWrap.innerHTML = '';
      const letters = ['A', 'B', 'C', 'D'];
      q.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        if (answered) {
          btn.disabled = true;
          if (idx === q.answer) btn.classList.add('correct');
          else if (idx === chosen) btn.classList.add('wrong');
        }
        btn.innerHTML = `<span class="badge">${letters[idx]}</span><span>${optText}</span>`;
        btn.addEventListener('click', () => {
          if (userAnswers[currentIdx] !== null) return;
          userAnswers[currentIdx] = idx;
          VSL.Sound.play(idx === q.answer ? 'success' : 'error');
          renderQuestion();
        });
        optWrap.appendChild(btn);
      });

      const expBox = document.getElementById('quizExplanationBox');
      if (answered) {
        const isCorrect = chosen === q.answer;
        expBox.style.display = 'block';
        expBox.innerHTML = `<strong>${isCorrect ? '✓ Correct!' : '✗ Incorrect.'}</strong> ${q.explanation}`;
      } else {
        expBox.style.display = 'none';
      }

      document.getElementById('quizPrevBtn').disabled = currentIdx === 0;
      document.getElementById('quizNextBtn').textContent = currentIdx === questions.length - 1 ? 'Finish & See Score' : 'Next Question →';
    }

    function finishQuiz() {
      if (finished) return;
      finished = true;
      const total = questions.length;
      const score = userAnswers.reduce((acc, ans, i) => acc + (ans === questions[i].answer ? 1 : 0), 0);
      const pct = Math.round((score / total) * 100);

      VSL.State.addQuizResult({ subject, difficulty, score, total, percentage: pct });
      VSL.Sound.play(pct >= 70 ? 'badge' : 'click');

      document.getElementById('quizActiveView').style.display = 'none';
      document.getElementById('quizResultView').style.display = 'block';
      document.getElementById('quizFinalScore').textContent = `${score} / ${total}`;
      document.getElementById('quizFinalPct').textContent = `${pct}%`;
      document.getElementById('quizFinalMsg').textContent =
        pct >= 80 ? 'Outstanding scientific mastery! Saved to your Student Dashboard.' :
        pct >= 50 ? 'Good work! Review explanations or try a harder level.' :
        'Keep exploring the 3D labs and try again!';
    }

    return { init };
  })();

  /* ---------------- STUDENT DASHBOARD UI ---------------- */
  VSL.DashboardUI = (function () {
    function init() {
      document.getElementById('dashResetProgressBtn').addEventListener('click', () => {
        VSL.UI.confirmAction(
          'Reset Learning Progress?',
          'This will clear your completed experiments, quiz history, favorites, and badges. Theme and sound preferences will remain.',
          () => {
            VSL.State.resetDashboardProgress();
            VSL.Sound.play('click');
            VSL.UI.showToast('Student learning progress reset.', 'success');
            render();
          }
        );
      });

      document.getElementById('dashClearAllBtn').addEventListener('click', () => {
        VSL.UI.confirmAction(
          'Clear All Saved Data?',
          'This permanently erases all progress, feedback submissions, and quiz records stored in localStorage.',
          () => {
            VSL.State.clearAllData();
            VSL.Sound.play('click');
            VSL.UI.showToast('All localStorage progress cleared.', 'warn');
            render();
          }
        );
      });

      VSL.State.subscribe(render);
      render();
    }

    function render() {
      const st = VSL.State.getState();
      const exps = VSL.EXPERIMENTS || [];
      const total = exps.length || 1;
      const done = st.completedExperiments.length;
      const pct = Math.round((done / total) * 100);
      const avgQuiz = st.quizHistory.length
        ? Math.round(st.quizHistory.reduce((a, b) => a + b.percentage, 0) / st.quizHistory.length)
        : 0;

      document.getElementById('dashCompletedCount').textContent = `${done} / ${total}`;
      document.getElementById('dashProgressPct').textContent = `${pct}%`;
      document.getElementById('dashProgressBar').style.width = `${pct}%`;
      document.getElementById('dashAvgQuiz').textContent = st.quizHistory.length ? `${avgQuiz}%` : '—';
      document.getElementById('dashFavCount').textContent = String(st.favoriteExperiments.length);

      // Achievement badges
      const badges = VSL.State.getBadges();
      document.getElementById('dashBadgesGrid').innerHTML = badges.map((b) => `
        <div class="achievement-card ${b.unlocked ? 'unlocked' : ''}">
          <div class="achievement-icon">${b.icon}</div>
          <strong>${b.title}</strong>
          <p style="font-size:0.76rem;color:var(--text-secondary);margin-top:0.2rem">${b.desc}</p>
          <span class="badge ${b.unlocked ? 'badge-green' : ''}" style="margin-top:0.45rem">${b.unlocked ? 'Unlocked' : 'Locked'}</span>
        </div>
      `).join('');

      // Favorites list
      const favEl = document.getElementById('dashFavoritesList');
      if (!st.favoriteExperiments.length) {
        favEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem">No favorite experiments yet. Star any experiment to pin it here.</p>';
      } else {
        favEl.innerHTML = st.favoriteExperiments.map((id) => {
          const e = exps.find((x) => x.id === id);
          if (!e) return '';
          return `<div class="control-group" style="flex-direction:row;justify-content:space-between;align-items:center">
            <span><strong>${e.title}</strong> <small class="badge">${e.category}</small></span>
            <button class="btn btn-sm btn-primary" data-dash-launch="${e.id}">Open</button>
          </div>`;
        }).join('');
      }

      // Recent list
      const recEl = document.getElementById('dashRecentList');
      if (!st.recentExperiments.length) {
        recEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem">Explore any 3D lab simulation to track recent activity.</p>';
      } else {
        recEl.innerHTML = st.recentExperiments.slice(0, 6).map((item) => {
          const e = exps.find((x) => x.id === item.id);
          if (!e) return '';
          return `<div class="control-group" style="flex-direction:row;justify-content:space-between;align-items:center">
            <span>${e.title}</span>
            <button class="btn btn-sm btn-ghost" data-dash-launch="${e.id}">Revisit</button>
          </div>`;
        }).join('');
      }

      // Quiz History
      const qhEl = document.getElementById('dashQuizHistory');
      if (!st.quizHistory.length) {
        qhEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem">No quizzes completed yet. Take a Science Quiz to record scores.</p>';
      } else {
        qhEl.innerHTML = st.quizHistory.slice(0, 8).map((q) => `
          <div class="control-group" style="flex-direction:row;justify-content:space-between;align-items:center">
            <div><strong>${q.subject} (${q.difficulty})</strong><br/><small style="color:var(--text-muted)">${new Date(q.date).toLocaleDateString()}</small></div>
            <span class="badge ${q.percentage >= 70 ? 'badge-green' : 'badge-amber'}">${q.score}/${q.total} (${q.percentage}%)</span>
          </div>
        `).join('');
      }

      document.querySelectorAll('[data-dash-launch]').forEach((b) => {
        b.addEventListener('click', () => launchExperimentById(b.getAttribute('data-dash-launch')));
      });
    }

    return { init, render };
  })();
})(window.VSL = window.VSL || {});
