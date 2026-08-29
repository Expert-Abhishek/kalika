/**
 * Kalika Industries - Precision GSAP Animation Engine & Machine Assembly Simulator
 * Features live rotating gears, robotic laser scanning, thermal induction pulses,
 * real-time telemetry HUD, ScrollTrigger batching, and magnetic cursor attraction.
 */

(function () {
  'use strict';

  window.kalikaAnimations = window.kalikaAnimations || {};

  if (typeof gsap === 'undefined') {
    console.warn('GSAP is not loaded. Animations disabled.');
    return;
  }

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.defaults({
    ease: 'power3.out',
    duration: 0.7,
    force3D: true
  });

  let ctx = null;
  let mm = null;

  /**
   * Split headline into word spans for staggered text reveal
   */
  function prepareSplitText() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle || heroTitle.getAttribute('data-split-ready')) return;

    const childNodes = Array.from(heroTitle.childNodes);
    heroTitle.innerHTML = '';

    childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        const words = node.textContent.trim().split(/\s+/);
        words.forEach(word => {
          if (word.length > 0) {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'hero-split-word';
            wordSpan.innerHTML = `<span class="hero-split-inner">${word}</span>`;
            heroTitle.appendChild(wordSpan);
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.classList.contains('highlight')) {
          const highlightWords = node.textContent.trim().split(/\s+/);
          const highlightWrap = document.createElement('span');
          highlightWrap.className = 'highlight';
          highlightWords.forEach(word => {
            if (word.length > 0) {
              const wordSpan = document.createElement('span');
              wordSpan.className = 'hero-split-word';
              wordSpan.innerHTML = `<span class="hero-split-inner">${word}</span>`;
              highlightWrap.appendChild(wordSpan);
            }
          });
          heroTitle.appendChild(highlightWrap);
        } else {
          heroTitle.appendChild(node.cloneNode(true));
        }
      }
    });

    heroTitle.setAttribute('data-split-ready', 'true');
  }

  /**
   * Initialize Machine Assembly & Blueprint Simulator Movement
   */
  function initMachineSimulator() {
    // 1. Continuous Synchronized Gear Rotations
    const gearMain = document.getElementById('machine-gear-main');
    const gearPinion = document.getElementById('machine-gear-pinion');

    if (gearMain) {
      gsap.to(gearMain, {
        rotation: 360,
        repeat: -1,
        ease: 'none',
        duration: 14,
        transformOrigin: '50% 50%'
      });
    }

    if (gearPinion) {
      gsap.to(gearPinion, {
        rotation: -360,
        repeat: -1,
        ease: 'none',
        duration: 8.5,
        transformOrigin: '50% 50%'
      });
    }

    // 2. Laser Scanner Vertical Beam Sweep
    const laserBeam = document.getElementById('laser-beam');
    if (laserBeam) {
      gsap.to(laserBeam, {
        y: 120,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });
    }

    // 3. Robotic Arm Linkage & Welding Nozzle Micro-Movement
    const roboticArm = document.getElementById('robotic-arm-assembly');
    const laserSpark = document.getElementById('laser-spark');

    if (roboticArm) {
      gsap.to(roboticArm, {
        y: 12,
        x: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }

    if (laserSpark) {
      gsap.to(laserSpark, {
        scale: 1.6,
        opacity: 0.4,
        duration: 0.12,
        repeat: -1,
        yoyo: true,
        transformOrigin: 'center'
      });
    }

    // 4. Thermal Induction Core Waves
    const thermal1 = document.getElementById('thermal-pulse-1');
    const thermal2 = document.getElementById('thermal-pulse-2');

    if (thermal1) {
      gsap.to(thermal1, {
        scale: 1.5,
        opacity: 0,
        duration: 2,
        repeat: -1,
        transformOrigin: 'center'
      });
    }

    if (thermal2) {
      gsap.to(thermal2, {
        scale: 1.4,
        opacity: 0,
        duration: 2.4,
        delay: 0.8,
        repeat: -1,
        transformOrigin: 'center'
      });
    }

    // 5. Live Telemetry HUD Sensor Simulation (Micro-variations)
    const elPressure = document.getElementById('hud-pressure');
    const elTemp = document.getElementById('hud-temp');
    const elPower = document.getElementById('hud-power');

    if (elPressure && elTemp && elPower) {
      setInterval(() => {
        const p = (8.0 + (Math.random() * 0.16 - 0.08)).toFixed(2);
        const t = (65.2 + (Math.random() * 0.8 - 0.4)).toFixed(1);
        const w = Math.round(2000 + (Math.random() * 20 - 10));
        
        elPressure.textContent = `${p} Bar`;
        elTemp.textContent = `${t}°C`;
        elPower.textContent = `${w} W`;
      }, 1400);
    }

    // 6. Interactive Machine Mode Switcher
    const modeTabs = document.querySelectorAll('.machine-tab-btn');
    const cutawayGroup = document.getElementById('appliance-core-cutaway');

    modeTabs.forEach(btn => {
      btn.addEventListener('click', () => {
        modeTabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const mode = btn.dataset.mode;
        if (cutawayGroup) {
          gsap.fromTo(cutawayGroup, 
            { scale: 0.88, opacity: 0.4 }, 
            { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.5)', transformOrigin: 'center' }
          );
        }
      });
    });
  }

  /**
   * Main GSAP Animations Init
   */
  function initAnimations() {
    if (ctx) ctx.revert();
    if (mm) mm.revert();

    prepareSplitText();

    ctx = gsap.context(() => {
      mm = gsap.matchMedia();

      // --- 1. NAVBAR SCROLL STATE ---
      const mainHeader = document.querySelector('.main-header');
      if (mainHeader) {
        ScrollTrigger.create({
          start: 'top -30',
          end: 99999,
          onUpdate: (self) => {
            if (self.progress > 0) {
              mainHeader.classList.add('is-scrolled');
            } else {
              mainHeader.classList.remove('is-scrolled');
            }
          }
        });
      }

      // --- 2. HERO ENTRANCE TIMELINE ---
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl.from('.main-header', {
        y: -20,
        opacity: 0,
        duration: 0.6
      });

      heroTl.from('.hero-pill-badge', {
        y: 15,
        opacity: 0,
        scale: 0.96,
        duration: 0.4
      }, '-=0.2');

      const heroWords = document.querySelectorAll('.hero-split-inner');
      if (heroWords.length > 0) {
        heroTl.from(heroWords, {
          y: 28,
          opacity: 0,
          stagger: 0.04,
          duration: 0.65,
          ease: 'power3.out'
        }, '-=0.2');
      } else {
        heroTl.from('.hero-title', {
          y: 20,
          opacity: 0,
          duration: 0.6
        }, '-=0.2');
      }

      heroTl.from('.hero-subtitle', {
        y: 15,
        opacity: 0,
        duration: 0.5
      }, '-=0.3');

      heroTl.from('.hero-cta-row > *', {
        scale: 0.95,
        opacity: 0,
        y: 10,
        stagger: 0.08,
        duration: 0.5,
        ease: 'back.out(1.3)'
      }, '-=0.2');

      heroTl.from('.trust-badge-item', {
        opacity: 0,
        y: 12,
        stagger: 0.06,
        duration: 0.45
      }, '-=0.2');

      heroTl.from('.machine-simulator-card', {
        scale: 0.94,
        opacity: 0,
        y: 25,
        duration: 0.75,
        ease: 'power3.out'
      }, '-=0.5');

      // Initialize Machine movement once card mounts
      initMachineSimulator();

      // --- 3. DESKTOP 3D TILT EFFECT ---
      mm.add('(min-width: 768px)', () => {
        const card = document.querySelector('.machine-simulator-card');
        if (card) {
          const quickX = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power2.out' });
          const quickY = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power2.out' });

          function handleMouseMove(e) {
            const rect = card.getBoundingClientRect();
            const mouseX = e.clientX - (rect.left + rect.width / 2);
            const mouseY = e.clientY - (rect.top + rect.height / 2);
            quickX((mouseX / (rect.width / 2)) * 5);
            quickY((-mouseY / (rect.height / 2)) * 5);
          }

          function handleMouseLeave() {
            quickX(0);
            quickY(0);
          }

          card.addEventListener('mousemove', handleMouseMove, { passive: true });
          card.addEventListener('mouseleave', handleMouseLeave, { passive: true });

          return () => {
            card.removeEventListener('mousemove', handleMouseMove);
            card.removeEventListener('mouseleave', handleMouseLeave);
          };
        }
      });

      // --- 4. ANIMATED COUNTER STATS ---
      const counterElements = document.querySelectorAll('[data-counter-target]');
      counterElements.forEach(el => {
        const targetVal = parseFloat(el.getAttribute('data-counter-target')) || 0;
        const prefix = el.getAttribute('data-counter-prefix') || '';
        const suffix = el.getAttribute('data-counter-suffix') || '';
        const isFloat = el.getAttribute('data-counter-float') === 'true';

        const counterObj = { val: 0 };

        gsap.to(counterObj, {
          val: targetVal,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true
          },
          onUpdate: () => {
            el.textContent = `${prefix}${isFloat ? counterObj.val.toFixed(1) : Math.round(counterObj.val)}${suffix}`;
          }
        });
      });

      // --- 5. "WHY CHOOSE US" REVEAL ---
      const featureBlocks = document.querySelectorAll('.feature-block');
      if (featureBlocks.length > 0) {
        gsap.from(featureBlocks, {
          y: 25,
          opacity: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#why-choose-us',
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true
          }
        });
      }

      // --- 6. MAGNETIC BUTTON HOOK ---
      mm.add('(min-width: 768px)', () => {
        initMagneticButtons();
      });

      // --- 7. MOBILE QUICK ACTION BAR ---
      mm.add('(max-width: 767px)', () => {
        const mobileBottomBar = document.querySelector('.mobile-bottom-bar');
        if (mobileBottomBar) {
          ScrollTrigger.create({
            onUpdate: (self) => {
              const currentScrollY = window.scrollY;
              if (self.direction === 1 && currentScrollY > 100) {
                gsap.to(mobileBottomBar, { y: '100%', duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
              } else if (self.direction === -1 || currentScrollY <= 100) {
                gsap.to(mobileBottomBar, { y: '0%', duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
              }
            }
          });
        }
      });

      // Initial batch reveal for products
      refreshProductAnimations();
    });
  }

  /**
   * Product Category Cards Batch Reveal
   */
  function refreshProductAnimations() {
    const cards = document.querySelectorAll('.product-card');
    if (cards.length === 0) return;

    gsap.set(cards, { opacity: 0, y: 20 });

    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.batch(cards, {
        interval: 0.06,
        batchMax: 6,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.06,
            duration: 0.5,
            ease: 'power3.out',
            overwrite: 'auto'
          });
        },
        once: true
      });
      ScrollTrigger.refresh();
    } else {
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        stagger: 0.06,
        duration: 0.45,
        ease: 'power3.out'
      });
    }

    if (window.innerWidth >= 768) {
      initMagneticButtons();
    }
  }

  /**
   * Magnetic Button Cursor Pull
   */
  function initMagneticButtons() {
    const magneticBtns = document.querySelectorAll('[data-magnetic], .btn-whatsapp, .btn-primary, .btn-whatsapp-direct');
    magneticBtns.forEach(btn => {
      if (btn.getAttribute('data-magnetic-bound')) return;
      btn.setAttribute('data-magnetic-bound', 'true');

      const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power2.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power2.out' });

      btn.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = btn.getBoundingClientRect();
        const x = (e.clientX - (left + width / 2)) * 0.2;
        const y = (e.clientY - (top + height / 2)) * 0.2;
        xTo(x);
        yTo(y);
      }, { passive: true });

      btn.addEventListener('mouseleave', () => {
        xTo(0);
        yTo(0);
      }, { passive: true });
    });
  }

  /**
   * Interactive Button Submission Morph
   */
  function animateButtonSubmission(buttonElement, onCompleteCallback) {
    if (!buttonElement) {
      if (onCompleteCallback) onCompleteCallback();
      return;
    }

    const originalHtml = buttonElement.innerHTML;
    buttonElement.classList.add('btn-submit-morph', 'is-loading');

    setTimeout(() => {
      buttonElement.classList.remove('is-loading');
      buttonElement.classList.add('is-success');
      buttonElement.innerHTML = `
        <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
        </svg>
        <span>Opening WhatsApp...</span>
      `;

      setTimeout(() => {
        if (onCompleteCallback) onCompleteCallback();
        setTimeout(() => {
          buttonElement.classList.remove('btn-submit-morph', 'is-success');
          buttonElement.innerHTML = originalHtml;
        }, 1200);
      }, 400);
    }, 600);
  }

  window.kalikaAnimations = {
    init: initAnimations,
    refreshProductAnimations: refreshProductAnimations,
    initMagneticButtons: initMagneticButtons,
    animateButtonSubmission: animateButtonSubmission
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
  } else {
    initAnimations();
  }
})();
