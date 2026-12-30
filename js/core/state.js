/* VIRTUAL SCIENCE LAB 3D - State & LocalStorage Persistence */
(function (VSL) {
  'use strict';

  const STORAGE_KEY = 'vsl3d_state_v1';

  const DEFAULT_STATE = {
    theme: 'dark',
    soundEnabled: true,
    completedExperiments: [],
    favoriteExperiments: [],
    recentExperiments: [],
    quizHistory: [],
    feedbackList: [],
    inspectedObjects: []
  };

  let state = loadState();
  const listeners = [];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return Object.assign(cloneDefault(), parsed);
    } catch (err) {
      console.warn('LocalStorage read failed, using memory state:', err);
      return cloneDefault();
    }
  }

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('LocalStorage save failed:', err);
    }
    listeners.forEach((fn) => {
      try { fn(state); } catch (e) { console.error(e); }
    });
  }

  function subscribe(fn) {
    listeners.push(fn);
    return () => {
      const idx = listeners.indexOf(fn);
      if (idx >= 0) listeners.splice(idx, 1);
    };
  }

  function getState() {
    return state;
  }

  function setTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    saveState();
  }

  function toggleTheme() {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
    return state.theme;
  }

  function setSoundEnabled(enabled) {
    state.soundEnabled = Boolean(enabled);
    saveState();
  }

  function toggleSound() {
    setSoundEnabled(!state.soundEnabled);
    return state.soundEnabled;
  }

  function markExperimentCompleted(expId) {
    if (!expId) return;
    if (!state.completedExperiments.includes(expId)) {
      state.completedExperiments.push(expId);
      VSL.Sound && VSL.Sound.play('badge');
    }
    recordRecentExperiment(expId);
    saveState();
  }

  function toggleFavoriteExperiment(expId) {
    if (!expId) return false;
    const idx = state.favoriteExperiments.indexOf(expId);
    let added = false;
    if (idx >= 0) {
      state.favoriteExperiments.splice(idx, 1);
    } else {
      state.favoriteExperiments.push(expId);
      added = true;
    }
    saveState();
    return added;
  }

  function recordRecentExperiment(expId) {
    if (!expId) return;
    state.recentExperiments = state.recentExperiments.filter((item) => item.id !== expId);
    state.recentExperiments.unshift({ id: expId, timestamp: Date.now() });
    if (state.recentExperiments.length > 10) {
      state.recentExperiments = state.recentExperiments.slice(0, 10);
    }
    saveState();
  }

  function recordInspectedObject(objKey) {
    if (!objKey) return;
    if (!state.inspectedObjects.includes(objKey)) {
      state.inspectedObjects.push(objKey);
      saveState();
    }
  }

  function addQuizResult(entry) {
    state.quizHistory.unshift(Object.assign({ date: new Date().toISOString() }, entry));
    if (state.quizHistory.length > 30) {
      state.quizHistory = state.quizHistory.slice(0, 30);
    }
    saveState();
  }

  function addFeedback(feedback) {
    state.feedbackList.unshift(Object.assign({ date: new Date().toISOString() }, feedback));
    if (state.feedbackList.length > 20) {
      state.feedbackList = state.feedbackList.slice(0, 20);
    }
    saveState();
  }

  function getBadges() {
    const completedCount = state.completedExperiments.length;
    const quizCount = state.quizHistory.length;
    const bestQuiz = state.quizHistory.reduce((max, q) => Math.max(max, q.percentage || 0), 0);
    const exps = VSL.EXPERIMENTS || [];
    const completedCats = new Set(
      state.completedExperiments
        .map((id) => (exps.find((e) => e.id === id) || {}).category)
        .filter(Boolean)
    );

    return [
      {
        id: 'first_step',
        title: 'First Discovery',
        icon: '🔬',
        desc: 'Complete your first virtual experiment',
        unlocked: completedCount >= 1
      },
      {
        id: 'lab_enthusiast',
        title: 'Lab Explorer',
        icon: '⚗️',
        desc: 'Complete 5 virtual experiments',
        unlocked: completedCount >= 5
      },
      {
        id: 'polymath',
        title: 'Science Polymath',
        icon: '🌐',
        desc: 'Complete experiments in all 4 science fields',
        unlocked: completedCats.size >= 4
      },
      {
        id: 'quiz_starter',
        title: 'Quiz Challenger',
        icon: '🧠',
        desc: 'Finish your first science quiz',
        unlocked: quizCount >= 1
      },
      {
        id: 'quiz_ace',
        title: 'Honor Scholar',
        icon: '🏆',
        desc: 'Score 80% or higher on any science quiz',
        unlocked: bestQuiz >= 80
      },
      {
        id: 'specimen_scout',
        title: '3D Inspector',
        icon: '🧬',
        desc: 'Inspect 5 or more 3D structures or planets',
        unlocked: state.inspectedObjects.length >= 5
      }
    ];
  }

  function resetDashboardProgress() {
    state.completedExperiments = [];
    state.favoriteExperiments = [];
    state.recentExperiments = [];
    state.quizHistory = [];
    state.inspectedObjects = [];
    saveState();
  }

  function clearAllData() {
    const theme = state.theme;
    const sound = state.soundEnabled;
    state = cloneDefault();
    state.theme = theme;
    state.soundEnabled = sound;
    saveState();
  }

  VSL.State = {
    getState,
    subscribe,
    setTheme,
    toggleTheme,
    setSoundEnabled,
    toggleSound,
    markExperimentCompleted,
    toggleFavoriteExperiment,
    recordRecentExperiment,
    recordInspectedObject,
    addQuizResult,
    addFeedback,
    getBadges,
    resetDashboardProgress,
    clearAllData
  };
})(window.VSL = window.VSL || {});
