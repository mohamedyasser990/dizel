(() => {
  'use strict';
  const d = document, $ = (s) => d.querySelector(s), $$ = (s) => [...d.querySelectorAll(s)];
  d.documentElement.classList.add('js');
  try { if (top !== self) top.location = self.location; } catch (e) {}

  /* أضف صور النتايج وآراء العملاء هنا بأسماء ملفاتها داخل الفولدرات results و reviews */
  const RESULTS = []; // مثال: ['results/1.webp', 'results/2.webp']
  const REVIEWS = []; // مثال: ['reviews/1.webp', 'reviews/2.webp']

  const WA = '201001526745';
  $$('[data-msg]').forEach((a) => {
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(a.dataset.msg);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });

  const mq = $('.mq div');
  mq.append(...[...mq.children].map((n) => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); return c; }));

  function fill(id, list, label) {
    const box = $(id);
    (list.length ? list : Array(6).fill(null)).forEach((src) => {
      const f = d.createElement('figure');
      if (src) {
        const i = new Image();
        i.src = src; i.alt = label; i.loading = 'lazy'; i.decoding = 'async';
        f.append(i);
      } else {
        f.className = 'ph';
        f.textContent = label;
      }
      box.append(f);
    });
  }
  fill('#resCar', RESULTS, 'مكان صورة نتيجة (قبل / بعد)');
  fill('#revCar', REVIEWS, 'مكان سكرينة رأي عميل');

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

  const nav = $('#nav'), menu = $('#menu');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
  $$('#links a').forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }));
})();
