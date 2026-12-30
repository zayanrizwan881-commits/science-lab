/* VIRTUAL SCIENCE LAB 3D - Application Bootstrap */
(function (VSL) {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    try {
      VSL.HomeUI && VSL.HomeUI.init();
      VSL.ChemistryUI && VSL.ChemistryUI.init();
      VSL.PhysicsUI && VSL.PhysicsUI.init();
      VSL.BiologyUI && VSL.BiologyUI.init();
      VSL.SpaceUI && VSL.SpaceUI.init();
      VSL.MicroscopeUI && VSL.MicroscopeUI.init();
      VSL.ExperimentsUI && VSL.ExperimentsUI.init();
      VSL.QuizUI && VSL.QuizUI.init();
      VSL.DashboardUI && VSL.DashboardUI.init();
      VSL.ExhibitionUI && VSL.ExhibitionUI.init();
      VSL.UI && VSL.UI.init();
    } catch (err) {
      console.error('Initialization error:', err);
      if (VSL.UI) VSL.UI.showToast('Initialized with partial fallback due to browser restriction.', 'warn');
    } finally {
      if (VSL.UI) VSL.UI.runLoadingSequence();
    }
  });
})(window.VSL = window.VSL || {});
