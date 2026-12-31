/** Uday Huts — interactive behaviours (fixed: declaration order bug that crashed the whole script) */
(function () {
  'use strict';
  const CONFIG = { whatsapp: '919880275789', instagram: '', facebook: '', swiggy: '', zomato: '' };
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Optional links (hidden until set in CONFIG)
  $$('[data-link]').forEach(a => { const u = CONFIG[a.dataset.link]; if (u) { a.href = u; a.hidden = false; } });

  // Theme toggle
  const root = document.documentElement, themeBtn = $('#themeToggle');
  try { const t = localStorage.getItem('uh-theme'); if (t) root.dataset.theme = t; } catch (e) {}
  function syncTheme() { themeBtn?.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); }
  themeBtn?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('uh-theme', root.dataset.theme); } catch (e) {}
    syncTheme();
  });
  syncTheme();

  // Navigation
  const nav = $('#nav'), navToggle = $('#navToggle'), navOverlay = $('#navOverlay'), navClose = $('#navClose');
  const navLinks = $$('.nav__link, .nav-overlay__link'), backToTop = $('#backToTop'), sections = $$('section[id]');
  function updateActive() {
    const y = window.scrollY + 120;
    sections.forEach(s => navLinks.forEach(l => {
      if (l.dataset.section === s.id) l.classList.toggle('active', y >= s.offsetTop && y < s.offsetTop + s.offsetHeight);
    }));
  }
  function onScroll() {
    nav?.classList.toggle('scrolled', window.scrollY > 60);
    backToTop?.classList.toggle('visible', window.scrollY > 600);
    updateActive();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  function setMenu(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    navOverlay.classList.toggle('open', open);
    navOverlay.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  navToggle?.addEventListener('click', () => setMenu(navToggle.getAttribute('aria-expanded') !== 'true'));
  navClose?.addEventListener('click', () => setMenu(false));
  navLinks.forEach(l => l.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }
  }));

  // Scroll reveal (classes added here so no-JS visitors still see everything)
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('revealed'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.section-header, .story__grid, .usp-card, .stats-bar, .gallery-item, .huts__split, .contact-card, .form-card, .faq__item, .review-carousel').forEach((el, i) => {
      el.classList.add('reveal'); io.observe(el);
    });
  }

  // Counters
  const fmt = (el, v) => {
    const d = el.dataset;
    if (d.decimal === 'true') return v.toFixed(1);
    if (d.format === 'short') return v >= 1000 ? (v / 1000).toFixed(1) + 'K+' : String(Math.round(v));
    return String(Math.round(v));
  };
  const co = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = parseFloat(el.dataset.count), t0 = performance.now();
    (function step(now) {
      const p = Math.min((now - t0) / 1800, 1);
      el.textContent = fmt(el, target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
    co.unobserve(el);
  }), { threshold: 0.5 });
  $$('[data-count]').forEach(el => { if (reduceMotion) el.textContent = fmt(el, parseFloat(el.dataset.count)); else co.observe(el); });

  // Menu filter (+ veg filter, arrow-key navigation)
  const filters = $$('.menu-filter'), cards = $$('.menu-card');
  cards.forEach(c => c.dataset.diet = $('.menu-card__diet--veg', c) ? 'veg' : 'nonveg');
  function applyFilter(btn) {
    filters.forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', String(b === btn)); b.tabIndex = b === btn ? 0 : -1; });
    const f = btn.dataset.filter;
    cards.forEach(c => {
      const show = f === 'all' || c.dataset.category === f || (f === 'veg' && c.dataset.diet === 'veg');
      c.style.display = show ? '' : 'none';
    });
  }
  filters.forEach((b, i) => {
    b.addEventListener('click', () => applyFilter(b));
    b.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = filters[(i + (e.key === 'ArrowRight' ? 1 : -1) + filters.length) % filters.length];
      n.focus(); applyFilter(n);
    });
  });

  // Review carousel
  const track = $('#reviewTrack'), carousel = $('#reviewCarousel'), pauseBtn = $('#carouselPause');
  let idx = 0, timer = null, userPaused = reduceMotion;
  const visible = () => (window.innerWidth <= 768 ? 1 : 2);
  const maxIdx = () => Math.max(0, $$('.review-card', track).length - visible());
  function update() {
    if (!track) return;
    idx = Math.min(idx, maxIdx());
    const c = $('.review-card', track);
    track.style.transform = `translateX(-${idx * ((c?.offsetWidth || 300) + 24)}px)`;
  }
  $('.carousel-btn--prev')?.addEventListener('click', () => { idx = Math.max(0, idx - 1); update(); });
  $('.carousel-btn--next')?.addEventListener('click', () => { idx = Math.min(maxIdx(), idx + 1); update(); });
  window.addEventListener('resize', update);
  const stop = () => { clearInterval(timer); timer = null; };
  const start = () => { if (userPaused || timer) return; timer = setInterval(() => { idx = idx >= maxIdx() ? 0 : idx + 1; update(); }, 5000); };
  carousel?.addEventListener('mouseenter', stop); carousel?.addEventListener('mouseleave', start);
  carousel?.addEventListener('focusin', stop); carousel?.addEventListener('focusout', start);
  function syncPause() { if (pauseBtn) { pauseBtn.textContent = userPaused ? 'Play reviews' : 'Pause reviews'; pauseBtn.setAttribute('aria-pressed', String(userPaused)); } }
  pauseBtn?.addEventListener('click', () => { userPaused = !userPaused; userPaused ? stop() : start(); syncPause(); });
  syncPause(); start();

  // Reservation form helpers
  const hutSel = $('#resHut');
  const hutMap = { small: 'Small (4-6)', family: 'Family (8-12)', celebration: 'Celebration (12-16)' };
  const capBtns = $$('.capacity-btn');
  capBtns.forEach(b => b.addEventListener('click', () => {
    capBtns.forEach(x => x.classList.remove('active')); b.classList.add('active');
    if (hutSel) hutSel.value = hutMap[b.dataset.capacity] || 'Any';
  }));

  // Before/after slider (mouse, touch, keyboard)
  const ba = $('#baSlider'), before = $('.huts__ba-side--before'), wrap = $('#hutSlider');
  if (ba && before && wrap) {
    let drag = false, pct = 50;
    const setPct = p => { pct = Math.max(5, Math.min(95, p)); before.style.clipPath = `inset(0 ${100 - pct}% 0 0)`; ba.style.left = pct + '%'; ba.setAttribute('aria-valuenow', Math.round(pct)); };
    const fromX = x => { const r = wrap.getBoundingClientRect(); setPct(((x - r.left) / r.width) * 100); };
    wrap.addEventListener('mousedown', e => { drag = true; fromX(e.clientX); });
    wrap.addEventListener('touchstart', e => { drag = true; fromX(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('mouseup', () => drag = false); window.addEventListener('touchend', () => drag = false);
    window.addEventListener('mousemove', e => { if (drag) fromX(e.clientX); });
    window.addEventListener('touchmove', e => { if (drag) fromX(e.touches[0].clientX); }, { passive: true });
    ba.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { setPct(pct - 5); e.preventDefault(); }
      if (e.key === 'ArrowRight') { setPct(pct + 5); e.preventDefault(); }
    });
    setPct(50);
  }

  // Reservation form -> WhatsApp
  const form = $('#reserveForm'), success = $('#formSuccess');
  const required = ['resName', 'resPhone', 'resDate', 'resTime', 'resGuests'].map(id => document.getElementById(id));
  const setErr = (f, msg) => {
    let s = f.parentElement.querySelector('.form-error');
    if (!msg) { s?.remove(); f.removeAttribute('aria-invalid'); f.style.borderColor = ''; return; }
    if (!s) { s = document.createElement('span'); s.className = 'form-error'; s.setAttribute('role', 'alert'); f.parentElement.appendChild(s); }
    s.textContent = msg; f.setAttribute('aria-invalid', 'true'); f.style.borderColor = '#C0392B';
  };
  required.forEach(f => f?.addEventListener('input', () => setErr(f, '')));
  form?.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    required.forEach(f => {
      const v = f.value.trim(); let m = '';
      if (!v) m = 'This field is required.';
      else if (f.id === 'resPhone' && !/^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ''))) m = 'Enter a valid 10-digit mobile number.';
      setErr(f, m); if (m && !first) first = f;
    });
    if (first) { first.focus(); return; }
    const g = id => document.getElementById(id);
    const date = new Date(g('resDate').value + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    const msg = ['Hi, I would like to reserve a hut at Uday Huts.', `Name: ${g('resName').value.trim()}`, `Phone: ${g('resPhone').value.trim()}`, `Date: ${date}`, `Time: ${g('resTime').selectedOptions[0].text}`, `Guests: ${g('resGuests').selectedOptions[0].text}`, `Hut type: ${g('resHut').value}`, `Occasion: ${g('resType').selectedOptions[0].text}`, `Notes: ${g('resNotes').value.trim() || '-'}`].join('\n');
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    $('#waRetry').href = url;
    window.open(url, '_blank', 'noopener');
    form.style.display = 'none'; success.style.display = 'block';
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  const di = $('#resDate'); if (di) { const d = new Date(); di.min = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }

  // Gallery lightbox
  const lb = $('#lightbox'), lbBody = $('#lightboxBody'), lbCap = $('#lightboxCap');
  function openLb(item) {
    const img = $('img', item), src = img || $('.gallery-item__placeholder', item);
    lbBody.innerHTML = ''; lbBody.appendChild(src.cloneNode(true));
    lbCap.textContent = item.dataset.caption || '';
    lb.showModal?.() ?? lb.setAttribute('open', '');
  }
  $$('.gallery-item').forEach(it => {
    it.tabIndex = 0; it.setAttribute('role', 'button'); it.setAttribute('aria-label', 'Open: ' + (it.dataset.caption || 'photo'));
    it.addEventListener('click', () => openLb(it));
    it.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(it); } });
  });
  $('#lightboxClose')?.addEventListener('click', () => lb.close());
  lb?.addEventListener('click', e => { if (e.target === lb) lb.close(); });
})();
