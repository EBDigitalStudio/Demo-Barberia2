/* ============================================================
   The Kings Cut – Barbería | main.js
   ============================================================ */

/* ── NAVBAR: ocultar al bajar, mostrar al subir ────────────── */
(function stickyNav() {
  let last = 0;
  const nav = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    const cur = window.scrollY;
    nav.style.transform = (cur > last && cur > 90)
      ? 'translateY(-100%)'
      : 'translateY(0)';
    nav.style.transition = 'transform 0.3s ease';
    last = cur;
  });
})();

/* ── HAMBURGUESA MÓVIL ─────────────────────────────────────── */
(function mobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });
  // Cerrar al hacer clic en un link
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    });
  });
})();

/* ── SMOOTH SCROLL ─────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return; // ignorar links vacíos
    const target = document.querySelector(href);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* ── PARALLAX SUAVE EN HERO ────────────────────────────────── */
(function heroParallax() {
  const bg = document.querySelector('.hero-bg');
  if (!bg) return;
  // Activar animación de entrada
  requestAnimationFrame(() => bg.classList.add('loaded'));
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      bg.style.transform = `scale(1) translateY(${y * 0.25}px)`;
    }
  }, { passive: true });
})();

/* ── CONTADOR ANIMADO DE ESTADÍSTICAS ──────────────────────── */
(function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function animateCounter(el) {
    const target   = parseInt(el.dataset.count, 10);
    const duration = 1800;
    const start    = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent  = Math.round(easeOut(progress) * target).toLocaleString('es');
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ── FADE-IN AL HACER SCROLL ───────────────────────────────── */
(function fadeInOnScroll() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Delay escalonado para grids
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
})();

/* ── HIGHLIGHT DÍA DE HOY EN HORARIOS ─────────────────────── */
(function highlightToday() {
  const dayNames = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  const today    = dayNames[new Date().getDay()];
  document.querySelectorAll('.hours-row').forEach(row => {
    const dayEl = row.querySelector('.hours-day');
    if (!dayEl) return;
    if (dayEl.textContent.trim().toLowerCase() === today) {
      row.classList.add('today');
      const pill = document.createElement('span');
      pill.className   = 'today-pill';
      pill.textContent = 'Hoy';
      dayEl.appendChild(pill);
    }
  });
})();

/* ── FAB WHATSAPP: mostrar solo al hacer scroll ────────────── */
(function fabScroll() {
  const fab = document.querySelector('.fab-whatsapp');
  if (!fab) return;
  window.addEventListener('scroll', () => {
    fab.style.opacity = window.scrollY > 300 ? '1' : '0';
    fab.style.pointerEvents = window.scrollY > 300 ? 'auto' : 'none';
  }, { passive: true });
})();