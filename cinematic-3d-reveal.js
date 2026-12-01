/**
 * FindBack — Premium 3D Cinematic Scroll-Based Showcase Engine
 * cinematic-3d-reveal.js
 *
 * Sequence Architecture:
 *   Stage 1 — Deep Space Entrance (small distant phone moves forward toward camera)
 *   Stage 2 — 360° Rotation (smooth vertical axis spin + dynamic X/Z pitch & roll)
 *   Stage 3 — Line-by-Line Construction (glowing wireframe & laser forge light beam)
 *   Stage 4 — Interface Assembly (staggered screen reveal: Nav, Search, Cards, Radar, Handover)
 *   Stage 5 — Final Position & Stabilization (settles into hero section center, interactive hover tilt)
 *
 * Technologies: Three.js WebGL, GSAP ScrollTrigger Scrubbing, Procedural Geometry, Responsive CSS 3D
 */

(function () {
  'use strict';

  // Reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Global state container
  const state = {
    scene: null,
    camera: null,
    renderer: null,
    phoneGroup: null,
    chassisMesh: null,
    chassisMat: null,
    wireframeLines: null,
    wireframeMat: null,
    screenMesh: null,
    floatingItems: [],
    neuralParticles: null,
    laserSweepEl: null,
    screenContainerEl: null,
    telemetryValEl: null,
    timeline: null,
    scrollTrigger: null,
    isHoverActive: false,
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
    currentStage: 1,
    clock: null
  };

  document.addEventListener('DOMContentLoaded', () => {
    initCinematic3D();
  });

  function initCinematic3D() {
    // Check if Three.js and GSAP are available
    if (typeof THREE === 'undefined' || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || prefersReducedMotion) {
      console.warn('[FindBack 3D] WebGL or animation library not ready / reduced motion active. Applying fallback.');
      applyStaticFallback();
      return;
    }

    try {
      gsap.registerPlugin(ScrollTrigger);

      // Initialize optional Lenis smooth scrolling if loaded
      if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
        try {
          const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true
          });
          lenis.on('scroll', ScrollTrigger.update);
          gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
          });
          gsap.ticker.lagSmoothing(0);
        } catch (e) {
          console.warn('[FindBack 3D] Lenis initialization skipped:', e);
        }
      }

      initThreeScene();
      buildProceduralSmartphone();
      buildFloatingLostItems();
      buildNeuralConstellation();
      setupDomReferences();
      try { if (typeof lucide !== 'undefined') lucide.createIcons(); } catch(e){}
      setupScrollTimeline();
      setupInteractiveMouse();
      setupStageNavigation();
      startRenderLoop();
    } catch (err) {
      console.error('[FindBack 3D] Error during 3D initialization:', err);
      applyStaticFallback();
    }
  }

  /* ──────────────────────────────────────────────────────────────────────────
     1. THREE.JS SCENE, CAMERA & LIGHTING INITIALIZATION
  ────────────────────────────────────────────────────────────────────────── */
  function initThreeScene() {
    const canvasWrap = document.getElementById('cinematic-3d-canvas-wrap');
    const canvas = document.getElementById('cinematic-3d-canvas');
    if (!canvasWrap || !canvas) return;

    state.clock = new THREE.Clock();

    // Scene with dark fog for realistic atmospheric depth
    state.scene = new THREE.Scene();
    state.scene.fog = new THREE.FogExp2(0x05030b, 0.0018);

    // Perspective Camera
    const width = canvasWrap.clientWidth || window.innerWidth;
    const height = canvasWrap.clientHeight || window.innerHeight;
    state.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 2000);
    state.camera.position.set(0, 0, 16);

    // High performance WebGL Renderer
    state.renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    state.renderer.setSize(width, height);
    state.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    state.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    state.renderer.toneMappingExposure = 1.15;

    // Lighting Design
    // Ambient fill
    const ambientLight = new THREE.AmbientLight(0x2e1065, 1.4);
    state.scene.add(ambientLight);

    // Key rim light: Vibrant Emerald / Cyan
    const keyLight = new THREE.DirectionalLight(0x10b981, 2.8);
    keyLight.position.set(12, 14, 15);
    state.scene.add(keyLight);

    // Fill rim light: Electric Violet / Purple
    const violetLight = new THREE.DirectionalLight(0xa855f7, 2.6);
    violetLight.position.set(-14, -8, 12);
    state.scene.add(violetLight);

    // Top backlight for metallic rim reflection
    const topLight = new THREE.PointLight(0x38bdf8, 3.5, 40);
    topLight.position.set(0, 15, -6);
    state.scene.add(topLight);

    // Resize handler
    window.addEventListener('resize', onWindowResize, { passive: true });
  }

  function onWindowResize() {
    const canvasWrap = document.getElementById('cinematic-3d-canvas-wrap');
    if (!canvasWrap || !state.camera || !state.renderer) return;

    const width = canvasWrap.clientWidth || window.innerWidth;
    const height = canvasWrap.clientHeight || window.innerHeight;

    state.camera.aspect = width / height;
    state.camera.updateProjectionMatrix();
    state.renderer.setSize(width, height);
  }

  /* ──────────────────────────────────────────────────────────────────────────
     2. PROCEDURAL 3D SMARTPHONE MODEL (BODY, TITANIUM FRAME, CAMERA BUMP & LENSES)
  ────────────────────────────────────────────────────────────────────────── */
  function buildProceduralSmartphone() {
    state.phoneGroup = new THREE.Group();
    state.phoneGroup.position.set(0, 0, -600); // Stage 1 initial far-away position
    state.phoneGroup.scale.set(0.12, 0.12, 0.12);
    state.scene.add(state.phoneGroup);

    // Phone dimensions proportional to modern high-end smartphones
    const width = 4.4;
    const height = 9.0;
    const depth = 0.44;
    const radius = 0.65;

    // Helper to generate rounded rectangle shape
    const shape = new THREE.Shape();
    const x = -width / 2;
    const y = -height / 2;
    shape.moveTo(x + radius, y);
    shape.lineTo(x + width - radius, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + radius);
    shape.lineTo(x + width, y + height - radius);
    shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    shape.lineTo(x + radius, y + height);
    shape.quadraticCurveTo(x, y + height, x, y + height - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);

    const extrudeSettings = {
      depth: depth,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 1,
      bevelSize: 0.1,
      bevelThickness: 0.1
    };

    const chassisGeometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    chassisGeometry.center();

    // Sleek titanium dark obsidian chassis material
    state.chassisMat = new THREE.MeshStandardMaterial({
      color: 0x090614,
      metalness: 0.92,
      roughness: 0.18,
      transparent: true,
      opacity: 1
    });

    state.chassisMesh = new THREE.Mesh(chassisGeometry, state.chassisMat);
    state.phoneGroup.add(state.chassisMesh);

    // ── Polished Metallic Frame Band ──
    const frameGeometry = new THREE.BoxGeometry(width + 0.14, height + 0.14, depth + 0.05);
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.96,
      roughness: 0.12
    });
    const frameMesh = new THREE.Mesh(frameGeometry, frameMat);
    frameMesh.scale.set(0.99, 0.99, 0.96);
    state.phoneGroup.add(frameMesh);

    // ── Glowing Wireframe for Stage 3 (Line-by-Line Construction) ──
    const edges = new THREE.EdgesGeometry(chassisGeometry, 18);
    state.wireframeMat = new THREE.LineBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0,
      linewidth: 2
    });
    state.wireframeLines = new THREE.LineSegments(edges, state.wireframeMat);
    state.phoneGroup.add(state.wireframeLines);

    // ── Triple Camera Plateau & Sapphire Lenses (Rear) ──
    const cameraPlateauGeo = new THREE.BoxGeometry(1.8, 1.8, 0.18);
    const cameraPlateauMat = new THREE.MeshStandardMaterial({
      color: 0x16102a,
      metalness: 0.88,
      roughness: 0.2
    });
    const cameraPlateau = new THREE.Mesh(cameraPlateauGeo, cameraPlateauMat);
    cameraPlateau.position.set(-1.0, 2.9, -(depth / 2 + 0.09));
    state.phoneGroup.add(cameraPlateau);

    // 3 Camera Lenses
    const lensPositions = [
      [-0.55, 0.45],
      [-0.55, -0.45],
      [0.45, 0]
    ];
    lensPositions.forEach(([lx, ly]) => {
      // Ring
      const ringGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.16, 24);
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.98, roughness: 0.1 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(-1.0 + lx, 2.9 + ly, -(depth / 2 + 0.2));
      state.phoneGroup.add(ring);

      // Glass inner lens
      const lensGeo = new THREE.CircleGeometry(0.24, 20);
      const lensMat = new THREE.MeshBasicMaterial({ color: 0x064e3b });
      const lens = new THREE.Mesh(lensGeo, lensMat);
      lens.rotation.y = Math.PI;
      lens.position.set(-1.0 + lx, 2.9 + ly, -(depth / 2 + 0.29));
      state.phoneGroup.add(lens);
    });

    // ── Embossed Metallic FindBack Compass Insignia on Back ──
    const emblemGeo = new THREE.OctahedronGeometry(0.38, 0);
    const emblemMat = new THREE.MeshStandardMaterial({
      color: 0xc4b5fd,
      metalness: 0.95,
      roughness: 0.15,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.35
    });
    const emblem = new THREE.Mesh(emblemGeo, emblemMat);
    emblem.scale.set(1, 1, 0.15);
    emblem.position.set(0, 0, -(depth / 2 + 0.02));
    state.phoneGroup.add(emblem);

    // ── Front Screen Glass & Subtle Bezel ──
    const screenGeo = new THREE.PlaneGeometry(width - 0.18, height - 0.22);
    const screenMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.92
    });
    state.screenMesh = new THREE.Mesh(screenGeo, screenMat);
    state.screenMesh.position.set(0, 0, depth / 2 + 0.08);
    state.phoneGroup.add(state.screenMesh);
  }

  /* ──────────────────────────────────────────────────────────────────────────
     3. FLOATING 3D LOST ITEMS (AirPods, Smart Key Fob, SafeTag, Tumbler)
  ────────────────────────────────────────────────────────────────────────── */
  function buildFloatingLostItems() {
    const itemsGroup = new THREE.Group();
    state.scene.add(itemsGroup);

    // Item 1: 3D AirPods Case & Earbud (Top Left)
    const airpodsGroup = new THREE.Group();
    const caseGeo = new THREE.BoxGeometry(0.9, 0.7, 0.45);
    const caseMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.12, metalness: 0.05 });
    const caseMesh = new THREE.Mesh(caseGeo, caseMat);
    airpodsGroup.add(caseMesh);

    // Stem earbud
    const stemGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.6, 12);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1 });
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    stemMesh.position.set(0.7, 0.3, 0.2);
    stemMesh.rotation.z = 0.4;
    airpodsGroup.add(stemMesh);

    airpodsGroup.position.set(-6.5, 4.2, -4);
    airpodsGroup.userData = { baseY: 4.2, rotSpeed: 0.008, captionId: 'caption-airpods' };
    itemsGroup.add(airpodsGroup);
    state.floatingItems.push(airpodsGroup);

    // Item 2: Modern Smart Key Fob (Top Right)
    const keyGroup = new THREE.Group();
    const fobGeo = new THREE.BoxGeometry(0.75, 1.2, 0.28);
    const fobMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.7 });
    const fobMesh = new THREE.Mesh(fobGeo, fobMat);
    keyGroup.add(fobMesh);

    // Silver ring
    const ringGeo = new THREE.TorusGeometry(0.35, 0.05, 8, 24);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.98, roughness: 0.1 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, 0.85, 0);
    keyGroup.add(ringMesh);

    keyGroup.position.set(6.8, 3.8, -3);
    keyGroup.userData = { baseY: 3.8, rotSpeed: -0.007, captionId: 'caption-keys' };
    itemsGroup.add(keyGroup);
    state.floatingItems.push(keyGroup);

    // Item 3: FindBack SafeTag Hologram Hexagon (Bottom Left)
    const tagGroup = new THREE.Group();
    const hexGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.08, 6);
    const hexMat = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.6,
      metalness: 0.8,
      roughness: 0.2
    });
    const hexMesh = new THREE.Mesh(hexGeo, hexMat);
    hexMesh.rotation.x = Math.PI / 2;
    tagGroup.add(hexMesh);

    tagGroup.position.set(-6.2, -3.6, -2);
    tagGroup.userData = { baseY: -3.6, rotSpeed: 0.012, captionId: 'caption-safetag' };
    itemsGroup.add(tagGroup);
    state.floatingItems.push(tagGroup);

    // Item 4: Hydro Flask Tumbler Bottle (Bottom Right)
    const bottleGroup = new THREE.Group();
    const cylGeo = new THREE.CylinderGeometry(0.42, 0.42, 1.8, 24);
    const cylMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.25, metalness: 0.4 });
    const cylMesh = new THREE.Mesh(cylGeo, cylMat);
    bottleGroup.add(cylMesh);

    // Silver cap
    const capGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.3, 16);
    const capMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.1 });
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.set(0, 1.0, 0);
    bottleGroup.add(capMesh);

    bottleGroup.position.set(6.4, -3.8, -5);
    bottleGroup.userData = { baseY: -3.8, rotSpeed: -0.009, captionId: 'caption-bottle' };
    itemsGroup.add(bottleGroup);
    state.floatingItems.push(bottleGroup);
  }

  /* ──────────────────────────────────────────────────────────────────────────
     4. NEURAL PARTICLE CONSTELLATION & DEEP SPACE STARS
  ────────────────────────────────────────────────────────────────────────── */
  function buildNeuralConstellation() {
    const particleCount = 420;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(0x10b981); // Emerald
    const c2 = new THREE.Color(0xa855f7); // Violet
    const c3 = new THREE.Color(0x38bdf8); // Sky Cyan

    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;
      positions[idx] = (Math.random() - 0.5) * 45;
      positions[idx + 1] = (Math.random() - 0.5) * 35;
      positions[idx + 2] = (Math.random() - 0.5) * 50 - 15;

      const randColor = Math.random() > 0.6 ? c1 : (Math.random() > 0.3 ? c2 : c3);
      colors[idx] = randColor.r;
      colors[idx + 1] = randColor.g;
      colors[idx + 2] = randColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    });

    state.neuralParticles = new THREE.Points(geometry, material);
    state.scene.add(state.neuralParticles);
  }

  /* ──────────────────────────────────────────────────────────────────────────
     5. DOM REFERENCES & SETUP
  ────────────────────────────────────────────────────────────────────────── */
  function setupDomReferences() {
    state.screenContainerEl = document.getElementById('cinematic-screen-container');
    state.laserSweepEl = document.getElementById('c3d-laser-sweep');
    state.telemetryValEl = document.getElementById('c3d-telemetry-val');
  }

  /* ──────────────────────────────────────────────────────────────────────────
     6. MAIN GSAP SCROLLTRIGGER TIMELINE (5 STAGES)
  ────────────────────────────────────────────────────────────────────────── */
  function setupScrollTimeline() {
    const stage = document.getElementById('cinematic-3d-showcase');
    if (!stage) return;

    // Master Scroll-Controlled Scrub Timeline
    state.timeline = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
        onUpdate: (self) => handleScrollProgress(self.progress)
      }
    });

    const phone = state.phoneGroup;
    const tl = state.timeline;

    /* ── STAGE 1: DEEP SPACE ENTRANCE (0.0 -> 0.25) ───────────────────── */
    tl.to(phone.position, {
      z: 0,
      ease: 'power2.out',
      duration: 2.5
    }, 0);

    tl.to(phone.scale, {
      x: 1,
      y: 1,
      z: 1,
      ease: 'power2.out',
      duration: 2.5
    }, 0);

    tl.fromTo(state.chassisMat, 
      { opacity: 0.15 },
      { opacity: 1, duration: 2.5 },
      0
    );

    /* ── STAGE 2: 360° ROTATION (0.25 -> 0.50) ───────────────────────── */
    tl.to(phone.rotation, {
      y: Math.PI * 2, // Full 360 degree spin
      ease: 'none',
      duration: 2.5
    }, 2.5);

    tl.to(phone.rotation, {
      x: 0.22,
      z: -0.12,
      yoyo: true,
      repeat: 1,
      ease: 'sine.inOut',
      duration: 1.25
    }, 2.5);

    /* ── STAGE 3: LINE-BY-LINE WIREFRAME CONSTRUCTION (0.50 -> 0.70) ──── */
    // Glowing wireframe flares up
    tl.to(state.wireframeMat, {
      opacity: 0.95,
      ease: 'power1.in',
      duration: 1.0
    }, 5.0);

    // Chassis transitions to semi-transparent cyber glass
    tl.to(state.chassisMat, {
      opacity: 0.25,
      duration: 1.0
    }, 5.0);

    // Laser sweep scan beam across screen
    if (state.laserSweepEl) {
      tl.fromTo(state.laserSweepEl,
        { top: '15%', opacity: 0 },
        { top: '85%', opacity: 1, duration: 1.8, ease: 'power1.inOut' },
        5.1
      );
      tl.to(state.laserSweepEl, { opacity: 0, duration: 0.2 }, 6.9);
    }

    // Return chassis to solid as wireframe settles
    tl.to(state.chassisMat, {
      opacity: 1,
      duration: 0.8
    }, 6.2);

    tl.to(state.wireframeMat, {
      opacity: 0.15,
      duration: 0.8
    }, 6.2);

    /* ── STAGE 4: INTERFACE ASSEMBLY (0.70 -> 0.88) ──────────────────── */
    // Reveal screen DOM container
    if (state.screenContainerEl) {
      tl.to(state.screenContainerEl, {
        opacity: 1,
        ease: 'power2.out',
        duration: 0.5
      }, 7.0);

      // Staggered reveal of the 5 interface elements:
      // 1. Navigation bar
      tl.to('.phone-ui-nav', { y: 0, opacity: 1, duration: 0.35, ease: 'back.out(1.4)' }, 7.1);
      // 2. Search interface
      tl.to('.phone-ui-search', { y: 0, opacity: 1, duration: 0.35, ease: 'back.out(1.4)' }, 7.3);
      // 3. Lost & Found cards
      tl.to('.phone-ui-cards', { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 7.5);
      // 4. AI matching indicator
      tl.to('.phone-ui-radar', { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.5)' }, 7.8);
      // 5. Safe handover interface
      tl.to('.phone-ui-handover', { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 8.2);
    }

    /* ── STAGE 5: FINAL POSITION & HERO STABILIZATION (0.88 -> 1.0) ──── */
    // Smartphone moves smoothly into its final hero position
    const isDesktop = window.innerWidth >= 1024;
    tl.to(phone.position, {
      x: isDesktop ? 2.4 : 0,
      y: 0,
      z: 0.5,
      ease: 'power2.out',
      duration: 1.2
    }, 8.8);

    if (state.screenContainerEl) {
      tl.to(state.screenContainerEl, {
        left: isDesktop ? 'calc(50% + 155px)' : '50%',
        ease: 'power2.out',
        duration: 1.2
      }, 8.8);
    }

    // Hero title, CTA buttons, metrics reveal
    tl.to('.c3d-hero-overlay', {
      opacity: 1,
      pointerEvents: 'auto',
      duration: 0.8
    }, 9.0);

    // Floating item captions highlight
    tl.to('.c3d-floating-caption', {
      opacity: 1,
      scale: 1,
      stagger: 0.15,
      duration: 0.6
    }, 8.5);
  }

  /* ──────────────────────────────────────────────────────────────────────────
     7. TELEMETRY, STAGE HIGHLIGHTS & PROGRESS HANDLER
  ────────────────────────────────────────────────────────────────────────── */
  function handleScrollProgress(progress) {
    let stageNum = 1;
    let telemetryText = 'STAGE 01: DEEP SPACE ENTRANCE';

    if (progress < 0.25) {
      stageNum = 1;
      const depthVal = Math.round(-600 * (1 - progress / 0.25));
      telemetryText = `STAGE 01: DEEP SPACE [Z-POS: ${depthVal}px]`;
    } else if (progress < 0.50) {
      stageNum = 2;
      const deg = Math.round(((progress - 0.25) / 0.25) * 360);
      telemetryText = `STAGE 02: 360° SPIN [ROTATION: ${deg}°]`;
    } else if (progress < 0.70) {
      stageNum = 3;
      telemetryText = 'STAGE 03: WIREFRAME LASER FORGE [ACTIVE]';
    } else if (progress < 0.88) {
      stageNum = 4;
      telemetryText = 'STAGE 04: UI ASSEMBLY [AI SYNC: 96.4%]';
    } else {
      stageNum = 5;
      telemetryText = 'STAGE 05: HERO SETTLED & VERIFIED';
    }

    if (stageNum !== state.currentStage) {
      state.currentStage = stageNum;
      updateStageDots(stageNum);
    }

    if (state.telemetryValEl) {
      state.telemetryValEl.textContent = telemetryText;
    }

    // Parallax floating lost items drift
    state.floatingItems.forEach((item, i) => {
      item.position.y = item.userData.baseY + Math.sin(progress * 12 + i) * 0.45;
      item.rotation.y = progress * 4 * (i % 2 === 0 ? 1 : -1);
    });

    // Neural stars rotation
    if (state.neuralParticles) {
      state.neuralParticles.rotation.y = progress * 0.8;
      state.neuralParticles.rotation.x = progress * 0.3;
    }
  }

  function updateStageDots(stageNum) {
    document.querySelectorAll('.c3d-stage-dot').forEach((dot) => {
      const dotStage = parseInt(dot.getAttribute('data-stage'), 10);
      if (dotStage === stageNum) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  /* ──────────────────────────────────────────────────────────────────────────
     8. STAGE NAVIGATION JUMPS & BUTTON CONTROLS
  ────────────────────────────────────────────────────────────────────────── */
  function setupStageNavigation() {
    // Stage dots click to scrub
    document.querySelectorAll('.c3d-stage-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const stageNum = parseInt(dot.getAttribute('data-stage'), 10);
        jumpToStage(stageNum);
      });
    });

    // Skip to App
    const skipBtn = document.getElementById('c3d-btn-skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        const feedView = document.getElementById('view-feed');
        if (feedView) {
          feedView.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // Replay 3D Reveal
    const replayBtn = document.getElementById('c3d-btn-replay');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function jumpToStage(stageNum) {
    const stage = document.getElementById('cinematic-3d-showcase');
    if (!stage) return;

    const targets = { 1: 0.05, 2: 0.35, 3: 0.60, 4: 0.78, 5: 0.95 };
    const prog = targets[stageNum] || 0;
    const totalDist = stage.offsetHeight - window.innerHeight;
    const targetScroll = stage.offsetTop + totalDist * prog;

    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  }

  /* ──────────────────────────────────────────────────────────────────────────
     9. INTERACTIVE 3D MOUSE PARALLAX & HOVER SPECULAR TILT
  ────────────────────────────────────────────────────────────────────────── */
  function setupInteractiveMouse() {
    const stage = document.getElementById('cinematic-3d-pin');
    if (!stage) return;

    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      state.mouse.targetX = x * 0.28;
      state.mouse.targetY = y * 0.22;
      state.isHoverActive = true;
    });

    stage.addEventListener('pointerleave', () => {
      state.mouse.targetX = 0;
      state.mouse.targetY = 0;
      state.isHoverActive = false;
    });
  }

  /* ──────────────────────────────────────────────────────────────────────────
     10. CONTINUOUS RENDER LOOP (60/120 FPS SMOOTH ANIMATION)
  ────────────────────────────────────────────────────────────────────────── */
  function startRenderLoop() {
    function animate() {
      requestAnimationFrame(animate);

      // Smooth mouse interpolation (LERP)
      state.mouse.x += (state.mouse.targetX - state.mouse.x) * 0.08;
      state.mouse.y += (state.mouse.targetY - state.mouse.y) * 0.08;

      // Apply subtle interactive tilt when phone is settled in Stage 4/5
      if (state.phoneGroup && state.currentStage >= 4) {
        state.phoneGroup.rotation.y = THREE.MathUtils.lerp(state.phoneGroup.rotation.y, state.mouse.x, 0.08);
        state.phoneGroup.rotation.x = THREE.MathUtils.lerp(state.phoneGroup.rotation.x, -state.mouse.y, 0.08);

        if (state.screenContainerEl) {
          const tiltY = (state.mouse.x * 14).toFixed(2);
          const tiltX = (-state.mouse.y * 10).toFixed(2);
          state.screenContainerEl.style.transform = `translate(-50%, -50%) perspective(900px) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`;
        }
      }

      // Idle ambient floating for lost items
      const time = state.clock ? state.clock.getElapsedTime() : Date.now() * 0.001;
      state.floatingItems.forEach((item, i) => {
        item.rotation.x += item.userData.rotSpeed;
        item.position.y += Math.sin(time * 2 + i) * 0.003;
      });

      if (state.renderer && state.scene && state.camera) {
        state.renderer.render(state.scene, state.camera);
      }
    }

    animate();
  }

  /* ──────────────────────────────────────────────────────────────────────────
     11. ACCESSIBILITY & GRACEFUL STATIC FALLBACK
  ────────────────────────────────────────────────────────────────────────── */
  function applyStaticFallback() {
    const stage = document.getElementById('cinematic-3d-showcase');
    const screen = document.getElementById('cinematic-screen-container');
    const heroOverlay = document.querySelector('.c3d-hero-overlay');

    if (stage) {
      stage.style.minHeight = 'auto';
      stage.style.height = 'auto';
    }

    if (screen) {
      screen.style.opacity = '1';
      screen.style.position = 'relative';
      screen.style.transform = 'none';
      screen.style.margin = '40px auto';
    }

    const reveals = document.querySelectorAll(
      '.phone-ui-nav, .phone-ui-search, .phone-ui-cards, .phone-ui-radar, .phone-ui-handover, .c3d-hero-overlay'
    );
    reveals.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });

    if (heroOverlay) {
      heroOverlay.style.opacity = '1';
      heroOverlay.style.pointerEvents = 'auto';
    }
  }

  // Expose jump helper to window
  window.jumpTo3DStage = jumpToStage;

})();
