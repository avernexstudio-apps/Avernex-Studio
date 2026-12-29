/* The equaliser, the key board, the record behind the questions and the name that drops. */
(function () {
  var q = function (s, r) { return (r || document).querySelector(s); }, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); }, still = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var watch = function (el, fn, m) { new IntersectionObserver(function (e) { fn(e[e.length - 1].isIntersecting); }, { rootMargin: m || '0px' }).observe(el); };

  /* ---- equaliser: real filters on a tune made in the page ---- */
  (function () {
    var F = [60, 230, 910, 3600, 14000], P = [[0, 0, 0, 0, 0, 0, 0], [6, 4, 0, 0, 1, 30, 0], [-2, -1, 3, 4, 1, 0, 0], [-1, 0, 0, 3, 5, 0, 0], [3, 2, 0, -1, -3, 10, 0], [2, 1, 0, -2, -4, 15, 0], [4, 2, -1, 2, 4, 10, 0], [-1, 2, 4, 2, -1, 0, 0], [5, 3, -1, 1, 3, 20, 0], [5, 1, -2, 2, 5, 20, 0], [2, 3, 1, 2, 3, 0, 0], [3, 1, -1, 1, 3, 0, 0], [-6, -2, 3, 5, -1, 0, 20], [-6, 1, 3, 2, 1, 0, 30]];   // five bands, bass, loudness
    var box = q('.eqbox'), rng = all('input', box), cv = q('.eqglass'), c = cv.getContext('2d'), go = q('.eqgo'), raw = q('.eqraw'), pre = all('.presets button'), to = [0, 0, 0, 0, 0, 0, 0], at = to.slice(), ac, src, buf, band, low, gain, tap, bins, near = false, going = false, hold = false, mine = false, W, H, peak = [], cones = still ? [] : all('.cone'), cone = 0;
    function size() { var d = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); wake(); }
    function wire() { ac = new AudioContext(); tap = ac.createAnalyser(); tap.fftSize = 2048; tap.smoothingTimeConstant = .8; bins = new Uint8Array(tap.frequencyBinCount); band = F.map(function (f, i) { var b = ac.createBiquadFilter(); b.type = i ? i === 4 ? 'highshelf' : 'peaking' : 'lowshelf'; b.frequency.value = i === 4 ? 9000 : i ? f : 110; b.Q.value = .8; return b; }); low = ac.createBiquadFilter(); low.type = 'lowshelf'; low.frequency.value = 90; gain = ac.createGain(); band.concat([low, gain, tap]).reduce(function (a, b) { a.connect(b); return b; }); tap.connect(ac.destination); }
    function tune() { if (!ac) return; var v = hold ? [0, 0, 0, 0, 0, 0, 0] : to, top = Math.max(0, Math.max.apply(0, v.slice(0, 5)) + v[5] * .06), n = ac.currentTime; band.forEach(function (b, i) { b.gain.setTargetAtTime(v[i], n, .03); }); low.gain.setTargetAtTime(v[5] * .09, n, .03); gain.gain.setTargetAtTime(Math.pow(10, (v[6] * .06 - top * .6) / 20), n, .03); }   // as in the app: boosts pull the whole level down, so it never crackles
    function stop() { if (src) { try { src.stop(); } catch (e) { } src = null; } go.textContent = 'Play the tune'; }
    function start() {
      mine = true; dispatchEvent(new Event('nd-quiet')); dispatchEvent(new Event('nd-deck')); mine = false; if (!ac) wire(); ac.resume(); go.textContent = 'Pause';
      var play = function (b) { buf = b; if (go.textContent !== 'Pause') return; src = ac.createBufferSource(); src.buffer = b; src.loop = true; src.connect(band[0]); src.start(); tune(); wake(); };
      if (buf) play(buf); else window.ndCook({ bpm: 98, four: true, chords: [[50, 57, 60, 65], [43, 55, 59, 62], [48, 55, 59, 64], [45, 57, 60, 64]], lead: [77, 0, 76, 74, 0, 71, 74, 0, 76, 79, 0, 76, 72, 0, 69, 71], wave: 'triangle' }).then(play);
    }
    if (!window.OfflineAudioContext || !window.ndCook) go.hidden = raw.hidden = true;
    go.addEventListener('click', function () { src || go.textContent === 'Pause' ? stop() : start(); });
    ['nd-quiet', 'nd-deck'].forEach(function (n) { addEventListener(n, function () { if (!mine) stop(); }); }); document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
    var keep = function (v) { return function (e) { if (e.type[0] === 'k' && e.key !== ' ' && e.key !== 'Enter') return; if (e.type[0] === 'k') e.preventDefault(); if (hold === v) return; hold = v; raw.setAttribute('aria-pressed', v); raw.textContent = v ? 'This is the original' : 'Hold for the original'; tune(); wake(); }; };
    raw.addEventListener('pointerdown', keep(true)); raw.addEventListener('keydown', keep(true)); ['pointerup', 'pointerleave', 'pointercancel', 'keyup', 'blur'].forEach(function (n) { raw.addEventListener(n, n === 'blur' ? function () { if (hold) keep(false)({ type: 'b' }); } : keep(false)); }); raw.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    function mark() { pre.forEach(function (b, i) { b.setAttribute('aria-pressed', P[i].every(function (v, k) { return v === to[k]; })); }); }
    pre.forEach(function (b, i) { b.addEventListener('click', function () { to = P[i].slice(); rng.forEach(function (r, k) { r.value = to[k]; }); mark(); tune(); wake(); }); });
    rng.forEach(function (r, k) { r.addEventListener('input', function () { to[k] = at[k] = +r.value; mark(); tune(); wake(); }); });
    all('.dial8', box).forEach(function (d) { var r = q('input', d), y, v; d.addEventListener('pointerdown', function (e) { e.preventDefault(); r.focus({ focusVisible: false }); y = e.clientY - e.clientX; v = +r.value; d.setPointerCapture(e.pointerId); }); d.addEventListener('pointermove', function (e) { if (!d.hasPointerCapture(e.pointerId)) return; r.value = v + (y - e.clientY + e.clientX) * .55; r.dispatchEvent(new Event('input')); }); });
    function paint() {
      var moving = false; to.forEach(function (v, k) { var a = at[k] + (v - at[k]) * (still ? 1 : .2); if (Math.abs(v - a) < .03) a = v; else moving = true; at[k] = a; rng[k].parentNode.style.setProperty('--v', a.toFixed(2)); });
      var push = 0; if (src) { tap.getByteFrequencyData(bins); push = Math.pow(Math.max(bins[2], bins[3], bins[4]) / 255, 3); } cone += (push - cone) * (push > cone ? .6 : .22); cones.forEach(function (e) { e.style.transform = 'scale(' + (1 + cone * .075).toFixed(4) + ')'; });
      c.clearRect(0, 0, W, H); var u = W / 12.6, fx = [1, 2.95, 4.9, 6.85, 8.8].map(function (x) { return x * u; }), mid = H * .46, span = H * .32, fs = Math.max(11, u * .3), low4 = H < fs * 7, show = hold ? [0, 0, 0, 0, 0] : at; c.font = '600 ' + fs + 'px Jost, sans-serif'; c.textAlign = 'center';
      if (src || peak.some(function (v) { return v > .01; })) { if (src) tap.getByteFrequencyData(bins); var n = 44; for (var i = 0; i < n; i++) { var f0 = 32 * Math.pow(560, i / n), f1 = 32 * Math.pow(560, (i + 1) / n), hz = ac.sampleRate / 2048, m = 0; for (var b = Math.floor(f0 / hz); b <= Math.max(Math.floor(f0 / hz), Math.floor(f1 / hz) - 1); b++) m = Math.max(m, src ? bins[b] || 0 : 0); m = Math.pow(m / 255, 1.5); peak[i] = Math.max(m, (peak[i] || 0) * .9); var bw = 9.6 * u / n, X = .1 * u + i * bw, lit = Math.round(peak[i] * 13); for (var s = 0; s < lit; s++) { c.fillStyle = s > 10 ? '#f0883e' : '#3f8f84'; c.globalAlpha = .75; c.fillRect(X, H * .8 - (s + 1) * H * .058, bw - 2.5, H * .04); } } c.globalAlpha = 1; }
      c.strokeStyle = '#ffffff22'; c.lineWidth = 1; c.beginPath(); c.moveTo(.1 * u, mid); c.lineTo(9.7 * u, mid); c.stroke();
      var pts = fx.map(function (x, k) { return [x, mid - show[k] / 12 * span]; }); pts.unshift([0, pts[0][1]]); pts.push([9.8 * u, pts[5][1]]); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (i = 1; i < pts.length; i++) { var a = pts[i - 1], z = pts[i], h = (z[0] - a[0]) * .45; c.bezierCurveTo(a[0] + h, a[1], z[0] - h, z[1], z[0], z[1]); } c.strokeStyle = '#ffd9a0'; c.lineWidth = Math.max(2.5, u * .055); c.stroke();
      ['60', '230', '910', '3.6k', '14k'].forEach(function (t, k) { c.fillStyle = '#ffd9a0'; c.beginPath(); c.arc(pts[k + 1][0], pts[k + 1][1], u * .1, 0, 7); c.fill(); c.fillStyle = '#e9e3d3'; c.fillText(t, fx[k], H - fs * .42); });
      c.fillStyle = '#ffffff22'; c.fillRect(10 * u, H * .1, 1, H * .8); c.fillStyle = '#e9e3d3'; c.fillText('Bass', 11.35 * u, H * (low4 ? .13 : .16) + fs * .3); c.fillText('Loudness', 11.35 * u, H * .58 + fs * .3); c.font = '600 ' + fs * (low4 ? 1.1 : 1.35) + 'px Jost, sans-serif'; c.fillStyle = '#f0a35e'; c.fillText(Math.round(hold ? 0 : at[5]), 11.35 * u, H * (low4 ? .13 : .16) + fs * (low4 ? 1.4 : 1.65)); c.fillText(Math.round(hold ? 0 : at[6]), 11.35 * u, H * .58 + fs * (low4 ? 1.4 : 1.65));
      return moving || src || cone > .004 || peak.some(function (v) { return v > .01; });
    }
    function frame() { going = false; if (near && paint()) wake(); } function wake() { if (near && !going) { going = true; requestAnimationFrame(frame); } }
    watch(box, function (v) { near = v; if (v) wake(); else stop(); }); size(); addEventListener('resize', size); if (document.fonts) document.fonts.ready.then(wake);
  })();

  /* ---- keys: two pendulums, pushed by the scroll, a touch or a click ---- */
  (function () {
    var hooks = all('.hook8'), line = q('.keyline'), K = all('.hook8 img').map(function (el, i) { return { el: el, a: 0, v: 0, k: 62 - i * 9 }; }), near = false, going = false, last, sy = scrollY;
    function pick(b) { if (b.getAttribute('aria-pressed') === 'true') return; hooks.forEach(function (h) { h.setAttribute('aria-pressed', h === b); }); all('.kart svg').forEach(function (s, i) { s.classList.toggle('on', hooks[i] === b); }); q('h3', line).textContent = b.dataset.h; q('p', line).textContent = b.dataset.t; line.classList.remove('new8'); void line.offsetWidth; line.classList.add('new8'); }
    var push = function (i, v) { if (!still && K[i]) { K[i].v += v; wake(); } };
    hooks.forEach(function (b, i) { b.addEventListener('click', function () { pick(b); push(i, 130); }); b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') push(i, clamp(e.movementX * 9, -90, 90)); }); });
    addEventListener('scroll', function () { var d = clamp(scrollY - sy, -60, 60); sy = scrollY; if (near) { push(0, d * .55); push(1, -d * .5); } }, { passive: true });
    function frame(now) { var dt = Math.min(.03, (now - last) / 1000), alive = false; last = now; K.forEach(function (p) { p.v += (-p.k * p.a - 1.5 * p.v) * dt; p.v = clamp(p.v, -170, 170); p.a += p.v * dt; if (Math.abs(p.a) + Math.abs(p.v) > .06) alive = true; p.el.style.setProperty('--a', p.a.toFixed(2) + 'deg'); }); going = alive && near; if (going) requestAnimationFrame(frame); }
    function wake() { if (!going && near) { going = true; last = performance.now(); requestAnimationFrame(frame); } }
    watch(q('.rack8'), function (v) { near = v; }); ['.keys8', '.end8'].forEach(function (s) { var e = q(s); watch(e, function (v) { e.classList.toggle('far8', !v); }); }); // the drawings rest off screen
  })();

  /* ---- the record slides out of the sleeve and turns with the scroll ---- */
  (function () {
    var sec = q('.ask8'), lp = q('.lp8'), disc = q('i', lp), near = false, set = function () { if (!near) return; var r = sec.getBoundingClientRect(), v = clamp(1 - r.top / innerHeight, 0, 1); lp.style.translate = still ? '' : ((v - 1) * 55).toFixed(2) + '% 0'; disc.style.setProperty('--r', still ? '0deg' : (scrollY * .16 % 360).toFixed(1) + 'deg'); };
    addEventListener('scroll', set, { passive: true }); watch(sec, function (v) { near = v; set(); });
  })();

  /* ---- the name drops: gravity, a bounce, and letters you can pick up ---- */
  (function () {
    var row = q('.fall8'), G = 3600, ac, NOTE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880], L = all('i', row).map(function (el, i) { return { el: el, i: i, x: 0, y: 0, v: 0, r: 0, w: 0, wait: i * .085, held: null }; }), going = false, last; if (still) return;
    row.classList.add('wait8');
    function ping(l, vol) { if (!ac || vol < .08) return; var o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime; o.type = 'triangle'; o.frequency.value = NOTE[l.i]; g.gain.setValueAtTime(Math.min(.22, vol * .22), n); g.gain.exponentialRampToValueAtTime(.001, n + .5); o.connect(g); g.connect(ac.destination); o.start(); o.stop(n + .5); }
    function frame(now) {
      var dt = Math.min(.025, (now - last) / 1000), alive = false; last = now;
      L.forEach(function (l) {
        if (l.held) { alive = true; l.r += (clamp(l.held.d * .5, -16, 16) - l.r) * .15; l.held.d *= .85; } else if (l.wait > 0) { l.wait -= dt; alive = true; } else {
          if (l.y < 0 || l.v < 0) { l.v += G * dt; l.y += l.v * dt; alive = true; if (l.y >= 0) { l.y = 0; ping(l, l.v / 1800); l.w += (l.i % 2 ? 1 : -1) * l.v * .035; l.v = l.v > 260 ? -l.v * .36 : 0; } }
          l.w += (-170 * l.r - 9 * l.w) * dt; l.r += l.w * dt; l.x *= Math.pow(.002, dt); if (Math.abs(l.r) + Math.abs(l.w) * .1 + Math.abs(l.x) > .08) alive = true; else l.r = l.w = l.x = 0;
        }
        l.el.style.transform = 'translate(' + l.x.toFixed(1) + 'px,' + l.y.toFixed(1) + 'px) rotate(' + l.r.toFixed(2) + 'deg)';
      });
      going = alive; if (alive) requestAnimationFrame(frame);
    }
    function wake() { if (!going) { going = true; last = performance.now(); requestAnimationFrame(frame); } }
    L.forEach(function (l) {
      l.el.addEventListener('pointerdown', function (e) { e.preventDefault(); ac = ac || new AudioContext(); ac.resume(); l.el.setPointerCapture(e.pointerId); l.held = { x: e.clientX - l.x, y: e.clientY - l.y, d: 0 }; l.v = 0; l.y = Math.min(l.y, -14); l.held.y = e.clientY - l.y; l.el.style.zIndex = 3; wake(); });
      l.el.addEventListener('pointermove', function (e) { if (!l.held) return; l.held.d += e.movementX; l.x = e.clientX - l.held.x; l.y = Math.min(0, e.clientY - l.held.y); });
      ['pointerup', 'pointercancel'].forEach(function (n) { l.el.addEventListener(n, function () { l.held = null; l.v = 0; l.el.style.zIndex = ''; wake(); }); });
    });
    new IntersectionObserver(function (e, o) { if (!e[0].isIntersecting) return; o.disconnect(); L.forEach(function (l) { l.y = -innerHeight * 1.1; l.r = (l.i % 3 - 1) * 9; }); row.classList.remove('wait8'); wake(); }, { threshold: .35 }).observe(row);
  })();
})();
