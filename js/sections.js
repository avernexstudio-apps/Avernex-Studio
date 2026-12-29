/* Avernex Studio: the sections after the hero. The numbers pile (Matter.js physics), app cards that tilt and open
   the app panel, the Weatherling screens fanning out, steps lighting up, spotlight cards, and headings that rise. */
(function () {
  var d = document, R = d.documentElement;
  var $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)) };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var gsapOk = !!(window.gsap && window.ScrollTrigger);

  // any element with data-app opens that app's panel (js/site.js draws it), flying from the element's icon
  function open(el) {
    var ic = el.closest('.app, li, .tile') ? (el.closest('.app') || el).querySelector('img, .hero__tile, .app__icon') : null;
    var r = (ic || el).getBoundingClientRect();
    d.dispatchEvent(new CustomEvent('av:app-open', { detail: { app: el.dataset.app, x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.width, from: el } }));
  }
  $$('.app__open, .chip-app').forEach(function (b) { b.addEventListener('click', function () { open(b) }) });

  // roadmap: world filter dims the other apps; the track fills up to "In development"
  $$('.rm-filter').forEach(function (f) {
    f.addEventListener('click', function () {
      $$('.rm-filter').forEach(function (o) { o.setAttribute('aria-pressed', o === f) });
      $$('.rm-grid li').forEach(function (li) { li.classList.toggle('dim', f.dataset.w !== 'all' && li.dataset.w !== f.dataset.w) });
    });
  });
  // contact: copy the address, say so for a moment
  $$('.mail__copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var said = b.parentNode.querySelector('.mail__said'), t;
      (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.copy) : Promise.reject()).then(function () {
        b.classList.add('ok'); b.firstChild.textContent = 'Copied'; said.textContent = 'Address copied';
        clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('ok'); b.firstChild.textContent = 'Copy address'; said.textContent = '' }, 2200);
      }, function () { said.textContent = 'Copy did not work. The address is avernex.studio@gmail.com' });
    });
  });
  var track = document.querySelector('.rm-track');
  if (track && window.gsap && window.ScrollTrigger && document.documentElement.classList.contains('motion'))
    gsap.fromTo(track, { '--f': 0 }, { '--f': 1, ease: 'none', scrollTrigger: { trigger: track, start: 'top 85%', end: 'top 45%', scrub: true, refreshPriority: -1 } });

  // pointer-following light on cards and tiles (--mx/--my), and a small 3D tilt on app cards
  function follow(sel, tilt) {
    if (!fine) return;
    $$(sel).forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
        if (tilt && !reduce) { el.classList.add('tilting'); el.style.setProperty('--ry', (x - 0.5) * 10 + 'deg'); el.style.setProperty('--rx', (0.5 - y) * 8 + 'deg') }
      });
      el.addEventListener('pointerleave', function () { el.classList.remove('tilting'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') });
    });
  }
  follow('.app', true); follow('.promise'); follow('.tile'); follow('.foot__word');


  if (gsapOk && !reduce) {
    // headings: each word rises out of its own mask
    $$('h2.split').forEach(function (h) {
      var words = h.textContent.trim().split(/\s+/);
      h.setAttribute('aria-label', h.textContent.trim());
      h.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true"><span>' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span></span>' }).join(' ');
      gsap.from(h.querySelectorAll('.w > span'), { yPercent: 115, rotate: 4, duration: 1.1, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });
    // Weatherling's three screens start stacked and fan out in 3D as the section arrives
    var ph = d.querySelector('.phones');
    if (ph) {
      ph.style.setProperty('--f', 0);
      ScrollTrigger.create({ trigger: '.game--weather', start: 'top 90%', end: 'top 25%', scrub: 0.6, onUpdate: function (st) { ph.style.setProperty('--f', st.progress.toFixed(3)) } });
    }
    // Stencora: the section holds still while a beam sweeps across the portrait and turns the photo into the stencil
    var made = d.querySelector('.made'), cmp = d.getElementById('compare'), rng = d.getElementById('compareRange');
    if (made && cmp) {
      var stepsM = $$('.made__steps li'), mm = gsap.matchMedia();
      // the beam and the steps always follow the scroll. A drag lends the slider to the reader until they scroll on
      // (4% of the section); then it glides back to where the scroll has it.
      var heldAt = null, back;
      rng.addEventListener('input', function () { heldAt = null });
      var paint = function (p) {
        made.style.setProperty('--p', p.toFixed(3));
        stepsM.forEach(function (li) { li.classList.toggle('on', p >= +li.dataset.at) });
        if (cmp.classList.contains('touched')) {
          if (heldAt === null) heldAt = p;
          if (Math.abs(p - heldAt) < 0.04) return;
          cmp.classList.remove('touched'); heldAt = null;
          cmp.classList.add('glide'); clearTimeout(back); back = setTimeout(function () { cmp.classList.remove('glide') }, 600);
        }
        var v = Math.round(p * 100); cmp.style.setProperty('--pos', v + '%'); rng.value = v;
      };
      paint(0);
      mm.add({ big: '(min-width: 900px) and (min-height: 600px)', small: '(max-width: 899px), (max-height: 599px)' }, function (c) {
        ScrollTrigger.create(c.conditions.big
          ? { trigger: made, pin: '.made__stage', start: 'top top', end: '+=110%', scrub: 0.6, onUpdate: function (st) { paint(st.progress) } }
          : { trigger: cmp, start: 'top 75%', end: 'bottom 45%', scrub: 0.6, onUpdate: function (st) { paint(st.progress) } });
      });
    }
  } else {
    $$('.made__steps li').forEach(function (s) { s.classList.add('on') });
  }

  // the numbers pile: the 15 app icons drop into the big tile when it comes into view and can be grabbed and thrown
  var tile = d.querySelector('.tile--apps'), pile = tile && tile.querySelector('.pile');
  if (!pile) return;
  var keys = $$('.hero__apps [data-app]').filter(function (b) { return ['weatherling', 'tapout'].indexOf(b.dataset.app) < 0 });
  R.classList.add('pile-on');
  if (reduce || !window.Matter || !('IntersectionObserver' in window)) {   // still version: the icons simply sit in rows
    tile.classList.add('tile--still');
    keys.forEach(function (b) { var el = b.firstElementChild.cloneNode(true); el.setAttribute('aria-hidden', 'true'); pile.appendChild(el) });
    return;
  }
  var M = window.Matter, E = M.Engine, B = M.Bodies, C = M.Composite, Bd = M.Body;
  var engine = E.create({ gravity: { y: 1.25 }, enableSleeping: true }), walls = [], items = [], started = false, running = false, raf = 0, last = 0;
  var W = 0, H = 0, S = 72;

  function build() {
    var r = pile.getBoundingClientRect(); W = r.width; H = r.height;
    S = Math.round(Math.max(52, Math.min(86, W / 7)));
    pile.style.setProperty('--s', S + 'px');
    walls.forEach(function (w) { C.remove(engine.world, w) });
    var t = 400;
    walls = [B.rectangle(W / 2, H + t / 2, W + 2 * t, t, { isStatic: true, friction: 0.6 }),
             B.rectangle(-t / 2, H / 2 - 2000, t, H + 4000, { isStatic: true }),
             B.rectangle(W + t / 2, H / 2 - 2000, t, H + 4000, { isStatic: true })];
    C.add(engine.world, walls);
    items.forEach(function (it) {   // keep icons inside after a resize
      Bd.setPosition(it.b, { x: Math.min(W - S / 2, Math.max(S / 2, it.b.position.x)), y: Math.min(H - S / 2, it.b.position.y) });
      Bd.scale(it.b, S / it.s, S / it.s); it.s = S; M.Sleeping.set(it.b, false);
    });
  }

  function drop() {
    started = true; build();
    keys.forEach(function (btn, i) {
      setTimeout(function () {
        var src = btn.firstElementChild, el = src.cloneNode(true);
        el.removeAttribute('width'); el.removeAttribute('height'); el.setAttribute('aria-hidden', 'true'); el.draggable = false;
        pile.appendChild(el);
        var x = S / 2 + Math.random() * (W - S), b = B.rectangle(x, -S - Math.random() * 120, S, S, {
          chamfer: { radius: S * 0.24 }, restitution: 0.38, friction: 0.35, frictionAir: 0.012, density: 0.002, angle: (Math.random() - 0.5) * 1.2
        });
        Bd.setAngularVelocity(b, (Math.random() - 0.5) * 0.2);
        C.add(engine.world, b); items.push({ b: b, el: el, s: S });
      }, i * 110);
    });
  }

  function frame(t) {
    raf = requestAnimationFrame(frame);
    var dt = last ? Math.min(33, t - last) : 16.6; last = t;
    E.update(engine, dt / 2); E.update(engine, dt / 2);   // two half steps keep each under Matter's 16.7 ms limit
    for (var i = 0; i < items.length; i++) {
      var it = items[i], p = it.b.position;
      it.el.style.transform = 'translate(' + (p.x - it.s / 2).toFixed(1) + 'px,' + (p.y - it.s / 2).toFixed(1) + 'px) rotate(' + it.b.angle.toFixed(3) + 'rad)';
    }
  }
  function run(on) {
    if (on === running) return; running = on;
    if (on) { last = 0; raf = requestAnimationFrame(frame) } else cancelAnimationFrame(raf);
  }

  // grab and throw with a mouse; a tap or click anywhere in the tile kicks the icons near it
  if (fine) {
    var mouse = M.Mouse.create(pile);
    mouse.element.removeEventListener('wheel', mouse.mousewheel);
    mouse.element.removeEventListener('mousewheel', mouse.mousewheel);
    mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);
    C.add(engine.world, M.MouseConstraint.create(engine, { mouse: mouse, constraint: { stiffness: 0.18, damping: 0.08, render: { visible: false } } }));
  }
  pile.addEventListener('pointerdown', function (e) {
    if (fine) return;
    var r = pile.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    items.forEach(function (it) {
      var dx = it.b.position.x - x, dy = it.b.position.y - y, dist = Math.hypot(dx, dy);
      if (dist < S * 2.2) { M.Sleeping.set(it.b, false); Bd.setVelocity(it.b, { x: dx / dist * 9 || 0, y: -12 - Math.random() * 6 }); Bd.setAngularVelocity(it.b, (Math.random() - 0.5) * 0.4) }
    });
  });

  new IntersectionObserver(function (es) {
    var vis = es[0].isIntersecting;
    if (vis && !started) drop();
    run(vis);
  }, { threshold: 0.25 }).observe(tile);
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (started) build() }, 200) });
})();

