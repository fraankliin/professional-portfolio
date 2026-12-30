/* ══════════════════════════════════════
   PORTFOLIO SCRIPTS
   ══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  const nav = document.getElementById('mainNav');
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  function setMenuOpen(open) {
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.querySelector('i').className = open ? 'bi bi-x-lg' : 'bi bi-list';
  }

  hamburger.addEventListener('click', () => setMenuOpen(!mobileMenu.classList.contains('open')));
  document.addEventListener('click', event => {
    if (mobileMenu.classList.contains('open') && !hamburger.contains(event.target)) {
      setMenuOpen(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
      setMenuOpen(false);
      hamburger.focus();
    }
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', () => setMenuOpen(false));

  // ── Scroll Reveal ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

  // ── Auto-apply SR to section children ──
  const autoSRSelectors = [
    '.study-card',
    '.timeline-card',
    '.project-card',
    '.featured-project',
    '.soft-skill-card',
    '.contact-card',
    '.tech-box',
    '.skills-card',
  ];

  autoSRSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('sr');
      if (i < 4) el.classList.add(`sr-delay-${i + 1}`);
    });
  });

  document.querySelectorAll('.sr:not(.visible)').forEach(el => observer.observe(el));

  // A tall section may never reach a fixed intersection ratio on small screens.
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navAnchors = nav.querySelectorAll('.nav-links a, .nav-mobile-menu a');
  let activeId;

  function updateNav() {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    const marker = nav.offsetHeight + window.innerHeight * 0.25;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    const current = atBottom
      ? sections.at(-1)
      : sections.findLast(section => section.getBoundingClientRect().top <= marker);
    if (current?.id === activeId) return;
    activeId = current?.id;
    navAnchors.forEach(link => {
      if (link.hash === '#' + activeId) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  window.addEventListener('resize', updateNav);
  updateNav();

  // ── Orbit dots hover pause ──
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    heroVisual.addEventListener('mouseenter', () => {
      document.querySelectorAll('.orbit-ring').forEach(ring => {
        ring.style.animationPlayState = 'paused';
      });
    });
    heroVisual.addEventListener('mouseleave', () => {
      document.querySelectorAll('.orbit-ring').forEach(ring => {
        ring.style.animationPlayState = 'running';
      });
    });
  }

});
