/* VIRTUAL SCIENCE LAB 3D - Homepage Futuristic 3D Laboratory Showcase */
(function (VSL) {
  'use strict';

  function init(container) {
    const vp = VSL.ThreeEngine.createViewport('home', container, {
      yaw: 0.4,
      pitch: 0.25,
      distance: 8.5,
      minDistance: 4.5,
      maxDistance: 15,
      autoRotate: true
    });
    if (!vp) return null;

    if (vp.hasWebGL) {
      const THREE = window.THREE;
      const scene = vp.scene;

      // Neon laboratory grid floor
      const grid = new THREE.GridHelper(16, 20, 0x00f0ff, 0x1e3a8a);
      grid.position.y = -2.2;
      scene.add(grid);

      // Sleek lab pedestal
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(2.4, 2.8, 0.35, 36),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.25 })
      );
      ped.position.y = -2.0;
      scene.add(ped);

      const ringGlow = new THREE.Mesh(
        new THREE.TorusGeometry(2.45, 0.04, 12, 64),
        new THREE.MeshBasicMaterial({ color: 0x00f0ff })
      );
      ringGlow.rotation.x = Math.PI / 2;
      ringGlow.position.y = -1.82;
      scene.add(ringGlow);

      // Central holographic atom
      const atomGroup = new THREE.Group();
      const nucleus = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0x00f0ff, emissive: 0x0284c7, emissiveIntensity: 0.85, roughness: 0.2 })
      );
      atomGroup.add(nucleus);

      const orbits = [];
      const orbitColors = [0x00f0ff, 0x3b82f6, 0xa855f7];
      for (let i = 0; i < 3; i++) {
        const grp = new THREE.Group();
        const torus = new THREE.Mesh(
          new THREE.TorusGeometry(1.45, 0.028, 12, 72),
          new THREE.MeshBasicMaterial({ color: orbitColors[i], transparent: true, opacity: 0.75 })
        );
        grp.add(torus);
        const electron = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 16, 16),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        grp.add(electron);
        grp.rotation.x = i * 0.95 + 0.4;
        grp.rotation.y = i * 1.1;
        atomGroup.add(grp);
        orbits.push({ grp, electron, speed: 1.5 + i * 0.45 });
      }
      atomGroup.position.y = 0.25;
      scene.add(atomGroup);

      // Glowing laboratory flasks on pedestal
      function createFlask(x, z, liquidColor) {
        const fGrp = new THREE.Group();
        const body = new THREE.Mesh(
          new THREE.ConeGeometry(0.55, 1.15, 24, 1, true),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.32, roughness: 0.1, side: THREE.DoubleSide })
        );
        const liq = new THREE.Mesh(
          new THREE.ConeGeometry(0.44, 0.65, 24),
          new THREE.MeshStandardMaterial({ color: liquidColor, emissive: liquidColor, emissiveIntensity: 0.35, transparent: true, opacity: 0.85 })
        );
        liq.position.y = -0.24;
        const neck = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.18, 0.45, 18, 1, true),
          new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
        );
        neck.position.y = 0.72;
        fGrp.add(body, liq, neck);
        fGrp.position.set(x, -1.25, z);
        scene.add(fGrp);
        return fGrp;
      }

      const flaskL = createFlask(-1.65, 0.7, 0x00f0ff);
      const flaskR = createFlask(1.65, -0.6, 0xa855f7);

      // Floating particles
      const pCount = 80;
      const pGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 1] = (Math.random() - 0.3) * 5;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 9;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pts = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.08, transparent: true, opacity: 0.75 })
      );
      scene.add(pts);

      vp.onUpdate = (dt, t) => {
        atomGroup.position.y = 0.25 + Math.sin(t * 1.6) * 0.14;
        orbits.forEach((o, idx) => {
          const ang = t * o.speed + idx * 2;
          o.electron.position.set(Math.cos(ang) * 1.45, Math.sin(ang) * 1.45, 0);
        });
        flaskL.rotation.y += dt * 0.4;
        flaskR.rotation.y -= dt * 0.4;
        pts.rotation.y += dt * 0.08;
      };
    } else {
      vp.onFallbackRender = (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h / 2;
        const r = Math.min(w, h) * 0.28;
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.22)';
        for (let i = 0; i < 3; i++) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * 0.3 + i * (Math.PI / 3));
          ctx.beginPath();
          ctx.ellipse(0, 0, r, r * 0.38, 0, 0, Math.PI * 2);
          ctx.strokeStyle = i === 1 ? '#a855f7' : '#00f0ff';
          ctx.lineWidth = 2.2;
          ctx.stroke();
          const ex = Math.cos(t * 2 + i) * r;
          const ey = Math.sin(t * 2 + i) * r * 0.38;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ex, ey, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 24);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(1, '#00f0ff');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
      };
    }

    return vp;
  }

  VSL.HomeScene = { init };
})(window.VSL = window.VSL || {});
