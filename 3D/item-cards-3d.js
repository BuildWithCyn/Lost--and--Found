/**
 * FindBack — Cinematic 3D Item Card Scroll Reveal Engine
 * 3D/item-cards-3d.js
 *
 * Visual Sequence:
 *   1. Deep Space Emergence: Cards appear deep inside the screen (Z: -2000px, Scale: 0.1)
 *   2. 360° Spatial Rotation: Full 360-degree spin around Y-axis with dynamic X/Z pitch and roll
 *   3. Line-by-Line Construction: Luminous laser wireframe draws the card perimeter line-by-line
 *   4. Progressive Solidification: Card content materializes as the laser sweeps across
 *   5. Smooth Docking: Cards decelerate and settle into their exact responsive CSS grid positions
 *   6. Interactive 3D Tilt: Settled cards respond to cursor movement with realistic 3D specular tilt
 */

(function () {
  'use strict';

  const gridSelector = '#items-grid';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let context = null;

  function dispose() {
    if (context) {
      context.revert();
      context = null;
    }
    const grid = document.querySelector(gridSelector);
    if (grid) {
      grid.querySelectorAll('.card-wireframe-frame').forEach((el) => el.remove());
    }
  }

  function injectWireframe(card) {
    if (card.querySelector('.card-wireframe-frame')) return;

    const frame = document.createElement('div');
    frame.className = 'card-wireframe-frame';
    frame.setAttribute('aria-hidden', 'true');

    frame.innerHTML = `
      <svg class="card-wireframe-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        <rect x="1" y="1" width="98" height="98" rx="7" ry="7" pathLength="100" class="card-wireframe-rect" />
      </svg>
      <div class="card-laser-scanner"></div>
    `;

    card.appendChild(frame);
  }

  function initialize() {
    dispose();

    const grid = document.querySelector(gridSelector);
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.item-card'));
    if (!cards.length) return;

    // Accessibility guard: static cards when reduced motion or no GSAP
    if (reduceMotion.matches || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      cards.forEach((card) => {
        card.style.transform = 'none';
        card.style.opacity = '1';
      });
      return;
    }

    // Inject wireframe structure into each card
    cards.forEach((card) => injectWireframe(card));

    context = gsap.context(() => {
      // Perspective origin setup
      gsap.set(grid, { perspective: 2200, transformStyle: 'preserve-3d' });

      // Staggered emergence trajectories
      const trajectories = [
        { z: -1900, rotY: -360, rotX: 32, rotZ: -14, scale: 0.10, x: -140, y: 110 },
        { z: -2200, rotY: 360, rotX: -28, rotZ: 12, scale: 0.08, x: 130, y: -90 },
        { z: -1700, rotY: -360, rotX: 26, rotZ: 15, scale: 0.12, x: -110, y: -120 },
        { z: -2050, rotY: 360, rotX: -34, rotZ: -12, scale: 0.09, x: 120, y: 130 }
      ];

      // Initial state: deep inside screen, 360° rotated, wireframe unconstructed
      cards.forEach((card, index) => {
        const traj = trajectories[index % trajectories.length];
        const innerContent = card.firstElementChild;
        const wireframeRect = card.querySelector('.card-wireframe-rect');
        const laserScanner = card.querySelector('.card-laser-scanner');

        gsap.set(card, {
          transformOrigin: '50% 50%',
          transformStyle: 'preserve-3d',
          z: traj.z,
          x: traj.x,
          y: traj.y,
          rotationY: traj.rotY,
          rotationX: traj.rotX,
          rotationZ: traj.rotZ,
          scale: traj.scale,
          opacity: 0
        });

        if (innerContent) {
          gsap.set(innerContent, { opacity: 0.15 });
        }

        if (wireframeRect) {
          gsap.set(wireframeRect, { strokeDashoffset: 100, strokeOpacity: 1 });
        }

        if (laserScanner) {
          gsap.set(laserScanner, { top: '-10%', opacity: 0 });
        }
      });

      // Master Scroll-Controlled Scrub Timeline
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: grid,
          start: 'top 88%',
          end: () => `+=${Math.max(window.innerHeight * 1.5, cards.length * 120)}`,
          scrub: 1.2,
          invalidateOnRefresh: true
        }
      });

      // ── PHASE 1: EMERGENCE FROM DEEP SPACE & 360° ROTATION (Duration: 2.2) ──
      tl.to(cards, {
        x: 0,
        y: 0,
        z: 42,
        rotationY: 0, // Full 360° rotation completed
        rotationX: 0,
        rotationZ: 0,
        scale: 1.04,
        opacity: 1,
        stagger: { each: 0.14, from: 'start' },
        duration: 2.2,
        ease: 'power3.out'
      }, 0);

      // ── PHASE 2: LINE-BY-LINE WIREFRAME CONSTRUCTION & LASER FORGE ──
      cards.forEach((card, i) => {
        const wireframeRect = card.querySelector('.card-wireframe-rect');
        const laserScanner = card.querySelector('.card-laser-scanner');
        const innerContent = card.firstElementChild;
        const startTime = 0.5 + i * 0.14;

        // Line-by-line perimeter drawing
        if (wireframeRect) {
          tl.to(wireframeRect, {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: 'power2.inOut'
          }, startTime);

          // Fade wireframe to subtle highlight
          tl.to(wireframeRect, {
            strokeOpacity: 0.35,
            duration: 0.8
          }, startTime + 1.4);
        }

        // Laser scan sweep down the card
        if (laserScanner) {
          tl.fromTo(laserScanner,
            { top: '0%', opacity: 0 },
            { top: '100%', opacity: 1, duration: 1.2, ease: 'power1.inOut' },
            startTime + 0.2
          );
          tl.to(laserScanner, { opacity: 0, duration: 0.3 }, startTime + 1.4);
        }

        // Card content materialization
        if (innerContent) {
          tl.to(innerContent, {
            opacity: 1,
            duration: 1.2,
            ease: 'power1.out'
          }, startTime + 0.4);
        }
      });

      // ── PHASE 3: SMOOTH SETTLING INTO FINAL GRID (Duration: 0.8) ──
      tl.to(cards, {
        z: 0,
        scale: 1,
        duration: 0.9,
        ease: 'back.out(1.2)',
        stagger: { each: 0.08, from: 'start' }
      }, 2.4);

      // ── PHASE 4: INTERACTIVE 3D CURSOR TILT ON SETTLED CARDS ──
      setupCardHoverTilt(cards);

      ScrollTrigger.refresh();
    }, grid);
  }

  function setupCardHoverTilt(cards) {
    cards.forEach((card) => {
      let isHovered = false;

      card.addEventListener('pointermove', (e) => {
        isHovered = true;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        gsap.to(card, {
          rotationY: x * 14,
          rotationX: -y * 14,
          z: 16,
          scale: 1.02,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });

      card.addEventListener('pointerleave', () => {
        isHovered = false;
        gsap.to(card, {
          rotationY: 0,
          rotationX: 0,
          z: 0,
          scale: 1,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    });
  }

  function refresh() {
    window.requestAnimationFrame(initialize);
  }

  window.FindBackItemCards3D = { refresh, destroy: dispose };
  document.addEventListener('DOMContentLoaded', refresh, { once: true });
  reduceMotion.addEventListener?.('change', refresh);
})();
