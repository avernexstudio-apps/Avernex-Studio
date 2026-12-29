/* Home page: the wall of worlds, the name, light and dark, the scroll and the preloader. */
(function () {
  var root = document.documentElement, $ = function (s) { return document.querySelector(s); }, all = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var hero = $('.hero'), stage = $('.stage'), cam = $('.cam'), ring = $('.ring'), dim = $('.dim'), name = $('.name'), letters = all('.l'), rubber = all('.l i'), words = $('.words'), phone = $('.phone'), screen = $('.screen');
  var topbar = $('.topbar'), toggle = $('.theme-toggle'), hold = $('.hold');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, gsap = window.gsap, light = matchMedia('(prefers-color-scheme: light)');
  var isDark = function () { return root.dataset.theme ? root.dataset.theme === 'dark' : !light.matches; };

  /* ---------- the wall: all 75 worlds on a round wall, the visitor stands inside ---------- */
  var WORLDS = 'abyss agate arcade aurora balloon bauhaus blueprint boarding brutalist carousel cassette chalk cinema clay clockwork comic cymatics desk dewdrop dragon ember fireworks frost glass gramophone halo herbarium holo honeycomb inkwash jukebox kintsugi knit koi lighthouse line metro mission museum neon newspaper nightsky orb origami pager papercut peacock pinball pixel polaroid pulse radial radio receipt reel ridgeline seashore skyline sonar spectrum stainedglass swiss synth terminal terrain tonal trainboard tunnel typewriter vinyl walkman watercolour wave y2k zine'.split(' ');
  var ONLY = {}; // worlds the app draws in one look only
  'gramophone newspaper pixel receipt'.split(' ').forEach(function (w) { ONLY[w] = 'light'; });
  'abyss arcade aurora chalk ember fireworks halo mission neon nightsky orb pinball radial ridgeline skyline spectrum stainedglass terminal terrain tunnel'.split(' ').forEach(function (w) { ONLY[w] = 'dark'; });
  // the middle row, behind the name, holds only worlds that match the look; the others hang above and below, every second place
  var match = WORLDS.filter(function (w) { return !ONLY[w]; }), odd = WORLDS.filter(function (w) { return ONLY[w]; }), middle = match.splice(0, 25), outer = [];
  while (match.length || odd.length) { if (match.length) outer.push(match.shift()); if (odd.length) outer.push(odd.shift()); }
  WORLDS = outer.slice(0, 25).concat(middle, outer.slice(25));
  var COLS = 25, spin = 0, REST = still ? 0 : .03, speed = REST, stopped = false, grab = null, seen = true;
  var src = function (w) { return 'img/wall/' + (ONLY[w] || (isDark() ? 'dark' : 'light')) + '/' + w + '.webp'; };
  var tiles = WORLDS.map(function (w) { var m = new Image(); m.alt = ''; m.decoding = 'async'; ring.appendChild(m); return m; });
  var hang = function () {
    var p = parseFloat(getComputedStyle(ring.parentNode.parentNode).perspective), R = p * 1.42, w = 2 * Math.PI * R / COLS * .9, h = w * 780 / 360;
    tiles.forEach(function (m, i) {
      var c = i % COLS, r = Math.floor(i / COLS) - 1;
      m.style.cssText = 'width:' + w + 'px;height:' + h + 'px;left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;transform:rotateY(' + c * 360 / COLS + 'deg) translateY(' + (r * (h + w * .11) + (c % 2 ? 1 : -1) * h * .1) + 'px) translateZ(' + -R + 'px)';
    });
    hang.w = w / 2; // how wide the screen straight ahead looks
  };
  var whole = !(gsap && !still && root.classList.contains('intro')), hungUp = tiles.map(function () { return whole; }); // the preloader hangs the screens one by one
  var turn = function () {
    ring.style.transform = 'rotateY(' + spin + 'deg)';
    tiles.forEach(function (m, i) { var v = hungUp[i] && Math.cos((i % COLS * 360 / COLS + spin) * Math.PI / 180) > .42 ? '' : 'hidden'; if (m.style.visibility !== v) m.style.visibility = v; });
  };
  var paint = function () {
    tiles.forEach(function (m, i) { m.src = src(WORLDS[i]); });
    screen.src = 'img/vinyl-' + (isDark() ? 'dark' : 'light') + '.webp';
    toggle.setAttribute('aria-pressed', isDark());
    dispatchEvent(new CustomEvent('look', { detail: isDark() ? 'dark' : 'light' })); root.dataset.look = isDark() ? 'dark' : 'light';
  };
  hang(); paint(); turn();
  addEventListener('resize', function () { hang(); turn(); });
  stage.addEventListener('pointerdown', function (e) { if (e.button) return; grab = e.clientX; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', function (e) { if (grab === null) return; speed = (grab - e.clientX) * -.05; spin += speed; grab = e.clientX; turn(); });
  ['pointerup', 'pointercancel'].forEach(function (n) { stage.addEventListener(n, function () { grab = null; if (still) speed = 0; }); });
  hold.addEventListener('click', function () { stopped = hold.classList.toggle('stopped'); hold.setAttribute('aria-label', stopped ? 'Turn the wall' : 'Stop the wall'); });
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(stage);

  /* ---------- light and dark ---------- */
  var busy = false;
  toggle.addEventListener('click', function () {
    if (busy) return;
    busy = true;
    var b = toggle.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    var set = function () { root.dataset.theme = isDark() ? 'light' : 'dark'; try { localStorage.setItem('needledrop-theme', root.dataset.theme); } catch (e) {} paint(); };
    if (still || !document.startViewTransition) { set(); busy = false; return; }
    // the other look's screens are fetched first, so the circle opens on a full wall
    var was = isDark, load = WORLDS.map(function (w) { var i = new Image(); i.src = 'img/wall/' + (ONLY[w] || (was() ? 'light' : 'dark')) + '/' + w + '.webp'; return i.decode().catch(function () {}); });
    Promise.race([Promise.all(load), new Promise(function (r) { setTimeout(r, 1500); })]).then(function () {
      root.style.setProperty('--x', x + 'px'); root.style.setProperty('--y', y + 'px');
      root.style.setProperty('--far', Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px');
      return document.startViewTransition(set).finished;
    }).catch(function () {}).then(function () { busy = false; });
  });
  light.addEventListener('change', paint);

  /* the header leaves on the way down and comes back on the way up */
  var last = 0, head = function () { var y = scrollY; if (Math.abs(y - last) > 6 || y < 40) { topbar.classList.toggle('away', y > last && y > 40); last = y; } topbar.classList.toggle('top', y < stage.offsetHeight * .4); };
  addEventListener('scroll', head, { passive: true }); head();

  if (still || !gsap || !window.ScrollTrigger) { root.classList.remove('intro'); return; }

  /* ---------- rubber letters (from the studio's Typecase library: Gumption Elastic Letters) ---------- */
  var S = rubber.map(function () { return { s: 1, v: 0 }; }), hit = [];
  var kick = function (i, force) { S.forEach(function (o, j) { var d = Math.abs(j - i); setTimeout(function () { o.v += force * Math.pow(.72, d); }, d * 48); }); };
  letters.forEach(function (l, i) {
    var poke = function () { var t = performance.now(); if (root.classList.contains('intro') || t - (hit[i] || 0) < 260) return; hit[i] = t; kick(i, 8); };
    l.addEventListener('pointerenter', poke); l.addEventListener('pointerdown', poke);
  });
  gsap.ticker.add(function (t, ms) {
    if (!seen || root.classList.contains('wall-off')) return;
    var f = Math.min(ms, 40) / 16.67, dt = Math.min(ms, 32) / 1000;
    if (grab === null) { speed += ((stopped ? 0 : REST) - speed) * (1 - Math.pow(.96, f)); if (Math.abs(speed) > .001) { spin += speed * f; turn(); } }
    S.forEach(function (o, i) {
      if (o.s === 1 && !o.v) return;
      for (var k = 0; k < 2; k++) { o.v += (-520 * (o.s - 1) - 9 * o.v) * dt / 2; o.s += o.v * dt / 2; }
      if (Math.abs(o.s - 1) < .002 && Math.abs(o.v) < .03) { o.s = 1; o.v = 0; }
      var y = Math.max(o.s, .4); // tall means thin
      rubber[i].style.transform = o.s === 1 && !o.v ? '' : 'skewX(' + (y - 1) * (i % 2 ? 9 : -9) + 'deg) scale(' + 1 / Math.sqrt(y) + ',' + y + ')';
    });
  });

  /* the name leans towards the mouse, each letter at its own depth */
  gsap.set(name, { transformPerspective: 1100 });
  letters.forEach(function (l, i) { gsap.set(l, { z: [0, 16, -8, 20, 4, -12, 14, 0, 22, -4][i] }); });
  var lean = gsap.quickTo(name, 'rotationY', { duration: .9, ease: 'power3' }), nod = gsap.quickTo(name, 'rotationX', { duration: .9, ease: 'power3' });
  stage.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { lean((e.clientX / innerWidth - .5) * 12); nod((.5 - e.clientY / innerHeight) * 9); } });
  stage.addEventListener('pointerleave', function () { lean(0); nod(0); });

  /* ---------- scroll: walk to the wall. The name flies past, and the screen straight ahead becomes the phone ---------- */
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: hero, start: 'top top', end: function () { return '+=' + innerHeight; }, scrub: true, invalidateOnRefresh: true } })
    .fromTo(name, { z: 0 }, { z: 620, duration: .5, ease: 'power1.in' }, 0).to(name, { autoAlpha: 0, duration: .2 }, .2)
    .to(words, { y: 120, autoAlpha: 0, duration: .32 }, 0)
    .fromTo(cam, { '--in': .42 }, { '--in': .78, duration: 1 }, 0)
    .fromTo(phone, { autoAlpha: 0, scale: function () { return hang.w / phone.offsetWidth; } }, { autoAlpha: 1, duration: .14 }, .32)
    .to(phone, { scale: 1, duration: .64, ease: 'power1.inOut' }, .32);

  /* ---------- preloader: the needle lands, the groove draws the logo, the letters fly in out of the room, the room opens along the sound ---------- */
  if (!root.classList.contains('intro')) return;
  history.scrollRestoration = 'manual'; scrollTo(0, 0);
  var loader = $('.loader'), mark = $('.mark'), panels = $('.panels'), up = $('.up'), down = $('.down');
  var W = stage.clientWidth, H = stage.clientHeight, R = Math.min(W * .17, words.offsetHeight * .42), s = R / 21, mid = words.offsetTop + words.offsetHeight * .5;
  var box = [45 - W / 2 / s, 50 - mid / s, W / s, H / s].join(' ');
  mark.setAttribute('viewBox', box); panels.setAttribute('viewBox', box);
  var LOUD = [12, 12, 12, 9, 15, 7, 18, 11, 6, 14, 20, 8, 12, 5, 16, 10], n = Math.ceil(W / 2 / s / 8) + 1;
  var half = function (dir) { // half waves from the disc's edge out to the side of the screen
    for (var x = dir > 0 ? 66 : 24, d = 'M' + x + ' 50', k = 0; k < n; k++) d += 'Q' + (x += 4 * dir) + ' ' + (50 + (k % 2 ? 1 : -1) * dir * LOUD[k % 16]) + ' ' + (x += 4 * dir) + ' 50';
    return d;
  };
  var edge = 'M' + (24 - 8 * n) + ' 50';
  for (var k = n - 1, x = 24 - 8 * n; k >= 0; k--) edge += 'Q' + (x + 4) + ' ' + (50 + (k % 2 ? -1 : 1) * LOUD[k % 16]) + ' ' + (x += 8) + ' 50';
  edge += 'L66 50' + half(1).replace(/^M66 50/, '');
  $('.left').setAttribute('d', half(-1)); $('.right').setAttribute('d', half(1));
  [[up, -1], [down, 1]].forEach(function (p) {
    p[0].children[0].setAttribute('d', edge + 'V' + (50 + p[1] * 2 * H / s) + 'H' + (24 - 8 * n) + 'Z');
    p[0].children[1].setAttribute('d', edge);
  });
  var dot = $('.dot'), groove = $('.groove'), sides = [$('.left'), $('.right')];
  sides.forEach(function (p) { p.setAttribute('pathLength', 1); });
  var draw = function (el, k) { el.style.strokeDasharray = '1 2'; el.style.strokeDashoffset = 1 - k; el.style.opacity = k > 0 ? 1 : 0; };
  var tween = function (els, dur, ease) { var o = { k: 0 }; return gsap.to(o, { k: 1, duration: dur, ease: ease, onUpdate: function () { els.forEach(function (el) { draw(el, o.k); }); } }); };
  var any = gsap.utils.random, hung = false;

  var play = function () {
    [groove].concat(sides).forEach(function (el) { draw(el, 0); });
    gsap.set(dot, { y: -(mid / s) - 10 }); gsap.set(mark, { visibility: 'visible' });
    // letters from all over the room, some from behind the visitor (Typecase: Ardvane Words From Space)
    var fly = gsap.timeline(), order = gsap.utils.shuffle(letters.map(function (l, i) { return i; }));
    letters.forEach(function (l, i) {
      var at = order.indexOf(i) * .06, near = order.indexOf(i) % 3 === 1;
      fly.from(l, { x: any(-W * .5, W * .5), y: any(-H * .45, H * .45), z: near ? any(300, 600) : any(-2600, -1000), rotationX: any(-75, 75), rotationY: any(-110, 110), rotationZ: any(-30, 30), duration: any(1.05, 1.35), ease: 'expo.out' }, at)
        .from(l, { opacity: 0, duration: .4, ease: 'power1.out' }, at);
    });
    var tl = gsap.timeline({ delay: .15, onComplete: function () { ScrollTrigger.refresh(); } })
      .to(dot, { y: 0, duration: .5, ease: 'power2.in' })
      .to(dot, { y: -26 / s, duration: .15, ease: 'power2.out' }).to(dot, { y: 0, duration: .15, ease: 'power2.in' })
      .add(tween([groove], .85, 'sine.inOut'), '-=.02')
      .call(function () { name.classList.add('ready'); }, null, '<.2').add(fly, '<')
      .add(tween(sides, .55, 'power2.in'), '-=.75')
      .add('open', '+=.15')
      .call(function () { if (!hung) tl.pause(); }, null, 'open') // a slow line: logo and name wait here for the wall
      .call(function () { loader.classList.add('go'); speed = 5; }, null, 'open+=.01')
      .from(cam, { '--in': .85, duration: 1.9, ease: 'power3.out', immediateRender: false }, 'open')
      .to(mark, { autoAlpha: 0, duration: .25 }, 'open+=.05')
      .to(up, { y: -(mid / s) - 24, duration: 1, ease: 'power3.inOut' }, 'open+=.08')
      .to(down, { y: (H - mid) / s + 24, duration: 1, ease: 'power3.inOut' }, 'open+=.08')
      .fromTo(rubber, { '--plain': 1, '--edge': 'rgba(246,239,224,0)' }, { '--plain': 0, '--edge': 'rgba(246,239,224,1)', duration: .45, ease: 'power1.inOut', stagger: .035, immediateRender: false }, 'open+=.02')
      .call(function () { S.forEach(function (o, i) { setTimeout(function () { o.v += 6.5; }, i * 35); }); }, null, 'open+=.05')
      .from(words.children, { y: 40, autoAlpha: 0, duration: .6, ease: 'power3.out', stagger: .08 }, 'open+=.75')
      .call(function () {
        root.classList.remove('intro'); loader.remove(); gsap.set(rubber, { clearProps: '--plain,--edge' });
        gsap.from(topbar, { y: -80, duration: .5, ease: 'power3.out', clearProps: 'transform' });
      }, null, 'open+=1.3');
    window.INTRO = tl; // for stepping through it in tests
  };
  Promise.race([document.fonts.load('80px Shrikhand'), new Promise(function (r) { setTimeout(r, 3000); })]).then(play);
  var ready = function () { if (hung) return; hung = true; hungUp.fill(true); turn(); if (window.INTRO && INTRO.paused()) INTRO.play(); };
  tiles.map(function (m, i) { return i; }).sort(function (a, b) { return Math.min(a % COLS, COLS - a % COLS) - Math.min(b % COLS, COLS - b % COLS); }).reduce(function (before, i) {
    return before.then(function () { return tiles[i].decode().catch(function () {}); }).then(function () { hungUp[i] = true; turn(); return new Promise(requestAnimationFrame); });
  }, Promise.resolve()).then(ready);
  setTimeout(ready, 7000);
})();
