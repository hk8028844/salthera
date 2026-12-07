(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const C = window.SALTHERA || {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Nav: frosted after scroll
  const nav = $('#nav'), sub = true; // header is always solid
  const onScroll = () => nav.classList.toggle('solid', sub || scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile menu
  const btn = $('#navBtn'), menu = $('#menu');
  const setMenu = open => {
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
    nav.classList.toggle('solid', open || sub || scrollY > 24);
  };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  // Fade in on enter, ease out on leave
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('show', e.isIntersecting)),
    { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  // Menu highlight
  const links = $$('.menu a[href^="#"]');
  if (links.length) {
    const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting &&
      links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id))), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(s => spy.observe(s));
  }


  // Hero carousel (Amazon-style: arrows, dots, autoplay, swipe)
  const car = $('.car');
  if (car) {
    const slides = $$('.slide', car), dotBox = $('.dots', car);
    let i = 0, timer, x0 = null;
    const dots = slides.map((_, k) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Go to slide ' + (k + 1)); b.onclick = () => { go(k); play(); }; dotBox.append(b); return b; });
    const go = n => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k !== i); s.inert = k !== i; });
      dots.forEach((d, k) => d.setAttribute('aria-current', k === i));
    };
    const stop = () => clearInterval(timer);
    const play = () => { stop(); if (!reduce) timer = setInterval(() => go(i + 1), 6500); };
    $('.prev', car).onclick = () => { go(i - 1); play(); };
    $('.next', car).onclick = () => { go(i + 1); play(); };
    car.addEventListener('mouseenter', stop); car.addEventListener('mouseleave', play);
    car.addEventListener('focusin', stop); car.addEventListener('focusout', play);
    car.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
    car.addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) { go(i + (d < 0 ? 1 : -1)); play(); } x0 = null; });
    car.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { go(i - 1); play(); } if (e.key === 'ArrowRight') { go(i + 1); play(); } });
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : play());
    go(0); play();
  }

  // Warm / cool tabs
  const tabs = $$('.modes [role=tab]');
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => tabs.forEach(o => { const on = o === t; o.setAttribute('aria-selected', on); o.tabIndex = on ? 0 : -1; $('#' + o.getAttribute('aria-controls')).hidden = !on; }));
    t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(k + 1) % tabs.length]; n.focus(); n.click(); } });
  });

  // Gentle parallax (uses the independent `translate` property)
  const par = $$('[data-parallax]');
  if (par.length && !reduce) {
    let t = false;
    const run = () => { t = false; par.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) el.style.translate = `0 ${(r.top - innerHeight / 2) * -0.05}px`; }); };
    addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(run); } }, { passive: true }); run();
  }

  // Smooth page-to-page fade
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname === location.pathname || !/\.html$|\/$/.test(u.pathname)) return;
    e.preventDefault(); document.body.classList.add('leaving');
    setTimeout(() => location.href = u.href, 380);
  });
  addEventListener('pageshow', e => e.persisted && document.body.classList.remove('leaving'));

  // Contact form: post to formEndpoint if set, otherwise open the visitor's email app
  const cf = $('#contactForm');
  if (cf) cf.addEventListener('submit', async e => {
    e.preventDefault();
    const out = $('#contactMsg');
    if (!cf.checkValidity()) { out.textContent = 'Please fill in every field with a valid value.'; return; }
    const d = Object.fromEntries(new FormData(cf));
    if (C.formEndpoint) {
      try { const r = await fetch(C.formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(d) }); if (!r.ok) throw 0; }
      catch { out.textContent = 'Something went wrong. Please try again.'; return; }
      out.textContent = 'Message sent. We will reply soon.'; cf.reset();
    } else {
      location.href = `mailto:${C.email}?subject=${encodeURIComponent('Message from ' + d.name)}&body=${encodeURIComponent(d.message + '\n\n' + d.name + ' / ' + d.email)}`;
      out.textContent = 'Opening your email app to send this message.';
    }
  });

  const y = $('#yr'); if (y) y.textContent = new Date().getFullYear();
})();