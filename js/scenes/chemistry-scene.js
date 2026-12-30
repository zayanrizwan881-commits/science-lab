/* VIRTUAL SCIENCE LAB 3D - 3D Interactive Chemistry Lab Scene */
(function (VSL) {
  'use strict';

  function phToHex(ph) {
    const stops = [
      [0, '#ef4444'], [2, '#f97316'], [4, '#eab308'], [6, '#84cc16'],
      [7, '#22c55e'], [8, '#14b8a6'], [10, '#3b82f6'], [12, '#6366f1'], [14, '#9333ea']
    ];
    for (let i = 0; i < stops.length - 1; i++) {
      if (ph >= stops[i][0] && ph <= stops[i + 1][0]) {
        return stops[i][1];
      }
    }
    return '#22c55e';
  }

  function init(container) {
    const vp = VSL.ThreeEngine.createViewport('chemistry', container, {
      yaw: 0.25,
      pitch: 0.28,
      distance: 8.5,
      minDistance: 4.5,
      maxDistance: 16,
      autoRotate: false
    });
    if (!vp) return null;

    const sim = {
      mode: 'mixing', // 'mixing' | 'dissolution' | 'ph' | 'molecules'
      preset: 'red_cabbage',
      pouredA: false,
      pouredB: false,
      reactionProgress: 0,
      phValue: 7.0,
      saltGrams: 0,
      stirSpeed: 1,
      waterTemp: 25,
      dissolvedFraction: 0,
      moleculeKey: 'H2O',
      moleculesData: null
    };

    let liquidMat = null;
    let liquidMesh = null;
    let beakerGroup = null;
    let saltCrystalGroup = null;
    let ionGroup = null;
    let bubbleGroup = null;
    let moleculeGroup = null;
    let benchGroup = null;
    const ions = [];
    const bubbles = [];

    VSL.ModelLoader.loadMolecules().then((data) => {
      sim.moleculesData = data;
      if (vp.hasWebGL && sim.mode === 'molecules') rebuildMoleculeMesh();
    });

    if (vp.hasWebGL) {
      const THREE = window.THREE;
      const scene = vp.scene;

      benchGroup = new THREE.Group();
      // Laboratory table
      const table = new THREE.Mesh(
        new THREE.BoxGeometry(9.5, 0.35, 5.2),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.55, roughness: 0.35 })
      );
      table.position.y = -1.65;
      benchGroup.add(table);

      const tableGlow = new THREE.Mesh(
        new THREE.BoxGeometry(9.55, 0.05, 5.25),
        new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.45 })
      );
      tableGlow.position.y = -1.48;
      benchGroup.add(tableGlow);

      // Rack of 4 colorful test tubes on left
      const tubeRack = new THREE.Group();
      const rackBase = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 0.14, 0.7),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.3 })
      );
      rackBase.position.y = -1.4;
      tubeRack.add(rackBase);

      const tubeColors = [0xf43f5e, 0xf59e0b, 0x22c55e, 0x3b82f6];
      tubeColors.forEach((col, i) => {
        const x = -0.75 + i * 0.5;
        const glass = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 1.35, 18, 1, true),
          new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.32, side: THREE.DoubleSide })
        );
        glass.position.set(x, -0.68, 0);
        const liq = new THREE.Mesh(
          new THREE.CylinderGeometry(0.115, 0.115, 0.8, 18),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.28, transparent: true, opacity: 0.85 })
        );
        liq.position.set(x, -0.92, 0);
        tubeRack.add(glass, liq);
      });
      tubeRack.position.set(-2.5, 0, -0.6);
      benchGroup.add(tubeRack);

      // Side reagent beaker
      const sideBeakerGlass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.45, 1.25, 24, 1, true),
        new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
      );
      sideBeakerGlass.position.set(2.6, -0.84, -0.3);
      const sideBeakerLiq = new THREE.Mesh(
        new THREE.CylinderGeometry(0.44, 0.42, 0.75, 24),
        new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7e22ce, emissiveIntensity: 0.28, transparent: true, opacity: 0.8 })
      );
      sideBeakerLiq.position.set(2.6, -1.05, -0.3);
      benchGroup.add(sideBeakerGlass, sideBeakerLiq);

      // Main central reaction beaker
      beakerGroup = new THREE.Group();
      const mainGlass = new THREE.Mesh(
        new THREE.CylinderGeometry(1.05, 0.96, 2.2, 32, 1, true),
        new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.25, roughness: 0.1, side: THREE.DoubleSide })
      );
      const mainBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.98, 0.98, 0.08, 32),
        new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.42 })
      );
      mainBase.position.y = -1.08;
      liquidMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.22,
        transparent: true,
        opacity: 0.78
      });
      liquidMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.88, 1.35, 32), liquidMat);
      liquidMesh.position.y = -0.38;

      beakerGroup.add(mainGlass, mainBase, liquidMesh);
      beakerGroup.position.set(0.15, -0.38, 0.35);

      // Salt crystal cluster inside beaker
      saltCrystalGroup = new THREE.Group();
      for (let i = 0; i < 14; i++) {
        const cube = new THREE.Mesh(
          new THREE.BoxGeometry(0.13, 0.13, 0.13),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
        );
        cube.position.set((Math.random() - 0.5) * 0.7, -0.95 + Math.random() * 0.14, (Math.random() - 0.5) * 0.7);
        cube.rotation.set(Math.random(), Math.random(), 0);
        saltCrystalGroup.add(cube);
      }
      saltCrystalGroup.visible = false;
      beakerGroup.add(saltCrystalGroup);

      // Dissolved Na+ / Cl- ions
      ionGroup = new THREE.Group();
      for (let i = 0; i < 26; i++) {
        const isNa = i % 2 === 0;
        const ion = new THREE.Mesh(
          new THREE.SphereGeometry(isNa ? 0.055 : 0.07, 12, 12),
          new THREE.MeshBasicMaterial({ color: isNa ? 0xc084fc : 0x4ade80 })
        );
        ion.userData = {
          angle: Math.random() * Math.PI * 2,
          radius: 0.2 + Math.random() * 0.58,
          y: -0.9 + Math.random() * 1.15,
          speed: (0.8 + Math.random() * 1.2) * (isNa ? 1 : -1)
        };
        ionGroup.add(ion);
        ions.push(ion);
      }
      ionGroup.visible = false;
      beakerGroup.add(ionGroup);

      // Rising bubbles / precipitate particles
      bubbleGroup = new THREE.Group();
      for (let i = 0; i < 24; i++) {
        const b = new THREE.Mesh(
          new THREE.SphereGeometry(0.045, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 })
        );
        b.userData = {
          x: (Math.random() - 0.5) * 1.2,
          z: (Math.random() - 0.5) * 1.2,
          y: -0.9 + Math.random() * 1.2,
          vy: 0.6 + Math.random() * 0.7
        };
        bubbleGroup.add(b);
        bubbles.push(b);
      }
      bubbleGroup.visible = false;
      beakerGroup.add(bubbleGroup);

      benchGroup.add(beakerGroup);
      scene.add(benchGroup);

      // Molecule viewer group
      moleculeGroup = new THREE.Group();
      moleculeGroup.visible = false;
      scene.add(moleculeGroup);

      vp.onUpdate = (dt, t) => {
        if (sim.mode === 'molecules') {
          moleculeGroup.rotation.y += dt * 0.55;
        } else if (sim.mode === 'dissolution') {
          const targetDis = sim.saltGrams > 0 ? Math.min(1, sim.dissolvedFraction + dt * 0.14 * sim.stirSpeed * (sim.waterTemp / 25)) : 0;
          sim.dissolvedFraction = targetDis;
          saltCrystalGroup.visible = sim.saltGrams > 0 && targetDis < 0.96;
          const scale = Math.max(0.15, (sim.saltGrams / 30) * (1 - targetDis * 0.9));
          saltCrystalGroup.scale.set(scale, scale, scale);
          ionGroup.visible = sim.saltGrams > 0 && targetDis > 0.05;
          ions.forEach((ion) => {
            ion.userData.angle += dt * ion.userData.speed * sim.stirSpeed;
            const r = ion.userData.radius;
            ion.position.set(
              Math.cos(ion.userData.angle) * r,
              ion.userData.y + Math.sin(t * 2 + r) * 0.05,
              Math.sin(ion.userData.angle) * r
            );
          });
        } else if (sim.mode === 'mixing') {
          if (sim.pouredA && sim.pouredB && sim.reactionProgress < 1) {
            sim.reactionProgress = Math.min(1, sim.reactionProgress + dt * 0.6);
          }
          const activeReaction = sim.pouredA && sim.pouredB;
          bubbleGroup.visible = activeReaction;
          if (activeReaction) {
            bubbles.forEach((b) => {
              if (sim.preset === 'precipitate') {
                b.material.color.setHex(0x38bdf8);
                b.userData.y -= dt * 0.25;
                if (b.userData.y < -0.96) b.userData.y = 0.2;
              } else {
                b.material.color.setHex(0xe0f2fe);
                b.userData.y += dt * b.userData.vy;
                if (b.userData.y > 0.25) b.userData.y = -0.95;
              }
              b.position.set(b.userData.x, b.userData.y, b.userData.z);
            });
          }
        }
        updateLiquidAppearance();
      };
    } else {
      vp.onFallbackRender = (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h / 2 + 20;
        if (sim.mode === 'molecules' && sim.moleculesData && sim.moleculesData[sim.moleculeKey]) {
          const mol = sim.moleculesData[sim.moleculeKey];
          mol.bonds.forEach(([a, b]) => {
            const p1 = mol.atoms[a].pos;
            const p2 = mol.atoms[b].pos;
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx + p1[0] * 70 * Math.cos(t * 0.6), cy - p1[1] * 70);
            ctx.lineTo(cx + p2[0] * 70 * Math.cos(t * 0.6), cy - p2[1] * 70);
            ctx.stroke();
          });
          mol.atoms.forEach((at) => {
            ctx.fillStyle = at.color;
            ctx.beginPath();
            ctx.arc(cx + at.pos[0] * 70 * Math.cos(t * 0.6), cy - at.pos[1] * 70, at.radius * 42, 0, Math.PI * 2);
            ctx.fill();
          });
        } else {
          // 2D Beaker fallback
          const col = getCurrentLiquidHex();
          ctx.fillStyle = col;
          ctx.fillRect(cx - 80, cy - 40, 160, 120);
          ctx.strokeStyle = '#bae6fd';
          ctx.lineWidth = 4;
          ctx.strokeRect(cx - 84, cy - 100, 168, 184);
          if (sim.mode === 'dissolution' && sim.saltGrams > 0) {
            sim.dissolvedFraction = Math.min(1, sim.dissolvedFraction + 0.015 * sim.stirSpeed);
            for (let i = 0; i < 16; i++) {
              ctx.fillStyle = i % 2 === 0 ? '#c084fc' : '#4ade80';
              ctx.beginPath();
              ctx.arc(cx - 55 + ((i * 29 + t * 40) % 110), cy - 25 + ((i * 17) % 85), 5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      };
    }

    function getCurrentLiquidHex() {
      if (sim.mode === 'ph') return phToHex(sim.phValue);
      if (sim.mode === 'dissolution') return '#38bdf8';
      if (sim.preset === 'precipitate') {
        if (sim.pouredA && sim.pouredB) return '#06b6d4';
        if (sim.pouredA) return '#2563eb';
        if (sim.pouredB) return '#e2e8f0';
        return '#cbd5e1';
      }
      // Red cabbage (anthocyanin) indicator:
      // Neutral (pH 7.0) = purple, Baking soda (pH ~8.5) = blue-teal, Vinegar (pH ~3.0) = pinkish-red
      if (sim.pouredA && sim.pouredB) return '#7c3aed';
      if (sim.pouredA) return '#0891b2';
      if (sim.pouredB) return '#e11d48';
      return '#7c3aed';
    }

    function updateLiquidAppearance() {
      if (!liquidMat || !liquidMesh) return;
      const hex = getCurrentLiquidHex();
      liquidMat.color.set(hex);
      liquidMat.emissive.set(hex);
      let level = 0.72;
      if (sim.mode === 'mixing') {
        level = 0.25 + (sim.pouredA ? 0.35 : 0) + (sim.pouredB ? 0.35 : 0);
      }
      liquidMesh.scale.y = level;
      liquidMesh.position.y = -1.05 + (1.35 * level) / 2;
    }

    function rebuildMoleculeMesh() {
      if (!vp.hasWebGL || !moleculeGroup || !sim.moleculesData) return;
      const THREE = window.THREE;
      while (moleculeGroup.children.length) {
        moleculeGroup.remove(moleculeGroup.children[0]);
      }
      const mol = sim.moleculesData[sim.moleculeKey];
      if (!mol) return;

      mol.atoms.forEach((at) => {
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(at.radius, 24, 24),
          new THREE.MeshStandardMaterial({ color: at.color, roughness: 0.25, metalness: 0.15 })
        );
        mesh.position.set(at.pos[0] * 1.45, at.pos[1] * 1.45, at.pos[2] * 1.45);
        moleculeGroup.add(mesh);
      });

      mol.bonds.forEach(([idxA, idxB, order]) => {
        const a = mol.atoms[idxA].pos;
        const b = mol.atoms[idxB].pos;
        const vA = new THREE.Vector3(a[0] * 1.45, a[1] * 1.45, a[2] * 1.45);
        const vB = new THREE.Vector3(b[0] * 1.45, b[1] * 1.45, b[2] * 1.45);
        const dist = vA.distanceTo(vB);
        const mid = vA.clone().add(vB).multiplyScalar(0.5);
        const offsets = order === 2 ? [-0.09, 0.09] : [0];
        offsets.forEach((off) => {
          const cyl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.07, 0.07, dist, 12),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.4, roughness: 0.3 })
          );
          cyl.position.copy(mid);
          cyl.position.z += off;
          cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vB.clone().sub(vA).normalize());
          moleculeGroup.add(cyl);
        });
      });
    }

    function setMode(mode) {
      sim.mode = mode;
      if (benchGroup && moleculeGroup) {
        const isMol = mode === 'molecules';
        benchGroup.visible = !isMol;
        moleculeGroup.visible = isMol;
        if (isMol) rebuildMoleculeMesh();
      }
      if (saltCrystalGroup) saltCrystalGroup.visible = mode === 'dissolution' && sim.saltGrams > 0;
      if (ionGroup) ionGroup.visible = mode === 'dissolution' && sim.saltGrams > 0;
      if (bubbleGroup) bubbleGroup.visible = mode === 'mixing' && sim.pouredA && sim.pouredB;
    }

    function reset() {
      sim.pouredA = false;
      sim.pouredB = false;
      sim.reactionProgress = 0;
      sim.saltGrams = 0;
      sim.dissolvedFraction = 0;
      sim.phValue = 7.0;
      sim.stirSpeed = 1;
      sim.waterTemp = 25;
      updateLiquidAppearance();
    }

    return {
      vp,
      sim,
      setMode,
      rebuildMoleculeMesh,
      reset
    };
  }

  VSL.ChemistryScene = { init, phToHex };
})(window.VSL = window.VSL || {});
