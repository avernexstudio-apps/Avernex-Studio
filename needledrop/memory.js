/* Song memories: the year is a pure function of the scroll; only the wind runs by itself. */
(function () {
  var sec = document.querySelector('.recall'), $ = function (s) { return sec.querySelector(s); }, still = matchMedia('(prefers-reduced-motion: reduce)').matches, cv = $('canvas'), c = cv.getContext('2d', { alpha: false });
  var rnd = function (i, s) { var x = Math.sin(i * 73.9 + s * 151.7) * 7919.31; return x - Math.floor(x); }, cl = function (v, a, b) { return v < a ? a : v > b ? b : v; }, sm = function (a, b, v) { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, TAU = Math.PI * 2;
  var mixc = function (a, b, k) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), o = '#'; [16, 8, 0].forEach(function (s) { o += ('0' + Math.round((A >> s & 255) * (1 - k) + (B >> s & 255) * k).toString(16)).slice(-2); }); return o; };
  var W, H, tree, snowy, leaves, sprites, y = 0, want = 0, last = 0, near = false, going = false, pinned = true, spot = [0, 0], dark = false, tag = $('.tag8'), T = 2;

  /* sky top, sky low, far hill, near hill, ground: from blossom round to blossom */
  var LIT = [[0, '#a9d5e8', '#f4e9e4', '#a9c7a8', '#8fb77f', '#6f9f56'], [.22, '#7fc3e6', '#e3f2ea', '#8dbb8c', '#6fa65a', '#4d8a3a'], [.4, '#7dbfe2', '#f3efd2', '#96b380', '#86a350', '#6c8b38'], [.56, '#a7c4cf', '#f6dfb8', '#b39a6a', '#b58b45', '#9a7034'], [.7, '#b4c0c8', '#ece2d4', '#a09a90', '#8f8270', '#7a6a54'], [.8, '#bccfdd', '#eef3f6', '#c7d5de', '#dfe8ee', '#f4f8fa'], [.9, '#b4d1e0', '#f1ece8', '#b7c9b8', '#b9cbb0', '#c3d3b4'], [1, '#a9d5e8', '#f4e9e4', '#a9c7a8', '#8fb77f', '#6f9f56']];
  var DIM = [[0, '#0b1430', '#4a3a62', '#1f3344', '#1c3a38', '#16302a'], [.22, '#0a1734', '#23506a', '#173844', '#153d33', '#0f2f25'], [.4, '#0b1632', '#3d4a5e', '#22383e', '#26402f', '#1b3022'], [.56, '#130f28', '#7a4636', '#3a3036', '#4a3324', '#38261a'], [.7, '#0e1222', '#3a3a4c', '#262a36', '#2a2a30', '#1f1f26'], [.8, '#0a1226', '#3a5270', '#2f4560', '#5a7492', '#8ea6c0'], [.9, '#0b1430', '#43405f', '#27394c', '#33505a', '#4a6a6a'], [1, '#0b1430', '#4a3a62', '#1f3344', '#1c3a38', '#16302a']];
  function tones(v) { var L = dark ? DIM : LIT, i = 0; while (i < L.length - 2 && L[i + 1][0] < v) i++; var k = cl((v - L[i][0]) / (L[i + 1][0] - L[i][0]), 0, 1); return [1, 2, 3, 4, 5].map(function (q) { return mixc(L[i][q], L[i + 1][q], k); }); }

  function sprite(col, kind) {
    var s = document.createElement('canvas'), g = s.getContext('2d'), n = 40; s.width = s.height = n; g.translate(n / 2, n / 2);
    if (kind) { g.fillStyle = col; for (var i = 0; i < 5; i++) { g.save(); g.rotate(i / 5 * TAU); g.beginPath(); g.ellipse(0, -9, 6.6, 8.6, 0, 0, TAU); g.fill(); g.restore(); } g.fillStyle = '#ffffff66'; g.beginPath(); g.ellipse(-4, -7, 5, 3, -.6, 0, TAU); g.fill(); g.fillStyle = '#b8406a'; g.beginPath(); g.arc(0, 0, 3.4, 0, TAU); g.fill(); g.fillStyle = '#ffe08a'; for (i = 0; i < 5; i++) { g.beginPath(); g.arc(Math.cos(i * 1.26) * 4.5, Math.sin(i * 1.26) * 4.5, 1.2, 0, TAU); g.fill(); } }
    else { g.fillStyle = col; g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(12, -9, 11, 8, 0, 17); g.bezierCurveTo(-11, 8, -12, -9, 0, -18); g.fill(); g.fillStyle = '#00000022'; g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(12, -9, 11, 8, 0, 17); g.closePath(); g.fill(); g.strokeStyle = '#ffffff55'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(0, -14); g.lineTo(0, 18); g.stroke(); }
    return s;
  }
  var ramp = function (a, b, kind) { return [0, .33, .66, 1].map(function (k) { return sprite(mixc(a, b, k), kind); }); };

  function grow() {
    var dpr = Math.min(devicePixelRatio || 1, 1.25), narrow; W = $('.year').clientWidth; H = $('.year').clientHeight; narrow = W < 800; cv.width = W * dpr; cv.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); dark = getComputedStyle(sec).color.match(/\d+/)[0] > 128;
    sprites = dark ? { pink: ramp('#6d3a5e', '#f3b9cf', 1), green: ramp('#0f3322', '#5f9a52'), gold: [ramp('#5c2312', '#d0622c'), ramp('#63400f', '#dca03c'), ramp('#4c1513', '#b83a2c')] } : { pink: ramp('#d583a4', '#fff0f4', 1), green: ramp('#2c6a2f', '#a5cf5c'), gold: [ramp('#a83d14', '#f58a3a'), ramp('#b9791a', '#ffd25e'), ramp('#8d1f1a', '#e2543a')] };
    tree = document.createElement('canvas'); snowy = document.createElement('canvas'); var g = tree.getContext('2d'), sn = snowy.getContext('2d'); [tree, snowy].forEach(function (t) { t.width = W * dpr; t.height = H * dpr; t.getContext('2d').scale(dpr, dpr); }); g.lineCap = sn.lineCap = 'round';
    var s = Math.min(H, W * .5) / 760 * .84, x0 = narrow ? W * .6 : W * .71, y0 = H * .83, tips = [], id = 0, bark = dark ? ['#1a1218', '#3a2a2c', '#5a4540'] : ['#4a3022', '#74503a', '#a37a58'];
    (function limb(x, y, a, len, w, d) {
      var n = 7, k = ++id, bend = (rnd(k, 1) - .5) * .5, px = x, py = y, pw = w, seg = [];
      for (var i = 1; i <= n; i++) { a += bend / n + (rnd(k * 9 + i, 2) - .5) * .13 - (d > 1 ? (a + Math.PI / 2) * -.0 : 0); x += Math.cos(a) * len / n; y += Math.sin(a) * len / n; var nw = w * (1 - .42 * i / n); seg.push([px, py, x, y, pw]); px = x; py = y; pw = nw; if (d >= 3) tips.push([x, y, a]); if (d === 2 && i > 3) tips.push([x, y, a]); }
      seg.forEach(function (q) { g.strokeStyle = bark[0]; g.lineWidth = q[4]; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.stroke(); });
      seg.forEach(function (q) { g.strokeStyle = bark[1]; g.lineWidth = q[4] * .62; g.beginPath(); g.moveTo(q[0] - q[4] * .15, q[1] - q[4] * .06); g.lineTo(q[2] - q[4] * .15, q[3] - q[4] * .06); g.stroke(); });
      if (w > 7 * s) seg.forEach(function (q, i) { g.strokeStyle = bark[2]; g.lineWidth = 1.1; for (var j = 0; j < 7; j++) { var o = (rnd(k * 50 + i * 7 + j, 3) - .75) * q[4] * .7, u = rnd(k * 50 + i * 7 + j, 4) * .6; g.beginPath(); g.moveTo(q[0] + (q[2] - q[0]) * u + o, q[1] + (q[3] - q[1]) * u); g.lineTo(q[0] + (q[2] - q[0]) * (u + .4) + o * .92, q[1] + (q[3] - q[1]) * (u + .4)); g.stroke(); } });
      if (d) seg.forEach(function (q) { var fl = Math.abs(Math.cos(a)); if (fl < .3) return; sn.strokeStyle = dark ? '#cfe0f0' : '#ffffff'; sn.lineWidth = Math.max(1.4, q[4] * .5 * fl); sn.beginPath(); sn.moveTo(q[0], q[1] - q[4] * .42); sn.lineTo(q[2], q[3] - q[4] * .42); sn.stroke(); });
      if (d > 4) return; var kids = d === 0 ? 5 : d < 3 ? 3 : 2; for (i = 0; i < kids; i++) { var at = seg[d === 0 ? Math.min(n - 1, 3 + i) : Math.min(n - 1, 2 + Math.round(i * 4 / kids + rnd(k, 8)))], side = i % 2 ? 1 : -1, turn = d === 0 ? [-.95, .9, -.5, .55, .05][i] : side * (.35 + .5 * rnd(k * 3 + i, 5)); limb(at[2], at[3], a + turn, len * (d === 0 ? .82 : .68 + .16 * rnd(k + i, 6)), at[4] * (d === 0 ? .56 : .6), d + 1); }
    })(x0, y0 + 14 * s, -Math.PI / 2 - .04, 250 * s, 50 * s, 0);
    var N = Math.min(3400, Math.round(tips.length * 5.2)), top = 1e9, bot = 0, lx = 1e9, rx = 0; tips.forEach(function (t) { top = Math.min(top, t[1]); bot = Math.max(bot, t[1]); lx = Math.min(lx, t[0]); rx = Math.max(rx, t[0]); });
    leaves = []; for (var i = 0; i < N; i++) { var t = tips[Math.floor(rnd(i, 11) * tips.length)], r = 26 * s * Math.sqrt(rnd(i, 12)), q = rnd(i, 13) * TAU, x = t[0] + Math.cos(q) * r, yy = t[1] + Math.sin(q) * r, lit = cl(.62 - (x - (lx + rx) / 2) / (rx - lx) * .5 - (yy - (top + bot) / 2) / (bot - top) * .75 + Math.sin(q) * -.22 + (rnd(i, 14) - .5) * .35, 0, .999); leaves.push({ x: x, y: yy, lit: lit * 4 | 0, o: lit, z: (10 + 9 * rnd(i, 15)) * s, r: rnd(i, 16) * TAU, a: rnd(i, 17), b: rnd(i, 18), g: H * (.845 + .1 * rnd(i, 19)), hue: rnd(i, 20) < .5 ? 0 : rnd(i, 20) < .8 ? 1 : 2 }); }
    leaves.sort(function (a, b) { return a.o - b.o; });
    var best = tips.filter(function (t) { return t[0] < x0 - 90 * s && t[1] > H * .3 && t[1] < H * .52; }).sort(function (a, b) { return Math.abs(a[0] - (x0 - 190 * s)) - Math.abs(b[0] - (x0 - 190 * s)); })[0] || tips[0]; spot = [best[0], best[1]];
  }

  function paint(now) {
    var v = y, t = still ? 2 : now / 1000, C = tones(v), g = c.createLinearGradient(0, 0, 0, H * .8), i, snow = sm(.7, .78, v) * (1 - sm(.88, .94, v)), wind = still ? 0 : 1; g.addColorStop(0, C[0]); g.addColorStop(1, C[1]); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (dark) { c.fillStyle = '#fff'; for (i = 0; i < 110; i++) { c.globalAlpha = .15 + .6 * rnd(i, 31) * (.7 + .3 * Math.sin(t * 1.4 + i)); c.fillRect(rnd(i, 32) * W, rnd(i, 33) * H * .6, 1.7, 1.7); } c.globalAlpha = 1; }
    var low8 = W < 900, sx = W * (low8 ? .13 : .47), sy = H * ((low8 ? .6 : .2) - (low8 ? .05 : .08) * Math.sin((v + .05) * Math.PI * 1.4)), R = H * (low8 ? .036 : .055), /* on a narrow screen it stands low, clear of the words */ gl = c.createRadialGradient(sx, sy, R * .5, sx, sy, R * 6); gl.addColorStop(0, dark ? '#fff3d066' : '#fff6d8cc'); gl.addColorStop(1, '#fff6d800'); c.fillStyle = gl; c.fillRect(sx - R * 6, sy - R * 6, R * 12, R * 12); c.fillStyle = dark ? '#fff1cf' : '#fffbea'; c.beginPath(); c.arc(sx, sy, R, 0, TAU); c.fill(); if (dark) { c.fillStyle = '#d9c79c55'; [[-.3, -.2, .22], [.25, .3, .16], [.3, -.35, .12]].forEach(function (q) { c.beginPath(); c.arc(sx + q[0] * R, sy + q[1] * R, q[2] * R, 0, TAU); c.fill(); }); }
    [[C[2], .64, .07, 2.1, 1.2], [mixc(C[2], C[3], .5), .71, .05, 3.3, 4], [C[3], .78, .035, 2.3, 7]].forEach(function (h) { var q = c.createLinearGradient(0, H * (h[1] - h[2]), 0, H * (h[1] + .2)); q.addColorStop(0, h[0]); q.addColorStop(1, C[4]); c.fillStyle = q; c.beginPath(); c.moveTo(0, H); for (i = 0; i <= 40; i++) { var u = i / 40; c.lineTo(u * W, H * (h[1] - h[2] * (Math.sin(u * TAU * h[3] * .5 + h[4]) + .35 * Math.sin(u * TAU * h[3] * 1.7 + h[4] * 2)))); } c.lineTo(W, H); c.fill(); });
    g = c.createLinearGradient(0, H * .82, 0, H); g.addColorStop(0, C[4]); g.addColorStop(1, mixc(C[4], dark ? '#05080f' : '#26361c', snow > .5 ? .12 : .3)); c.fillStyle = g; c.beginPath(); c.moveTo(0, H); for (i = 0; i <= 40; i++) { u = i / 40; c.lineTo(u * W, H * (.85 - .035 * Math.exp(-Math.pow((u - .7) * 3.2, 2)) + .006 * Math.sin(u * 19))); } var u; c.lineTo(W, H); c.fill();
    c.strokeStyle = mixc(C[4], dark ? '#a8c8a0' : '#dff0a8', .28); c.lineWidth = 1.5; c.globalAlpha = 1 - snow; c.beginPath(); for (i = 0; i < 420; i++) { var gx = rnd(i, 41) * W, gy = H * (.85 + .14 * rnd(i, 42)), gh = 6 + 11 * rnd(i, 43); c.moveTo(gx, gy); c.quadraticCurveTo(gx, gy - gh * .6, gx + (rnd(i, 44) - .5) * 9 + Math.sin(t * 1.3 + gx * .01) * 3 * wind, gy - gh); } c.stroke(); c.globalAlpha = 1;
    var x0 = W < 800 ? W * .6 : W * .71; c.fillStyle = dark ? '#0006' : '#1c2a1440'; c.beginPath(); c.ellipse(x0 + 60, H * .845, W * .16, H * .022, 0, 0, TAU); c.fill();
    var put = function (L, s, x, yy, z, r) { c.setTransform(T * z / 40 * Math.cos(r), T * z / 40 * Math.sin(r), -T * z / 40 * Math.sin(r), T * z / 40 * Math.cos(r), T * x, T * yy); c.drawImage(s, -20, -20); }, k = leaves.length, late = [];
    T = cv.width / W; var draw = function (from, to) {
      for (var i = from; i < to; i++) {
        var L = leaves[i], sw = wind * Math.sin(t * 1.5 + L.x * .012 + L.y * .02) * 2.4, ro = L.r + wind * Math.sin(t * 2.1 + L.a * 9) * .16, fallB = cl((v - .06 - .1 * L.a) / .09, 0, 1), born = sm(.08 + .1 * L.b, .17 + .1 * L.b, v), gone = cl((v - .555 - .13 * L.a) / .075, 0, 1), bud = sm(.885 + .07 * L.b, .945 + .055 * L.b, v);
        if (v < .5 ? fallB < 1 : bud > 0) { if (fallB <= 0 || v > .5) put(L, sprites.pink[L.lit], L.x + sw, L.y, L.z * 1.2 * (v > .5 ? bud : 1), ro); else late.push([sprites.pink[Math.max(1, L.lit)], L, fallB, L.z * 1.05, fallB > .8 ? (1 - fallB) * 5 : 1]); }
        if (born > 0 && gone < 1) { var turn = v > .41 + .11 * L.b, ch = turn ? sm(.41 + .11 * L.b, .45 + .11 * L.b, v) : 0; if (gone > 0) late.push([sprites.gold[L.hue][L.lit], L, gone, L.z * 1.15, 1]); else { if (ch < 1) put(L, sprites.green[L.lit], L.x + sw, L.y, L.z * 1.3 * born, ro); if (ch > 0) { c.globalAlpha = ch; put(L, sprites.gold[L.hue][L.lit], L.x + sw, L.y, L.z * 1.3, ro); c.globalAlpha = 1; } } }
        if (gone >= 1 && snow < .98 && v < .85 && i % 2) { c.globalAlpha = 1 - snow; put(L, sprites.gold[L.hue][Math.max(1, L.lit)], L.x - 46 - 60 * L.b, L.g, L.z * 1.1, L.r); c.globalAlpha = 1; }
      }
      c.setTransform(T, 0, 0, T, 0, 0);
    };
    draw(0, k * .42 | 0); c.drawImage(tree, 0, 0, W, H); if (snow > 0) { c.globalAlpha = snow; c.drawImage(snowy, 0, 0, W, H); c.globalAlpha = 1; } draw(k * .42 | 0, k);
    late.forEach(function (q) { var L = q[1], f = q[2], e = f * f * .4 + f * .6; c.globalAlpha = q[4]; put(L, q[0], L.x + (-46 - 60 * L.b) * e + Math.sin(f * 9 + L.a * 7) * 16 + wind * Math.sin(t * 2 + L.b * 9) * 2, L.y + (L.g - L.y) * e, q[3], L.r + f * 7 * (L.a - .4)); }); c.globalAlpha = 1; c.setTransform(T, 0, 0, T, 0, 0);
    if (snow > 0) { c.fillStyle = '#fff'; for (i = 0; i < 210; i++) { var z = .4 + rnd(i, 51), fy = (rnd(i, 52) * H + (still ? 0 : t * 42 * z) + v * H * 5 * z) % (H + 20) - 10; c.globalAlpha = snow * (.45 + .5 * rnd(i, 54)); c.beginPath(); var fx = (rnd(i, 53) * W + Math.sin(t * .8 * wind + i) * 14 + fy * .12) % W; if (fx < W * .42) c.globalAlpha *= .35; c.arc(fx, fy, 1.2 + 2.5 * z, 0, TAU); c.fill(); } c.globalAlpha = 1; }
    hang(t, wind);
  }
  function hang(t, wind) {
    var back = sm(.955, 1, y), w = tag.offsetWidth, k = W < 800 ? .7 : cl(H / 900, .62, .8), nw = W < 800, s = k + ((nw ? cl((H - 400) / 340, .7, 1.3) : 1.45 * H / 760) - k) * back, x = spot[0] + (W * (nw ? .5 : .69) - spot[0]) * back, y0 = nw ? Math.min(spot[1] + 24, H * .62) : spot[1] + 24, yy = y0 + (H * (nw ? .56 : .3) - y0) * back;
    tag.style.visibility = pinned ? 'visible' : 'hidden'; tag.style.transform = 'translate(' + (x - w / 2).toFixed(1) + 'px,' + yy.toFixed(1) + 'px) scale(' + s.toFixed(3) + ') rotate(' + ((wind * Math.sin(t * 1.3) * 3.2 + 2) * (1 - back * .8)).toFixed(2) + 'deg)'; ago.style.opacity = back; ago.style.height = (back * 1.25).toFixed(2) + 'em'; ago.style.margin = back ? '' : '0';
  }
  var ago = $('.ago'), dayB = $('.day b'), dayS = $('.day span'), was = '';
  function date() { var d = new Date(2026, 3, 20 + Math.round(y * 365)), s = d.getDate() + ' ' + d.toLocaleDateString('en-GB', { month: 'long' }); if (s === was) return; was = s; dayB.textContent = s; dayS.textContent = y >= .995 ? 'One year later' : y > .87 ? 'Spring again' : y > .62 ? 'Winter' : y > .4 ? 'Autumn' : y > .13 ? 'Summer' : 'The day you pin it'; }
  function read() { var r = sec.getBoundingClientRect(), n = sec.offsetHeight - H; want = still ? 1 : cl((-r.top - n * .05) / (n * .84), 0, 1); }
  function frame(now) { if (!near) { going = false; return; } var dt = Math.min(.05, (now - last) / 1000); last = now; read(); y += (want - y) * (1 - Math.exp(-dt * 11)); if (Math.abs(want - y) < .0004) y = want; date(); paint(now); if (still) { going = false; return; } requestAnimationFrame(frame); }
  function wake() { if (near && !going) { going = true; last = performance.now(); requestAnimationFrame(frame); } }

  /* ---- the seek bar and the note ---- */
  var rng = $('.line8 input'), line = $('.line8'), out = $('.seek8 output'), note = $('#pin-note'), btn = $('.pinform .btn'), at = 88, mm = function (s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  function label() { btn.textContent = pinned && +rng.value === at ? 'Take it off' : pinned ? 'Move it to ' + mm(+rng.value) : 'Pin it at ' + mm(+rng.value); sec.classList.toggle('unpinned', !pinned); line.style.setProperty('--at', rng.value / 2.22 + '%'); line.style.setProperty('--pin', at / 2.22 + '%'); out.textContent = mm(+rng.value); $('.when').textContent = 'Blue Hour, at ' + mm(at); $('.said').textContent = note.value.trim() || 'A moment you marked'; if (still) wake(); }
  rng.addEventListener('input', label); note.addEventListener('input', label);
  $('.pinform').addEventListener('submit', function (e) { e.preventDefault(); if (pinned && +rng.value === at) pinned = false; else { pinned = true; at = +rng.value; } label(); });
  if (still) sec.classList.add('still8'); label();
  var made = false; function make() { made = true; grow(); }
  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); if (!made) make(); } }, { rootMargin: '1200px' }).observe(sec);
  new IntersectionObserver(function (e) { near = e[0].isIntersecting; if (near) { if (!made) make(); read(); y = want; wake(); } }).observe(sec);
  addEventListener('resize', function () { if (made) { grow(); wake(); } }); new MutationObserver(function () { if (made) { grow(); wake(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-look', 'data-theme'] });
})();
