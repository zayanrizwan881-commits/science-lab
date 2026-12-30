/* VIRTUAL SCIENCE LAB 3D - 3D Biology Lab Scene (Human Body, Organs, Cells, DNA, Microscope) */
(function (VSL) {
  'use strict';

  function init(container, onSelectPart) {
    const vp = VSL.ThreeEngine.createViewport('biology', container, {
      yaw: 0.3,
      pitch: 0.2,
      distance: 7.5,
      minDistance: 3.5,
      maxDistance: 14,
      autoRotate: true
    });
    if (!vp) return null;

    const sim = {
      modelId: 'human_body',
      selectedPartId: null
    };

    let rootGroup = null;
    const partMeshes = {};
    const animatedRefs = {};

    vp.onClickObject = (selectableId) => {
      if (selectableId) {
        selectPart(selectableId);
      }
    };

    function selectPart(partId) {
      sim.selectedPartId = partId;
      VSL.Sound.play('click');
      VSL.State.recordInspectedObject('bio:' + sim.modelId + ':' + partId);
      // Highlight selected mesh emissive
      Object.keys(partMeshes).forEach((pid) => {
        partMeshes[pid].forEach((mesh) => {
          if (mesh.material && mesh.material.emissive) {
            mesh.material.emissiveIntensity = pid === partId ? 0.75 : 0.18;
          }
        });
      });
      if (typeof onSelectPart === 'function') {
        onSelectPart(sim.modelId, partId);
      }
    }

    function registerMesh(partId, mesh) {
      mesh.userData.selectableId = partId;
      vp.clickableMeshes.push(mesh);
      if (!partMeshes[partId]) partMeshes[partId] = [];
      partMeshes[partId].push(mesh);
      return mesh;
    }

    function buildModel(modelId) {
      sim.modelId = modelId;
      sim.selectedPartId = null;
      if (!vp.hasWebGL) return;

      const THREE = window.THREE;
      if (rootGroup) vp.scene.remove(rootGroup);
      rootGroup = new THREE.Group();
      vp.clickableMeshes = [];
      Object.keys(partMeshes).forEach((k) => delete partMeshes[k]);
      Object.keys(animatedRefs).forEach((k) => delete animatedRefs[k]);

      const mat = (hex, opts) => new THREE.MeshStandardMaterial(Object.assign({
        color: hex, emissive: hex, emissiveIntensity: 0.18, roughness: 0.35, metalness: 0.15
      }, opts || {}));

      if (modelId === 'human_body') {
        // Translucent silhouette torso & head
        const silhouetteMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, roughness: 0.2 });
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.78, 2.5, 24), silhouetteMat);
        torso.position.y = -0.2;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.58, 24, 24), silhouetteMat);
        head.position.y = 1.68;
        rootGroup.add(torso, head);

        // Brain
        const brain = registerMesh('brain', new THREE.Mesh(new THREE.SphereGeometry(0.4, 20, 20), mat(0xf472b6)));
        brain.scale.set(1.05, 0.85, 1.15);
        brain.position.set(0, 1.72, 0);
        rootGroup.add(brain);

        // Lungs
        const lungL = registerMesh('lungs', new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 18), mat(0xfb7185)));
        lungL.scale.set(0.8, 1.35, 0.75);
        lungL.position.set(-0.42, 0.35, 0.1);
        const lungR = registerMesh('lungs', new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 18), mat(0xfb7185)));
        lungR.scale.set(0.8, 1.35, 0.75);
        lungR.position.set(0.42, 0.35, 0.1);
        rootGroup.add(lungL, lungR);
        animatedRefs.lungs = [lungL, lungR];

        // Heart
        const heart = registerMesh('heart', new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 18), mat(0xef4444)));
        heart.scale.set(0.95, 1.15, 0.9);
        heart.position.set(0.12, 0.25, 0.32);
        rootGroup.add(heart);
        animatedRefs.heart = heart;

        // Spine & Ribs (Skeleton)
        const spine = registerMesh('skeleton', new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.35, 14), mat(0xe2e8f0)));
        spine.position.set(0, -0.25, -0.25);
        rootGroup.add(spine);
        for (let i = 0; i < 4; i++) {
          const rib = registerMesh('skeleton', new THREE.Mesh(new THREE.TorusGeometry(0.58 - i * 0.04, 0.04, 8, 24), mat(0xe2e8f0)));
          rib.rotation.x = Math.PI / 2;
          rib.position.set(0, 0.65 - i * 0.28, 0);
          rootGroup.add(rib);
        }
      } else if (modelId === 'heart') {
        const vent = registerMesh('left_ventricle', new THREE.Mesh(new THREE.SphereGeometry(1.05, 28, 28), mat(0xdc2626)));
        vent.scale.set(0.95, 1.35, 0.85);
        vent.position.y = -0.35;
        const atria = registerMesh('atria', new THREE.Mesh(new THREE.SphereGeometry(0.65, 24, 24), mat(0x991b1b)));
        atria.position.set(-0.35, 0.75, 0);
        const aorta = registerMesh('aorta', new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.18, 14, 32, Math.PI * 1.15), mat(0xef4444)));
        aorta.position.set(0.15, 1.05, 0);
        rootGroup.add(vent, atria, aorta);
        animatedRefs.heart = rootGroup;
      } else if (modelId === 'brain') {
        const hemiL = registerMesh('cerebrum', new THREE.Mesh(new THREE.SphereGeometry(0.95, 26, 26), mat(0xf472b6)));
        hemiL.scale.set(0.82, 0.92, 1.25);
        hemiL.position.set(-0.48, 0.25, 0);
        const hemiR = registerMesh('cerebrum', new THREE.Mesh(new THREE.SphereGeometry(0.95, 26, 26), mat(0xec4899)));
        hemiR.scale.set(0.82, 0.92, 1.25);
        hemiR.position.set(0.48, 0.25, 0);
        const cereb = registerMesh('cerebellum', new THREE.Mesh(new THREE.SphereGeometry(0.52, 20, 20), mat(0xc084fc)));
        cereb.scale.set(1.35, 0.75, 0.8);
        cereb.position.set(0, -0.55, -0.55);
        const stem = registerMesh('brainstem', new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 1.15, 16), mat(0xfbcfe8)));
        stem.position.set(0, -0.95, -0.15);
        rootGroup.add(hemiL, hemiR, cereb, stem);
      } else if (modelId === 'lungs') {
        const trachea = registerMesh('trachea', new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.6, 18), mat(0xbae6fd)));
        trachea.position.set(0, 1.25, 0);
        const l1 = registerMesh('alveolar_lobes', new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 24), mat(0xfb7185)));
        l1.scale.set(0.75, 1.4, 0.72);
        l1.position.set(-0.85, -0.15, 0);
        const l2 = registerMesh('alveolar_lobes', new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 24), mat(0xf43f5e)));
        l2.scale.set(0.75, 1.4, 0.72);
        l2.position.set(0.85, -0.15, 0);
        rootGroup.add(trachea, l1, l2);
        animatedRefs.lungs = [l1, l2];
      } else if (modelId === 'skeleton') {
        const skull = registerMesh('skull', new THREE.Mesh(new THREE.SphereGeometry(0.65, 22, 22), mat(0xf1f5f9)));
        skull.position.y = 1.75;
        const spine = registerMesh('spine', new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.8, 16), mat(0xe2e8f0)));
        spine.position.y = -0.1;
        rootGroup.add(skull, spine);
        for (let i = 0; i < 6; i++) {
          const rib = registerMesh('ribcage', new THREE.Mesh(new THREE.TorusGeometry(0.82 - i * 0.05, 0.055, 8, 28), mat(0xcbd5e1)));
          rib.rotation.x = Math.PI / 2;
          rib.position.y = 0.85 - i * 0.25;
          rootGroup.add(rib);
        }
      } else if (modelId === 'plant_cell') {
        const wall = registerMesh('cell_wall', new THREE.Mesh(
          new THREE.BoxGeometry(3.4, 2.2, 2.4),
          new THREE.MeshPhysicalMaterial({ color: 0x10b981, transparent: true, opacity: 0.28, roughness: 0.2 })
        ));
        const nuc = registerMesh('nucleus', new THREE.Mesh(new THREE.SphereGeometry(0.52, 22, 22), mat(0xa855f7)));
        nuc.position.set(-0.85, 0.2, 0.2);
        const vac = registerMesh('vacuole', new THREE.Mesh(new THREE.SphereGeometry(0.75, 22, 22), mat(0x38bdf8, { transparent: true, opacity: 0.75 })));
        vac.scale.set(1.2, 0.85, 0.8);
        vac.position.set(0.55, -0.1, 0);
        rootGroup.add(wall, nuc, vac);
        [[-1.1, -0.6, 0.5], [1.1, 0.55, -0.4], [0, 0.7, 0.5]].forEach((p) => {
          const chl = registerMesh('chloroplast', new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), mat(0x22c55e)));
          chl.scale.set(1.5, 0.75, 0.85);
          chl.position.set(p[0], p[1], p[2]);
          rootGroup.add(chl);
        });
        const mito = registerMesh('mitochondrion', new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), mat(0xf97316)));
        mito.scale.set(1.5, 0.7, 0.7);
        mito.position.set(-0.2, -0.65, -0.4);
        rootGroup.add(mito);
      } else if (modelId === 'animal_cell') {
        const membrane = registerMesh('membrane', new THREE.Mesh(
          new THREE.SphereGeometry(1.75, 28, 28),
          new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, roughness: 0.15 })
        ));
        const nuc = registerMesh('nucleus', new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 24), mat(0xc084fc)));
        const mito1 = registerMesh('mitochondrion', new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), mat(0xfb7185)));
        mito1.scale.set(1.6, 0.75, 0.8);
        mito1.position.set(0.95, 0.45, 0.4);
        const golgi = registerMesh('golgi', new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.08, 10, 24, Math.PI), mat(0xfbbf24)));
        golgi.position.set(-0.95, -0.35, 0.5);
        const lyso = registerMesh('lysosome', new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), mat(0x2dd4bf)));
        lyso.position.set(0.75, -0.75, -0.3);
        rootGroup.add(membrane, nuc, mito1, golgi, lyso);
      } else if (modelId === 'dna') {
        const turns = 14;
        for (let i = 0; i < turns; i++) {
          const y = (i - turns / 2) * 0.34;
          const a = i * 0.52;
          const x1 = Math.cos(a) * 0.95;
          const z1 = Math.sin(a) * 0.95;
          const x2 = -x1;
          const z2 = -z1;
          const b1 = registerMesh('backbone', new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), mat(0x38bdf8)));
          b1.position.set(x1, y, z1);
          const b2 = registerMesh('backbone', new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), mat(0xa855f7)));
          b2.position.set(x2, y, z2);
          const pairKey = i % 2 === 0 ? 'at_pair' : 'cg_pair';
          const rung = registerMesh(pairKey, new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.06, 1.9, 10),
            mat(i % 2 === 0 ? 0x22c55e : 0xf59e0b)
          ));
          rung.position.set(0, y, 0);
          rung.rotation.z = Math.PI / 2;
          rung.rotation.y = -a;
          rootGroup.add(b1, b2, rung);
        }
      } else if (modelId === 'microscope') {
        const base = registerMesh('illuminator', new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.3, 2.2), mat(0x1e293b)));
        base.position.y = -1.6;
        const lamp = registerMesh('illuminator', new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.2, 18), mat(0x00f0ff)));
        lamp.position.set(0, -1.35, 0.35);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.5, 0.38), mat(0x475569));
        arm.position.set(0, -0.2, -0.7);
        const stage = registerMesh('stage', new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 1.3), mat(0x334155)));
        stage.position.set(0, -0.4, 0.25);
        const turret = registerMesh('objectives', new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 0.4, 18), mat(0x94a3b8)));
        turret.position.set(0, 0.65, 0.25);
        const tube = registerMesh('eyepiece', new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.2, 18), mat(0x64748b)));
        tube.position.set(0, 1.35, 0.25);
        const eye = registerMesh('eyepiece', new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.2, 0.3, 18), mat(0x00f0ff)));
        eye.position.set(0, 1.95, 0.25);
        rootGroup.add(base, lamp, arm, stage, turret, tube, eye);
      }

      vp.scene.add(rootGroup);
    }

    if (vp.hasWebGL) {
      vp.onUpdate = (dt, t) => {
        if (animatedRefs.heart) {
          const beat = 1 + Math.pow(Math.max(0, Math.sin(t * 4.2)), 6) * 0.14;
          animatedRefs.heart.scale.set(beat, beat, beat);
        }
        if (animatedRefs.lungs) {
          const breath = 1 + Math.sin(t * 1.8) * 0.08;
          animatedRefs.lungs.forEach((l) => l.scale.set(0.78 * breath, 1.35, 0.74 * breath));
        }
      };
    } else {
      vp.onFallbackRender = (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h / 2;
        ctx.fillStyle = '#e2f1ff';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        const info = VSL.BIOLOGY_MODELS[sim.modelId];
        ctx.fillText(info ? info.name : 'Biology 3D Model', cx, 42);
        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 88 + Math.sin(t * 2) * 5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = '13px sans-serif';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText('Use part selector buttons on the right to inspect details', cx, cy + 125);
      };
    }

    buildModel('human_body');

    return {
      vp,
      sim,
      buildModel,
      selectPart
    };
  }

  VSL.BiologyScene = { init };
})(window.VSL = window.VSL || {});
