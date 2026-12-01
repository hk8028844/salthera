(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const C = window.SALTHERA || {};
  const money = n => 'PKR ' + n.toLocaleString('en-PK');
  const rows = [...document.querySelectorAll('.prod')];
  const qty = {};

  const lines = () => rows.filter(r => qty[r.dataset.id] > 0).map(r =>
    ({ id: r.dataset.id, name: r.dataset.name, price: +r.dataset.price, qty: qty[r.dataset.id] }));
  const totals = () => {
    const sub = lines().reduce((s, l) => s + l.price * l.qty, 0);
    const del = sub === 0 ? 0 : sub >= C.freeDeliveryOver ? 0 : C.deliveryFee;
    return { sub, del, all: sub + del };
  };

  function render() {
    const ul = $('#sumList'), L = lines(), T = totals();
    ul.replaceChildren();
    if (!L.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = 'Your bag is empty.'; ul.append(li); }
    L.forEach(l => {
      const li = document.createElement('li');
      const a = document.createElement('span'), b = document.createElement('span');
      a.textContent = `${l.name} × ${l.qty}`; b.textContent = money(l.price * l.qty);
      li.append(a, b); ul.append(li);
    });
    $('#tSub').textContent = money(T.sub);
    $('#tDel').textContent = T.sub && !T.del ? 'Free' : money(T.del);
    $('#tAll').textContent = money(T.all);
    $('#delNote').textContent = T.sub && T.del ? `Add ${money(C.freeDeliveryOver - T.sub)} more for free delivery.` : '';
  }

  rows.forEach(r => {
    const id = r.dataset.id; qty[id] = 0;
    const set = v => { qty[id] = Math.max(0, Math.min(10, v)); $('.q', r).textContent = qty[id]; r.classList.toggle('on', qty[id] > 0); render(); };
    $('.minus', r).onclick = () => set(qty[id] - 1);
    $('.plus', r).onclick = () => set(qty[id] + 1);
    r.set = set;
  });
  const want = new URLSearchParams(location.search).get('p');
  (rows.find(r => r.dataset.id === want) || rows[1]).set(1);

  const form = $('#poForm'), msg = $('#poMsg');
  form.addEventListener('submit', async e => {
    e.preventDefault(); msg.textContent = '';
    const L = lines(), T = totals();
    if (!L.length) { msg.textContent = 'Add at least one bag to your order.'; return; }
    if (!form.checkValidity()) { form.reportValidity(); msg.textContent = 'Please check the highlighted details.'; return; }
    const d = Object.fromEntries(new FormData(form));
    const ref = 'SLT-' + Date.now().toString(36).toUpperCase().slice(-5);
    const sum = [`Pre-order ${ref}`, ...L.map(l => `${l.qty} x ${l.name}  ${money(l.price * l.qty)}`),
      `Delivery  ${T.del ? money(T.del) : 'Free'}`, `Total (pay later)  ${money(T.all)}`, '',
      `${d.name}, ${d.phone}, ${d.email}`, `${d.address}, ${d.city}`, d.notes ? `Notes: ${d.notes}` : ''].join('\n').trim();
    const btn = form.querySelector('button[type=submit]'); btn.disabled = true;
    let txt;
    if (C.formEndpoint) {
      try {
        const r = await fetch(C.formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ref, ...d, items: L, total: T.all, summary: sum }) });
        if (!r.ok) throw 0;
        txt = `Your reference is ${ref}. We will contact you to confirm your order. You have not been charged.`;
      } catch { msg.textContent = 'Something went wrong. Please try again.'; btn.disabled = false; return; }
    } else if (C.whatsapp) {
      window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(sum)}`, '_blank', 'noopener');
      txt = `Your reference is ${ref}. WhatsApp opened with your order: press send to finish. You have not been charged.`;
    } else {
      location.href = `mailto:${C.email}?subject=${encodeURIComponent('Pre-order ' + ref)}&body=${encodeURIComponent(sum)}`;
      txt = `Your reference is ${ref}. Your email app opened with your order: press send to finish. You have not been charged.`;
    }
    $('#doneTxt').textContent = txt; $('#doneSum').textContent = sum;
    $('#orderWrap').hidden = true; const done = $('#done'); done.hidden = false; done.focus(); scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
