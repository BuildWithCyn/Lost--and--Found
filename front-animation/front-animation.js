/**
 * FindBack — Front Animation (Classy 3D Opening Experience)
 * front-animation/front-animation.js
 *
 * Orchestrates a refined, architectural 3D preloader & split-curtain reveal:
 *   1. 3D Starfield & volumetric motes flying forward in Z-depth
 *   2. Concentric 3D gyroscopic orbital rings + beveled glass compass prism
 *   3. Specular metallic sheen sweep across the 3D crest
 *   4. Staggered 3D perspective typography reveal ("FindBack")
 *   5. Split-depth 3D architectural curtain doors parting to reveal the live website
 *
 * Public API:
 *   window.replayFrontAnimation() — replays the front animation on demand
 *
 * Respects prefers-reduced-motion and guarantees scroll unlock.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeTimeline = null;
  let starAnimId = null;
  let failsafeTimer = null;

  /* ── Build Overlay Markup ───────────────────────────────────────────── */
  function createFrontAnimationOverlay() {
    const existing = document.getElementById('fb-front-animation');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'fb-front-animation';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'FindBack 3D Front Animation');

    const wordFirst = 'Find'.split('').map((ch) => `<span class="fa-letter">${ch}</span>`).join('');
    const wordSecond = 'Back'.split('').map((ch) => `<span class="fa-letter accent">${ch}</span>`).join('');

    overlay.innerHTML = `
      <!-- Architectural Split 3D Curtain Panels -->
      <div class="fa-curtain-panel fa-curtain-left"></div>
      <div class="fa-curtain-panel fa-curtain-right"></div>

      <!-- Volumetric Ambient Lights & Depth Floor -->
      <div class="fa-aura fa-aura-emerald"></div>
      <div class="fa-aura fa-aura-cyan"></div>
      <div class="fa-floor-grid"></div>
      <canvas id="fa-starfield-canvas" aria-hidden="true"></canvas>
      <div class="fa-center-seam"></div>

      <!-- Centerpiece 3D Emblem & Brand Reveal -->
      <div class="fa-stage">
        <div class="fa-emblem-rig">
          <div class="fa-orbit-ring fa-orbit-1"><span class="fa-orbit-node"></span></div>
          <div class="fa-orbit-ring fa-orbit-2"><span class="fa-orbit-node"></span></div>
          <div class="fa-orbit-ring fa-orbit-3"></div>

          <div class="fa-crest-prism">
            <div class="fa-crest-layer fa-crest-back"></div>
            <div class="fa-crest-layer fa-crest-mid"></div>
            <div class="fa-crest-layer fa-crest-front">
              <div class="fa-crest-sheen"></div>
              <svg class="fa-crest-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="rgba(52, 211, 153, 0.25)"></polygon>
              </svg>
            </div>
          </div>

          <div class="fa-emblem-shadow"></div>
        </div>

        <div class="fa-brand-block">
          <div class="fa-brand-word" aria-label="FindBack">
            ${wordFirst}${wordSecond}
          </div>
          <div class="fa-brand-divider"></div>
          <p class="fa-brand-tagline">Smart Campus <span>Recovery</span> Ecosystem</p>
        </div>
      </div>

      <!-- Minimalist Progress Bar -->
      <div class="fa-progress-wrap">
        <div class="fa-progress-meta">
          <span>Initializing 3D Grid</span>
          <span class="fa-progress-pct" id="fa-progress-pct">0%</span>
        </div>
        <div class="fa-progress-track">
          <div class="fa-progress-fill" id="fa-progress-fill"></div>
        </div>
      </div>

      <!-- Skip Button -->
      <button type="button" id="fa-skip-btn" aria-label="Skip front animation">
        <span>Skip Intro</span>
        <span aria-hidden="true">&rarr;</span>
      </button>
    `;

    document.body.prepend(overlay);
    return overlay;
  }

  /* ── Subtle 3D Depth Starfield Canvas ───────────────────────────────── */
  function startStarfield(canvas) {
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!document.body.contains(canvas)) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const count = Math.min(75, Math.floor((w * h) / 18000));
    const stars = Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * w * 1.4,
      y: (Math.random() - 0.5) * h * 1.4,
      z: Math.random() * 900 + 80,
      hue: Math.random() > 0.35 ? '52, 211, 153' : '34, 211, 238',
      size: Math.random() * 1.6 + 0.6
    }));

    function frame() {
      if (!document.body.contains(canvas)) {
        window.removeEventListener('resize', onResize);
        return;
      }
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.z -= 4.2;
        if (s.z <= 12) {
          s.z = 920;
          s.x = (Math.random() - 0.5) * w * 1.4;
          s.y = (Math.random() - 0.5) * h * 1.4;
        }
        const scale = 320 / s.z;
        const sx = cx + s.x * scale;
        const sy = cy + s.y * scale;
        if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;

        const alpha = Math.min(0.85, (1 - s.z / 920) * 0.9);
        const r = Math.max(0.5, s.size * scale * 0.7);

        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.hue}, ${alpha})`;
        ctx.fill();
      }

      starAnimId = requestAnimationFrame(frame);
    }

    starAnimId = requestAnimationFrame(frame);
  }

  /* ── Lock / Unlock Page Scroll Cleanly ──────────────────────────────── */
  function lockScroll() {
    document.documentElement.classList.add('fa-scroll-locked');
    document.body.classList.add('fa-scroll-locked');
  }

  function unlockScroll() {
    document.documentElement.classList.remove('fa-scroll-locked');
    document.body.classList.remove('fa-scroll-locked');
  }

  /* ── Finish & Clean Up ──────────────────────────────────────────────── */
  function finishFrontAnimation(overlay) {
    if (failsafeTimer) {
      clearTimeout(failsafeTimer);
      failsafeTimer = null;
    }
    if (starAnimId) {
      cancelAnimationFrame(starAnimId);
      starAnimId = null;
    }
    unlockScroll();

    if (overlay) {
      overlay.classList.add('is-finished');
      setTimeout(() => {
        if (overlay.parentNode) overlay.remove();
        if (typeof ScrollTrigger !== 'undefined') {
          try { ScrollTrigger.refresh(); } catch (e) {}
        }
      }, 120);
    }
  }

  /* ── Play the Classy 3D Front Animation Sequence ────────────────────── */
  function playFrontAnimation() {
    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
    }

    const overlay = createFrontAnimationOverlay();
    const skipBtn = overlay.querySelector('#fa-skip-btn');

    // Reduced-motion or missing-GSAP graceful fallback
    if (prefersReducedMotion || typeof gsap === 'undefined') {
      overlay.style.opacity = '1';
      setTimeout(() => {
        overlay.style.opacity = '0';
        setTimeout(() => finishFrontAnimation(overlay), 260);
      }, 180);
      return;
    }

    lockScroll();
    startStarfield(overlay.querySelector('#fa-starfield-canvas'));

    // Absolute failsafe so scroll is never blocked
    failsafeTimer = setTimeout(() => {
      finishFrontAnimation(overlay);
    }, 6500);

    const prism = overlay.querySelector('.fa-crest-prism');
    const sheen = overlay.querySelector('.fa-crest-sheen');
    const orbit1 = overlay.querySelector('.fa-orbit-1');
    const orbit2 = overlay.querySelector('.fa-orbit-2');
    const orbit3 = overlay.querySelector('.fa-orbit-3');
    const letters = overlay.querySelectorAll('.fa-letter');
    const divider = overlay.querySelector('.fa-brand-divider');
    const tagline = overlay.querySelector('.fa-brand-tagline');
    const seam = overlay.querySelector('.fa-center-seam');
    const curtainL = overlay.querySelector('.fa-curtain-left');
    const curtainR = overlay.querySelector('.fa-curtain-right');
    const stage = overlay.querySelector('.fa-stage');
    const progressWrap = overlay.querySelector('.fa-progress-wrap');
    const fillEl = overlay.querySelector('#fa-progress-fill');
    const pctEl = overlay.querySelector('#fa-progress-pct');
    const auras = overlay.querySelectorAll('.fa-aura');

    // Initial 3D states
    gsap.set(prism, { z: -480, scale: 0.35, rotateY: -210, rotateX: 28, opacity: 0 });
    gsap.set(orbit1, { z: -380, scale: 0.25, rotateX: 72, rotateY: -22, rotateZ: 0, opacity: 0 });
    gsap.set(orbit2, { z: -380, scale: 0.25, rotateX: -58, rotateY: 32, rotateZ: 45, opacity: 0 });
    gsap.set(orbit3, { z: -380, scale: 0.25, rotateX: 24, rotateY: 56, rotateZ: -30, opacity: 0 });
    gsap.set(letters, { y: 42, rotateX: 60, opacity: 0 });
    gsap.set(divider, { scaleX: 0, opacity: 0 });
    gsap.set(tagline, { y: 14, opacity: 0, letterSpacing: '0.45em' });
    gsap.set(seam, { height: '0%', opacity: 0 });

    // Subtle pointer parallax on the 3D rig
    const onMouseMove = (e) => {
      if (!overlay || overlay.classList.contains('is-finished')) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(stage, {
        rotateY: nx * 6,
        rotateX: -ny * 5,
        duration: 0.6,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    };
    overlay.addEventListener('mousemove', onMouseMove, { passive: true });

    const progressCounter = { val: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        overlay.removeEventListener('mousemove', onMouseMove);
        finishFrontAnimation(overlay);
      }
    });
    activeTimeline = tl;

    // Skip handler cleanly fast-forwards to architectural curtain reveal
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        overlay.removeEventListener('mousemove', onMouseMove);
        tl.kill();
        gsap.to([stage, progressWrap, skipBtn, auras], {
          opacity: 0,
          duration: 0.22,
          ease: 'power2.in'
        });
        gsap.to(curtainL, {
          xPercent: -102,
          rotateY: 16,
          duration: 0.55,
          ease: 'power3.inOut'
        });
        gsap.to(curtainR, {
          xPercent: 102,
          rotateY: -16,
          duration: 0.55,
          ease: 'power3.inOut',
          onComplete: () => finishFrontAnimation(overlay)
        });
      });
    }

    // ── ACT I: 3D Gyroscope & Glass Crest Emergence (0.0s – 1.25s) ──
    tl.to(progressCounter, {
      val: 100,
      duration: 2.05,
      ease: 'power2.inOut',
      onUpdate: () => {
        const rounded = Math.round(progressCounter.val);
        if (pctEl) pctEl.textContent = rounded + '%';
        if (fillEl) fillEl.style.width = rounded + '%';
      }
    }, 0);

    tl.to([orbit1, orbit2, orbit3], {
      z: 0,
      scale: 1,
      opacity: 1,
      duration: 1.05,
      stagger: 0.08,
      ease: 'power3.out'
    }, 0.05);

    tl.to(orbit1, { rotateZ: 140, duration: 2.3, ease: 'none' }, 0.05);
    tl.to(orbit2, { rotateZ: -115, duration: 2.3, ease: 'none' }, 0.05);
    tl.to(orbit3, { rotateZ: 95, duration: 2.3, ease: 'none' }, 0.05);

    tl.to(prism, {
      z: 18,
      scale: 1,
      rotateY: 0,
      rotateX: 0,
      opacity: 1,
      duration: 1.15,
      ease: 'expo.out'
    }, 0.12);

    // Specular metallic sheen sweep across the 3D crest
    tl.to(sheen, {
      left: '140%',
      duration: 0.75,
      ease: 'power2.inOut'
    }, 0.85);

    // ── ACT II: Editorial 3D Typography Reveal (0.62s – 1.65s) ────────
    tl.to(letters, {
      y: 0,
      rotateX: 0,
      opacity: 1,
      stagger: 0.045,
      duration: 0.65,
      ease: 'back.out(1.4)'
    }, 0.62);

    tl.to(divider, {
      scaleX: 1,
      opacity: 1,
      duration: 0.6,
      ease: 'power3.out'
    }, 0.92);

    tl.to(tagline, {
      y: 0,
      opacity: 1,
      letterSpacing: '0.28em',
      duration: 0.7,
      ease: 'power2.out'
    }, 1.02);

    // ── ACT III: Luminous Seam & 3D Architectural Split Curtain (1.98s – 3.17s)
    tl.to(seam, {
      height: '100%',
      opacity: 1,
      duration: 0.36,
      ease: 'power2.inOut'
    }, 1.98);

    tl.to([progressWrap, skipBtn], {
      opacity: 0,
      y: 10,
      duration: 0.25,
      ease: 'power2.in'
    }, 2.05);

    tl.to(stage, {
      scale: 1.08,
      z: 90,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.in'
    }, 2.15);

    tl.to([seam, auras, overlay.querySelector('.fa-floor-grid'), overlay.querySelector('#fa-starfield-canvas')], {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.out'
    }, 2.3);

    tl.to(curtainL, {
      xPercent: -104,
      rotateY: 22,
      duration: 0.85,
      ease: 'power4.inOut'
    }, 2.32);

    tl.to(curtainR, {
      xPercent: 104,
      rotateY: -22,
      duration: 0.85,
      ease: 'power4.inOut'
    }, 2.32);
  }

  /* ── Initialize & Expose Replay API ─────────────────────────────────── */
  window.replayFrontAnimation = playFrontAnimation;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', playFrontAnimation);
  } else {
    playFrontAnimation();
  }
})();
