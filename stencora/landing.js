// Stencora app page: the hero entrance, the photo/page compare in the phone, and the one pinned moment (the styles).
// Without GSAP, or with Reduce motion, everything is simply visible and still; the compare still drags.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- The compare in the phone: drag (or use the arrow keys) to move the divider ----
  var cmp = document.querySelector('[data-compare]');
  function setSplit(pct) {
    pct = Math.max(0, Math.min(100, pct));
    cmp.style.setProperty('--split', pct + '%');
    cmp.setAttribute('aria-valuenow', String(Math.round(pct)));
  }
  if (cmp) {
    var dragging = false, touched = false;
    var at = function (e) { var r = cmp.getBoundingClientRect(); setSplit(((e.clientX - r.left) / r.width) * 100); };
    cmp.addEventListener('pointerdown', function (e) { dragging = touched = true; cmp.setPointerCapture(e.pointerId); at(e); });
    cmp.addEventListener('pointermove', function (e) { if (dragging) at(e); });
    cmp.addEventListener('pointerup', function () { dragging = false; });
    cmp.addEventListener('pointercancel', function () { dragging = false; });
    cmp.addEventListener('keydown', function (e) {
      var now = parseFloat(cmp.getAttribute('aria-valuenow'));
      if (e.key === 'ArrowLeft') { setSplit(now - 5); touched = true; e.preventDefault(); }
      if (e.key === 'ArrowRight') { setSplit(now + 5); touched = true; e.preventDefault(); }
    });
    cmp._touched = function () { return touched; };
  }

  // ---- The styles list and stage: which style is showing ----
  var list = Array.prototype.slice.call(document.querySelectorAll('[data-list] li'));
  var imgs = Array.prototype.slice.call(document.querySelectorAll('[data-stage] img'));
  var label = document.querySelector('[data-label]');
  var shown = 0;
  function show(i) {
    if (i === shown) return;
    shown = i;
    list.forEach(function (li, j) { li.classList.toggle('on', j === i); });
    if (label) label.textContent = list[i].querySelector('b').textContent;
  }

  function start() {
    if (reduce || !window.gsap) {
      // Still: tapping a style name shows it.
      list.forEach(function (li, i) {
        li.style.cursor = 'pointer';
        li.addEventListener('click', function () { imgs.forEach(function (im, j) { im.style.opacity = j === i ? 1 : 0; }); show(i); });
      });
      return;
    }
    var gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    // Hero: enters once on load. The divider sweeps across, from photo to page.
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('[data-enter]', { y: 28, opacity: 0, duration: .8, stagger: .09 })
      .from('[data-phone] .phone', { y: 70, opacity: 0, rotate: 3, duration: 1 }, .15)
      .from('.float-page.a', { x: 40, y: 30, opacity: 0, rotate: 0, duration: .9 }, .55)
      .from('.float-page.b', { x: -40, y: -30, opacity: 0, rotate: 0, duration: .9 }, .65);
    if (cmp) {
      var s = { v: 100 };
      setSplit(100);
      tl.to(s, { v: 50, duration: 1.6, ease: 'power2.inOut', onUpdate: function () { if (!cmp._touched()) setSplit(s.v); } }, .7);
    }

    // The moment: the styles section holds still while the puppy changes style with the scroll.
    var n = imgs.length;
    var swap = gsap.timeline({ defaults: { ease: 'none' } });
    for (var i = 1; i < n; i++) {
      swap.to(imgs[i], { opacity: 1, duration: .35 }, i - .35);
      swap.set(imgs[i - 1], { opacity: 0 }, i);
    }
    window.ScrollTrigger.create({
      trigger: '.styles-sec',
      start: function () { var bar = document.querySelector('.topbar'); return 'top ' + (bar ? bar.offsetHeight : 0) + 'px'; },
      end: '+=' + (n - 1) * 55 + '%',
      pin: true,
      scrub: .4,
      animation: swap,
      onUpdate: function (self) { show(Math.min(n - 1, Math.round(self.progress * (n - 1)))); },
    });
    // Tapping a name jumps the scroll to that style.
    list.forEach(function (li, i) {
      li.style.cursor = 'pointer';
      li.addEventListener('click', function () {
        var st = window.ScrollTrigger.getAll()[0];
        window.scrollTo({ top: st.start + (st.end - st.start) * (i / (n - 1)) + 2, behavior: 'smooth' });
      });
    });

    // The promise: the shield's tick draws in once, and the dotted orbit turns slowly (decoration, stops off-screen).
    var tick = document.querySelector('.vault .tick');
    if (tick) {
      var len = tick.getTotalLength();
      gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
      window.ScrollTrigger.create({ trigger: '.promise', start: 'top 60%', once: true, onEnter: function () { gsap.to(tick, { strokeDashoffset: 0, duration: .9, ease: 'power2.out' }); } });
    }
    var orbit = document.querySelector('.vault .orbit');
    if (orbit) {
      var spin = gsap.to(orbit, { rotate: 360, transformOrigin: '50% 50%', duration: 40, ease: 'none', repeat: -1, paused: true });
      window.ScrollTrigger.create({ trigger: '.promise', onToggle: function (self) { self.isActive ? spin.play() : spin.pause(); } });
    }
  }

  // Deferred scripts run in order, so GSAP is already here: start now (no flash of the hero), and measure the pin again
  // once the images are in.
  start();
  window.addEventListener('load', function () { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); });
})();
