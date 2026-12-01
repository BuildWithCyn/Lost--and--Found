/**
 * FindBack Neural Atmosphere Engine
 * 
 * Features:
 * - Deep navy & dark teal reactive neural constellation
 * - Subtle floating particles with distance-based synaptic lines
 * - AI-powered lost-item detection radar scanning pulses & node pings
 * - Aurora-responsive spatial lighting
 * - Zero external dependencies, GPU-efficient canvas rendering
 * - Accessible with prefers-reduced-motion support
 * - Automatic pause/resume on background tab
 */

(function () {
  'use strict';

  // Check reduced motion preference
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionQuery.matches;

  motionQuery.addEventListener('change', (e) => {
    prefersReducedMotion = e.matches;
    if (prefersReducedMotion) {
      stopAnimation();
      renderStaticFrame();
    } else {
      startAnimation();
    }
  });

  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  // Viewport state
  let width = 0;
  let height = 0;
  let dpr = 1;
  let animationFrameId = null;
  let isRunning = false;

  // Mouse interaction
  const mouse = {
    x: -9999,
    y: -9999,
    radius: 130,
    active: false
  };

  // Particles config
  let particles = [];
  const COLOR_PALETTES = [
    { r: 167, g: 139, b: 250 }, // Violet-400  (#a78bfa)  — matches new BG aurora
    { r: 216, g: 180, b: 254 }, // Violet-200  (#d8b4fe)  — lighter violet
    { r: 236, g: 72,  b: 153 }, // Rose-500    (#ec4899)  — pink glow
    { r: 251, g: 191, b: 36  }, // Amber-400   (#fbbf24)  — warm gold
    { r: 192, g: 132, b: 252 }, // Purple-400  (#c084fc)  — mid-purple
  ];

  // AI Radar Pulse System
  const radar = {
    active: true,
    x: 0,
    y: 0,
    radius: 0,
    maxRadius: 0,
    speed: 1.8,
    angle: 0,
    angleSpeed: 0.008,
    interval: 8000, // New pulse every 8 seconds
    lastPulseTime: 0,
    pings: [] // Active node detection pings
  };

  class Particle {
    constructor(w, h) {
      this.reset(w, h, true);
    }

    reset(w, h, randomPosition = false) {
      this.x = randomPosition ? Math.random() * w : (Math.random() > 0.5 ? 0 : w);
      this.y = randomPosition ? Math.random() * h : (Math.random() > 0.5 ? 0 : h);
      
      // Gentle, calm velocity
      const speed = 0.18 + Math.random() * 0.32;
      const angle = Math.random() * Math.PI * 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;

      this.radius = 1.2 + Math.random() * 1.6;
      this.baseAlpha = 0.25 + Math.random() * 0.45;
      this.alpha = this.baseAlpha;
      
      this.color = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
      
      // Pulse animation for organic breathing effect
      this.pulsePhase = Math.random() * Math.PI * 2;
      this.pulseSpeed = 0.015 + Math.random() * 0.02;

      // Detection ping reaction
      this.isPinged = false;
      this.pingIntensity = 0;
      this.pingRadius = 0;
    }

    update(w, h) {
      if (!prefersReducedMotion) {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap edges smoothly
        const padding = 20;
        if (this.x < -padding) this.x = w + padding;
        if (this.x > w + padding) this.x = -padding;
        if (this.y < -padding) this.y = h + padding;
        if (this.y > h + padding) this.y = -padding;

        // Subtle breathing glow
        this.pulsePhase += this.pulseSpeed;
        const breath = Math.sin(this.pulsePhase) * 0.15;
        this.alpha = Math.max(0.1, Math.min(1, this.baseAlpha + breath));

        // Radar ping decay
        if (this.pingIntensity > 0) {
          this.pingIntensity *= 0.94;
          this.pingRadius += 0.4;
          if (this.pingIntensity < 0.02) {
            this.pingIntensity = 0;
            this.isPinged = false;
          }
        }

        // Mouse gentle repulsion / interaction
        if (mouse.active) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius && dist > 0) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= (dx / dist) * force * 0.8;
            this.y -= (dy / dist) * force * 0.8;
          }
        }
      }
    }

    draw(context) {
      const { r, g, b } = this.color;
      let effectiveAlpha = this.alpha;
      let effectiveRadius = this.radius;

      // If pinged by AI radar pulse, boost brightness & draw ping halo
      if (this.pingIntensity > 0) {
        effectiveAlpha = Math.min(1, this.alpha + this.pingIntensity * 0.8);
        effectiveRadius = this.radius * (1 + this.pingIntensity * 0.8);

        // Expanding echo ring representing item detection
        context.beginPath();
        context.arc(this.x, this.y, this.radius + this.pingRadius, 0, Math.PI * 2);
        context.strokeStyle = `rgba(45, 212, 191, ${this.pingIntensity * 0.45})`;
        context.lineWidth = 1;
        context.stroke();
      }

      // Outer soft glow
      context.beginPath();
      context.arc(this.x, this.y, effectiveRadius * 2.2, 0, Math.PI * 2);
      context.fillStyle = `rgba(${r}, ${g}, ${b}, ${effectiveAlpha * 0.22})`;
      context.fill();

      // Core particle
      context.beginPath();
      context.arc(this.x, this.y, effectiveRadius, 0, Math.PI * 2);
      context.fillStyle = `rgba(${r}, ${g}, ${b}, ${effectiveAlpha})`;
      context.fill();
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    ctx.scale(dpr, dpr);

    // Scale particle count based on screen area (optimized for 60fps mobile & desktop)
    const isMobile = width < 768;
    const targetCount = isMobile 
      ? Math.floor(Math.max(28, Math.min(45, (width * height) / 18000)))
      : Math.floor(Math.max(55, Math.min(90, (width * height) / 16000)));

    if (particles.length < targetCount) {
      while (particles.length < targetCount) {
        particles.push(new Particle(width, height));
      }
    } else if (particles.length > targetCount) {
      particles.length = targetCount;
    }

    // Set radar center (positioned slightly top-right or center for visual balance)
    radar.x = width * 0.52;
    radar.y = height * 0.38;
    radar.maxRadius = Math.sqrt(width * width + height * height) * 0.72;
    radar.radius = 0;
  }

  function initRadarPulse(now) {
    radar.radius = 0;
    radar.lastPulseTime = now;
    // Vary radar origin subtly across campus hubs
    const hubOffsets = [
      { x: 0.50, y: 0.36 },
      { x: 0.35, y: 0.45 },
      { x: 0.65, y: 0.32 },
      { x: 0.48, y: 0.52 }
    ];
    const pick = hubOffsets[Math.floor(Math.random() * hubOffsets.length)];
    radar.x = width * pick.x;
    radar.y = height * pick.y;
    radar.maxRadius = Math.sqrt(width * width + height * height) * 0.75;
  }

  function updateAndDrawRadar(now) {
    if (prefersReducedMotion) return;

    if (now - radar.lastPulseTime > radar.interval) {
      initRadarPulse(now);
    }

    radar.angle += radar.angleSpeed;

    if (radar.radius < radar.maxRadius) {
      radar.radius += radar.speed;

      // Calculate fade based on distance
      const progress = radar.radius / radar.maxRadius;
      const pulseAlpha = Math.max(0, (1 - progress) * 0.16);

      if (pulseAlpha > 0.005) {
        // Soft outer scanning wavefront — violet
        ctx.beginPath();
        ctx.arc(radar.x, radar.y, radar.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167, 139, 250, ${pulseAlpha})`;   /* violet-400 */
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Subtle secondary inner ambient wave — rose-pink
        ctx.beginPath();
        ctx.arc(radar.x, radar.y, Math.max(0, radar.radius - 8), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(236, 72, 153, ${pulseAlpha * 0.45})`;   /* rose-500 */
        ctx.lineWidth = 4;
        ctx.stroke();

        // Very soft rotating AI scanning sector
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(radar.x, radar.y);
        ctx.arc(radar.x, radar.y, Math.min(radar.radius, 320), radar.angle, radar.angle + Math.PI * 0.22);
        ctx.closePath();
        const sectorGradient = ctx.createRadialGradient(
          radar.x, radar.y, 0,
          radar.x, radar.y, Math.min(radar.radius, 320)
        );
        sectorGradient.addColorStop(0, `rgba(109, 40, 217, ${pulseAlpha * 0.3})`);    /* violet-700 */
        sectorGradient.addColorStop(0.7, `rgba(167, 139, 250, ${pulseAlpha * 0.1})`); /* violet-400 */
        sectorGradient.addColorStop(1, 'rgba(236, 72, 153, 0)');                       /* rose fade */
        ctx.fillStyle = sectorGradient;
        ctx.fill();
        ctx.restore();

        // Check intersection with particles (trigger AI detection pings)
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = p.x - radar.x;
          const dy = p.y - radar.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // If wavefront passes the node, trigger detection glow
          if (Math.abs(dist - radar.radius) < 14 && !p.isPinged) {
            p.isPinged = true;
            p.pingIntensity = 1.0;
            p.pingRadius = 0;
          }
        }
      }
    }
  }

  function drawConnections() {
    const isMobile = width < 768;
    const maxDistance = isMobile ? 95 : 135;
    const maxDistSq = maxDistance * maxDistance;

    // Connect particles
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;

        // Skip costly sqrt if out of bounding box
        if (Math.abs(dx) > maxDistance || Math.abs(dy) > maxDistance) continue;

        const distSq = dx * dx + dy * dy;
        if (distSq < maxDistSq) {
          const dist = Math.sqrt(distSq);
          const alphaRatio = (1 - dist / maxDistance);
          // Very subtle, non-intrusive filaments
          const lineAlpha = alphaRatio * alphaRatio * 0.16;

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);

          // Subtle gradient between particle colors — violet filaments
          ctx.strokeStyle = `rgba(167, 139, 250, ${lineAlpha})`;   /* violet-400 */
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      // Connect to mouse if active
      if (mouse.active) {
        const mdx = p1.x - mouse.x;
        const mdy = p1.y - mouse.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        const mouseMaxDist = mouse.radius;
        if (mDistSq < mouseMaxDist * mouseMaxDist) {
          const mDist = Math.sqrt(mDistSq);
          const mAlpha = (1 - mDist / mouseMaxDist) * 0.28;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(236, 72, 153, ${mAlpha})`;   /* rose-500 mouse trail */
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  function renderFrame(now) {
    ctx.clearRect(0, 0, width, height);

    // 1. Draw neural network connections
    drawConnections();

    // 2. Draw radar scanning pulse & AI detection pings
    updateAndDrawRadar(now);

    // 3. Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      particles[i].update(width, height);
      particles[i].draw(ctx);
    }
  }

  function loop(timestamp) {
    if (!isRunning) return;
    renderFrame(timestamp);
    animationFrameId = requestAnimationFrame(loop);
  }

  function startAnimation() {
    if (!isRunning && !prefersReducedMotion) {
      isRunning = true;
      initRadarPulse(performance.now());
      animationFrameId = requestAnimationFrame(loop);
    }
  }

  function stopAnimation() {
    isRunning = false;
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  function renderStaticFrame() {
    ctx.clearRect(0, 0, width, height);
    drawConnections();
    for (let i = 0; i < particles.length; i++) {
      particles[i].draw(ctx);
    }
  }

  // Window event listeners
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      resize();
      if (prefersReducedMotion) {
        renderStaticFrame();
      }
    }, 150);
  }, { passive: true });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.active = false;
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
      mouse.active = true;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    mouse.active = false;
  }, { passive: true });

  // Handle tab visibility (battery optimization)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAnimation();
    } else {
      if (!prefersReducedMotion) {
        startAnimation();
      }
    }
  });

  // Initialize
  function init() {
    resize();
    if (prefersReducedMotion) {
      renderStaticFrame();
    } else {
      startAnimation();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
