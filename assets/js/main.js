/* Absar Khattak — Portfolio interactions (no dependencies) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;

  /* ---------- Theme (saved choice, else system) ---------- */
  const saved = localStorage.getItem('theme');
  root.dataset.theme = saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  $('.theme-toggle').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', root.dataset.theme);
  });

  /* ---------- Loader → hero intro ---------- */
  document.body.classList.add('is-loading');
  const start = () => {
    $('.loader').classList.add('is-done');
    document.body.classList.remove('is-loading');
    setTimeout(() => document.body.classList.add('is-ready'), reduce ? 0 : 350);
    setTimeout(() => typer(), reduce ? 0 : 900);
  };
  if (document.readyState === 'complete') setTimeout(start, reduce ? 0 : 900);
  else window.addEventListener('load', () => setTimeout(start, reduce ? 0 : 900));
  setTimeout(() => { if (document.body.classList.contains('is-loading')) start(); }, 3500); // safety

  /* ---------- Typing roles ---------- */
  function typer() {
    const el = $('.typed'); if (!el) return;
    const words = el.dataset.words.split('|').map(w => w.replace(/&amp;/g, '&'));
    if (reduce) { el.textContent = words[0]; return; }
    let w = 0, i = 0, del = false;
    (function tick() {
      const word = words[w];
      el.textContent = word.slice(0, i);
      if (!del && i === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && i === 0) { del = false; w = (w + 1) % words.length; }
      i += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    })();
  }

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger'), menu = $('.mobile-menu');
  const toggleMenu = open => {
    burger.setAttribute('aria-expanded', open);
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggleMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('.mobile-menu a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });

  /* ---------- Scroll: progress bar, hide nav, active link ---------- */
  const bar = $('.progress'), nav = $('.nav');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY, max = document.body.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle('is-hidden', y > lastY && y > 300 && !menu.classList.contains('is-open'));
    lastY = y;
  }, { passive: true });

  const links = $$('.nav__links a');
  const sectionObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach(s => sectionObs.observe(s));

  /* ---------- Reveal on scroll (with sibling stagger) ---------- */
  const revealObs = new IntersectionObserver((entries, obs) => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    obs.unobserve(e.target);
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 5) * 0.08}s`);
    revealObs.observe(el);
  });

  /* ---------- Counters ---------- */
  const countObs = new IntersectionObserver((entries, obs) => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, dur = reduce ? 0 : 1600, t0 = performance.now();
    const step = t => {
      const p = dur ? Math.min((t - t0) / dur, 1) : 1;
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    obs.unobserve(el);
  }), { threshold: .6 });
  $$('.count').forEach(el => countObs.observe(el));

  /* ---------- PageSpeed gauges: before → after ---------- */
  const C = 2 * Math.PI * 52;
  const color = v => v >= 90 ? '#22C55E' : v >= 50 ? '#F59E0B' : '#EF4444';
  const setGauge = (g, v) => {
    const ring = $('.g-val', g);
    ring.style.strokeDashoffset = C * (1 - v / 100);
    ring.style.stroke = color(v);
  };
  const gaugeObs = new IntersectionObserver((entries, obs) => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const g = e.target, a = +g.dataset.before, b = +g.dataset.after, num = $('.g-num', g);
    setGauge(g, a);
    num.textContent = a;
    setTimeout(() => {
      setGauge(g, b);
      const t0 = performance.now(), dur = reduce ? 0 : 1600;
      const step = t => {
        const p = dur ? Math.min((t - t0) / dur, 1) : 1;
        const v = Math.round(a + (b - a) * (1 - Math.pow(1 - p, 3)));
        num.textContent = v; num.style.color = color(v);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, reduce ? 0 : 900);
    obs.unobserve(g);
  }), { threshold: .5 });
  $$('.gauge').forEach(g => gaugeObs.observe(g));

  /* ---------- Process timeline line ---------- */
  const tl = $('.timeline');
  if (tl) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { tl.style.setProperty('--line', 1); o.disconnect(); } }, { threshold: .4 }).observe(tl);

  /* ---------- Showcase: tabs + autoplay ---------- */
  const show = $('.showcase');
  if (show) {
    const slides = $$('.slide', show), tabs = $$('.tab', show), dots = $$('.showcase__dots span', show);
    const DUR = 6000; let cur = 0, timer, visible = false;
    // Make sure every slide image is downloaded and decoded up front
    $$('img', show).forEach(img => {
      img.loading = 'eager';
      img.decode?.().catch(() => {});
    });
    show.style.setProperty('--dur', DUR + 'ms');
    const go = i => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === cur));
      tabs.forEach((t, k) => { t.classList.toggle('is-active', k === cur); t.setAttribute('aria-selected', k === cur); });
      dots.forEach((d, k) => { d.classList.remove('is-active'); if (k === cur) { void d.offsetWidth; d.classList.add('is-active'); } });
      schedule();
    };
    const schedule = () => { clearTimeout(timer); if (!reduce && visible && !show.classList.contains('is-paused')) timer = setTimeout(() => go(cur + 1), DUR); };
    tabs.forEach((t, k) => t.addEventListener('click', () => go(k)));
    show.addEventListener('mouseenter', () => { show.classList.add('is-paused'); clearTimeout(timer); });
    show.addEventListener('mouseleave', () => { show.classList.remove('is-paused'); go(cur); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? go(cur) : clearTimeout(timer); }, { threshold: .3 }).observe(show);
    // swipe on touch
    let x0 = null;
    show.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    show.addEventListener('touchend', e => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); x0 = null;
    });
  }

  /* ---------- Desktop-only: cursor, magnetic buttons, tilt ---------- */
  if (finePointer && !reduce) {
    document.body.classList.add('has-cursor');
    const ring = $('.cursor'), dot = $('.cursor-dot');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
    (function loop() { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    $$('a, button, .card, .tab').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
    });

    $$('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });

    $$('.tilt').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(900px) rotateY(${(px - .5) * 10}deg) rotateX(${(.5 - py) * 10}deg)`;
        el.style.setProperty('--mx', `${px * 100}%`); el.style.setProperty('--my', `${py * 100}%`);
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Contact form → WhatsApp or email (no server needed) ---------- */
  const form = $('#contact-form');
  if (form) {
    let via = 'whatsapp';
    $$('button[type="submit"]', form).forEach(b => b.addEventListener('click', () => { via = b.dataset.via; }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = form.elements, note = $('.form__note', form);
      let ok = true;
      [f.name, f.msg].forEach(el => { const bad = !el.value.trim(); el.classList.toggle('is-invalid', bad); if (bad) ok = false; });
      if (!ok) { note.textContent = 'Please add your name and a short message.'; return; }
      const text = `Hi Absar, I'm ${f.name.value.trim()}.` + (f.site.value.trim() ? `\nWebsite: ${f.site.value.trim()}` : '') + `\n\n${f.msg.value.trim()}`;
      const url = via === 'email'
        ? `mailto:absarahmadkhattak@gmail.com?subject=${encodeURIComponent('SEO enquiry from ' + f.name.value.trim())}&body=${encodeURIComponent(text)}`
        : `https://wa.me/923180090257?text=${encodeURIComponent(text)}`;
      note.textContent = via === 'email' ? 'Opening your email app…' : 'Opening WhatsApp…';
      window.open(url, via === 'email' ? '_self' : '_blank', 'noopener');
    });
  }

  const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
})();
