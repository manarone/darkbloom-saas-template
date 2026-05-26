/* ═══════════════════════════════════════════
   LUMINARY — Interactive Features
   ═══════════════════════════════════════════ */

(function() {
  'use strict';

  // ── Navbar scroll effect ──
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  function handleNavScroll() {
    const y = window.scrollY;
    if (y > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = y;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // ── Mobile nav toggle ──
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.classList.toggle('active');
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
      });
    });
  }

  // ── Pricing toggle ──
  const pricingToggle = document.getElementById('pricingToggle');
  const monthlyLabel = document.querySelector('[data-period="monthly"]');
  const annualLabel = document.querySelector('[data-period="annual"]');
  const priceAmounts = document.querySelectorAll('.price-amount');

  if (pricingToggle) {
    let isAnnual = false;

    pricingToggle.addEventListener('click', () => {
      isAnnual = !isAnnual;
      pricingToggle.classList.toggle('active', isAnnual);
      monthlyLabel.classList.toggle('active', !isAnnual);
      annualLabel.classList.toggle('active', isAnnual);

      priceAmounts.forEach(el => {
        const target = isAnnual ? el.dataset.annual : el.dataset.monthly;
        animateNumber(el, parseInt(el.textContent), parseInt(target));
      });
    });
  }

  function animateNumber(el, from, to) {
    const duration = 400;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (to - from) * eased);
      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  // ── Scroll reveal ──
  const revealElements = document.querySelectorAll(
    '.feature-card, .process-step, .testimonial-card, .pricing-card, .faq-item, .section-header'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger reveals
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  // ── Smooth scroll for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = nav.offsetHeight + 20;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  // ── Dashboard chart hover effect ──
  const chartBars = document.querySelectorAll('.chart-bar');
  chartBars.forEach(bar => {
    bar.addEventListener('mouseenter', () => {
      chartBars.forEach(b => b.style.opacity = '0.4');
      bar.style.opacity = '1';
    });
    bar.addEventListener('mouseleave', () => {
      chartBars.forEach(b => b.style.opacity = '1');
    });
  });

})();
