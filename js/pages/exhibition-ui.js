/* VIRTUAL SCIENCE LAB 3D - School Exhibition Full-Screen Presentation Mode */
(function (VSL) {
  'use strict';

  const SLIDES = [
    {
      title: '1. Project Introduction — VIRTUAL SCIENCE LAB 3D',
      tag: 'Explore. Experiment. Discover.',
      body: 'Virtual Science Lab 3D is an interactive, browser-based 3D scientific learning platform built with free web technologies. It transforms any classroom laptop, tablet, or smartphone into a safe, futuristic Chemistry, Physics, Biology, Space, and Microscopy laboratory.',
      bullets: [
        'Accessible offline and online with zero paid licenses or subscriptions',
        'Interactive 3D apparatus, real-time simulations, and 120+ quiz challenges',
        'Automatic localStorage Student Dashboard for self-paced STEM learning'
      ],
      demoTarget: 'home',
      demoLabel: 'View 3D Homepage'
    },
    {
      title: '2. Project Objectives',
      tag: 'Why Virtual Laboratories Matter',
      body: 'Many school classrooms lack expensive microscopes, vacuum drop towers, optical benches, or safe chemical reagents. This project bridges that gap through interactive 3D experimentation.',
      bullets: [
        'Enable risk-free chemistry demonstrations without hazardous reagents',
        'Visualize invisible physics phenomena: electrons, magnetic flux, and light refraction',
        'Provide interactive 3D anatomical and celestial models for active discovery'
      ]
    },
    {
      title: '3. Chemistry Demonstrations',
      tag: 'Reactions, pH Scale, Salt Dissolution & 118 Elements',
      body: 'Students pour safe indicators, observe NaCl ionic crystal hydration in water, explore the 0–14 pH rainbow spectrum, rotate 3D VSEPR molecules, and inspect all 118 Periodic Table elements.',
      bullets: [
        'Safe Vinegar + Baking Soda indicator neutralization with CO₂ effervescence',
        'Animated Na⁺ & Cl⁻ ion separation and electrical conductivity telemetry',
        'Complete 118-element searchable Periodic Table'
      ],
      demoTarget: 'chemistry',
      demoLabel: 'Launch Live 3D Chemistry Lab'
    },
    {
      title: '4. Physics Demonstrations',
      tag: 'Electricity, Gravity, Motion, Optics, Magnetism & Machines',
      body: 'Six real-time interactive 3D simulations demonstrate fundamental laws of classical physics with live numerical readouts.',
      bullets: [
        'DC Electric Circuit with functional ON/OFF switch, Ohm’s Law & electron flow',
        'Planetary Gravity Simulator comparing Earth, Moon, Mars & Jupiter with air drag toggle',
        'Snell’s Law Laser Optics, Newton’s 3 Laws, 3D Magnetic Field & Simple Machines'
      ],
      demoTarget: 'physics',
      demoLabel: 'Launch Live 3D Physics Lab'
    },
    {
      title: '5. Biology Demonstrations',
      tag: '3D Human Anatomy, Cells & DNA Double Helix',
      body: 'Clickable 3D biological structures reveal organ functions, cellular organelles, and hereditary DNA base-pairing.',
      bullets: [
        'Interactive 3D Human Body with beating Heart, Brain, Lungs & Skeleton',
        '3D Plant Cell, Animal Cell, DNA Double Helix (A–T / C–G) & 3D Microscope',
        'Instant structure descriptions and educational facts on click'
      ],
      demoTarget: 'biology',
      demoLabel: 'Launch Live 3D Biology Lab'
    },
    {
      title: '6. Space Exploration',
      tag: 'Interactive 3D Solar System & Galaxies',
      body: 'Explore the Sun, all eight planets, Earth’s Moon, and background starfields with real orbital data and explicit visual scale notes.',
      bullets: [
        'Clickable celestial bodies showing diameter, distance, orbital period & facts',
        'Speed control, pause/resume, camera focus, and orbital rings',
        'Clear educational disclaimer explaining non-linear visual scale approximations'
      ],
      demoTarget: 'space',
      demoLabel: 'Launch Live 3D Space Lab'
    },
    {
      title: '7. Virtual Microscope',
      tag: '40× to 1000× Optical Cellular Observation',
      body: 'Examine prepared Plant Cell and Animal Cell specimens inside a simulated optical eyepiece with fine focus, brightness, and clickable organelle pins.',
      bullets: [
        'Switch between Plant Cell (cell wall, chloroplasts, vacuole) and Animal Cell',
        'Magnification presets (40×, 100×, 400×, 1000×) + smooth zoom and panning',
        'Toggleable educational labels for classroom demonstrations'
      ],
      demoTarget: 'microscope',
      demoLabel: 'Launch Virtual Microscope'
    },
    {
      title: '8. Educational Benefits',
      tag: 'Active Learning & Assessment',
      body: 'Combines hands-on experimentation with structured scientific reports, a 120-question multi-difficulty quiz engine, and achievement badges.',
      bullets: [
        'Print-friendly experiment reports with Objective, Steps, Observations & Results',
        '120 Quiz Questions across Physics, Chemistry, Biology & Astronomy (Easy/Medium/Hard)',
        'Searchable Scientific Glossary and Student Progress Dashboard'
      ],
      demoTarget: 'quiz',
      demoLabel: 'Try Science Quiz'
    },
    {
      title: '9. Technologies Used',
      tag: '100% Free & Open Web Standards',
      body: 'Engineered with clean, modular HTML5, CSS3, JavaScript, Web Audio API, LocalStorage, and Three.js with automatic Canvas2D WebGL fallback.',
      bullets: [
        'HTML5 & CSS3 Glassmorphism responsive across mobile, tablet, and desktop',
        'Three.js 3D WebGL engine with mobile pixel-ratio optimization & fallback renderer',
        'Synthesized Web Audio feedback & browser localStorage persistence (no backend needed)'
      ]
    },
    {
      title: '10. Project Conclusion',
      tag: 'Thank You for Visiting Virtual Science Lab 3D!',
      body: 'Virtual Science Lab 3D demonstrates how free web graphics and thoughtful educational design can make science engaging, safe, and accessible to every student.',
      bullets: [
        'Ready for classroom projection, science fair kiosks, and individual study',
        'Exit Exhibition Mode anytime to explore any laboratory live',
        'Tagline: Explore. Experiment. Discover.'
      ],
      demoTarget: 'dashboard',
      demoLabel: 'Open Student Dashboard'
    }
  ];

  let idx = 0;

  function init() {
    document.getElementById('exhPrevBtn').addEventListener('click', () => go(idx - 1));
    document.getElementById('exhNextBtn').addEventListener('click', () => go(idx + 1));
    document.getElementById('exhExitBtn').addEventListener('click', close);

    window.addEventListener('keydown', (e) => {
      const overlay = document.getElementById('exhibitionOverlay');
      if (!overlay || !overlay.classList.contains('active')) return;
      if (e.key === 'ArrowRight') go(idx + 1);
      else if (e.key === 'ArrowLeft') go(idx - 1);
      else if (e.key === 'Escape') close();
    });
  }

  function open(startSlide) {
    idx = typeof startSlide === 'number' ? startSlide : 0;
    const overlay = document.getElementById('exhibitionOverlay');
    overlay.classList.add('active');
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    renderSlide();
  }

  function close() {
    const overlay = document.getElementById('exhibitionOverlay');
    overlay.classList.remove('active');
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    VSL.Sound.play('click');
  }

  function go(nextIdx) {
    if (nextIdx < 0 || nextIdx >= SLIDES.length) return;
    idx = nextIdx;
    VSL.Sound.play('click');
    renderSlide();
  }

  function renderSlide() {
    const s = SLIDES[idx];
    document.getElementById('exhSlideCounter').textContent = `Slide ${idx + 1} / ${SLIDES.length}`;
    const body = document.getElementById('exhSlideBody');
    body.innerHTML = `
      <span class="badge" style="align-self:flex-start;margin-bottom:0.75rem">${s.tag}</span>
      <h2>${s.title}</h2>
      <p style="font-size:1.15rem;color:#cbd5e1;max-width:72ch;margin-bottom:1.25rem">${s.body}</p>
      <div class="glass-panel" style="padding:1.25rem;max-width:780px">
        <ul style="padding-left:1.35rem;display:flex;flex-direction:column;gap:0.6rem;font-size:1.02rem;color:#e2f1ff">
          ${s.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
      ${s.demoTarget ? `<div style="margin-top:1.35rem"><button class="btn btn-primary" id="exhLaunchDemoBtn">${s.demoLabel} →</button></div>` : ''}
    `;

    const demoBtn = document.getElementById('exhLaunchDemoBtn');
    if (demoBtn) {
      demoBtn.addEventListener('click', () => {
        close();
        VSL.UI.navigateTo(s.demoTarget);
      });
    }

    const dots = document.getElementById('exhSlideDots');
    dots.innerHTML = '';
    SLIDES.forEach((_, i) => {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'slide-dot' + (i === idx ? ' active' : '');
      d.title = `Slide ${i + 1}`;
      d.addEventListener('click', () => go(i));
      dots.appendChild(d);
    });

    document.getElementById('exhPrevBtn').disabled = idx === 0;
    document.getElementById('exhNextBtn').disabled = idx === SLIDES.length - 1;
  }

  VSL.ExhibitionUI = { init, open, close };

  /* ---------------- 2-MINUTE GUIDED DEMO TOUR ---------------- */
  const TOUR_STEPS = [
    {
      label: 'Welcome — 3D Lab Core',
      nav: 'home',
      note: 'Drag the glowing 3D lab core to orbit. This 2-minute tour highlights one live simulation from every lab.'
    },
    {
      label: 'Chemistry — Red Cabbage Indicator',
      nav: 'chemistry',
      action: () => {
        if (VSL.ChemistryUI) VSL.ChemistryUI.setTab('mixing');
        const sel = document.getElementById('chemMixPreset');
        if (sel) sel.value = 'red_cabbage';
      },
      note: 'Pour A (baking soda) to turn purple indicator blue-teal (pH 8.5), then Pour B (vinegar) to watch CO₂ fizz back to purple (pH 7.0).'
    },
    {
      label: 'Physics — DC Electric Circuit',
      nav: 'physics',
      action: () => {
        if (VSL.PhysicsUI) VSL.PhysicsUI.setTab('circuit');
      },
      note: 'Close the switch to see electrons flow and the bulb glow. Adjust voltage and resistance to test Ohm’s Law (I = V / R).'
    },
    {
      label: 'Biology — DNA Double Helix',
      nav: 'biology',
      action: () => {
        if (VSL.BiologyUI) VSL.BiologyUI.selectModel('dna');
      },
      note: 'Drag to rotate the 3D helix and click the backbone or base-pair rungs to inspect Adenine-Thymine and Cytosine-Guanine pairing.'
    },
    {
      label: 'Space — 3D Solar System',
      nav: 'space',
      note: 'Drag to orbit the Solar System and click any planet or the Sun to inspect its diameter, distance, and orbital period.'
    },
    {
      label: 'Microscope — Plant Cell Specimen',
      nav: 'microscope',
      note: 'Switch magnification (40×–1000×), fine focus, and click organelles like chloroplasts and the nucleus inside the eyepiece.'
    }
  ];

  let tourIdx = 0;
  let tourActive = false;

  function startTour() {
    tourIdx = 0;
    tourActive = true;
    const bar = document.getElementById('guidedTourBar');
    if (bar) bar.classList.add('active');
    showTourStep();
  }

  function exitTour() {
    tourActive = false;
    const bar = document.getElementById('guidedTourBar');
    if (bar) bar.classList.remove('active');
    VSL.Sound.play('click');
  }

  function stepTour(delta) {
    const next = tourIdx + delta;
    if (next < 0) return;
    if (next >= TOUR_STEPS.length) {
      exitTour();
      VSL.UI.showToast('Guided Demo complete! Explore any lab freely.', 'success');
      return;
    }
    tourIdx = next;
    VSL.Sound.play('click');
    showTourStep();
  }

  function showTourStep() {
    const s = TOUR_STEPS[tourIdx];
    VSL.UI.navigateTo(s.nav);
    if (typeof s.action === 'function') s.action();

    const stepEl = document.getElementById('tourStepLabel');
    const titleEl = document.getElementById('tourStepTitle');
    const textEl = document.getElementById('tourStepText');
    const prevBtn = document.getElementById('tourPrevBtn');
    const nextBtn = document.getElementById('tourNextBtn');

    if (stepEl) stepEl.textContent = `Step ${tourIdx + 1} / ${TOUR_STEPS.length} • ~2 min tour`;
    if (titleEl) titleEl.textContent = s.label;
    if (textEl) textEl.textContent = s.note;
    if (prevBtn) prevBtn.disabled = tourIdx === 0;
    if (nextBtn) nextBtn.textContent = tourIdx === TOUR_STEPS.length - 1 ? 'Finish ✓' : 'Next →';
  }

  function initGuidedDemo() {
    ['guidedDemoBtn', 'guidedDemoBtnMobile', 'guidedDemoFooterBtn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => {
        const drawer = document.getElementById('mobileDrawer');
        if (drawer) drawer.classList.remove('open');
        const ham = document.getElementById('hamburgerBtn');
        if (ham) ham.setAttribute('aria-expanded', 'false');
        startTour();
      });
    });

    const prev = document.getElementById('tourPrevBtn');
    const next = document.getElementById('tourNextBtn');
    const exit = document.getElementById('tourExitBtn');
    if (prev) prev.addEventListener('click', () => stepTour(-1));
    if (next) next.addEventListener('click', () => stepTour(1));
    if (exit) exit.addEventListener('click', exitTour);

    window.addEventListener('keydown', (e) => {
      if (!tourActive) return;
      if (e.key === 'ArrowRight') stepTour(1);
      else if (e.key === 'ArrowLeft') stepTour(-1);
      else if (e.key === 'Escape') exitTour();
    });
  }

  const origInit = init;
  VSL.ExhibitionUI = {
    init: () => {
      origInit();
      initGuidedDemo();
    },
    open,
    close,
    startTour,
    exitTour
  };
})(window.VSL = window.VSL || {});
