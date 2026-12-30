/* VIRTUAL SCIENCE LAB 3D - 3D Interactive Physics Lab (6 Full Simulations) */
(function (VSL) {
  'use strict';

  function init(container) {
    const vp = VSL.ThreeEngine.createViewport('physics', container, {
      yaw: 0.2,
      pitch: 0.28,
      distance: 9.2,
      minDistance: 4.5,
      maxDistance: 16,
      autoRotate: false
    });
    if (!vp) return null;

    const sim = {
      mode: 'circuit', // 'circuit' | 'gravity' | 'newton' | 'optics' | 'magnet' | 'machines'
      // Circuit
      switchOn: false,
      voltage: 6,
      resistance: 4,
      // Gravity
      gravity: 9.81,
      planetName: 'Earth',
      dropHeight: 4.0,
      airDrag: false,
      falling: false,
      fallTime: 0,
      yHeavy: 2.0,
      yLight: 2.0,
      vHeavy: 0,
      vLight: 0,
      // Newton
      newtonLaw: 2,
      forceN: 20,
      massKg: 4,
      newtonActive: false,
      cartPos: -2.8,
      cartPos2: 0.3,
      cartVel: 0,
      cartVel2: 0,
      // Optics
      incidenceDeg: 35,
      refractIndex: 1.52,
      mediumName: 'Glass',
      // Magnet
      magnetFlipped: false,
      compassAngleDeg: 35,
      // Machines
      machineType: 'lever',
      fulcrumRatio: 0.3,
      loadMass: 40
    };

    const groups = {};
    let bulbMat = null;
    let switchBlade = null;
    const electrons = [];
    let heavySphere, lightSphere;
    let cart1, cart2;
    let incidentRay, reflectedRay, refractedRay;
    let magnetN, magnetS, compassNeedle, compassPivot;
    let leverBeam, fulcrumMesh, effortBox, loadBox;

    if (vp.hasWebGL) {
      const THREE = window.THREE;
      const scene = vp.scene;

      // Shared base floor
      const floor = new THREE.GridHelper(14, 16, 0x00f0ff, 0x1e293b);
      floor.position.y = -2.2;
      scene.add(floor);

      // 1. ELECTRIC CIRCUIT GROUP
      groups.circuit = new THREE.Group();
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 0.25, 4.4),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.5 })
      );
      board.position.y = -1.6;
      groups.circuit.add(board);

      // Battery
      const battBody = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.85, 0.75),
        new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.4, roughness: 0.3 })
      );
      battBody.position.set(-2.3, -1.05, 0);
      const battCap = new THREE.Mesh(
        new THREE.BoxGeometry(1.12, 0.2, 0.77),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b })
      );
      battCap.position.set(-2.3, -0.58, 0);
      groups.circuit.add(battBody, battCap);

      // Bulb
      const bulbSocket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.4, 0.4, 20),
        new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8 })
      );
      bulbSocket.position.set(2.2, -1.28, 0);
      bulbMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 0, transparent: true, opacity: 0.9 });
      const bulbGlass = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 24), bulbMat);
      bulbGlass.position.set(2.2, -0.68, 0);
      groups.circuit.add(bulbSocket, bulbGlass);

      // Switch
      const swBase = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.16, 0.5),
        new THREE.MeshStandardMaterial({ color: 0x334155 })
      );
      swBase.position.set(0, -1.4, 1.3);
      switchBlade = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.08, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x00f0ff, metalness: 0.7 })
      );
      switchBlade.position.set(0, -1.12, 1.3);
      switchBlade.rotation.z = 0.48;
      groups.circuit.add(swBase, switchBlade);

      // Copper wire frame
      const wireMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.75, roughness: 0.25 });
      const wireLoop = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.055, 10, 48), wireMat);
      wireLoop.rotation.x = Math.PI / 2;
      wireLoop.scale.set(1.15, 0.65, 1);
      wireLoop.position.y = -1.35;
      groups.circuit.add(wireLoop);

      // Animated electrons along loop
      for (let i = 0; i < 16; i++) {
        const el = new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0x00f0ff })
        );
        el.userData.phase = (i / 16) * Math.PI * 2;
        groups.circuit.add(el);
        electrons.push(el);
      }
      scene.add(groups.circuit);

      // 2. GRAVITY SIMULATOR GROUP
      groups.gravity = new THREE.Group();
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 4.8, 0.22),
        new THREE.MeshStandardMaterial({ color: 0x334155 })
      );
      tower.position.set(0, 0.2, -0.8);
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, 0.2, 2.2),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
      );
      pad.position.set(0, -2.1, 0);
      heavySphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.36, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.8, roughness: 0.2 })
      );
      lightSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.7 })
      );
      heavySphere.position.set(-0.95, 2.0, 0);
      lightSphere.position.set(0.95, 2.0, 0);
      groups.gravity.add(tower, pad, heavySphere, lightSphere);
      groups.gravity.visible = false;
      scene.add(groups.gravity);

      // 3. NEWTON'S LAWS GROUP
      groups.newton = new THREE.Group();
      const track = new THREE.Mesh(
        new THREE.BoxGeometry(7.8, 0.2, 1.8),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5 })
      );
      track.position.y = -1.6;
      cart1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.55, 0.75),
        new THREE.MeshStandardMaterial({ color: 0x00f0ff, emissive: 0x0369a1, emissiveIntensity: 0.3 })
      );
      cart2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.55, 0.75),
        new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x6b21a8, emissiveIntensity: 0.3 })
      );
      cart1.position.set(-2.5, -1.2, 0);
      cart2.position.set(0.5, -1.2, 0);
      groups.newton.add(track, cart1, cart2);
      groups.newton.visible = false;
      scene.add(groups.newton);

      // 4. OPTICS REFLECTION & REFRACTION GROUP
      groups.optics = new THREE.Group();
      const glassBlock = new THREE.Mesh(
        new THREE.BoxGeometry(5.5, 1.8, 2.2),
        new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32, roughness: 0.08 })
      );
      glassBlock.position.set(0, -1.1, 0);
      const normalLine = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, 4.2, 8),
        new THREE.MeshBasicMaterial({ color: 0x94a3b8 })
      );
      incidentRay = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.2, 8), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
      reflectedRay = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.2, 8), new THREE.MeshBasicMaterial({ color: 0xfb7185 }));
      refractedRay = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.6, 8), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
      groups.optics.add(glassBlock, normalLine, incidentRay, reflectedRay, refractedRay);
      groups.optics.visible = false;
      scene.add(groups.optics);

      // 5. MAGNETIC FIELD GROUP
      groups.magnet = new THREE.Group();
      magnetN = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.65, 0.8), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
      magnetS = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.65, 0.8), new THREE.MeshStandardMaterial({ color: 0x3b82f6 }));
      magnetN.position.x = -0.9;
      magnetS.position.x = 0.9;
      groups.magnet.add(magnetN, magnetS);

      for (let i = 0; i < 4; i++) {
        const r = 1.4 + i * 0.48;
        const loopTop = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.02, 8, 48, Math.PI),
          new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.55 })
        );
        loopTop.position.y = 0.1;
        const loopBot = loopTop.clone();
        loopBot.rotation.z = Math.PI;
        loopBot.position.y = -0.1;
        groups.magnet.add(loopTop, loopBot);
      }

      compassPivot = new THREE.Group();
      const compBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.45, 0.12, 24),
        new THREE.MeshStandardMaterial({ color: 0x1e293b })
      );
      compassNeedle = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.72, 12),
        new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.4 })
      );
      compassNeedle.rotation.z = -Math.PI / 2;
      compassNeedle.position.y = 0.12;
      compassPivot.add(compBase, compassNeedle);
      compassPivot.position.set(0, -1.45, 1.4);
      groups.magnet.add(compassPivot);
      groups.magnet.visible = false;
      scene.add(groups.magnet);

      // 6. SIMPLE MACHINES GROUP
      groups.machines = new THREE.Group();
      fulcrumMesh = new THREE.Mesh(
        new THREE.ConeGeometry(0.45, 0.9, 4),
        new THREE.MeshStandardMaterial({ color: 0xa855f7 })
      );
      fulcrumMesh.rotation.y = Math.PI / 4;
      fulcrumMesh.position.set(-0.6, -1.55, 0);
      leverBeam = new THREE.Mesh(
        new THREE.BoxGeometry(5.6, 0.16, 0.55),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.5 })
      );
      leverBeam.position.set(0, -1.0, 0);
      loadBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.75, 0.75),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b })
      );
      effortBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.5, 0.5),
        new THREE.MeshStandardMaterial({ color: 0x10b981 })
      );
      groups.machines.add(fulcrumMesh, leverBeam, loadBox, effortBox);
      groups.machines.visible = false;
      scene.add(groups.machines);

      vp.onUpdate = (dt, t) => {
        updateSimulationStep(dt, t);
      };
    } else {
      vp.onFallbackRender = (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        updateSimulationStep(0.016, t);
        const cx = w / 2;
        const cy = h / 2;
        ctx.strokeStyle = '#00f0ff';
        ctx.fillStyle = '#e2f1ff';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'center';
        if (sim.mode === 'circuit') {
          ctx.strokeStyle = '#d97706';
          ctx.lineWidth = 4;
          ctx.strokeRect(cx - 120, cy - 65, 240, 130);
          ctx.fillStyle = sim.switchOn ? '#facc15' : '#475569';
          ctx.beginPath();
          ctx.arc(cx + 120, cy, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#3b82f6';
          ctx.fillRect(cx - 145, cy - 25, 50, 50);
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(sim.switchOn ? 'Circuit CLOSED - Bulb ON' : 'Circuit OPEN - Bulb OFF', cx, cy + 100);
        } else if (sim.mode === 'gravity') {
          const mapY = (yVal) => cy + 85 - (yVal + 1.65) * 45;
          ctx.fillStyle = '#3b82f6';
          ctx.beginPath();
          ctx.arc(cx - 50, mapY(sim.yHeavy), 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.arc(cx + 50, mapY(sim.yLight), 15, 0, Math.PI * 2);
          ctx.fill();
        } else if (sim.mode === 'optics') {
          ctx.fillStyle = 'rgba(56,189,248,0.22)';
          ctx.fillRect(cx - 140, cy, 280, 95);
          const rad = (sim.incidenceDeg * Math.PI) / 180;
          const sinR = Math.min(0.99, Math.sin(rad) / sim.refractIndex);
          const rad2 = Math.asin(sinR);
          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx - Math.sin(rad) * 120, cy - Math.cos(rad) * 120);
          ctx.lineTo(cx, cy);
          ctx.lineTo(cx + Math.sin(rad) * 120, cy - Math.cos(rad) * 120);
          ctx.stroke();
          ctx.strokeStyle = '#22d3ee';
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.sin(rad2) * 110, cy + Math.cos(rad2) * 110);
          ctx.stroke();
        } else {
          ctx.fillText(`2D Physics Simulation: ${sim.mode.toUpperCase()}`, cx, cy);
        }
      };
    }

    function updateSimulationStep(dt, t) {
      if (sim.mode === 'circuit') {
        const current = sim.switchOn ? sim.voltage / Math.max(1, sim.resistance) : 0;
        if (bulbMat) bulbMat.emissiveIntensity = sim.switchOn ? Math.min(2.6, current * 0.45) : 0;
        if (switchBlade) switchBlade.rotation.z = sim.switchOn ? 0 : 0.5;
        electrons.forEach((el) => {
          el.visible = sim.switchOn;
          if (sim.switchOn) {
            el.userData.phase += dt * current * 0.75;
            el.position.set(
              Math.cos(el.userData.phase) * 2.47,
              -1.35,
              Math.sin(el.userData.phase) * 1.4
            );
          }
        });
      } else if (sim.mode === 'gravity') {
        if (sim.falling) {
          sim.fallTime += dt;
          sim.vHeavy += sim.gravity * dt;
          const dragFactor = sim.airDrag ? Math.max(0.25, 1 - sim.vLight * 0.08) : 1;
          sim.vLight += sim.gravity * dragFactor * dt;
          sim.yHeavy -= sim.vHeavy * dt * 0.45;
          sim.yLight -= sim.vLight * dt * 0.45;
          if (sim.yHeavy <= -1.65) { sim.yHeavy = -1.65; sim.vHeavy = 0; }
          if (sim.yLight <= -1.72) { sim.yLight = -1.72; sim.vLight = 0; }
          if (sim.yHeavy <= -1.65 && sim.yLight <= -1.72) sim.falling = false;
        }
        if (heavySphere && lightSphere) {
          heavySphere.position.y = sim.yHeavy;
          lightSphere.position.y = sim.yLight;
        }
      } else if (sim.mode === 'newton') {
        if (sim.newtonActive) {
          if (sim.newtonLaw === 1) {
            sim.cartPos += sim.cartVel * dt;
            if (sim.cartPos > 3.1) sim.cartPos = -3.1;
          } else if (sim.newtonLaw === 2) {
            const acc = sim.forceN / Math.max(1, sim.massKg);
            sim.cartVel += acc * dt * 0.25;
            sim.cartPos += sim.cartVel * dt;
            if (sim.cartPos > 3.1) { sim.cartPos = 3.1; sim.newtonActive = false; }
          } else {
            sim.cartPos += sim.cartVel * dt;
            sim.cartPos2 += sim.cartVel2 * dt;
            if (sim.cartPos < -3.2 || sim.cartPos2 > 3.2) sim.newtonActive = false;
          }
        }
        if (cart1 && cart2) {
          cart1.position.x = sim.cartPos;
          cart2.visible = sim.newtonLaw === 3;
          cart2.position.x = sim.cartPos2;
        }
      } else if (sim.mode === 'optics' && incidentRay) {
        const rad = (sim.incidenceDeg * Math.PI) / 180;
        const sinR = Math.min(0.99, Math.sin(rad) / sim.refractIndex);
        const rad2 = Math.asin(sinR);
        incidentRay.position.set(-Math.sin(rad) * 1.5, Math.cos(rad) * 1.5 - 0.2, 0);
        incidentRay.rotation.z = -rad;
        reflectedRay.position.set(Math.sin(rad) * 1.5, Math.cos(rad) * 1.5 - 0.2, 0);
        reflectedRay.rotation.z = rad;
        refractedRay.position.set(Math.sin(rad2) * 1.2, -Math.cos(rad2) * 1.2 - 0.2, 0);
        refractedRay.rotation.z = -rad2;
      } else if (sim.mode === 'magnet' && magnetN && compassPivot) {
        magnetN.material.color.setHex(sim.magnetFlipped ? 0x3b82f6 : 0xef4444);
        magnetS.material.color.setHex(sim.magnetFlipped ? 0xef4444 : 0x3b82f6);
        const rad = (sim.compassAngleDeg * Math.PI) / 180;
        compassPivot.position.set(Math.cos(rad) * 2.2, -1.45, Math.sin(rad) * 1.8);
        compassNeedle.rotation.y = (sim.magnetFlipped ? Math.PI : 0) - rad * 0.65;
      } else if (sim.mode === 'machines' && leverBeam) {
        const fulcrumX = -2.2 + sim.fulcrumRatio * 4.4;
        fulcrumMesh.position.x = fulcrumX;
        loadBox.position.set(-2.3, -0.55 + Math.sin(t * 1.5) * 0.18, 0);
        effortBox.position.set(2.3, -0.7 - Math.sin(t * 1.5) * 0.18, 0);
        leverBeam.rotation.z = Math.sin(t * 1.5) * 0.08;
      }
    }

    function setMode(mode) {
      sim.mode = mode;
      Object.keys(groups).forEach((k) => {
        groups[k].visible = k === mode;
      });
    }

    function triggerDrop() {
      sim.yHeavy = -1.65 + (sim.dropHeight / 10) * 3.65;
      sim.yLight = -1.65 + (sim.dropHeight / 10) * 3.65;
      sim.vHeavy = 0;
      sim.vLight = 0;
      sim.fallTime = 0;
      sim.falling = true;
    }

    function launchNewton() {
      sim.newtonActive = true;
      if (sim.newtonLaw === 1) {
        sim.cartPos = -2.8;
        sim.cartVel = 2.2;
      } else if (sim.newtonLaw === 2) {
        sim.cartPos = -2.8;
        sim.cartVel = 0;
      } else {
        sim.cartPos = -0.55;
        sim.cartPos2 = 0.55;
        sim.cartVel = -1.8;
        sim.cartVel2 = 1.8 * (4 / Math.max(1, sim.massKg));
      }
    }

    function reset() {
      sim.switchOn = false;
      sim.falling = false;
      sim.fallTime = 0;
      sim.yHeavy = 2.0;
      sim.yLight = 2.0;
      sim.newtonActive = false;
      sim.cartPos = -2.5;
      sim.cartPos2 = 0.5;
      sim.cartVel = 0;
      sim.magnetFlipped = false;
      if (bulbMat) bulbMat.emissiveIntensity = 0;
    }

    return { vp, sim, setMode, triggerDrop, launchNewton, reset };
  }

  VSL.PhysicsScene = { init };
})(window.VSL = window.VSL || {});