/* games: Weatherling's sky that the visitor sets, and a tiny playable Tap Out level */
(function () {
  var d = document, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)) };

  // both stages lean a little toward the pointer
  if (fine && !reduce) $$('.stage').forEach(function (st) {
    st.addEventListener('pointermove', function (e) {
      var r = st.getBoundingClientRect();
      st.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      st.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    st.addEventListener('pointerleave', function () { st.style.setProperty('--tx', 0); st.style.setProperty('--ty', 0) });
  });

  // ---- Weatherling: sun, cloud or rain over the stage ----
  var wx = d.querySelector('.game--weather'), cv = wx && wx.querySelector('.stage__fx');
  if (wx && cv) {
    var g = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(2, devicePixelRatio || 1), mode = 'sun', drops = [], clouds = [], motes = [], on = false, raf = 0, last = 0;
    var size = function () { var r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0) };
    var seed = function () {
      drops = []; for (var i = 0; i < 220; i++) drops.push({ x: Math.random() * W * 1.2, y: Math.random() * H, v: 700 + Math.random() * 500, l: 10 + Math.random() * 16 });
      clouds = []; for (var j = 0; j < 7; j++) clouds.push({ x: Math.random() * W, y: H * (0.06 + Math.random() * 0.5), s: 60 + Math.random() * 90, v: 8 + Math.random() * 16 });
      motes = []; for (var k = 0; k < 40; k++) motes.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.5, v: 6 + Math.random() * 14 });
    };
    var cloud = function (c, a) {
      g.fillStyle = 'rgba(255,255,255,' + a + ')';
      [[0, 0, 1], [-0.8, 0.25, 0.7], [0.85, 0.2, 0.75], [0.3, -0.35, 0.8], [-0.35, -0.2, 0.65]].forEach(function (p) {
        g.beginPath(); g.arc(c.x + p[0] * c.s, c.y + p[1] * c.s, p[2] * c.s * 0.75, 0, 7); g.fill();
      });
    };
    var draw = function (dt) {
      g.clearRect(0, 0, W, H);
      if (mode === 'sun') {
        g.fillStyle = 'rgba(255,250,220,.7)';
        motes.forEach(function (m) { m.y -= m.v * dt; m.x += Math.sin(m.y / 40) * 0.3; if (m.y < -5) { m.y = H + 5; m.x = Math.random() * W } g.beginPath(); g.arc(m.x, m.y, m.r, 0, 7); g.fill() });
      } else {
        clouds.forEach(function (c) { c.x += c.v * dt * (mode === 'rain' ? 2.2 : 1); if (c.x - c.s * 2 > W) c.x = -c.s * 2; cloud(c, mode === 'rain' ? 0.16 : 0.55) });
        if (mode === 'rain') {
          g.strokeStyle = 'rgba(210,228,255,.55)'; g.lineWidth = 1.3; g.beginPath();
          drops.forEach(function (p) { p.y += p.v * dt; p.x -= p.v * dt * 0.18; if (p.y > H) { p.y = -20; p.x = Math.random() * W * 1.2 } g.moveTo(p.x, p.y); g.lineTo(p.x + p.l * 0.18, p.y - p.l) });
          g.stroke();
        }
      }
    };
    var loop = function (t) { raf = requestAnimationFrame(loop); var dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t; draw(dt) };
    var run = function (v) { if (v === on || reduce) return; on = v; if (v) { last = 0; raf = requestAnimationFrame(loop) } else cancelAnimationFrame(raf) };
    size(); seed(); draw(0);
    $$('.weather button', wx).forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.dataset.w; wx.dataset.weather = mode;
        $$('.weather button', wx).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)) });
        if (reduce) draw(0);
      });
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { run(es[0].isIntersecting) }).observe(wx);
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { size(); seed(); draw(0) }, 200) });
  }

  // ---- Tap Out: tap a block to slide it out along its arrow; a block in the way costs a heart ----
  var board = d.querySelector('.tap__board');
  if (!board) return;
  var LEVEL = 'B B R R|L B F R|L . F R|L L F .';   // rows back→front, cells left→right; checked solvable
  var DIR = { R: [1, 0, 0], F: [0, 1, 90], L: [-1, 0, 180], B: [0, -1, 270] };
  var PAL = [['#5f8bff', '#3a5ad6', '#2a43a8'], ['#ff6b7a', '#e0414f', '#b52a37']];
  var NAME = { R: 'right', L: 'left', F: 'forward', B: 'back' };
  var hearts, blocks, busy;
  var hud = d.querySelector('.tap__hearts'), left = d.querySelector('.tap__left'), msg = d.querySelector('.tap__msg');
  function paintHud() {
    hud.innerHTML = [0, 1, 2].map(function (i) { return '<span' + (i >= hearts ? ' class="lost"' : '') + '>♥</span>' }).join('');
    hud.setAttribute('aria-label', hearts + (hearts === 1 ? ' heart' : ' hearts') + ' left');
    left.textContent = blocks.length + (blocks.length === 1 ? ' block' : ' blocks');
  }
  function build() {
    board.innerHTML = ''; blocks = []; hearts = 3; busy = false; msg.textContent = '';
    LEVEL.split('|').forEach(function (row, z) {
      row.split(' ').forEach(function (c, x) {
        if (c === '.') return;
        var p = PAL[(x + z) % 2], b = d.createElement('button');
        b.type = 'button'; b.className = 'blk';
        b.setAttribute('aria-label', 'Block, arrow ' + NAME[c]);
        b.style.cssText = '--x:' + x + ';--z:' + z + ';--rot:' + DIR[c][2] + 'deg;--c1:' + p[0] + ';--c2:' + p[1] + ';--c3:' + p[2];
        b.innerHTML = '<i class="s1"></i><i class="s2"></i><i class="t"></i>';
        var o = { x: x, z: z, d: c, el: b }; blocks.push(o);
        b.addEventListener('click', function () { tap(o) });
        board.appendChild(b);
      });
    });
    paintHud();
  }
  function blocker(o) {
    var v = DIR[o.d], best = null, bd = 9;
    blocks.forEach(function (q) {
      if (q === o) return;
      var dist = v[0] ? (q.z === o.z ? (q.x - o.x) * v[0] : -1) : (q.x === o.x ? (q.z - o.z) * v[1] : -1);
      if (dist > 0 && dist < bd) { bd = dist; best = q }
    });
    return best;
  }
  function tap(o) {
    if (busy || hearts <= 0) return;
    var v = DIR[o.d];
    if (blocker(o)) {
      hearts--; paintHud();
      o.el.style.setProperty('--bx', v[0]); o.el.style.setProperty('--bz', v[1]);
      o.el.classList.remove('bump'); void o.el.offsetWidth; o.el.classList.add('bump');
      if (hearts <= 0) { msg.textContent = 'Out of hearts. Press Restart to try again.'; blocks.forEach(function (q) { q.el.disabled = true }) }
      return;
    }
    blocks = blocks.filter(function (q) { return q !== o }); paintHud();
    o.el.style.setProperty('--mx', v[0] * 5); o.el.style.setProperty('--mz', v[1] * 5);
    o.el.classList.add('out'); o.el.disabled = true;
    if (!blocks.length) msg.textContent = 'Cleared. The full game has five worlds of twenty levels.';
  }
  d.querySelector('.tap__reset').addEventListener('click', build);
  build();
})();

