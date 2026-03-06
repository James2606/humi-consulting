/**
 * Humi Consulting — Micro-animações e interações
 * Transições suaves ao rolar para sensação de "calma"
 */

(function () {
  'use strict';

  // ——— Reveal on scroll (Intersection Observer) ———
  const revealEls = document.querySelectorAll('.reveal');
  const revealOptions = { rootMargin: '0px 0px -60px 0px', threshold: 0.1 };

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, revealOptions);

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  // ——— Contador dos stats (O Problema) ———
  const statValues = document.querySelectorAll('.stat-value[data-value]');
  const duration = 1500;
  const step = 50;

  const animateValue = function (el, end) {
    const start = 0;
    const startTime = performance.now();
    end = parseInt(end, 10);

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * easeOut);
      el.textContent = current;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = end;
      }
    }
    requestAnimationFrame(update);
  };

  const statObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const value = el.getAttribute('data-value');
      if (value && !el.dataset.animated) {
        el.dataset.animated = 'true';
        animateValue(el, value);
      }
    });
  }, { threshold: 0.3 });

  statValues.forEach(function (el) {
    statObserver.observe(el);
  });

  // ——— Menu mobile ———
  const navToggle = document.querySelector('.nav-toggle');
  const navMain = document.querySelector('.nav-main');

  if (navToggle && navMain) {
    navToggle.addEventListener('click', function () {
      const open = navMain.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open);
    });

    document.querySelectorAll('.nav-main a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth < 768) {
          navMain.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // ——— Header sutil ao rolar (opcional: reduzir padding) ———
  const header = document.querySelector('.site-header');
  let lastScroll = 0;

  window.addEventListener('scroll', function () {
    const top = window.scrollY || document.documentElement.scrollTop;
    if (top > 80) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
    lastScroll = top;
  }, { passive: true });

  // ——— Smooth scroll para âncoras (reforço do CSS) ———
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
