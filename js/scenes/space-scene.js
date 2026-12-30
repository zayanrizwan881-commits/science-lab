/* VIRTUAL SCIENCE LAB 3D - Complete 3D Solar System & Space Lab Scene */
(function (VSL) {
  'use strict';

  function init(container, onSelectBody) {
    const vp = VSL.ThreeEngine.createViewport('space', container, {
      yaw: 0.4,
      pitch: 0.42,
      distance: 28,
      minDistance: 6,
      maxDistance: 56,
      autoRotate: false
    });
    if (!vp) return null;

    const sim = {
      speed: 1.0,
      paused: false,
      selectedId: 'earth',
      simTime: 0
    };

    const bodyMeshes = {};
    const planetAngles = {};

    vp.onClickObject = (selectableId) => {
      if (selectableId) selectBody(selectableId);
    };

    function selectBody(id) {
      sim.selectedId = id;
      VSL.Sound.play('click');
      VSL.State.recordInspectedObject('space:' + id);
      if (typeof onSelectBody === 'function') {
        const body = VSL.SPACE_BODIES.find((b) => b.id === id);
        if (body) onSelectBody(body);
      }
    }

    function focusBody(id) {
      selectBody(id);
      const mesh = bodyMeshes[id];
      if (mesh && vp.hasWebGL) {
        const wp = new window.THREE.Vector3();
        mesh.getWorldPosition(wp);
        vp.target = [wp.x, wp.y, wp.z];
        vp.distance = id === 'sun' ? 12 : id === 'moon' ? 4.5 : 7.5;
        VSL.ThreeEngine.updateCameraTransform(vp);
      }
    }

    if (vp.hasWebGL) {
      const THREE = window.THREE;
      const scene = vp.scene;

      // Starfield & distant galaxy backdrop
      const starGeo = new THREE.BufferGeometry();
      const starCount = 1200;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        const r = 75 + Math.random() * 90;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        starPos[i * 3 + 2] = r * Math.cos(phi);
      }
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xe2f1ff, size: 0.35 })));

      // Spiral galaxy band
      const galGeo = new THREE.BufferGeometry();
      const galCount = 500;
      const galPos = new Float32Array(galCount * 3);
      for (let i = 0; i < galCount; i++) {
        const ang = (i / galCount) * Math.PI * 8;
        const rad = 28 + (i / galCount) * 45;
        galPos[i * 3] = Math.cos(ang) * rad;
        galPos[i * 3 + 1] = (Math.random() - 0.5) * 4 - 16;
        galPos[i * 3 + 2] = Math.sin(ang) * rad;
      }
      galGeo.setAttribute('position', new THREE.BufferAttribute(galPos, 3));
      scene.add(new THREE.Points(galGeo, new THREE.PointsMaterial({ color: 0xc084fc, size: 0.45, transparent: true, opacity: 0.45 })));

      // Sun point light
      const sunLight = new THREE.PointLight(0xfffbeb, 2.2, 120);
      scene.add(sunLight);

      VSL.SPACE_BODIES.forEach((b, idx) => {
        planetAngles[b.id] = idx * 0.85;
        const mat = b.id === 'sun'
          ? new THREE.MeshBasicMaterial({ color: b.color })
          : new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.6, metalness: 0.1 });

        const mesh = new THREE.Mesh(new THREE.SphereGeometry(b.visualRadius, 24, 24), mat);
        mesh.userData.selectableId = b.id;
        vp.clickableMeshes.push(mesh);
        bodyMeshes[b.id] = mesh;

        if (b.id === 'sun') {
          const corona = new THREE.Mesh(
            new THREE.SphereGeometry(b.visualRadius * 1.18, 24, 24),
            new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.25 })
          );
          mesh.add(corona);
        }

        if (b.hasRings) {
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(b.visualRadius * 1.35, b.visualRadius * 2.25, 48),
            new THREE.MeshBasicMaterial({ color: 0xfde68a, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
          );
          ring.rotation.x = Math.PI / 2.4;
          mesh.add(ring);
        } else if (b.hasFaintRing) {
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(b.visualRadius * 1.35, b.visualRadius * 1.75, 36),
            new THREE.MeshBasicMaterial({ color: 0xa5f3fc, side: THREE.DoubleSide, transparent: true, opacity: 0.35 })
          );
          ring.rotation.x = 0.25;
          mesh.add(ring);
        }

        if (b.parent === 'earth' && bodyMeshes.earth) {
          bodyMeshes.earth.add(mesh);
        } else {
          scene.add(mesh);
          if (b.orbitRadius > 0) {
            const orbit = new THREE.Mesh(
              new THREE.RingGeometry(b.orbitRadius - 0.04, b.orbitRadius + 0.04, 80),
              new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.22 })
            );
            orbit.rotation.x = Math.PI / 2;
            scene.add(orbit);
          }
        }
      });

      vp.onUpdate = (dt) => {
        if (!sim.paused) {
          sim.simTime += dt * sim.speed;
        }
        VSL.SPACE_BODIES.forEach((b) => {
          const m = bodyMeshes[b.id];
          if (!m) return;
          if (!sim.paused) {
            m.rotation.y += dt * b.rotSpeed * sim.speed;
          }
          if (b.orbitRadius > 0) {
            const ang = planetAngles[b.id] + sim.simTime * b.orbitSpeed * 0.35;
            m.position.set(Math.cos(ang) * b.orbitRadius, 0, Math.sin(ang) * b.orbitRadius);
          }
        });
      };
    } else {
      vp.onFallbackRender = (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        if (!sim.paused) sim.simTime += 0.016 * sim.speed;
        const cx = w / 2;
        const cy = h / 2;
        const scale = Math.min(w, h) / 52;
        VSL.SPACE_BODIES.forEach((b, idx) => {
          if (b.parent) return;
          if (b.orbitRadius > 0) {
            ctx.strokeStyle = 'rgba(56,189,248,0.22)';
            ctx.beginPath();
            ctx.arc(cx, cy, b.orbitRadius * scale, 0, Math.PI * 2);
            ctx.stroke();
          }
          const ang = idx * 0.85 + sim.simTime * b.orbitSpeed * 0.35;
          const px = cx + Math.cos(ang) * b.orbitRadius * scale;
          const py = cy + Math.sin(ang) * b.orbitRadius * scale;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(4, b.visualRadius * scale * 0.9), 0, Math.PI * 2);
          ctx.fill();
        });
      };
    }

    return { vp, sim, selectBody, focusBody };
  }

  VSL.SpaceScene = { init };
})(window.VSL = window.VSL || {});
