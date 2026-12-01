/**
 * FindBack — Cinematic Scroll-Triggered Storytelling Engine
 * Powered by GSAP & ScrollTrigger
 * 
 * Features:
 * - Immersive dark futuristic hero entrance sequence
 * - Multi-layer parallax for drifting lost items
 * - Pinned interactive AI holographic correlation scanner
 * - Animated SVG campus nodal network with live pulse telemetry
 * - Interactive 3-stage cryptographic safe handover journey
 * - High-impact kinetic counter milestones
 * - Graceful fallback & prefers-reduced-motion compliance
 * - Non-hijacking natural scrolling architecture
 */

(function () {
  'use strict';

  // Check user preference for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Initialize once DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    initCinematicExperience();
  });

  function initCinematicExperience() {
    if (typeof lucide !== 'undefined') {
      try { lucide.createIcons(); } catch(e) {}
    }

    // If GSAP is not loaded or reduced motion is preferred, apply graceful static view
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || prefersReducedMotion) {
      applyGracefulFallback();
      return;
    }

    try {
      gsap.registerPlugin(ScrollTrigger);
      setupHeroAnimations();
      setupStoryAiScanner();
      setupStoryCampusNetwork();
      setupStorySafeHandover();
      setupStoryCommunityCounters();
      setupStoryFinalCta();
      setupSmoothNavigationHooks();
    } catch (e) {
      console.warn('[FindBack Cinematic] GSAP initialization fallback active:', e);
      applyGracefulFallback();
    }
  }

  /**
   * 1. Hero Section Entrance Sequence
   */
  function setupHeroAnimations() {
    const hero = document.getElementById('hero-banner');
    if (!hero) return;

    // If 3D cinematic showcase is active, let the 3D reveal engine control hero scroll timing
    if (document.getElementById('cinematic-3d-showcase')) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });

    // Logo entrance
    tl.fromTo('.hero-logo-badge', 
      { scale: 0.75, opacity: 0, rotation: -12 },
      { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: 'back.out(1.7)' }
    );

    // Glowing badge
    tl.fromTo('.hero-top-badge',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 },
      '-=0.6'
    );

    // Split text headline staggered entrance
    tl.fromTo('.hero-title-line',
      { y: 35, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.15, duration: 0.8 },
      '-=0.4'
    );

    // Subtitle
    tl.fromTo('.hero-subtitle',
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      '-=0.5'
    );

    // CTA action buttons
    tl.fromTo('.hero-cta-btn',
      { y: 20, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.6 },
      '-=0.4'
    );

    // Hero metrics
    tl.fromTo('.hero-metric-item',
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.6 },
      '-=0.3'
    );

    // Subtle ambient floating motion for hero light accents
    gsap.to('.hero-glow-orb-1', {
      x: 25,
      y: -20,
      duration: 7,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to('.hero-glow-orb-2', {
      x: -30,
      y: 25,
      duration: 9,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }

  /**
   * 2. Section 1: LOST SOMETHING? (Parallax Item Drift)
   */
  function setupStoryLostParallax() {
    const section = document.getElementById('story-lost');
    if (!section) return;

    // Header reveal
    gsap.fromTo(section.querySelectorAll('.story-reveal'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Parallax floating belongings: AirPods, Hydro Flask, ID Badge
    gsap.to('#lost-parallax-item-1', {
      y: -60,
      rotation: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.2
      }
    });

    gsap.to('#lost-parallax-item-2', {
      y: 50,
      rotation: 6,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8
      }
    });

    gsap.to('#lost-parallax-item-3', {
      y: -35,
      rotation: -4,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
      }
    });

    // Staggered pain points cards
    gsap.fromTo(section.querySelectorAll('.lost-pain-card'),
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#lost-pain-grid',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  /**
   * 3. Section 2: AI-POWERED DISCOVERY (Holographic Scanner Beam & Dial Scrub)
   */
  function setupStoryAiScanner() {
    const section = document.getElementById('story-ai');
    if (!section) return;

    // Header reveal
    gsap.fromTo(section.querySelectorAll('.story-reveal'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Dual card comparison scale and entrance
    gsap.fromTo('#ai-scanner-left-card',
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#ai-scanner-stage',
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    gsap.fromTo('#ai-scanner-right-card',
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#ai-scanner-stage',
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Scrub the AI laser beam vertically across the scanner viewport
    gsap.fromTo('#ai-laser-beam',
      { top: '0%' },
      {
        top: '95%',
        ease: 'none',
        scrollTrigger: {
          trigger: '#ai-scanner-stage',
          start: 'top 65%',
          end: 'bottom 35%',
          scrub: 0.5
        }
      }
    );

    // Animate AI Match Confidence Gauge & Dial Number
    const matchCounter = { val: 0 };
    const dialEl = document.getElementById('ai-match-dial-number');
    const ringEl = document.getElementById('ai-match-dial-ring');

    ScrollTrigger.create({
      trigger: '#ai-scanner-stage',
      start: 'top 70%',
      onEnter: () => {
        gsap.to(matchCounter, {
          val: 96.4,
          duration: 2.2,
          ease: 'power2.out',
          onUpdate: () => {
            if (dialEl) dialEl.textContent = matchCounter.val.toFixed(1) + '%';
            if (ringEl) {
              const circumference = 2 * Math.PI * 42; // r=42 -> ~263.89
              const offset = circumference - (circumference * (matchCounter.val / 100));
              ringEl.style.strokeDashoffset = offset;
            }
          }
        });
      }
    });

    // Correlation points staggered reveal
    gsap.fromTo('.ai-correlation-pill',
      { scale: 0.85, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        stagger: 0.15,
        duration: 0.6,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: '#ai-correlation-pills',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  /**
   * 4. Section 3: SMART CAMPUS NETWORK (Nodes & Connection Arcs)
   */
  function setupStoryCampusNetwork() {
    const section = document.getElementById('story-network');
    if (!section) return;

    // Header reveal
    gsap.fromTo(section.querySelectorAll('.story-reveal'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // SVG Connection lines dash drawing
    const networkPaths = section.querySelectorAll('.network-connection-line');
    networkPaths.forEach((path) => {
      const length = path.getTotalLength ? path.getTotalLength() : 400;
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'power2.inOut',
        duration: 1.6,
        scrollTrigger: {
          trigger: '#campus-network-stage',
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Staggered node beacon pop-in
    gsap.fromTo('.network-node-beacon',
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        stagger: 0.1,
        duration: 0.6,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: '#campus-network-stage',
          start: 'top 70%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Network telemetry cards reveal
    gsap.fromTo('.network-hub-card',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#network-hubs-grid',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  /**
   * 5. Section 4: SAFE HANDOVER (3-Step Cryptographic Verification Progression)
   */
  function setupStorySafeHandover() {
    const section = document.getElementById('story-handover');
    if (!section) return;

    // Header reveal
    gsap.fromTo(section.querySelectorAll('.story-reveal'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Handover Steps Card Progression
    const steps = section.querySelectorAll('.handover-step-card');
    steps.forEach((step, idx) => {
      gsap.fromTo(step,
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: idx * 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#handover-steps-container',
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Simulated Smart Locker Status Progression
    const lockerVisual = document.getElementById('smart-locker-sim');
    if (lockerVisual) {
      ScrollTrigger.create({
        trigger: lockerVisual,
        start: 'top 75%',
        onEnter: () => {
          simulateLockerUnlockAnimation();
        }
      });
    }
  }

  function simulateLockerUnlockAnimation() {
    const statusText = document.getElementById('sim-locker-status');
    const badge = document.getElementById('sim-locker-badge');
    const icon = document.getElementById('sim-locker-icon');

    if (!statusText || !badge) return;

    // Phase 1: Verifying Token
    setTimeout(() => {
      statusText.textContent = 'AUTHENTICATING HANDSHAKE TOKEN...';
      badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all';
    }, 800);

    // Phase 2: Verified & Compartment Open
    setTimeout(() => {
      statusText.textContent = 'COMPARTMENT #04 UNLOCKED — REUNITED';
      badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 transition-all shadow-lg shadow-emerald-500/20';
      if (icon) {
        icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-unlock text-emerald-400"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>';
      }
    }, 2000);
  }

  /**
   * 6. Section 5: COMMUNITY IMPACT (Animated Kinetic Counters)
   */
  function setupStoryCommunityCounters() {
    const section = document.getElementById('story-impact');
    if (!section) return;

    // Header reveal
    gsap.fromTo(section.querySelectorAll('.story-reveal'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Kinetic Stat Counter Cards
    gsap.fromTo('.impact-stat-card',
      { y: 45, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#impact-stats-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Count up for numbers
    ScrollTrigger.create({
      trigger: '#impact-stats-grid',
      start: 'top 75%',
      onEnter: () => {
        animateImpactCounter('count-match-rate', 92.4, 1, '%');
        animateImpactCounter('count-handover-time', 3.8, 1, ' hrs');
        animateImpactCounter('count-returned-items', 1450, 0, '+');
        animateImpactCounter('count-karma-awarded', 45200, 0, ' pts');
      }
    });

    // Testimonial cards
    gsap.fromTo('.impact-quote-card',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#impact-quotes-grid',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  function animateImpactCounter(id, targetVal, decimals, suffix) {
    const el = document.getElementById(id);
    if (!el) return;

    const obj = { val: 0 };
    gsap.to(obj, {
      val: targetVal,
      duration: 2.2,
      ease: 'power2.out',
      onUpdate: () => {
        if (decimals > 0) {
          el.textContent = obj.val.toFixed(decimals) + suffix;
        } else {
          el.textContent = Math.floor(obj.val).toLocaleString() + suffix;
        }
      }
    });
  }

  /**
   * 7. Section 6: FINAL CALL TO ACTION
   */
  function setupStoryFinalCta() {
    const section = document.getElementById('story-cta');
    if (!section) return;

    // Smooth reveal of the grand CTA container
    gsap.fromTo('#story-cta-card',
      { y: 50, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Pulsing glow rings around the final CTA badge
    gsap.to('#story-cta-glow', {
      scale: 1.15,
      opacity: 0.6,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }

  /**
   * 8. Smooth Navigation & Feed Jump Helpers
   */
  function setupSmoothNavigationHooks() {
    // Expose jump function to window
    window.scrollToFeed = function () {
      const feedSection = document.getElementById('view-feed');
      if (feedSection) {
        feedSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    window.scrollToStory = function () {
      const storySection = document.getElementById('storytelling-journey');
      if (storySection) {
        storySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
  }

  /**
   * Graceful static fallback if GSAP or reduced motion
   */
  function applyGracefulFallback() {
    const elementsToReveal = document.querySelectorAll(
      '.hero-logo-badge, .hero-top-badge, .hero-title-line, .hero-subtitle, .hero-cta-btn, .hero-metric-item, ' +
      '.story-reveal, .lost-pain-card, #ai-scanner-left-card, #ai-scanner-right-card, .ai-correlation-pill, ' +
      '.network-node-beacon, .network-hub-card, .handover-step-card, .impact-stat-card, .impact-quote-card, #story-cta-card'
    );

    elementsToReveal.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.visibility = 'visible';
    });

    const dialEl = document.getElementById('ai-match-dial-number');
    if (dialEl) dialEl.textContent = '96.4%';

    const ringEl = document.getElementById('ai-match-dial-ring');
    if (ringEl) {
      const circumference = 2 * Math.PI * 42;
      ringEl.style.strokeDashoffset = circumference - (circumference * 0.964);
    }

    const c1 = document.getElementById('count-match-rate');
    if (c1) c1.textContent = '92.4%';
    const c2 = document.getElementById('count-handover-time');
    if (c2) c2.textContent = '3.8 hrs';
    const c3 = document.getElementById('count-returned-items');
    if (c3) c3.textContent = '1,450+';
    const c4 = document.getElementById('count-karma-awarded');
    if (c4) c4.textContent = '45,200 pts';

    // Hook up basic scroll jump
    setupSmoothNavigationHooks();
  }

})();
