/* VIRTUAL SCIENCE LAB 3D - Interactive Virtual Microscope Canvas Module */
(function (VSL) {
  'use strict';

  function createMicroscope(canvas, onSelectOrganelle) {
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');

    const state = {
      sampleId: 'plant_cell',
      magnification: 400, // 40, 100, 400, 1000
      zoom: 1.0,
      focus: 100, // 0..100 (100 = crisp)
      brightness: 85,
      showLabels: true,
      panX: 0,
      panY: 0,
      selectedOrganelleId: null
    };

    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      lastX = e.clientX;
      lastY = e.clientY;
      state.panX = Math.max(-140, Math.min(140, state.panX + dx));
      state.panY = Math.max(-140, Math.min(140, state.panY + dy));
      draw();
    });

    window.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      if (!moved && e.target === canvas) {
        handleClick(e);
      }
    });

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      state.zoom = Math.max(0.6, Math.min(2.6, state.zoom - e.deltaY * 0.0015));
      draw();
    }, { passive: false });

    function getTransformScale() {
      const magScale = state.magnification === 40 ? 0.58 : state.magnification === 100 ? 0.8 : state.magnification === 400 ? 1.05 : 1.38;
      return magScale * state.zoom;
    }

    function handleClick(e) {
      const rect = canvas.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const py = ((e.clientY - rect.top) / rect.height) * canvas.height;
      const sample = VSL.MICROSCOPE_SAMPLES[state.sampleId];
      if (!sample) return;

      const s = getTransformScale();
      const cx = canvas.width / 2 + state.panX;
      const cy = canvas.height / 2 + state.panY;

      let hit = null;
      sample.organelles.forEach((org) => {
        const ox = cx + (org.x - 0.5) * canvas.width * s;
        const oy = cy + (org.y - 0.5) * canvas.height * s;
        const r = Math.max(22, org.r * canvas.width * s * 0.55);
        if (Math.hypot(px - ox, py - oy) <= r) {
          hit = org;
        }
      });

      if (hit) {
        state.selectedOrganelleId = hit.id;
        VSL.Sound.play('click');
        VSL.State.recordInspectedObject('microscope:' + state.sampleId + ':' + hit.id);
        draw();
        if (typeof onSelectOrganelle === 'function') onSelectOrganelle(hit);
      }
    }

    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      const sample = VSL.MICROSCOPE_SAMPLES[state.sampleId];
      if (!sample) return;

      ctx.clearRect(0, 0, w, h);
      const light = state.brightness / 100;
      ctx.fillStyle = sample.background;
      ctx.fillRect(0, 0, w, h);

      // Illumination radial glow
      const glow = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.55);
      glow.addColorStop(0, `rgba(186, 230, 253, ${0.22 * light})`);
      glow.addColorStop(1, 'rgba(2, 6, 23, 0.72)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const blurPx = ((100 - state.focus) / 100) * 8;
      ctx.save();
      ctx.filter = blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : 'none';

      const s = getTransformScale();
      const cx = w / 2 + state.panX;
      const cy = h / 2 + state.panY;
      ctx.translate(cx, cy);
      ctx.scale(s, s);
      ctx.translate(-w / 2, -h / 2);

      // Draw Cell Body
      if (state.sampleId === 'plant_cell') {
        // Rigid cellulose cell wall
        ctx.fillStyle = `rgba(16, 185, 129, ${0.14 * light + 0.08})`;
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 10;
        roundRect(ctx, w * 0.14, h * 0.12, w * 0.72, h * 0.76, 26);
        ctx.fill();
        ctx.stroke();

        // Plasma membrane
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 3;
        roundRect(ctx, w * 0.165, h * 0.145, w * 0.67, h * 0.71, 20);
        ctx.stroke();
      } else {
        // Flexible animal cell membrane
        ctx.fillStyle = `rgba(168, 85, 247, ${0.14 * light + 0.08})`;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.5, w * 0.36, h * 0.33, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Draw Organelles
      sample.organelles.forEach((org) => {
        const ox = org.x * w;
        const oy = org.y * h;
        const rr = org.r * w * 0.5;
        const selected = state.selectedOrganelleId === org.id;

        ctx.fillStyle = org.color;
        ctx.globalAlpha = org.id === 'vac' ? 0.45 : 0.82;
        ctx.beginPath();
        if (org.id === 'mit' || org.id === 'chl') {
          ctx.ellipse(ox, oy, rr * 1.35, rr * 0.75, 0.4, 0, Math.PI * 2);
        } else {
          ctx.arc(ox, oy, rr, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.globalAlpha = 1;

        if (selected) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3;
          ctx.stroke();
        }

        if (state.showLabels) {
          ctx.font = 'bold 12px sans-serif';
          ctx.fillStyle = '#f8fafc';
          ctx.textAlign = 'center';
          ctx.fillText(org.name, ox, oy - rr - 6);
        }
      });

      ctx.restore();
    }

    function roundRect(c, x, y, width, height, radius) {
      c.beginPath();
      c.moveTo(x + radius, y);
      c.lineTo(x + width - radius, y);
      c.quadraticCurveTo(x + width, y, x + width, y + radius);
      c.lineTo(x + width, y + height - radius);
      c.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      c.lineTo(x + radius, y + height);
      c.quadraticCurveTo(x, y + height, x, y + height - radius);
      c.lineTo(x, y + radius);
      c.quadraticCurveTo(x, y, x + radius, y);
      c.closePath();
    }

    function resetView() {
      state.zoom = 1.0;
      state.panX = 0;
      state.panY = 0;
      state.focus = 100;
      state.brightness = 85;
      draw();
    }

    draw();
    return { state, draw, resetView };
  }

  VSL.MicroscopeScene = { createMicroscope };
})(window.VSL = window.VSL || {});
