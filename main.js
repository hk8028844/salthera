(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Sticky nav turns frosted glass after scrolling
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const btn = $('#navBtn'), menu = $('#menu');
  const setMenu = open => {
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
    nav.classList.toggle('solid', open || scrollY > 24);
  };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  // Fade in when entering view, fade out when leaving
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('show', e.isIntersecting)),
    { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  // Highlight current section in the menu
  const links = $$('.menu a[href^="#"]');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  // Forms: validate, then POST to the form's action if set (Formspree etc.), else just confirm
  const wire = (form, msg, ok) => form.addEventListener('submit', async e => {
    e.preventDefault();
    const out = $(msg);
    if (!form.checkValidity()) { out.textContent = 'Please fill in every field with a valid value.'; return; }
    if (form.getAttribute('action')) {
      try {
        const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw 0;
      } catch { out.textContent = 'Something went wrong. Please try again.'; return; }
    }
    out.textContent = ok; form.reset();
  });
  wire($('#mailForm'), '#mailMsg', 'Thank you. We will email you when Salthera launches.');
  wire($('#contactForm'), '#contactMsg', 'Message sent. We will reply soon.');

  $('#yr').textContent = new Date().getFullYear();
})();
