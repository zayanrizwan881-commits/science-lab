/* VIRTUAL SCIENCE LAB 3D - Interactive Lab View Controllers */
(function (VSL) {
  'use strict';

  function renderExperimentGuide(containerId, expId, onReset) {
    const el = document.getElementById(containerId);
    const exp = (VSL.EXPERIMENTS || []).find((e) => e.id === expId);
    if (!el || !exp) return;

    const st = VSL.State.getState();
    const isDone = st.completedExperiments.includes(exp.id);
    const isFav = st.favoriteExperiments.includes(exp.id);

    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;flex-wrap:wrap">
        <div>
          <span class="badge">${exp.category} • ${exp.difficulty}</span>
          <h3 style="margin-top:0.35rem;font-size:1.02rem">${exp.title}</h3>
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap">
          <button class="btn btn-sm ${isDone ? 'btn-primary' : 'btn-ghost'}" id="${containerId}-complete">${isDone ? '✓ Completed' : 'Mark Complete'}</button>
          <button class="btn btn-sm btn-ghost" id="${containerId}-fav">${isFav ? '★ Favorited' : '☆ Favorite'}</button>
          <button class="btn btn-sm btn-ghost" id="${containerId}-print">🖨 Print Report</button>
          <button class="btn btn-sm btn-secondary" id="${containerId}-reset">↺ Reset</button>
        </div>
      </div>
      <h4>Objective</h4>
      <p style="color:var(--text-secondary)">${exp.objective}</p>
      <h4>Required Virtual Materials</h4>
      <ul>${exp.materials.map((m) => `<li>${m}</li>`).join('')}</ul>
      <h4>Steps</h4>
      <ol>${exp.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
      <h4>Observations & Results</h4>
      <p style="color:var(--text-secondary)"><strong>Observations:</strong> ${exp.observations}</p>
      <p style="color:var(--text-secondary);margin-top:0.25rem"><strong>Results:</strong> ${exp.results}</p>
      <h4>Scientific Explanation</h4>
      <p style="color:var(--text-secondary)">${exp.explanation}</p>
    `;

    document.getElementById(containerId + '-complete').addEventListener('click', () => {
      VSL.State.markExperimentCompleted(exp.id);
      VSL.UI.showToast(`Experiment completed: ${exp.title}`, 'success');
      renderExperimentGuide(containerId, expId, onReset);
    });
    document.getElementById(containerId + '-fav').addEventListener('click', () => {
      const added = VSL.State.toggleFavoriteExperiment(exp.id);
      VSL.Sound.play('click');
      VSL.UI.showToast(added ? 'Added to favorites!' : 'Removed from favorites');
      renderExperimentGuide(containerId, expId, onReset);
    });
    document.getElementById(containerId + '-print').addEventListener('click', () => {
      VSL.UI.printExperimentReport(exp.id);
    });
    document.getElementById(containerId + '-reset').addEventListener('click', () => {
      VSL.Sound.play('click');
      if (typeof onReset === 'function') onReset();
      VSL.UI.showToast('Simulation reset to initial state');
    });
  }

  /* ---------------- CHEMISTRY LAB UI ---------------- */
  VSL.ChemistryUI = (function () {
    let sceneCtrl = null;
    let activeExpId = 'chem-acid-base-indicator';

    function init() {
      const canvasWrap = document.getElementById('chemViewport');
      sceneCtrl = VSL.ChemistryScene.init(canvasWrap);
      if (!sceneCtrl) return;

      // Subtab switching
      document.querySelectorAll('[data-chem-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const mode = btn.getAttribute('data-chem-tab');
          VSL.Sound.play('click');
          setTab(mode);
        });
      });

      // Mixing controls
      document.getElementById('chemMixPreset').addEventListener('change', (e) => {
        sceneCtrl.sim.preset = e.target.value;
        sceneCtrl.reset();
        activeExpId = e.target.value === 'precipitate' ? 'chem-copper-carbonate' : 'chem-acid-base-indicator';
        updateMixButtonLabels();
        renderGuide();
        updateChemTelemetry();
      });

      document.getElementById('chemPourABtn').addEventListener('click', () => {
        sceneCtrl.sim.pouredA = true;
        VSL.Sound.play('pour');
        VSL.State.recordRecentExperiment(activeExpId);
        updateChemTelemetry();
      });

      document.getElementById('chemPourBBtn').addEventListener('click', () => {
        sceneCtrl.sim.pouredB = true;
        VSL.Sound.play('pour');
        VSL.State.recordRecentExperiment(activeExpId);
        updateChemTelemetry();
      });

      document.getElementById('chemMixResetBtn').addEventListener('click', () => {
        sceneCtrl.reset();
        VSL.Sound.play('click');
        updateChemTelemetry();
      });

      // Dissolution controls
      document.getElementById('chemAddSaltBtn').addEventListener('click', () => {
        sceneCtrl.sim.saltGrams = Math.min(30, sceneCtrl.sim.saltGrams + 5);
        sceneCtrl.sim.dissolvedFraction = Math.max(0.05, sceneCtrl.sim.dissolvedFraction * 0.65);
        VSL.Sound.play('pour');
        VSL.State.recordRecentExperiment('chem-salt-dissolution');
        updateChemTelemetry();
      });
      document.getElementById('chemClearSaltBtn').addEventListener('click', () => {
        sceneCtrl.sim.saltGrams = 0;
        sceneCtrl.sim.dissolvedFraction = 0;
        VSL.Sound.play('click');
        updateChemTelemetry();
      });
      document.getElementById('chemStirRange').addEventListener('input', (e) => {
        sceneCtrl.sim.stirSpeed = Number(e.target.value);
        updateChemTelemetry();
      });
      document.getElementById('chemTempRange').addEventListener('input', (e) => {
        sceneCtrl.sim.waterTemp = Number(e.target.value);
        updateChemTelemetry();
      });

      // pH controls
      document.getElementById('chemPhRange').addEventListener('input', (e) => {
        sceneCtrl.sim.phValue = Number(e.target.value);
        VSL.State.recordRecentExperiment('chem-ph-rainbow');
        updateChemTelemetry();
      });
      document.querySelectorAll('[data-ph-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sceneCtrl.sim.phValue = Number(btn.getAttribute('data-ph-preset'));
          document.getElementById('chemPhRange').value = sceneCtrl.sim.phValue;
          VSL.Sound.play('click');
          VSL.State.recordRecentExperiment('chem-ph-rainbow');
          updateChemTelemetry();
        });
      });

      // Molecule selector
      document.querySelectorAll('[data-molecule]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-molecule');
          sceneCtrl.sim.moleculeKey = key;
          sceneCtrl.rebuildMoleculeMesh();
          VSL.Sound.play('click');
          VSL.State.recordRecentExperiment('chem-molecule-geometry');
          document.querySelectorAll('[data-molecule]').forEach((b) => b.classList.toggle('active', b === btn));
          updateMoleculeInfo();
        });
      });

      // Viewport HUD controls
      document.getElementById('chemZoomIn').addEventListener('click', () => sceneCtrl.vp.zoomBy(-1.1));
      document.getElementById('chemZoomOut').addEventListener('click', () => sceneCtrl.vp.zoomBy(1.1));
      document.getElementById('chemResetCam').addEventListener('click', () => sceneCtrl.vp.resetCamera());
      document.getElementById('chemFullscreen').addEventListener('click', () => {
        VSL.UI.toggleFullscreen(document.getElementById('chemViewportCard'));
      });

      // Periodic Table (All 118 elements)
      initPeriodicTable();
      setInterval(updateChemTelemetry, 350);
      setTab('mixing');
    }

    function setTab(mode) {
      sceneCtrl.setMode(mode);
      document.querySelectorAll('[data-chem-tab]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-chem-tab') === mode);
      });
      ['mixing', 'dissolution', 'ph', 'molecules'].forEach((m) => {
        const panel = document.getElementById('chemPanel-' + m);
        if (panel) panel.style.display = m === mode ? 'flex' : 'none';
      });
      activeExpId = mode === 'dissolution'
        ? 'chem-salt-dissolution'
        : mode === 'ph'
          ? 'chem-ph-rainbow'
          : mode === 'molecules'
            ? 'chem-molecule-geometry'
            : (sceneCtrl.sim.preset === 'precipitate' ? 'chem-copper-carbonate' : 'chem-acid-base-indicator');
      if (mode === 'molecules') updateMoleculeInfo();
      updateMixButtonLabels();
      updateChemTelemetry();
      renderGuide();
    }

    function updateMixButtonLabels() {
      const btnA = document.getElementById('chemPourABtn');
      const btnB = document.getElementById('chemPourBBtn');
      if (!btnA || !btnB || !sceneCtrl) return;
      if (sceneCtrl.sim.preset === 'precipitate') {
        btnA.textContent = 'Pour A: Copper(II) Sulfate';
        btnB.textContent = 'Pour B: Baking Soda Solution';
      } else {
        btnA.textContent = 'Pour A: Baking Soda + Indicator';
        btnB.textContent = 'Pour B: Vinegar (Acid)';
      }
    }

    function updateMoleculeInfo() {
      const box = document.getElementById('chemMoleculeInfo');
      const data = sceneCtrl.sim.moleculesData || VSL.ModelLoader.FALLBACK_MODELS.molecules;
      const mol = data[sceneCtrl.sim.moleculeKey];
      if (!box || !mol) return;
      box.innerHTML = `
        <strong>${mol.name}</strong> <span class="badge">${mol.geometry}</span>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-top:0.35rem">${mol.description}</p>
      `;
    }

    function updateChemTelemetry() {
      if (!sceneCtrl) return;
      const s = sceneCtrl.sim;
      if (s.mode === 'mixing') {
        const both = s.pouredA && s.pouredB;
        let status = 'Ready';
        let ph = '7.0';
        let temp = '23.0 °C';
        let safety = 'Simulation (Household reagents)';
        if (s.preset === 'precipitate') {
          safety = 'Simulation only — real CuSO₄ is harmful';
          if (both) { status = 'Turquoise Precipitate Forming'; ph = '7.6'; temp = '23.6 °C'; }
          else if (s.pouredA) { status = 'Copper(II) Sulfate (Blue)'; ph = '5.2'; temp = '23.0 °C'; }
          else if (s.pouredB) { status = 'Sodium Bicarbonate Solution'; ph = '8.5'; temp = '23.0 °C'; }
          else { status = 'Awaiting reagents'; ph = '7.0'; temp = '23.0 °C'; }
        } else {
          if (both) { status = 'Neutralized → Purple + CO₂ Fizz'; ph = '7.0'; temp = '21.8 °C'; }
          else if (s.pouredA) { status = 'Alkaline Blue-Teal (Baking Soda)'; ph = '8.5'; temp = '23.0 °C'; }
          else if (s.pouredB) { status = 'Acidic Pinkish-Red (Vinegar)'; ph = '3.0'; temp = '23.0 °C'; }
          else { status = 'Neutral Purple Indicator Ready'; ph = '7.0'; temp = '23.0 °C'; }
        }
        document.getElementById('chemMixStatus').textContent = status;
        document.getElementById('chemMixPh').textContent = ph;
        document.getElementById('chemMixTemp').textContent = temp;
        const safetyEl = document.getElementById('chemMixSafety');
        if (safetyEl) safetyEl.textContent = safety;
      } else if (s.mode === 'dissolution') {
        const pct = Math.round(s.dissolvedFraction * 100);
        const cond = Math.round(s.saltGrams * s.dissolvedFraction * 185);
        document.getElementById('chemSaltMassVal').textContent = s.saltGrams + ' g';
        document.getElementById('chemDissolvedPct').textContent = pct + '%';
        document.getElementById('chemConductivity').textContent = cond + ' µS/cm';
        document.getElementById('chemStirVal').textContent = s.stirSpeed.toFixed(1) + '×';
        document.getElementById('chemTempVal').textContent = s.waterTemp + ' °C';
      } else if (s.mode === 'ph') {
        const ph = s.phValue;
        const marker = document.getElementById('chemPhMarker');
        if (marker) marker.style.left = ((ph / 14) * 100) + '%';
        const nature = ph < 6.5 ? 'Acidic (Excess H⁺)' : ph > 7.5 ? 'Basic / Alkaline (Excess OH⁻)' : 'Neutral (H⁺ = OH⁻)';
        document.getElementById('chemPhReadout').textContent = `${ph.toFixed(1)} — ${nature}`;
      }
    }

    function renderGuide() {
      renderExperimentGuide('chemExpGuide', activeExpId, () => {
        sceneCtrl.reset();
        updateChemTelemetry();
      });
    }

    function initPeriodicTable() {
      const grid = document.getElementById('periodicGrid');
      const search = document.getElementById('ptSearchInput');
      const catSel = document.getElementById('ptCategorySelect');
      if (!grid) return;

      Object.keys(VSL.ELEMENT_CATEGORIES).forEach((k) => {
        const opt = document.createElement('option');
        opt.value = k;
        opt.textContent = VSL.ELEMENT_CATEGORIES[k];
        catSel.appendChild(opt);
      });

      function renderCells() {
        const q = (search.value || '').trim().toLowerCase();
        const cat = catSel.value;
        grid.innerHTML = '';
        VSL.ELEMENTS.forEach((el) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `pt-cell cat-${el.category}`;
          btn.style.gridRow = el.row;
          btn.style.gridColumn = el.col;
          const matchesQ = !q || el.name.toLowerCase().includes(q) || el.symbol.toLowerCase() === q || String(el.number) === q;
          const matchesCat = cat === 'all' || el.category === cat;
          if (!matchesQ || !matchesCat) btn.classList.add('dimmed');
          btn.innerHTML = `<span class="pt-num">${el.number}</span><span class="pt-sym">${el.symbol}</span><span class="pt-name">${el.name}</span>`;
          btn.addEventListener('click', () => openElementModal(el));
          grid.appendChild(btn);
        });
      }

      search.addEventListener('input', renderCells);
      catSel.addEventListener('change', renderCells);
      renderCells();
    }

    function openElementModal(el) {
      VSL.Sound.play('click');
      VSL.State.recordInspectedObject('element:' + el.symbol);
      VSL.UI.openModal(
        `Element #${el.number}: ${el.name} (${el.symbol})`,
        `<div class="telemetry-grid" style="margin-bottom:0.9rem">
          <div class="telemetry-box"><small>Atomic Number</small><strong>${el.number}</strong></div>
          <div class="telemetry-box"><small>Atomic Mass</small><strong>${el.mass} u</strong></div>
          <div class="telemetry-box"><small>Category</small><strong>${el.categoryLabel}</strong></div>
          <div class="telemetry-box"><small>Standard Phase</small><strong>${el.phase}</strong></div>
        </div>
        <p style="color:var(--text-secondary)">${el.summary}</p>`
      );
    }

    return { init, setTab };
  })();

  /* ---------------- PHYSICS LAB UI ---------------- */
  VSL.PhysicsUI = (function () {
    let sceneCtrl = null;
    let activeExpId = 'phys-electric-circuit';

    const MODE_TO_EXP = {
      circuit: 'phys-electric-circuit',
      gravity: 'phys-gravity-drop',
      newton: 'phys-newtons-laws',
      optics: 'phys-optics-refraction',
      magnet: 'phys-magnetic-field',
      machines: 'phys-simple-machines'
    };

    function init() {
      const wrap = document.getElementById('physViewport');
      sceneCtrl = VSL.PhysicsScene.init(wrap);
      if (!sceneCtrl) return;

      document.querySelectorAll('[data-phys-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          VSL.Sound.play('click');
          setTab(btn.getAttribute('data-phys-tab'));
        });
      });

      // Circuit controls
      document.getElementById('physSwitchBtn').addEventListener('click', () => {
        sceneCtrl.sim.switchOn = !sceneCtrl.sim.switchOn;
        VSL.Sound.play(sceneCtrl.sim.switchOn ? 'spark' : 'click');
        VSL.State.recordRecentExperiment('phys-electric-circuit');
        updateReadouts();
      });
      document.getElementById('physVoltRange').addEventListener('input', (e) => {
        sceneCtrl.sim.voltage = Number(e.target.value);
        updateReadouts();
      });
      document.getElementById('physResRange').addEventListener('input', (e) => {
        sceneCtrl.sim.resistance = Number(e.target.value);
        updateReadouts();
      });

      // Gravity controls
      document.getElementById('physPlanetSelect').addEventListener('change', (e) => {
        const val = Number(e.target.value);
        sceneCtrl.sim.gravity = val;
        sceneCtrl.sim.planetName = e.target.options[e.target.selectedIndex].text.split(' ')[0];
        updateReadouts();
      });
      document.getElementById('physHeightRange').addEventListener('input', (e) => {
        sceneCtrl.sim.dropHeight = Number(e.target.value);
        updateReadouts();
      });
      document.getElementById('physAirDragCheck').addEventListener('change', (e) => {
        sceneCtrl.sim.airDrag = e.target.checked;
      });
      document.getElementById('physDropBtn').addEventListener('click', () => {
        sceneCtrl.triggerDrop();
        VSL.Sound.play('click');
        VSL.State.recordRecentExperiment('phys-gravity-drop');
      });

      // Newton controls
      document.getElementById('physNewtonLawSelect').addEventListener('change', (e) => {
        sceneCtrl.sim.newtonLaw = Number(e.target.value);
        sceneCtrl.sim.newtonActive = false;
        sceneCtrl.sim.cartPos = -2.5;
        updateReadouts();
      });
      document.getElementById('physForceRange').addEventListener('input', (e) => {
        sceneCtrl.sim.forceN = Number(e.target.value);
        updateReadouts();
      });
      document.getElementById('physMassRange').addEventListener('input', (e) => {
        sceneCtrl.sim.massKg = Number(e.target.value);
        updateReadouts();
      });
      document.getElementById('physLaunchNewtonBtn').addEventListener('click', () => {
        sceneCtrl.launchNewton();
        VSL.Sound.play('spark');
        VSL.State.recordRecentExperiment('phys-newtons-laws');
      });

      // Optics controls
      document.getElementById('physIncidenceRange').addEventListener('input', (e) => {
        sceneCtrl.sim.incidenceDeg = Number(e.target.value);
        VSL.State.recordRecentExperiment('phys-optics-refraction');
        updateReadouts();
      });
      document.getElementById('physMediumSelect').addEventListener('change', (e) => {
        sceneCtrl.sim.refractIndex = Number(e.target.value);
        sceneCtrl.sim.mediumName = e.target.options[e.target.selectedIndex].text;
        updateReadouts();
      });

      // Magnet controls
      document.getElementById('physFlipMagnetBtn').addEventListener('click', () => {
        sceneCtrl.sim.magnetFlipped = !sceneCtrl.sim.magnetFlipped;
        VSL.Sound.play('click');
        VSL.State.recordRecentExperiment('phys-magnetic-field');
        updateReadouts();
      });
      document.getElementById('physCompassRange').addEventListener('input', (e) => {
        sceneCtrl.sim.compassAngleDeg = Number(e.target.value);
        updateReadouts();
      });

      // Simple Machines controls
      document.getElementById('physMachineSelect').addEventListener('change', (e) => {
        sceneCtrl.sim.machineType = e.target.value;
        updateReadouts();
      });
      document.getElementById('physFulcrumRange').addEventListener('input', (e) => {
        sceneCtrl.sim.fulcrumRatio = Number(e.target.value);
        VSL.State.recordRecentExperiment('phys-simple-machines');
        updateReadouts();
      });
      document.getElementById('physLoadRange').addEventListener('input', (e) => {
        sceneCtrl.sim.loadMass = Number(e.target.value);
        updateReadouts();
      });

      // Viewport HUD
      document.getElementById('physZoomIn').addEventListener('click', () => sceneCtrl.vp.zoomBy(-1.1));
      document.getElementById('physZoomOut').addEventListener('click', () => sceneCtrl.vp.zoomBy(1.1));
      document.getElementById('physResetCam').addEventListener('click', () => sceneCtrl.vp.resetCamera());
      document.getElementById('physFullscreen').addEventListener('click', () => {
        VSL.UI.toggleFullscreen(document.getElementById('physViewportCard'));
      });

      setInterval(updateReadouts, 220);
      setTab('circuit');
    }

    function setTab(mode) {
      sceneCtrl.setMode(mode);
      activeExpId = MODE_TO_EXP[mode] || 'phys-electric-circuit';
      document.querySelectorAll('[data-phys-tab]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-phys-tab') === mode);
      });
      Object.keys(MODE_TO_EXP).forEach((m) => {
        const panel = document.getElementById('physPanel-' + m);
        if (panel) panel.style.display = m === mode ? 'flex' : 'none';
      });
      updateReadouts();
      renderGuide();
    }

    function updateReadouts() {
      if (!sceneCtrl) return;
      const s = sceneCtrl.sim;
      if (s.mode === 'circuit') {
        const current = s.switchOn ? s.voltage / s.resistance : 0;
        const power = s.voltage * current;
        const swBtn = document.getElementById('physSwitchBtn');
        swBtn.textContent = s.switchOn ? '⚡ Switch: ON (Click to Open)' : '⭘ Switch: OFF (Click to Close)';
        swBtn.className = 'btn ' + (s.switchOn ? 'btn-primary' : 'btn-ghost');
        document.getElementById('physVoltVal').textContent = s.voltage + ' V';
        document.getElementById('physResVal').textContent = s.resistance + ' Ω';
        document.getElementById('physCurrReadout').textContent = current.toFixed(2) + ' A';
        document.getElementById('physPowerReadout').textContent = power.toFixed(1) + ' W';
      } else if (s.mode === 'gravity') {
        document.getElementById('physHeightVal').textContent = s.dropHeight.toFixed(1) + ' m';
        document.getElementById('physGravityVal').textContent = s.gravity + ' m/s²';
        document.getElementById('physFallTimeVal').textContent = s.fallTime.toFixed(2) + ' s';
        document.getElementById('physVelVal').textContent = `${s.vHeavy.toFixed(1)} / ${s.vLight.toFixed(1)} m/s`;
      } else if (s.mode === 'newton') {
        document.getElementById('physForceVal').textContent = s.forceN + ' N';
        document.getElementById('physMassVal').textContent = s.massKg + ' kg';
        const acc = s.newtonLaw === 1 ? 0 : (s.forceN / s.massKg);
        document.getElementById('physAccVal').textContent = acc.toFixed(2) + ' m/s²';
      } else if (s.mode === 'optics') {
        const rad = (s.incidenceDeg * Math.PI) / 180;
        const refrDeg = (Math.asin(Math.min(0.999, Math.sin(rad) / s.refractIndex)) * 180) / Math.PI;
        document.getElementById('physIncVal').textContent = s.incidenceDeg + '°';
        document.getElementById('physReflVal').textContent = s.incidenceDeg + '°';
        document.getElementById('physRefrVal').textContent = refrDeg.toFixed(1) + '°';
      } else if (s.mode === 'magnet') {
        document.getElementById('physMagPolVal').textContent = s.magnetFlipped ? 'S (Left) — N (Right)' : 'N (Left) — S (Right)';
        document.getElementById('physCompVal').textContent = s.compassAngleDeg + '°';
      } else if (s.mode === 'machines') {
        let ima = 1;
        if (s.machineType === 'lever') {
          const effortArm = 1 - s.fulcrumRatio;
          const loadArm = Math.max(0.12, s.fulcrumRatio);
          ima = effortArm / loadArm;
        } else if (s.machineType === 'pulley') {
          ima = Math.max(1, Math.round(s.fulcrumRatio * 5) + 1);
        } else {
          ima = 1 / Math.max(0.15, s.fulcrumRatio * 0.8);
        }
        const loadN = s.loadMass * 9.81;
        const effortN = loadN / Math.max(0.2, ima);
        document.getElementById('physLoadVal').textContent = `${s.loadMass} kg (${loadN.toFixed(0)} N)`;
        document.getElementById('physImaVal').textContent = ima.toFixed(2) + '×';
        document.getElementById('physEffortVal').textContent = effortN.toFixed(1) + ' N';
      }
    }

    function renderGuide() {
      renderExperimentGuide('physExpGuide', activeExpId, () => {
        sceneCtrl.reset();
        updateReadouts();
      });
    }

    return { init, setTab };
  })();

  /* ---------------- BIOLOGY LAB UI ---------------- */
  VSL.BiologyUI = (function () {
    let sceneCtrl = null;
    let activeExpId = 'bio-human-anatomy';

    function init() {
      const wrap = document.getElementById('bioViewport');
      sceneCtrl = VSL.BiologyScene.init(wrap, showPartInfo);
      if (!sceneCtrl) return;

      document.querySelectorAll('[data-bio-model]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const modelId = btn.getAttribute('data-bio-model');
          VSL.Sound.play('click');
          selectModel(modelId);
        });
      });

      document.getElementById('bioRotLeft').addEventListener('click', () => sceneCtrl.vp.rotateBy(-0.4, 0));
      document.getElementById('bioRotRight').addEventListener('click', () => sceneCtrl.vp.rotateBy(0.4, 0));
      document.getElementById('bioZoomIn').addEventListener('click', () => sceneCtrl.vp.zoomBy(-1.0));
      document.getElementById('bioZoomOut').addEventListener('click', () => sceneCtrl.vp.zoomBy(1.0));
      document.getElementById('bioAutoRot').addEventListener('click', (e) => {
        sceneCtrl.vp.autoRotate = !sceneCtrl.vp.autoRotate;
        e.currentTarget.textContent = sceneCtrl.vp.autoRotate ? '⏸ Auto-Rotate' : '▶ Auto-Rotate';
      });
      document.getElementById('bioResetCam').addEventListener('click', () => sceneCtrl.vp.resetCamera());
      document.getElementById('bioFullscreen').addEventListener('click', () => {
        VSL.UI.toggleFullscreen(document.getElementById('bioViewportCard'));
      });

      selectModel('human_body');
    }

    function selectModel(modelId) {
      sceneCtrl.buildModel(modelId);
      document.querySelectorAll('[data-bio-model]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-bio-model') === modelId);
      });
      const model = VSL.BIOLOGY_MODELS[modelId];
      if (model) {
        document.getElementById('bioModelSummary').textContent = model.summary;
        const chips = document.getElementById('bioPartChips');
        chips.innerHTML = '';
        const partKeys = Object.keys(model.parts);
        partKeys.forEach((pid) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'subtab-btn';
          b.textContent = model.parts[pid].name;
          b.addEventListener('click', () => sceneCtrl.selectPart(pid));
          chips.appendChild(b);
        });
        if (partKeys.length) showPartInfo(modelId, partKeys[0]);
      }
      activeExpId = modelId === 'dna' ? 'bio-dna-helix' : 'bio-human-anatomy';
      VSL.State.recordRecentExperiment(activeExpId);
      renderExperimentGuide('bioExpGuide', activeExpId, () => sceneCtrl.vp.resetCamera());
    }

    function showPartInfo(modelId, partId) {
      const model = VSL.BIOLOGY_MODELS[modelId];
      const part = model && model.parts[partId];
      const box = document.getElementById('bioPartInfo');
      if (!box || !part) return;
      box.innerHTML = `
        <span class="badge badge-purple">Selected Structure</span>
        <h3 style="margin:0.35rem 0">${part.name}</h3>
        <p style="font-size:0.88rem"><strong>Function:</strong> ${part.function}</p>
        <p style="font-size:0.86rem;color:var(--text-secondary);margin-top:0.3rem">${part.description}</p>
        <ul style="margin-top:0.45rem;padding-left:1.1rem;font-size:0.84rem;color:var(--text-secondary)">
          ${part.facts.map((f) => `<li>${f}</li>`).join('')}
        </ul>
      `;
    }

    return { init, selectModel };
  })();

  /* ---------------- SPACE LAB UI ---------------- */
  VSL.SpaceUI = (function () {
    let sceneCtrl = null;

    function init() {
      const wrap = document.getElementById('spaceViewport');
      sceneCtrl = VSL.SpaceScene.init(wrap, renderPlanetInfo);
      if (!sceneCtrl) return;

      const bar = document.getElementById('spacePlanetBar');
      VSL.SPACE_BODIES.forEach((b) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'subtab-btn';
        btn.setAttribute('data-planet-btn', b.id);
        btn.textContent = b.name.replace('The ', '');
        btn.addEventListener('click', () => {
          sceneCtrl.focusBody(b.id);
          VSL.State.recordRecentExperiment(b.id === 'moon' ? 'space-earth-moon' : 'space-solar-system');
        });
        bar.appendChild(btn);
      });

      document.getElementById('spaceSpeedRange').addEventListener('input', (e) => {
        sceneCtrl.sim.speed = Number(e.target.value);
        document.getElementById('spaceSpeedVal').textContent = sceneCtrl.sim.speed.toFixed(1) + '×';
      });

      document.getElementById('spacePauseBtn').addEventListener('click', (e) => {
        sceneCtrl.sim.paused = !sceneCtrl.sim.paused;
        VSL.Sound.play('click');
        e.currentTarget.textContent = sceneCtrl.sim.paused ? '▶ Resume Orbits' : '⏸ Pause Orbits';
      });

      document.getElementById('spaceZoomIn').addEventListener('click', () => sceneCtrl.vp.zoomBy(-3.2));
      document.getElementById('spaceZoomOut').addEventListener('click', () => sceneCtrl.vp.zoomBy(3.2));
      document.getElementById('spaceResetCam').addEventListener('click', () => {
        sceneCtrl.vp.resetCamera();
        VSL.Sound.play('click');
      });
      document.getElementById('spaceFullscreen').addEventListener('click', () => {
        VSL.UI.toggleFullscreen(document.getElementById('spaceViewportCard'));
      });

      renderPlanetInfo(VSL.SPACE_BODIES.find((b) => b.id === 'earth'));
      renderExperimentGuide('spaceExpGuide', 'space-solar-system', () => {
        sceneCtrl.sim.paused = false;
        sceneCtrl.sim.speed = 1.0;
        document.getElementById('spaceSpeedRange').value = 1;
        document.getElementById('spaceSpeedVal').textContent = '1.0×';
        sceneCtrl.vp.resetCamera();
      });
    }

    function renderPlanetInfo(body) {
      if (!body) return;
      document.querySelectorAll('[data-planet-btn]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-planet-btn') === body.id);
      });
      const box = document.getElementById('spacePlanetInfo');
      box.innerHTML = `
        <span class="badge">${body.type}</span>
        <h3 style="margin:0.35rem 0">${body.name}</h3>
        <div class="telemetry-grid" style="margin:0.6rem 0">
          <div class="telemetry-box"><small>Diameter</small><strong>${body.diameter}</strong></div>
          <div class="telemetry-box"><small>Distance from Sun</small><strong>${body.distanceFromSun}</strong></div>
          <div class="telemetry-box"><small>Orbital Period</small><strong>${body.orbitalPeriod}</strong></div>
          <div class="telemetry-box"><small>Moons / System</small><strong>${body.moons}</strong></div>
        </div>
        <ul style="padding-left:1.1rem;font-size:0.85rem;color:var(--text-secondary)">
          ${body.facts.map((f) => `<li>${f}</li>`).join('')}
        </ul>
      `;
    }

    return { init };
  })();

  /* ---------------- VIRTUAL MICROSCOPE UI ---------------- */
  VSL.MicroscopeUI = (function () {
    let mic = null;

    function init() {
      const canvas = document.getElementById('microscopeCanvas');
      mic = VSL.MicroscopeScene.createMicroscope(canvas, showOrganelleInfo);
      if (!mic) return;

      document.querySelectorAll('[data-mic-sample]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sid = btn.getAttribute('data-mic-sample');
          mic.state.sampleId = sid;
          mic.state.selectedOrganelleId = null;
          VSL.Sound.play('click');
          VSL.State.recordRecentExperiment('bio-cell-microscope');
          document.querySelectorAll('[data-mic-sample]').forEach((b) => b.classList.toggle('active', b === btn));
          mic.draw();
          renderOrganelleChips();
        });
      });

      document.querySelectorAll('[data-mic-mag]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mic.state.magnification = Number(btn.getAttribute('data-mic-mag'));
          VSL.Sound.play('click');
          document.querySelectorAll('[data-mic-mag]').forEach((b) => b.classList.toggle('active', b === btn));
          document.getElementById('micMagReadout').textContent = mic.state.magnification + '×';
          mic.draw();
        });
      });

      document.getElementById('micZoomRange').addEventListener('input', (e) => {
        mic.state.zoom = Number(e.target.value);
        mic.draw();
      });
      document.getElementById('micZoomInBtn').addEventListener('click', () => {
        mic.state.zoom = Math.min(2.6, mic.state.zoom + 0.25);
        document.getElementById('micZoomRange').value = mic.state.zoom;
        mic.draw();
      });
      document.getElementById('micZoomOutBtn').addEventListener('click', () => {
        mic.state.zoom = Math.max(0.6, mic.state.zoom - 0.25);
        document.getElementById('micZoomRange').value = mic.state.zoom;
        mic.draw();
      });
      document.getElementById('micFocusRange').addEventListener('input', (e) => {
        mic.state.focus = Number(e.target.value);
        mic.draw();
      });
      document.getElementById('micLightRange').addEventListener('input', (e) => {
        mic.state.brightness = Number(e.target.value);
        mic.draw();
      });
      document.getElementById('micLabelsCheck').addEventListener('change', (e) => {
        mic.state.showLabels = e.target.checked;
        mic.draw();
      });
      document.getElementById('micResetBtn').addEventListener('click', () => {
        mic.resetView();
        document.getElementById('micZoomRange').value = 1;
        document.getElementById('micFocusRange').value = 100;
        document.getElementById('micLightRange').value = 85;
        VSL.Sound.play('click');
      });

      renderOrganelleChips();
      renderExperimentGuide('micExpGuide', 'bio-cell-microscope', () => mic.resetView());
    }

    function renderOrganelleChips() {
      const sample = VSL.MICROSCOPE_SAMPLES[mic.state.sampleId];
      const chips = document.getElementById('micOrganelleChips');
      if (!sample || !chips) return;
      document.getElementById('micSampleTitle').textContent = sample.title;
      chips.innerHTML = '';
      sample.organelles.forEach((org) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'subtab-btn';
        b.textContent = org.name;
        b.addEventListener('click', () => {
          mic.state.selectedOrganelleId = org.id;
          mic.draw();
          showOrganelleInfo(org);
        });
        chips.appendChild(b);
      });
      showOrganelleInfo(sample.organelles[0]);
    }

    function showOrganelleInfo(org) {
      const box = document.getElementById('micOrganelleInfo');
      if (!box || !org) return;
      box.innerHTML = `
        <span class="badge badge-green">Cell Structure</span>
        <h3 style="margin:0.3rem 0">${org.name}</h3>
        <p style="font-size:0.88rem;color:var(--text-secondary)">${org.role}</p>
      `;
    }

    function render() {
      if (mic) mic.draw();
    }

    return { init, render };
  })();
})(window.VSL = window.VSL || {});
