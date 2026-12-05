// Stamp Trail landing motion. The theme is a trip: hello in many languages, the app rising into view, stamps thudding.
// 0 Intro (every load): the app's logo draws itself, "hello" runs through the app's languages, the curtain lifts.
// 1 Hero: the words come out of a blur one by one.
// 1b Showcase: the home phone rises on a curve as you scroll, then holds while the other screens fan out like feathers.
// 1c Map: pinned; the countries sweep in west to east, the pins pop, the trail draws and the plane takes off.
// 2 Trip: the steps slide in; the stamp thuds onto the phone's screen.
// 3 Passport: pinned; the book grows to fill the screen over the heading, scrolling opens the cover at the spine, then the stamps thud on and the count goes up.
// 3b Gate: the keypad types seventy-three on its own.
// 4 Cards and seals: cards rise in; the promise seals thud.
// Without GSAP, or with Reduce motion: everything is visible and still. The map's own interaction lives in map.js.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  // The fanned-out angles of the side phones, fitted to the screen: the side phones turn about a point 2 phone
  // heights below their middle, so a turn of a moves them sideways by 2h·sin(a). Used with and without motion.
  var rig = document.querySelector('.rig');
  function fan() {
    var w = rig.offsetWidth, h = w * 2.155 /* the phone's shape: known before its picture loads */, W = window.innerWidth;
    var R = 2 * h, lim = W / 2 - 16;
    // A phone turned by a sits R·sin(a) to the side, and reaches w/2·cos(a) + h/2·sin(a) further: keep that on screen.
    var fits = function (d) { var r = d * Math.PI / 180; return R * Math.sin(r) + w / 2 * Math.cos(r) + h / 2 * Math.sin(r) <= lim; };
    var deg = function (x) { return Math.asin(Math.min(.9, x / R)) * 180 / Math.PI; };
    var a2 = deg(w * 1.85), a1;
    while (a2 > 0 && !fits(a2)) a2 -= .25;
    if (W > 760) a1 = Math.min(a2 * .52, deg(w * .95));
    else { a1 = deg(w * .9); while (a1 > 0 && !fits(a1)) a1 -= .25; }
    return { a1: Math.max(0, a1), a2: Math.max(0, a2) };
  }
  function fitFan() {
    if (!rig) return;
    var f = fan();
    rig.style.setProperty('--a1', f.a1.toFixed(2) + 'deg');
    rig.style.setProperty('--a2', f.a2.toFixed(2) + 'deg');
  }
  fitFan();
  window.addEventListener('resize', fitFan);

  if (reduce || !window.gsap || !window.ScrollTrigger) { root.classList.remove('intro-on'); return; }
  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var rotOf = function (el) { return parseFloat(getComputedStyle(el).getPropertyValue('--r')) || 0; };

  // A stamp coming down: big and tilted, then a hard landing with a small overshoot.
  function thud(el, delay, onLand) {
    var r = rotOf(el);
    gsap.set(el, { rotate: r });
    return gsap.timeline({ delay: delay || 0 })
      .fromTo(el, { scale: 2.1, rotate: r + 16, opacity: 0 }, { scale: .94, rotate: r, opacity: 1, duration: .34, ease: 'power4.in', onComplete: onLand })
      .to(el, { scale: 1, duration: .22, ease: 'back.out(3)' });
  }

  // ---- 1 Hero ----
  // Each word of the heading in its own span (the <em> stays one word), so they can come in one by one.
  var h1 = $('[data-words]');
  Array.prototype.slice.call(h1.childNodes).forEach(function (n) {
    if (n.nodeType === 3) {
      var f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(function (w) {
        if (!w) return;
        if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
        var sp = document.createElement('span'); sp.className = 'w'; sp.textContent = w; f.appendChild(sp);
      });
      h1.replaceChild(f, n);
    } else if (n.nodeName === 'EM') n.classList.add('w');
  });
  var words = $$('.w', h1);
  gsap.set(words, { opacity: 0, y: '.35em', filter: 'blur(12px)' });
  gsap.set('[data-enter]', { opacity: 0, y: 24 });
  function hero() {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .to(words, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .9, stagger: .07 })
      .to('[data-enter]', { opacity: 1, y: 0, duration: .8, stagger: .08 }, .35);
  }

  // ---- 1b Showcase ----
  // While the section scrolls in, the home phone is thrown up from below: fast at first and slowing to a stop like a
  // ball at the top of its arc (a parabola in time), standing up from a backward lean as it rises. Then the section
  // holds and the other screens fan out from behind it like feathers, inner pair first.
  if (rig) {
    var show = $('.show'), main = $('.d-main');
    gsap.timeline({ scrollTrigger: { trigger: show, start: 'top bottom', end: 'top top', scrub: 1 } })
      .fromTo(main, { y: '75vh' }, { y: 0, ease: 'power2.out', duration: 1 }, 0)
      .fromTo(main, { rotateX: 58, scale: .82, transformPerspective: 1400, transformOrigin: '50% 100%' }, { rotateX: 0, scale: 1, ease: 'power3.out', duration: 1 }, 0);
    var a = function (k, sign) { return function () { return sign * fan()[k]; }; };
    gsap.set('.d-side, .d-far', { autoAlpha: 0, rotate: 0 }); // tucked behind the home phone until it holds
    gsap.timeline({ scrollTrigger: { trigger: show, start: 'top top', end: '+=130%', pin: true, scrub: 1, invalidateOnRefresh: true } })
      .fromTo('.d-side, .d-far', { autoAlpha: 0 }, { autoAlpha: 1, duration: .01, immediateRender: false }, 0)
      .fromTo('.d-l1', { rotate: 0 }, { rotate: a('a1', -1), duration: 1, ease: 'power2.out' }, 0)
      .fromTo('.d-r1', { rotate: 0 }, { rotate: a('a1', 1), duration: 1, ease: 'power2.out' }, 0)
      .fromTo('.d-l2', { rotate: 0 }, { rotate: a('a2', -1), duration: 1.1, ease: 'power2.out' }, .25)
      .fromTo('.d-r2', { rotate: 0 }, { rotate: a('a2', 1), duration: 1.1, ease: 'power2.out' }, .25)
      .fromTo(main, { scale: 1 }, { scale: 1.05, duration: 1.2, ease: 'power1.inOut', immediateRender: false }, 0)
      .to({}, { duration: .3 });
  }

  // The soft light behind the heading follows the mouse.
  var heroEl = $('.hero');
  if (window.matchMedia('(pointer: fine)').matches) {
    heroEl.addEventListener('pointermove', function (e) {
      var r = heroEl.getBoundingClientRect();
      heroEl.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      heroEl.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
    });
  }

  // ---- 0 Intro ----
  var intro = $('.preload');
  if (root.classList.contains('intro-on') && intro) {
    // From src/content/hello.ts (each word checked against its source there).
    var HELLO = [['Hello', 'English'], ['Hola', 'Spanish'], ['Bonjour', 'French'], ['Olá', 'Portuguese'], ['你好', 'Mandarin Chinese'], ['नमस्ते', 'Hindi'], ['こんにちは', 'Japanese'], ['Hujambo', 'Swahili'], ['Kia ora', 'Māori'], ['Ciao', 'Italian']];
    var word = $('.preload-word span'), lang = $('.preload-lang'), line = $('.preload-word');
    // First the app's logo draws itself, ported from the app's launch (LogoDraw.tsx): one linear clock and the same
    // windows, each eased with smoothstep: the card comes in, the stamp ring is inked round, the dotted ring follows,
    // the globe grows and gets its lines, the dashed trail draws across and the plane lands with a slight overshoot.
    // "Hello" comes in under it as the plane lands, then runs through the languages.
    var tl = gsap.timeline();
    var pl = {
      card: $('.pl-card'), ring: $('.pl-ring'), dots: $('#pl-dm .pl-m'), globe: $('.pl-globe'),
      lines: $$('.pl-line'), trail: $('#pl-tm .pl-m'), plane: $('.pl-plane'),
    };
    var span = function (t, a, b) { var x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
    // A stroke drawn from 0 to its full length (pathLength 1); hidden at 0 so a round cap doesn't leave a dot.
    var draw = function (el, k) { el.style.strokeDasharray = '1 1'; el.style.strokeDashoffset = 1 - k; el.style.opacity = k > 0 ? 1 : 0; };
    var paint = function (t) {
      var c = span(t, 0, .1), sc = .88 + .12 * c;
      pl.card.setAttribute('transform', 'translate(512 512) scale(' + sc + ') translate(-512 -512)');
      pl.card.style.opacity = c;
      draw(pl.ring, span(t, .08, .36));
      draw(pl.dots, span(t, .28, .5));
      pl.globe.setAttribute('r', 130 * span(t, .44, .56));
      pl.lines.forEach(function (l) { draw(l, span(t, .54, .68)); });
      draw(pl.trail, span(t, .64, .84));
      var p = span(t, .8, .9), k = p < 1 ? p * (1.15 - .15 * p) : 1;
      pl.plane.setAttribute('transform', 'translate(736 320) rotate(-22) scale(' + Math.max(.001, k) + ')');
      pl.plane.style.opacity = p;
    };
    var clock = { t: 0 };
    paint(0);
    gsap.set(line, { opacity: 0 });
    gsap.set('.preload-logo', { opacity: 1 });
    // The app's pace: 0.82 of the clock in 1.6 s.
    tl.to(clock, { t: .92, duration: 1.8, ease: 'none', onUpdate: function () { paint(clock.t); } }, .15);
    tl.fromTo([line, lang], { opacity: 0, y: 20 }, { opacity: function (i) { return i ? .55 : 1; }, y: 0, duration: .4, ease: 'power3.out', stagger: .06 }, 1.55).to({}, { duration: .3 });
    HELLO.slice(1).forEach(function (h) {
      tl.call(function () { word.textContent = h[0]; lang.textContent = h[1]; }).fromTo(line, { opacity: .2, y: 10 }, { opacity: 1, y: 0, duration: .11, ease: 'power2.out', immediateRender: false }).to({}, { duration: .05 });
    });
    tl.to(intro, { yPercent: -100, borderBottomLeftRadius: '50% 12vh', borderBottomRightRadius: '50% 12vh', duration: .9, ease: 'power4.inOut' }, '+=.25')
      .call(function () { root.classList.remove('intro-on'); hero(); ST.refresh(); }, null, '-=.35');
  } else {
    root.classList.remove('intro-on');
    hero();
  }

  // ---- 1c Map ----
  // The map card flattens out of a backward tilt as it arrives; then the section holds while scrolling sweeps the
  // countries in from west to east, pops the expedition pins, draws the trail and lets the plane take off.
  var ME = window.STAMP_MAP_EL, atlas = $('.atlas2');
  if (ME && atlas) {
    var msec = atlas.closest('section');
    var west = ME.countries.slice().sort(function (a, b) { return a.pin[0] - b.pin[0]; }).map(function (c) { return c.el; });
    gsap.fromTo(atlas, { rotateX: 30, y: 90, scale: .94, transformPerspective: 1600, transformOrigin: '50% 100%' }, { rotateX: 0, y: 0, scale: 1, ease: 'power2.out', scrollTrigger: { trigger: atlas, start: 'top bottom', end: 'top 55%', scrub: 1 } });
    gsap.set(west, { opacity: .1, scale: .7, transformOrigin: '50% 50%' });
    gsap.set(ME.pins, { scale: 0, transformOrigin: '50% 50%' });
    gsap.set(ME.reveal, { strokeDashoffset: ME.len });
    gsap.set(ME.plane, { autoAlpha: 0 });
    gsap.timeline({
      scrollTrigger: {
        trigger: msec, pin: true, scrub: 1, end: '+=140%', invalidateOnRefresh: true,
        start: function () { return msec.offsetHeight > window.innerHeight ? 'bottom bottom' : 'center center'; },
      },
    })
      .to(west, { opacity: 1, scale: 1, duration: .5, ease: 'power2.out', stagger: { amount: 1 } }, 0)
      .to(ME.pins, { scale: 1, duration: .3, ease: 'back.out(3)', stagger: { amount: .5 } }, .9)
      .to(ME.reveal, { strokeDashoffset: 0, duration: 1.1, ease: 'none' }, 1.5)
      .to(ME.plane, { autoAlpha: 1, duration: .2 }, 2.5)
      .to({}, { duration: .3 });
  }

  // ---- 2 Trip ----
  gsap.from('.step', { x: -24, opacity: 0, duration: .6, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.steps', start: 'top 80%', once: true } });
  var phStamp = $('[data-phstamp]');
  if (phStamp) {
    gsap.set(phStamp, { x: 0, y: 0, xPercent: -50, yPercent: -50, rotate: -10, opacity: 0 });
    ST.create({ trigger: '.phone', start: 'top 45%', once: true, onEnter: function () {
      gsap.timeline()
        .fromTo(phStamp, { scale: 2.2, rotate: 8, opacity: 0 }, { scale: .93, rotate: -10, opacity: 1, duration: .36, ease: 'power4.in' })
        .to(phStamp, { scale: 1, duration: .22, ease: 'back.out(3)' })
        .fromTo('.phone', { x: 0 }, { x: 4, duration: .05, yoyo: true, repeat: 3, ease: 'none' }, .34);
    } });
  }

  // ---- 3 Passport ----
  // The closed booklet leans back as it comes up. Then the section holds: the book rises and grows to fill the screen,
  // pushing the heading out; scrolling opens the cover (the leaf turns over at the spine and the book slides to the
  // middle; light falls off the cover as it lifts and onto the left page as it lands), and the stamps thud onto the
  // pages one by one, counted in the header. On a tall phone the book opens top to bottom instead (see landing.css).
  var book = $('.book');
  if (book) {
    var sec = book.closest('section'), after = sec.nextElementSibling, bookIn = $('.book-in'), leaf = $('.leaf'), count = $('.pp-count');
    var head = $$('.passport-sec .eyebrow, .passport-sec h2, .passport-sec .intro');
    var stamps = $$('.page-l .pstamp').concat($$('.page-r .pstamp'));
    var TALL = '(max-width: 700px) and (orientation: portrait)';
    gsap.matchMedia().add({ tall: TALL, any: 'all' }, function (mq) {
      var tall = mq.conditions.tall;
      gsap.set(leaf, tall ? { rotationX: 0 } : { rotationY: 0 });
      gsap.set(bookIn, tall ? { yPercent: -25 } : { xPercent: -25 });
      gsap.set('.back .shade', { opacity: .55 });
      stamps.forEach(function (st) { gsap.set(st, { opacity: 0, scale: 2.2, rotate: rotOf(st) + 16 }); });
      if (count) count.textContent = '0';
      // Where the book goes while held: as big as fits under the top bar (at most a little over its laid-out size,
      // so the pictures stay sharp), centred in that space. Measured without its own move; the section is at the top.
      var fit = function () {
        var bar = 84, w = book.offsetWidth, h = book.offsetHeight;
        var sc = Math.min(1.15, (window.innerWidth - 40) / w, (window.innerHeight - bar - 40) / h);
        var top = book.getBoundingClientRect().top - sec.getBoundingClientRect().top - gsap.getProperty(book, 'y');
        return { s: sc, y: bar + 14 + (window.innerHeight - bar - 40 - h * sc) / 2 - top };
      };
      // The book stays lifted and grown after the hold, so the space it left below is given back: the next section
      // follows the book where it ends up, not where it was laid out.
      // (On the next section: a margin on the pinned one throws the pin's spacing off.)
      var giveBack = function () { var f = fit(); after.style.marginTop = (f.y + book.offsetHeight * (f.s - 1)) + 'px'; };
      giveBack();
      ST.addEventListener('refreshInit', giveBack);
      gsap.fromTo(book, { rotateX: 28, transformPerspective: 1600 }, { rotateX: 0, ease: 'power1.out', scrollTrigger: { trigger: sec, start: 'top 85%', end: 'top top', scrub: true } });
      var tl = gsap.timeline({
        scrollTrigger: { trigger: sec, start: 'top top', end: '+=220%', pin: true, scrub: 1, invalidateOnRefresh: true },
        onUpdate: function () {
          if (!count) return;
          var n = 0;
          stamps.forEach(function (st) { if (+gsap.getProperty(st, 'opacity') > .6) n++; });
          if (count.textContent !== String(n)) { count.textContent = n; count.nextSibling.nodeValue = n === 1 ? ' stamp' : ' stamps'; }
        },
      });
      tl.to(head, { y: -70, autoAlpha: 0, duration: .5, stagger: .06, ease: 'power2.in' }, 0)
        .fromTo(book, { y: 0, scale: 1 }, { y: function () { return fit().y; }, scale: function () { return fit().s; }, duration: .8, ease: 'power2.inOut', immediateRender: false }, 0)
        .to(leaf, tall ? { rotationX: 180, duration: 1.2, ease: 'power2.inOut' } : { rotationY: -180, duration: 1.2, ease: 'power2.inOut' }, .8)
        .to(bookIn, tall ? { yPercent: 0, duration: 1.2, ease: 'power2.inOut' } : { xPercent: 0, duration: 1.2, ease: 'power2.inOut' }, .8)
        .to('.front .shade', { opacity: .45, duration: .6, ease: 'power1.in' }, .8)
        .to('.back .shade', { opacity: 0, duration: .6, ease: 'power1.out' }, 1.4);
      stamps.forEach(function (st, i) {
        tl.to(st, { opacity: 1, scale: 1, rotate: rotOf(st), duration: .3, ease: 'back.out(2.4)' }, 2.15 + i * .22);
      });
      tl.to({}, { duration: .4 });
      return function () {
        ST.removeEventListener('refreshInit', giveBack);
        after.style.marginTop = '';
        if (count) { count.textContent = '8'; count.nextSibling.nodeValue = ' stamps'; }
      };
    });
  }

  // ---- 3b The parent gate ----
  // When it comes into view the keypad types seventy-three on its own: 7, 3, then the tick, and the boxes turn green.
  var gateArt = $('.gate-art');
  if (gateArt) {
    var keys = $$('.keys i', gateArt), typed = $$('.gate-typed span', gateArt), box = $('.gate-typed', gateArt);
    var press = function (k) { return function () { k.classList.add('hit'); setTimeout(function () { k.classList.remove('hit'); }, 220); }; };
    keys[6].classList.remove('hit');
    gsap.set(typed, { autoAlpha: 0, scale: .5 });
    var gt = gsap.timeline({ paused: true, delay: .2 })
      .call(press(keys[6]), null, .2)
      .to(typed[0], { autoAlpha: 1, scale: 1, duration: .3, ease: 'back.out(3)' }, .25)
      .call(press(keys[2]), null, .75)
      .to(typed[1], { autoAlpha: 1, scale: 1, duration: .3, ease: 'back.out(3)' }, .8)
      .call(press(keys[11]), null, 1.35)
      .call(function () { box.classList.add('done'); }, null, 1.5)
      .fromTo(gateArt, { scale: 1 }, { scale: 1.04, duration: .16, yoyo: true, repeat: 1, ease: 'power1.out' }, 1.5);
    ST.create({ trigger: gateArt, start: 'top 75%', once: true, onEnter: function () { gt.play(); } });
  }

  // Measure the scroll scenes again once the fonts are in: text set in the fallback font wraps differently, which
  // left the pins starting short of their sections (most on phones).
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });

  // ---- 4 Cards and seals ----
  gsap.set('.card .perf, .gu, .band .perf', { opacity: 0 });
  ST.batch('.card .perf, .gu, .band .perf', {
    start: 'top 88%', once: true,
    // clearProps: a transform left on a masked stamp edge makes Chrome skip painting parts of the card (blank until hovered).
    onEnter: function (els) { gsap.fromTo(els, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity' }); },
  });
  $$('.seal').forEach(function (s, i) {
    gsap.set(s, { opacity: 0 });
    ST.create({ trigger: s, start: 'top 85%', once: true, onEnter: function () { thud(s, (i % 3) * .12); } });
  });

  // Fonts and pictures change sizes: measure again once they're in.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
  window.addEventListener('load', function () { ST.refresh(); });
})();
