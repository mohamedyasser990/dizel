(() => {
  'use strict';
  const d = document, $ = (s) => d.querySelector(s), $$ = (s) => [...d.querySelectorAll(s)];
  d.documentElement.classList.add('js');
  try { if (top !== self) top.location = self.location; } catch (e) {}

  /* الصور بتظهر لوحدها: ارفع صور باسم result1.jpg و result2.jpg ... و review1.jpg و review2.jpg ... جنب index.html */
  const WA = '201032012253';
  $$('[data-msg]').forEach((a) => {
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(a.dataset.msg);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });

  const mq = $('.mq div');
  mq.append(...[...mq.children].map((n) => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); return c; }));

  function auto(id, prefix, label, max) {
    const box = $(id), exts = ['jpg', 'png', 'webp', 'jpeg'];
    let n = 1, found = 0;
    for (let k = 0; k < 6; k++) { const p = d.createElement('figure'); p.className = 'ph'; p.textContent = label; box.append(p); }
    const next = () => {
      if (n > max) return;
      let e = 0;
      const t = () => {
        if (e >= exts.length) return;
        const img = new Image();
        img.alt = label + ' ' + n; img.decoding = 'async';
        img.onload = () => {
          if (!found++) box.replaceChildren();
          const f = d.createElement('figure'); f.append(img); box.append(f); n++; next();
        };
        img.onerror = () => { e++; t(); };
        img.src = prefix + n + '.' + exts[e];
      };
      t();
    };
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); next(); } }, { rootMargin: '400px' }).observe(box);
  }
  auto('#resCar', 'result', 'مكان صورة نتيجة (قبل / بعد)', 20);
  auto('#revCar', 'review', 'مكان سكرينة رأي عميل', 20);

  $$('[data-car]').forEach((b) => b.addEventListener('click', () => {
    $('#' + b.dataset.car).scrollBy({ left: b.dataset.d * 320, behavior: 'smooth' });
  }));

  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  $$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });

  /* سؤال واحد مفتوح بس في المعلومات */
  $$('details').forEach((a) => a.addEventListener('toggle', () => {
    if (a.open) $$('details').forEach((o) => { if (o !== a) o.open = false; });
  }));

  /* عدّاد الأرقام: من صفر لحد الرقم بسرعة */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const run = (el) => {
      const t = +el.dataset.n, s = el.dataset.s || '', t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / 1400, 1);
        el.textContent = Math.round(t * (1 - Math.pow(1 - p, 3))) + s;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const co = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { co.unobserve(e.target); setTimeout(() => run(e.target), 500); }
    }), { threshold: 0.6 });
    $$('[data-n]').forEach((el) => { el.textContent = '0' + (el.dataset.s || ''); co.observe(el); });
  }

  const nav = $('#nav'), menu = $('#menu');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
  $$('#links a').forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }));
})();
