// Stencora app page motion. The theme is tracing: lines draw, a pencil travels, photos turn into pages.
// 1 Hero: enters on load; scrolling away turns the phone's photo fully into the page and tucks the sheets behind it.
// 2 Styles: pinned; each style is traced over the last by a moving line, snapping style to style.
// 3 Steps: a pencil follows the dotted line through the three steps.
// 4 Made for: each card's photo turns into its page as it scrolls up.
// 5 Features: each drawing draws itself when it comes into view.
// 6 Promise: the shield fills, its tick and the crossed-out cloud draw; the ring turns while on screen.
// 7 Plans: the two sheets settle onto the page.
// Without GSAP, or with Reduce motion: everything visible and still; the compare drags and the style names switch.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // ---- Compare in the phone: drag, or the arrow keys ----
  var cmp = $('[data-compare]'), touched = false;
  function setSplit(pct) {
    pct = Math.max(0, Math.min(100, pct));
    cmp.style.setProperty('--split', pct + '%');
    cmp.setAttribute('aria-valuenow', String(Math.round(pct)));
  }
  if (cmp) {
    var dragging = false;
    var at = function (e) { var r = cmp.getBoundingClientRect(); setSplit(((e.clientX - r.left) / r.width) * 100); };
    cmp.addEventListener('pointerdown', function (e) { dragging = touched = true; cmp.setPointerCapture(e.pointerId); at(e); });
    cmp.addEventListener('pointermove', function (e) { if (dragging) at(e); });
    cmp.addEventListener('pointerup', function () { dragging = false; });
    cmp.addEventListener('pointercancel', function () { dragging = false; });
    cmp.addEventListener('keydown', function (e) {
      var now = parseFloat(cmp.getAttribute('aria-valuenow'));
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { touched = true; setSplit(now + (e.key === 'ArrowLeft' ? -5 : 5)); e.preventDefault(); }
    });
  }

  // ---- Styles: which one is showing ----
  var items = $$('[data-list] li'), imgs = $$('[data-stage] img'), n = imgs.length;
  var desc = $('[data-desc]'), counter = $('[data-counter]'), shown = -1;
  var pad = function (v) { return (v < 10 ? '0' : '') + v; };
  function show(i) {
    if (i === shown) return;
    shown = i;
    items.forEach(function (li, j) { li.classList.toggle('on', j === i); });
    // On phones the names are one scrolling row: keep the current one in the middle.
    var list = items[i].parentNode;
    if (list.scrollWidth > list.clientWidth + 2) list.scrollTo({ left: items[i].offsetLeft - list.clientWidth / 2 + items[i].offsetWidth / 2, behavior: 'smooth' });
    if (desc) desc.textContent = items[i].getAttribute('data-d');
    if (counter) counter.textContent = pad(i + 1) + ' / ' + pad(n);
  }
  function showStill(i) {
    imgs.forEach(function (im, j) { if (j) im.style.clipPath = j <= i ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)'; });
    show(i);
  }

  if (reduce || !window.gsap || !window.ScrollTrigger) {
    items.forEach(function (li, i) { li.addEventListener('click', function () { showStill(i); }); });
    return;
  }

  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  if (window.MotionPathPlugin) gsap.registerPlugin(window.MotionPathPlugin);
  var barH = function () { var b = $('.topbar'); return b ? b.offsetHeight : 0; };
  var drawable = function (el) { var len = el.getTotalLength ? el.getTotalLength() : 0; gsap.set(el, { strokeDasharray: len + ' ' + len, strokeDashoffset: len }); return len; };

  // ---- 1 Hero: enter once ----
  var under = $('.hero-sec h1 .mark path');
  if (under) drawable(under);
  var notes = $$('.note path');
  notes.forEach(drawable);
  var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('[data-enter]', { y: 30, opacity: 0, duration: .8, stagger: .08 })
    .to(under, { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut' }, .55)
    .from('.phone', { y: 80, opacity: 0, rotate: 4, duration: 1.05 }, .15)
    .from('.backsheet', { opacity: 0, duration: .8, stagger: .1 }, .5)
    .from('.note', { opacity: 0, y: 8, duration: .5, stagger: .15 }, 1.3)
    .to(notes, { strokeDashoffset: 0, duration: .6, stagger: .15, ease: 'power2.out' }, 1.4);
  if (cmp) {
    var sweep = { v: 100 };
    setSplit(100);
    tl.to(sweep, { v: 50, duration: 1.5, ease: 'power2.inOut', onUpdate: function () { if (!touched) setSplit(sweep.v); } }, .8);
  }

  // Leaving the hero: the photo becomes the whole page, the phone eases back, the sheets tuck in behind it, the notes go.
  var heroOut = { v: 50 };
  gsap.timeline({ scrollTrigger: { trigger: '.hero-sec', start: 'top top', end: 'bottom top', scrub: .6 } })
    .to(heroOut, { v: 0, ease: 'none', onUpdate: function () { if (!touched && !tl.isActive()) setSplit(heroOut.v); } }, 0)
    .to('.phone', { y: -50, scale: .94, ease: 'none' }, 0)
    .to('.note', { opacity: 0, ease: 'none', duration: .3 }, 0);
  // The sheets slide in behind the phone over the first half of the scroll away from the hero, and come back out on
  // the way back up. (Visible at rest; never fly out.)
  gsap.timeline({ scrollTrigger: { trigger: '.hero-sec', start: 'top top', end: function () { return '+=' + Math.round(window.innerHeight * .5); }, scrub: .5 } })
    .to('.backsheet.a', { xPercent: 100, rotate: 0, scale: .9, ease: 'power2.out' }, 0)
    .to('.backsheet.b', { xPercent: -100, rotate: 0, scale: .9, ease: 'power2.out' }, 0);

  // ---- 2 Styles: pinned, traced style by style ----
  var pencil = $('[data-pencil]');
  var styles = gsap.timeline({ defaults: { ease: 'none' } });
  for (var i = 1; i < n; i++) {
    // The line shows only while it moves (none at rest, so nothing sits on the picture's edge).
    styles.fromTo(imgs[i], { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1 }, i - 1)
      .fromTo(pencil, { left: '0%' }, { left: '100%', duration: 1, immediateRender: false }, i - 1)
      .fromTo(pencil, { opacity: 0 }, { opacity: 1, duration: .08, immediateRender: false }, i - 1)
      .to(pencil, { opacity: 0, duration: .08 }, i - .08);
  }
  var stylesST = ST.create({
    trigger: '.styles-sec',
    start: function () { return 'top ' + barH() + 'px'; },
    end: '+=' + (n - 1) * 70 + '%',
    pin: true,
    scrub: .5,
    anticipatePin: 1,
    animation: styles,
    // Settle on the nearest style. No inertia: a fast flick used to be projected forward and fly to the last style.
    snap: { snapTo: function (v) { return Math.round(v * (n - 1)) / (n - 1); }, inertia: false, duration: { min: .2, max: .45 }, delay: .1, ease: 'power1.inOut' },
    onUpdate: function (self) { show(Math.min(n - 1, Math.round(self.progress * (n - 1)))); },
  });
  show(0);
  items.forEach(function (li, j) {
    li.addEventListener('click', function () {
      window.scrollTo({ top: stylesST.start + (stylesST.end - stylesST.start) * (j / (n - 1)) + 1, behavior: 'smooth' });
    });
  });

  // ---- 3 Steps: the pencil follows the line ----
  var howPath = $('[data-howpath]'), howPencil = $('[data-howpencil]'), steps = $$('.step');
  if (howPath && howPencil && window.MotionPathPlugin && getComputedStyle(howPencil).display !== 'none') {
    drawable(howPath);
    gsap.timeline({ scrollTrigger: { trigger: '[data-how]', start: 'top 72%', end: 'bottom 60%', scrub: .6,
      onUpdate: function (self) { steps.forEach(function (s, k) { s.classList.toggle('lit', self.progress >= k / (steps.length - 1) - .02); }); } } })
      .to(howPath, { strokeDashoffset: 0, ease: 'none' }, 0)
      .to(howPencil, { motionPath: { path: howPath, align: howPath, alignOrigin: [0.252, 0.854] }, ease: 'none' }, 0);
  } else {
    steps.forEach(function (s) { s.classList.add('lit'); });
  }

  // ---- 4 Made for: photo → page ----
  $$('[data-person]').forEach(function (card) {
    var pg = $('.pg', card), wipe = $('.wipe', card);
    gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 92%', end: 'top 55%', scrub: .6 } })
      .fromTo(card, { y: 50 }, { y: 0, ease: 'power1.out', duration: .5 }, 0)
      .fromTo(pg, { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', ease: 'none', duration: 1 }, .1)
      .fromTo(wipe, { left: '100%', opacity: 1 }, { left: '0%', ease: 'none', duration: 1 }, .1)
      .to(wipe, { opacity: 0, duration: .06 }, 1.02);
  });

  // ---- 5 Features: drawings draw themselves ----
  $$('[data-draw]').forEach(function (card) {
    var lines = $$('path, circle, rect', card).filter(function (el) { var s = el.getAttribute('stroke'); return s && s !== 'none'; });
    var fills = $$('path, circle, rect, text', card).filter(function (el) { var f = el.getAttribute('fill'); return f && f !== 'none' && lines.indexOf(el) < 0; });
    var dashed = lines.filter(function (el) { return el.getAttribute('stroke-dasharray'); });
    var solid = lines.filter(function (el) { return dashed.indexOf(el) < 0; });
    solid.forEach(drawable);
    gsap.set(fills, { opacity: 0, transformOrigin: '50% 50%', scale: .9 });
    gsap.set(dashed, { opacity: 0 });
    ST.create({ trigger: card, start: 'top 82%', once: true, onEnter: function () {
      gsap.timeline()
        .to(fills, { opacity: function (k, el) { return el.getAttribute('opacity') || 1; }, scale: 1, duration: .5, stagger: .04, ease: 'back.out(1.6)' }, 0)
        .to(solid, { strokeDashoffset: 0, duration: 1, stagger: .08, ease: 'power2.inOut' }, .15)
        .to(dashed, { opacity: 1, duration: .5, stagger: .08 }, .5);
    } });
  });

  // ---- 6 Promise ----
  var tick = $('.vault .tick'), cross = $('.vault .cross');
  if (tick) drawable(tick);
  if (cross) drawable(cross);
  gsap.set('.vault .shield', { transformOrigin: '50% 50%', scale: 0 });
  gsap.set('[data-pledges] li', { x: -30, opacity: 0 });
  ST.create({ trigger: '.promise', start: 'top 65%', once: true, onEnter: function () {
    gsap.timeline()
      .to('[data-pledges] li', { x: 0, opacity: 1, duration: .6, stagger: .12, ease: 'power3.out' }, 0)
      .to('.vault .shield', { scale: 1, duration: .7, ease: 'back.out(1.8)' }, .1)
      .to(tick, { strokeDashoffset: 0, duration: .6, ease: 'power2.out' }, .6)
      .to(cross, { strokeDashoffset: 0, duration: .5, ease: 'power2.out' }, .9);
  } });
  var orbit = $('.vault .orbit');
  if (orbit) {
    var spin = gsap.to(orbit, { rotate: 360, svgOrigin: '210 210', duration: 40, ease: 'none', repeat: -1, paused: true });
    ST.create({ trigger: '.promise', onToggle: function (self) { if (self.isActive) spin.play(); else spin.pause(); } });
  }

  // ---- 7 Plans: settle onto the page ----
  $$('[data-plan]').forEach(function (sheet, k) {
    var r = k ? 1.2 : -1.2;
    gsap.fromTo(sheet, { y: 80, rotate: r * 5 }, { y: 0, rotate: r, ease: 'power2.out', scrollTrigger: { trigger: sheet, start: 'top 95%', end: 'top 55%', scrub: .6 } });
  });

  // Fonts and images change sizes: measure again once they're in.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
  window.addEventListener('load', function () { ST.refresh(); });
})();
