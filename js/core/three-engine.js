/* VIRTUAL SCIENCE LAB 3D - Shared 3D Viewport Engine & WebGL/Canvas2D Fallback */
(function (VSL) {
  'use strict';

  const scenes = {};
  let activeSceneId = null;

  function detectWebGL() {
    if (typeof window.THREE === 'undefined') return false;
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  function createViewport(id, container, options) {
    if (!container) return null;
    options = options || {};
    const hasWebGL = detectWebGL();
    const isMobile = window.innerWidth < 768;

    const controller = {
      id,
      container,
      hasWebGL,
      active: false,
      autoRotate: options.autoRotate !== undefined ? options.autoRotate : true,
      yaw: options.yaw || 0.35,
      pitch: options.pitch || 0.28,
      distance: options.distance || 9,
      minDistance: options.minDistance || 3,
      maxDistance: options.maxDistance || 42,
      target: options.target ? options.target.slice() : [0, 0, 0],
      defaultCamera: {
        yaw: options.yaw || 0.35,
        pitch: options.pitch || 0.28,
        distance: options.distance || 9,
        target: options.target ? options.target.slice() : [0, 0, 0]
      },
      onUpdate: null,
      onClickObject: null,
      onFallbackRender: null,
      clickableMeshes: [],
      scene: null,
      camera: null,
      renderer: null,
      fallbackCanvas: null,
      fallbackCtx: null,
      rafId: null,
      clockTime: 0,
      lastFrame: performance.now()
    };

    container.innerHTML = '';

    if (hasWebGL) {
      const THREE = window.THREE;
      const scene = new THREE.Scene();
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      const camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 400);

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
      } catch (err) {
        controller.hasWebGL = false;
      }

      if (controller.hasWebGL && renderer) {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h);
        container.appendChild(renderer.domElement);
        controller.scene = scene;
        controller.camera = camera;
        controller.renderer = renderer;

        // Ambient + directional futuristic lighting
        const amb = new THREE.AmbientLight(0x93c5fd, 0.85);
        const dir1 = new THREE.DirectionalLight(0x00f0ff, 1.05);
        dir1.position.set(6, 10, 7);
        const dir2 = new THREE.DirectionalLight(0xa855f7, 0.75);
        dir2.position.set(-8, 4, -6);
        scene.add(amb, dir1, dir2);
      }
    }

    if (!controller.hasWebGL) {
      const fbCanvas = document.createElement('canvas');
      fbCanvas.width = container.clientWidth || 640;
      fbCanvas.height = container.clientHeight || 420;
      container.appendChild(fbCanvas);
      controller.fallbackCanvas = fbCanvas;
      controller.fallbackCtx = fbCanvas.getContext('2d');

      const banner = document.createElement('div');
      banner.className = 'webgl-fallback-banner';
      banner.textContent = '2D Interactive Simulation Mode (WebGL/CDN offline fallback active)';
      container.appendChild(banner);
    }

    attachPointerControls(controller);
    updateCameraTransform(controller);

    const resizeObserver = new ResizeObserver(() => resizeViewport(controller));
    resizeObserver.observe(container);
    controller.resizeObserver = resizeObserver;

    controller.resetCamera = function () {
      controller.yaw = controller.defaultCamera.yaw;
      controller.pitch = controller.defaultCamera.pitch;
      controller.distance = controller.defaultCamera.distance;
      controller.target = controller.defaultCamera.target.slice();
      updateCameraTransform(controller);
    };

    controller.zoomBy = function (delta) {
      controller.distance = Math.max(controller.minDistance, Math.min(controller.maxDistance, controller.distance + delta));
      updateCameraTransform(controller);
    };

    controller.rotateBy = function (dyaw, dpitch) {
      controller.yaw += dyaw;
      controller.pitch = Math.max(-1.35, Math.min(1.35, controller.pitch + (dpitch || 0)));
      updateCameraTransform(controller);
    };

    scenes[id] = controller;
    return controller;
  }

  function resizeViewport(ctrl) {
    if (!ctrl || !ctrl.container) return;
    const w = ctrl.container.clientWidth;
    const h = ctrl.container.clientHeight;
    if (!w || !h) return;
    if (ctrl.hasWebGL && ctrl.renderer && ctrl.camera) {
      ctrl.camera.aspect = w / h;
      ctrl.camera.updateProjectionMatrix();
      ctrl.renderer.setSize(w, h);
    } else if (ctrl.fallbackCanvas) {
      ctrl.fallbackCanvas.width = w;
      ctrl.fallbackCanvas.height = h;
    }
  }

  function updateCameraTransform(ctrl) {
    if (!ctrl.hasWebGL || !ctrl.camera) return;
    const x = ctrl.target[0] + ctrl.distance * Math.cos(ctrl.pitch) * Math.sin(ctrl.yaw);
    const y = ctrl.target[1] + ctrl.distance * Math.sin(ctrl.pitch);
    const z = ctrl.target[2] + ctrl.distance * Math.cos(ctrl.pitch) * Math.cos(ctrl.yaw);
    ctrl.camera.position.set(x, y, z);
    ctrl.camera.lookAt(ctrl.target[0], ctrl.target[1], ctrl.target[2]);
  }

  function attachPointerControls(ctrl) {
    const dom = ctrl.hasWebGL ? ctrl.renderer.domElement : ctrl.fallbackCanvas;
    if (!dom) return;

    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;

    dom.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.style.cursor = 'grabbing';
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging || !ctrl.active) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      lastX = e.clientX;
      lastY = e.clientY;
      ctrl.yaw -= dx * 0.008;
      ctrl.pitch = Math.max(-1.35, Math.min(1.35, ctrl.pitch + dy * 0.008));
      updateCameraTransform(ctrl);
    });

    window.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      dom.style.cursor = 'grab';
      if (!moved && ctrl.active && e.target === dom) {
        handleCanvasClick(ctrl, e);
      }
    });

    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      ctrl.zoomBy(e.deltaY * 0.01);
    }, { passive: false });

    dom.style.cursor = 'grab';
  }

  function handleCanvasClick(ctrl, event) {
    if (!ctrl.onClickObject) return;
    const dom = ctrl.hasWebGL ? ctrl.renderer.domElement : ctrl.fallbackCanvas;
    const rect = dom.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    if (ctrl.hasWebGL && ctrl.camera && ctrl.clickableMeshes.length) {
      const THREE = window.THREE;
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), ctrl.camera);
      const hits = raycaster.intersectObjects(ctrl.clickableMeshes, true);
      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj && !obj.userData?.selectableId && obj.parent) {
          obj = obj.parent;
        }
        if (obj && obj.userData?.selectableId) {
          ctrl.onClickObject(obj.userData.selectableId, obj.userData);
          return;
        }
      }
    }
    ctrl.onClickObject(null, { nx, ny, clientX: event.clientX - rect.left, clientY: event.clientY - rect.top, width: rect.width, height: rect.height });
  }

  function renderLoop(ctrl) {
    if (!ctrl.active || document.hidden) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - ctrl.lastFrame) / 1000);
    ctrl.lastFrame = now;
    ctrl.clockTime += dt;

    if (ctrl.autoRotate) {
      ctrl.yaw += dt * 0.22;
      updateCameraTransform(ctrl);
    }

    if (typeof ctrl.onUpdate === 'function') {
      ctrl.onUpdate(dt, ctrl.clockTime, ctrl);
    }

    if (ctrl.hasWebGL && ctrl.renderer && ctrl.scene && ctrl.camera) {
      ctrl.renderer.render(ctrl.scene, ctrl.camera);
    } else if (ctrl.fallbackCtx && typeof ctrl.onFallbackRender === 'function') {
      ctrl.onFallbackRender(ctrl.fallbackCtx, ctrl.fallbackCanvas.width, ctrl.fallbackCanvas.height, ctrl.clockTime, ctrl);
    }

    ctrl.rafId = requestAnimationFrame(() => renderLoop(ctrl));
  }

  // Pause hidden-tab rendering to keep laptops cool and smooth
  document.addEventListener('visibilitychange', () => {
    const ctrl = activeSceneId ? scenes[activeSceneId] : null;
    if (!ctrl) return;
    if (document.hidden) {
      if (ctrl.rafId) {
        cancelAnimationFrame(ctrl.rafId);
        ctrl.rafId = null;
      }
    } else if (ctrl.active && !ctrl.rafId) {
      ctrl.lastFrame = performance.now();
      renderLoop(ctrl);
    }
  });

  function setActiveScene(id) {
    activeSceneId = id;
    Object.keys(scenes).forEach((key) => {
      const ctrl = scenes[key];
      const shouldBeActive = key === id;
      if (shouldBeActive && !ctrl.active) {
        ctrl.active = true;
        ctrl.lastFrame = performance.now();
        resizeViewport(ctrl);
        renderLoop(ctrl);
      } else if (!shouldBeActive && ctrl.active) {
        ctrl.active = false;
        if (ctrl.rafId) cancelAnimationFrame(ctrl.rafId);
      }
    });
  }

  function getScene(id) {
    return scenes[id];
  }

  VSL.ThreeEngine = {
    createViewport,
    setActiveScene,
    getScene,
    detectWebGL,
    updateCameraTransform
  };
})(window.VSL = window.VSL || {});
