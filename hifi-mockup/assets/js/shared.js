/* =====================================================
   POCKETRUPEE — SHARED JS
   ===================================================== */

(function () {
  'use strict';

  /* ── Nav scroll frosted glass ── */
  const nav = document.getElementById('main-nav');
  function handleScroll() {
    if (!nav) return;
    if (window.scrollY > 12) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ── Mobile nav ── */
  const hamburger  = document.getElementById('nav-hamburger');
  const mobileNav  = document.getElementById('mobile-nav');

  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
  }
  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger && hamburger.addEventListener('click', openMobileNav);
  document.addEventListener('keydown', e => e.key === 'Escape' && closeMobileNav());
  mobileNav && mobileNav.addEventListener('click', e => {
    if (e.target === mobileNav) closeMobileNav();
  });
  document.querySelectorAll('.mobile-nav-links a').forEach(a => a.addEventListener('click', closeMobileNav));

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -48px 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  /* ── Cookie consent ── */
  const overlay     = document.getElementById('cookie-overlay');
  const acceptBtn   = document.getElementById('cookie-accept');
  const COOKIE_KEY  = 'pr_cookie_ok';

  if (overlay && !localStorage.getItem(COOKIE_KEY)) {
    setTimeout(() => overlay.classList.add('visible'), 900);
  }
  acceptBtn && acceptBtn.addEventListener('click', () => {
    localStorage.setItem(COOKIE_KEY, '1');
    overlay && overlay.classList.remove('visible');
  });

  /* ── Count-up ── */
  const countEls = document.querySelectorAll('[data-count]');
  if (countEls.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el     = entry.target;
        const target = parseFloat(el.dataset.count);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const dur    = 1600;
        const start  = performance.now();
        const isInt  = Number.isInteger(target);
        const tick   = (now) => {
          const progress = Math.min((now - start) / dur, 1);
          const ease     = 1 - Math.pow(1 - progress, 3);
          const val      = target * ease;
          el.textContent = prefix + (isInt ? Math.round(val) : val.toFixed(1)) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    countEls.forEach(el => cio.observe(el));
  }

  /* ── Button ripple ── */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const r   = document.createElement('span');
      const bnd = btn.getBoundingClientRect();
      const d   = Math.max(bnd.width, bnd.height);
      r.style.cssText = `
        position:absolute;
        border-radius:50%;
        transform:scale(0);
        animation:ripple 0.55s linear;
        background:rgba(255,255,255,0.28);
        width:${d}px;height:${d}px;
        left:${e.clientX - bnd.left - d/2}px;
        top:${e.clientY - bnd.top  - d/2}px;
        pointer-events:none;
      `;
      btn.appendChild(r);
      setTimeout(() => r.remove(), 600);
    });
  });

  /* ripple keyframes (injected once) */
  if (!document.getElementById('ripple-style')) {
    const s = document.createElement('style');
    s.id = 'ripple-style';
    s.textContent = '@keyframes ripple{to{transform:scale(4);opacity:0}}';
    document.head.appendChild(s);
  }

})();

/* ── Back to top button ── */
(function () {
  // Inject button into every page
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>';
  document.body.appendChild(btn);

  // Show after scrolling 300px
  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });

  // Smooth scroll to top on click
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