// hero: a sketched AVERNEX behind the logo; picking an app redraws it as that app's name over a glow in its world colour.
// Names come from the roadmap grid; each colour is picked from the app's own icon (not its world), so the glow matches what you point at. Touch screens have no hover, so there the word walks through the apps by itself.
(function () {
  var d = document, hero = d.querySelector('.hero'), text = d.querySelector('.hero__word text');
  if (!hero || !text) return;
  var NS = 'http://www.w3.org/2000/svg', cur;
  var COL = { cyclebloom: '#e45170', glowline: '#1e99a6', daywell: '#2e9e8f', paperloom: '#c73b29', calcavista: '#fd9e00', scanora: '#3df2fe',
    passwordvault: '#0c756d', textkit: '#f5a319', stencora: '#d8654e', colorslab: '#ec5aa0', needledrop: '#e8703a', cheatsheethub: '#e4a03e', tagloom: '#fe8b4c',
    animationshub: '#248d7b', names99: '#c99b55', stamptrail: '#e75125', weatherling: '#7bc4f0', tapout: '#ea4d5b' };
  var info = function (k) {
    var b = k && d.querySelector('.rm-grid [data-app="' + k + '"]');
    return b && { name: b.querySelector('b').textContent, col: COL[k] || getComputedStyle(b.parentNode).getPropertyValue('--wc').trim() };
  };
  var show = function (k) {
    if (k === cur) return; cur = k;
    var i = info(k), word = (i ? i.name : 'Avernex').toUpperCase();
    text.style.fontSize = Math.min(310, 1540 / (word.length * 0.62)) + 'px';
    text.textContent = '';
    word.split('').forEach(function (ch, n) {
      var t = d.createElementNS(NS, 'tspan'); t.textContent = ch === ' ' ? '\u00a0' : ch; t.style.animationDelay = n * 50 + 'ms'; text.appendChild(t);
    });
    if (i) hero.style.setProperty('--hc', i.col);
    hero.classList.toggle('has-app', !!i);
  };
  var first = function () { setTimeout(function () { if (cur === undefined) show(null) }, 1400) };
  if (!d.documentElement.classList.contains('intro')) show(null); else d.addEventListener('av:intro-done', first, { once: true });
  d.addEventListener('av:hover', function (e) { show(e.detail.app) });
  // without WebGL the plain buttons are the picker
  d.querySelectorAll('.hero__apps [data-app]').forEach(function (b) {
    var on = function () { show(b.dataset.app) }, off = function () { show(null) };
    b.addEventListener('pointerenter', on); b.addEventListener('focus', on);
    b.addEventListener('pointerleave', off); b.addEventListener('blur', off);
  });
  if (!matchMedia('(hover: none)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var keys = [null].concat([].map.call(d.querySelectorAll('.hero__apps [data-app]'), function (b) { return b.dataset.app })), n = 0, seen = true, open = false;
  new IntersectionObserver(function (es) { seen = es[0].isIntersecting }).observe(hero);
  d.addEventListener('av:panel', function (e) { open = e.detail.open });
  setInterval(function () {
    if (!seen || open || d.hidden) return;
    n = (n + 1) % keys.length; window.av = window.av || {}; window.av.ringFocus = keys[n]; show(keys[n]);
  }, 3000);
})();
