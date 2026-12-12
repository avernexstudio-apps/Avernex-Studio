/* Avernex Studio: intro, theme sweep, menu, smooth scroll, the apps journey, reveals. */
(function () {
  var d = document, R = d.documentElement, $ = function (s, c) { return (c || d).querySelector(s) }, $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)) };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.av = window.av || {};
  function introDone() { R.classList.remove('intro'); window.av.introDone = true; d.dispatchEvent(new Event('av:intro-done')) }

  // year
  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  // theme: the new theme sweeps in from the bottom-left, the way the arrow climbs
  var tb = $('#theme');
  function label() { tb.setAttribute('aria-label', R.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme') }
  label();
  tb.addEventListener('click', function () {
    var next = R.dataset.theme === 'dark' ? 'light' : 'dark';
    function apply() { R.dataset.theme = next; try { localStorage.setItem('av-theme', next) } catch (e) {} label(); var m = $('meta[name=theme-color]'); if (m) m.content = next === 'dark' ? '#0b0f1c' : '#f4f2ec'; d.dispatchEvent(new Event('av:theme')) }
    if (reduce || !d.startViewTransition) return apply();
    var t = d.startViewTransition(function () { apply(); R.classList.add('sweeping') });
    t.finished.finally(function () { R.classList.remove('sweeping') });
  });

  // menu (phones)
  var mb = $('#menuBtn'), nav = $('#nav'), sheet = $('#sheet');
  function menu(open) {
    sheet.classList.toggle('open', open); R.classList.toggle('menu-open', open); mb.setAttribute('aria-expanded', open); $('.menu-btn__t', mb).textContent = open ? 'Close' : 'Menu';
    var l = window.av.lenis; if (l) open ? l.stop() : l.start();
    if (open) setTimeout(function () { $('.sheet__link', sheet).focus({ preventScroll: true }) }, 300);
  }
  mb.addEventListener('click', function () { menu(!sheet.classList.contains('open')) });
  sheet.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false) });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet.classList.contains('open')) { menu(false); mb.focus() } });
  matchMedia('(min-width: 900px)').addEventListener('change', function (q) { if (q.matches) menu(false) });

  // the pill under the nav follows your pointer, and rests on the section you are in
  var pill = $('.nav__pill');
  function pillTo(a) {
    nav.classList.toggle('has-pill', !!a); if (!a) return;
    nav.style.setProperty('--px', a.offsetLeft + 'px'); nav.style.setProperty('--pw', a.offsetWidth + 'px');
  }
  $$('a', nav).forEach(function (a) { a.addEventListener('pointerenter', function () { pillTo(a) }) });
  nav.addEventListener('pointerleave', function () { pillTo($('a.on', nav)) });
  window.av.pillTo = function () { if (!nav.matches(':hover')) pillTo($('a.on', nav)) };

  // before / after
  var cmp = $('#compare'), rng = $('#compareRange');
  if (cmp && rng) rng.addEventListener('input', function () { cmp.style.setProperty('--pos', rng.value + '%'); cmp.classList.add('touched') });

  // top bar
  var bar = $('#bar'), lastY = 0;
  function onScroll(y) {
    bar.classList.toggle('solid', y > 40);
    bar.classList.toggle('hide', y > 600 && y > lastY && !sheet.classList.contains('open'));
    bar.style.setProperty('--prog', Math.min(1, y / Math.max(1, d.documentElement.scrollHeight - innerHeight)));
    lastY = y;
  }
  addEventListener('scroll', function () { onScroll(scrollY) }, { passive: true });


  // app panel: opens over the hero from the icon you chose (the 3D ring or the buttons), filled from the app cards below
  var panel = $('#appPanel'), keys = $$('.hero__apps [data-app]').map(function (b) { return b.dataset.app });
  var cur = -1, origin = null, opener = null;
  var EASE = 'cubic-bezier(.7,0,.2,1)', OUT = 'cubic-bezier(.16,1,.3,1)';
  function keyOf(c) {
    var im = c.querySelector('img.app__icon, img.game__icon'), h = c.querySelector('h4, h3');
    return im ? im.getAttribute('src').split('/').pop().split('.')[0] : h.textContent.toLowerCase().replace(/\s+/g, '');
  }
  function info(key) {
    var c = $$('#apps .app, #games .game').filter(function (x) { return keyOf(x) === key })[0];
    if (!c) return null;
    var w = c.closest('.world'), game = c.classList.contains('game');
    var col = w ? getComputedStyle(w).getPropertyValue('--wc') : getComputedStyle(R).getPropertyValue(key === 'tapout' ? '--c-creative' : '--c-utilities');
    var im = c.querySelector('.app__icon, .game__icon'), link = c.querySelector('.app__link');
    var shots = key === 'weatherling' ? $$('.phones img', c) : key === 'stencora' ? $$('#compare img') :
      (c.dataset.shots || '').split('|').filter(Boolean).map(function (s) { var p = s.split(':'), i = new Image(); i.src = 'img/work/' + p[0] + '.webp'; i.alt = p[1]; return i });
    return {
      name: c.querySelector('h4, h3').textContent, col: col.trim(),
      world: game ? 'Games · 3D' : w.querySelector('.world__num').textContent + ' · ' + w.querySelector('h3').textContent,
      desc: c.querySelector('h4 + p, h3 + p').textContent,
      chips: $$('.chips li', c).map(function (l) { return l.textContent }),
      status: c.querySelector('.status').textContent,
      pkg: (c.querySelector('code') || {}).textContent || '', link: link && link.getAttribute('href'),
      icon: im, shots: shots, back: game ? '#games' : '#top'
    };
  }
  function esc(t) { var e = d.createElement('span'); e.textContent = t; return e.innerHTML }
  function fill(i) {
    var a = info(keys[i]); if (!a) return;
    cur = i;
    panel.style.setProperty('--pc', a.col);
    $('.panel__worldname', panel).textContent = a.world;
    $('#panelName').textContent = a.name;
    $('.panel__desc', panel).textContent = a.desc;
    $('.chips', panel).innerHTML = a.chips.map(function (c) { return '<li>' + esc(c) + '</li>' }).join('');
    var st = $('.panel__meta .status', panel); st.textContent = a.status;
    $('.panel__meta code', panel).textContent = a.pkg;
    $('.panel__icon', panel).innerHTML = a.icon.tagName === 'IMG' ? '<img src="' + a.icon.getAttribute('src') + '" alt="">'
      : '<span style="background:' + esc(a.col) + '">' + esc(a.icon.textContent) + '</span>';
    $('.panel__shots', panel).innerHTML = a.shots.map(function (im) { return '<img src="' + im.getAttribute('src') + '" alt="' + esc(im.getAttribute('alt') || '') + '">' }).join('');
    $('.panel__art', panel).classList.toggle('has-shots', a.shots.length > 0);
    $('.panel__actions', panel).innerHTML = (a.link ? '<a class="btn" href="' + a.link + '">Visit the site <span class="arr">→</span></a>' : '')
      + '<a class="btn btn--ghost" href="' + a.back + '" data-close>' + (a.back === '#games' ? 'See both games' : 'See all apps') + '</a>';
    $('.panel__count', panel).textContent = String(i + 1).padStart(2, '0') + ' / ' + keys.length;
  }
  function anim(el, frames, o) { return el && el.animate && !reduce ? el.animate(frames, Object.assign({ fill: 'both' }, o)) : null }
  function flyFrom(o) {   // the big icon starts where the small one was
    var ic = $('.panel__icon', panel), r = ic.getBoundingClientRect();
    if (!o || !r.width) return anim(ic, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: OUT });
    var dx = o.x - (r.left + r.width / 2), dy = o.y - (r.top + r.height / 2), k = (o.size || 56) / r.width;
    return anim(ic, [{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ') rotate(-8deg)' }, { transform: 'none' }], { duration: 950, easing: OUT });
  }
  function rise(delay) {
    $$('.panel__copy > *', panel).forEach(function (el, n) { anim(el, [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: delay + n * 55, easing: OUT }) });
    $$('.panel__shots img', panel).forEach(function (el, n) { anim(el, [{ opacity: 0, transform: 'translateY(70px) rotate(' + (n - 1) * 4 + 'deg)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: delay + 120 + n * 90, easing: OUT }) });
  }
  function openApp(key, o, from) {
    var i = keys.indexOf(key); if (i < 0) return;
    opener = from || null;
    origin = o || { x: innerWidth / 2, y: innerHeight / 2, size: 56 };
    fill(i);
    panel.hidden = false; R.classList.add('panel-open');
    if (window.av.lenis) window.av.lenis.stop();
    d.dispatchEvent(new CustomEvent('av:panel', { detail: { open: true } }));
    var at = origin.x + 'px ' + origin.y + 'px';
    anim($('.panel__bg', panel), [{ clipPath: 'circle(0px at ' + at + ')' }, { clipPath: 'circle(150vmax at ' + at + ')' }], { duration: 850, easing: EASE });
    flyFrom(origin); rise(260);
    anim($('.panel__bar', panel), [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 500 });
    $('.panel__close', panel).focus({ preventScroll: true });
  }
  function closeApp() {
    if (panel.hidden) return;
    var done = function () {
      panel.hidden = true; R.classList.remove('panel-open');
      if (window.av.lenis) window.av.lenis.start();
      d.dispatchEvent(new CustomEvent('av:panel', { detail: { open: false } }));
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    };
    var at = origin.x + 'px ' + origin.y + 'px';
    $$('.panel__copy > *, .panel__shots img, .panel__bar', panel).forEach(function (el) { anim(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 220 }) });
    var ic = $('.panel__icon', panel), r = ic.getBoundingClientRect();
    anim(ic, [{ transform: 'none' }, { transform: 'translate(' + (origin.x - r.left - r.width / 2) + 'px,' + (origin.y - r.top - r.height / 2) + 'px) scale(' + (origin.size || 56) / r.width + ')' }], { duration: 600, easing: EASE });
    var a = anim($('.panel__bg', panel), [{ clipPath: 'circle(150vmax at ' + at + ')' }, { clipPath: 'circle(0px at ' + at + ')' }], { duration: 650, delay: 80, easing: EASE });
    if (a) a.onfinish = done; else done();
  }
  function step(n) {
    var i = (cur + n + keys.length) % keys.length, parts = $$('.panel__art, .panel__copy', panel);
    var out = parts.map(function (el) { return anim(el, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-n * 40) + 'px)' }], { duration: 220, easing: 'ease-in' }) });
    var go = function () {
      fill(i);
      parts.forEach(function (el) { anim(el, [{ opacity: 0, transform: 'translateX(' + (n * 60) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 650, easing: OUT }) });
      rise(60);
    };
    if (out[0]) out[0].onfinish = go; else go();
  }
  if (panel && keys.length) {
    d.addEventListener('av:app-open', function (e) { openApp(e.detail.app, e.detail, e.detail.from) });
    $$('.hero__apps [data-app]').forEach(function (b) {
      b.addEventListener('click', function () { var r = b.getBoundingClientRect(); openApp(b.dataset.app, { x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.width }, b) });
    });
    panel.addEventListener('click', function (e) {
      var s = e.target.closest('[data-step]'); if (s) return step(+s.dataset.step);
      if (e.target.closest('.panel__close')) return closeApp();
      var c = e.target.closest('[data-close]');
      if (c) { e.preventDefault(); var to = c.getAttribute('href'); closeApp(); setTimeout(function () { var el = $(to); if (!el) return; if (window.av.lenis) window.av.lenis.scrollTo(el, { offset: -70, duration: 1.4 }); else el.scrollIntoView() }, 760) }
    });
    d.addEventListener('keydown', function (e) {
      if (panel.hidden) return;
      if (e.key === 'Escape') closeApp();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') {   // keep focus inside the panel while it is open
        var f = $$('a[href],button', panel), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus() }
      }
    });
  }

  if (!window.gsap || !window.ScrollTrigger) { R.classList.add('no-gsap'); introDone(); return }
  gsap.registerPlugin(ScrollTrigger);

  // smooth scroll
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = window.av.lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000) });
    gsap.ticker.lagSmoothing(0);
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    var id = a.getAttribute('href'), el = id === '#top' ? d.body : $(id); if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: id === '#top' ? 0 : -70, duration: 1.4 }); else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    if (id !== '#top') { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }) }
  });

  // intro: the logo draws itself, fills, the arrow shoots, the curtain lifts
  var heroRest = $$('.hero__hint');
  if (R.classList.contains('intro')) {
    // 1. the logo draws itself, fills and the arrow shoots in (both door halves draw together, so it reads as one logo)
    var parts = $$('.loader .m'), arrow = $$('.loader .m-arrow');
    gsap.set(heroRest, { opacity: 0 });
    gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: function () { whenGl(open) } })
      .to(parts, { strokeDashoffset: 0, duration: 1.5, stagger: 0.1 })
      .to(parts, { fillOpacity: 1, strokeOpacity: 0, duration: 0.7, stagger: 0.06, ease: 'power2.out' }, 1.25)
      .fromTo(arrow, { x: -70, y: 70 }, { x: 0, y: 0, duration: 0.9, ease: 'expo.out' }, 1.35)
      .to('.loader__word', { opacity: 1, duration: 0.7, ease: 'power2.out' }, 1.6)
      .to({}, { duration: 0.6 });                                   // a beat to see the finished logo
    // 2. hold until the 3D logo is on the GPU (at most 4 s more), so the page never shows a stand-in first
    function whenGl(go) {
      var t0 = Date.now();
      (function check() { if (R.classList.contains('gl-ready') || Date.now() - t0 > 4000) go(); else setTimeout(check, 100) })();
    }
    // 3. two chains drop from the top corners and hook onto the doors' inner edges. Three hauls: each jerks the chains
    // taut, opens the crack a little and lets the doors slip back a touch; the fourth drags both doors off screen,
    // and the 3D logo assembles behind them.
    function open() {
      R.classList.add('opening');
      var vw = innerWidth, vh = innerHeight, L = $('.loader__door--l'), Rd = $('.loader__door--r');
      var chains = $$('.loader__chain'), s = { k: 0, j: 0 };
      var A = [[-0.06 * vw, vh * 0.5], [1.06 * vw, vh * 0.5]];           // pulled from off screen, left and right, at mid-height
      var bolts = $$('.loader__bolt');
      var place = function () {
        // each chain ends on its door's bar, wherever the door has moved or turned
        bolts.map(function (el) { var r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] }).forEach(function (P, i) {
          var x = A[i][0] + (P[0] - A[i][0]) * s.k, y = A[i][1] + (P[1] - A[i][1]) * s.k + (i ? -s.j : s.j);
          $$('line', chains[i]).forEach(function (ln, n) {
            ln.setAttribute('x1', x); ln.setAttribute('y1', y); ln.setAttribute('x2', A[i][0]); ln.setAttribute('y2', A[i][1]);
            ln.style.strokeDashoffset = [0, -6, -21][n];   // drawn from the door end, so the links travel with the door
          });
          var h = $('.hook', chains[i]); h.setAttribute('cx', x); h.setAttribute('cy', y);
        });
      };
      gsap.ticker.add(place);
      var tl = gsap.timeline({ onComplete: function () { gsap.ticker.remove(place); R.classList.remove('opening') } });
      // the bars appear on the finished logo's doors first, then the chains swing in and hook on
      tl.fromTo(bolts, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2.2)' }, 0)
        .to(s, { k: 1, duration: 0.9, ease: 'bounce.out' }, 0.3)
        .to('.loader__seam', { scaleY: 1, opacity: 0.9, duration: 0.35, ease: 'expo.out' }, 1.5);
      var t = 1.45;
      [9, 22, 40].forEach(function (g, n) {
        tl.fromTo(s, { j: 0 }, { j: 3, duration: 0.04, repeat: 5, yoyo: true, ease: 'none' }, t)        // the chains snap taut
          .to(L, { x: -g, rotateY: -1.5 - n, duration: 0.2, ease: 'power4.out' }, t + 0.06)
          .to(Rd, { x: g, rotateY: 1.5 + n, duration: 0.2, ease: 'power4.out' }, t + 0.06)
          .to('.loader__seam', { scaleX: g * 0.8, duration: 0.2, ease: 'power4.out' }, t + 0.06)
          .to(L, { x: -(g - 4), rotateY: -0.6 - n, duration: 0.34, ease: 'sine.inOut' }, t + 0.3)            // and slip back
          .to(Rd, { x: g - 4, rotateY: 0.6 + n, duration: 0.34, ease: 'sine.inOut' }, t + 0.3);
        t += 0.66 + n * 0.08;
      });
      tl.add(introDone, t + 0.35)                                         // the 3D logo starts assembling as the doors clear
        .to(L, { rotateY: -98, x: -vw * 0.55, duration: 1.6, ease: 'power3.inOut' }, t)
        .to(Rd, { rotateY: 98, x: vw * 0.55, duration: 1.6, ease: 'power3.inOut' }, t)
        .to('.loader__door', { '--shade': 0.6, duration: 0.9, ease: 'power2.in' }, t)
        .to('.loader__seam', { scaleX: 60, opacity: 0, duration: 0.7, ease: 'power2.out' }, t)
        .to('.loader__chains', { opacity: 0, duration: 0.5 }, t + 1.1)
        .to(heroRest, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }, t + 2);
    }
  } else introDone();

  // reveals
  ScrollTrigger.batch('.reveal', { start: 'top 88%', once: true, onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out', overwrite: true }) } });

  // counters
  $$('[data-count]').forEach(function (el) {
    var n = +el.dataset.count, o = { v: 0 };
    if (reduce) return;
    el.textContent = '0';
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: function () { gsap.to(o, { v: n, duration: 1.6, ease: 'power3.out', onUpdate: function () { el.textContent = Math.round(o.v) } }) } });
  });

  // nav highlight
  $$('.nav a, .sheet__link').forEach(function (a) {
    var s = $(a.getAttribute('href')); if (!s) return;
    ScrollTrigger.create({ trigger: s, start: 'top 50%', end: 'bottom 50%', refreshPriority: -1, onToggle: function (st) { a.classList.toggle('on', st.isActive); window.av.pillTo() } });
  });



  // the hint fades as the logo's arrow leaves
  if (!reduce) gsap.to('.hero__hint', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '30% top', scrub: true } });

  // refresh once fonts settle
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { ScrollTrigger.refresh() });
  addEventListener('load', function () { ScrollTrigger.refresh() });
})();
