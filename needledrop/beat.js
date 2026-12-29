/* It moves with the song: one tune made in the page, read once from end to end, drives four worlds drawn for this site. */
(function () {
  var sec = document.querySelector('.beat'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, all = function (s) { return [].slice.call(sec.querySelectorAll(s)); };
  var rnd = function (i, s) { var x = Math.sin(i * 91.7 + s * 47.3) * 9871.13; return x - Math.floor(x); }, TAU = Math.PI * 2;
  var M = { lo: .3, md: .3, hi: .2, k: 0, ph: 3 }, FPS = 60, L = null, buf = null, dur = 8, t = 0, run = !still, near = false, ac, src, from = 0, beats = 0;

  /* ---- read the tune: bass, middle and high notes for every sixtieth of a second, and where the beats are ---- */
  function read(b) {
    var d = b.getChannelData(0), n = b.sampleRate / FPS, N = Math.floor(d.length / n), a = 0, c = 0, ka = 1 - Math.exp(-TAU * 150 / b.sampleRate), kc = 1 - Math.exp(-TAU * 1900 / b.sampleRate), o = { lo: [], md: [], hi: [], all: [], k: [] };
    for (var f = 0; f < N; f++) { var l = 0, m = 0, h = 0, w = 0; for (var i = Math.floor(f * n), e = Math.floor((f + 1) * n); i < e; i++) { a += ka * (d[i] - a); c += kc * (d[i] - c); l += a * a; m += (c - a) * (c - a); h += (d[i] - c) * (d[i] - c); w = Math.max(w, Math.abs(d[i])); } o.lo.push(Math.sqrt(l)); o.md.push(Math.sqrt(m)); o.hi.push(Math.sqrt(h)); o.all.push(w); }
    ['lo', 'md', 'hi', 'all'].forEach(function (q) { var top = o[q].slice().sort(function (x, y) { return x - y; })[N * .96 | 0] || 1; o[q] = o[q].map(function (v) { return Math.min(1, v / top); }); });
    for (f = 0, i = -99; f < N; f++) { var hit = o.lo[f] > .5 && o.lo[f] - o.lo[(f + N - 4) % N] > .22 && f - i > 14; o.k.push(hit ? 1 : 0); if (hit) i = f; }
    return o;
  }
  function step(dt) {
    var a = 0, g = run && L ? 1 : 0, i = L ? Math.floor(t * FPS) % L.lo.length : 0, was = i; if (g) { t = ac && src ? ((ac.currentTime - from) % dur + dur) % dur : (t + dt) % dur; a = Math.floor(t * FPS) % L.lo.length; }
    var to = g ? { lo: L.lo[a], md: L.md[a], hi: L.hi[a] } : { lo: .22, md: .22, hi: .1 };
    ['lo', 'md', 'hi'].forEach(function (q) { M[q] += (to[q] - M[q]) * (1 - Math.exp(-dt * (to[q] > M[q] ? 26 : 5))); }); M.k *= Math.exp(-dt * 4.6);
    if (g) for (i = was; i !== a; i = (i + 1) % L.k.length) if (L.k[(i + 1) % L.k.length]) { M.k = 1; beats++; PANES.forEach(function (p) { if (p.hit) p.hit(p); }); }
    M.ph += dt * (g ? .7 + 1.5 * M.lo : .18); M.go = g;
  }

  /* ---- the four worlds ---- */
  var poly = function (c, p) { c.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); };
  function mixc(a, b, k) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), o = '#'; [16, 8, 0].forEach(function (s) { o += ('0' + Math.round((A >> s & 255) * (1 - k) + (B >> s & 255) * k).toString(16)).slice(-2); }); return o; }
  var DRAW = {
    skyline: function (c, W, H, p) {
      var n = 15, yaw = Math.PI / 4 + .3 * Math.sin(M.ph * .07), cs = Math.cos(yaw), sn = Math.sin(yaw), S = Math.min(W / (n * 1.2), H / (n * .66)), cx = W / 2, cy = H * .56, h = (n - 1) / 2;
      if (!p.sky) { p.sky = c.createLinearGradient(0, 0, 0, H); p.sky.addColorStop(0, '#06121a'); p.sky.addColorStop(.5, '#0f3038'); p.sky.addColorStop(1, '#0a1a1d'); p.tone = []; for (var r = 0; r < n; r++) { var fog = .5 * (1 - r / (n - 1)); p.tone.push(['#cdbb9f', '#6f7672', '#3a4648'].map(function (q) { return mixc(q, '#0f3038', fog); })); } p.ramp = [0, .33, .66, 1].map(function (k) { return mixc('#5ed8d4', '#ff8a6b', k); }); }
      c.fillStyle = p.sky; c.fillRect(0, 0, W, H);
      var X = function (x, z) { return cx + (x * cs - z * sn) * S; }, Y = function (x, y, z) { return cy + (x * sn + z * cs) * S * .44 - y * S * .9; }, hs = [], top = 0;
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) { var u = i / (n - 1), lv = u < .5 ? M.lo * (1 - 2 * u) + M.md * 2 * u : M.md * (2 - 2 * u) + M.hi * (2 * u - 1), id = i * n + j, mid = Math.exp(-((i - h) * (i - h) + (j - h) * (j - h)) / 34), v = .3 + (.5 + 1.9 * rnd(id, 1)) * mid + lv * (.7 + 2.6 * rnd(id, 2)) * (.45 + .75 * mid) + .1 * Math.sin(M.ph * 2 + id) + .5 * M.k * (.4 + mid); hs.push(v); top = Math.max(top, v); }
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
        var q = hs[i * n + j], a = j - h - .31, b = j - h + .31, d = i - h - .31, e = i - h + .31, T = p.tone[i], hot = (q / top - .66) / .34, L1 = [X(a, e), Y(a, q, e), X(b, e), Y(b, q, e), X(b, e), Y(b, 0, e), X(a, e), Y(a, 0, e)], R1 = [X(b, e), Y(b, q, e), X(b, d), Y(b, q, d), X(b, d), Y(b, 0, d), X(b, e), Y(b, 0, e)];
        c.fillStyle = T[1]; c.beginPath(); poly(c, L1); c.fill(); c.fillStyle = T[2]; c.beginPath(); poly(c, R1); c.fill(); c.fillStyle = hot > 0 ? p.ramp[Math.min(3, hot * 4 | 0)] : T[0]; c.beginPath(); poly(c, [X(a, d), Y(a, q, d), X(b, d), Y(b, q, d), X(b, e), Y(b, q, e), X(a, e), Y(a, q, e)]); c.fill();
        if (q > 1.1) { c.fillStyle = '#ffd79a'; for (var w = 0; w < 6; w++) if (rnd(i * n + j + w * 31, 9 + Math.floor(M.ph * 1.6 + rnd(w, i))) < .2 + .55 * M.hi) { var yy = q * (.25 + .11 * w), xx = w % 2 ? a + .2 : a + .42; c.fillRect(X(xx, e) - S * .035, Y(xx, yy, e) - S * .06, S * .08, S * .1); } }
      }
    },
    terrain: function (c, W, H, p) {
      var hy = H * .44, G = H - hy, cx = W / 2, R = 26, DZ = .42, r, side, k;
      if (!p.h) { p.h = []; for (r = 0; r < R + 1; r++) p.h.push([.35, .3, .2]); p.n = 0; p.tr = 0; p.pk = [0, 0, 0]; p.sky = c.createLinearGradient(0, 0, 0, hy); p.sky.addColorStop(0, '#060a16'); p.sky.addColorStop(1, '#132a45'); p.sun = c.createRadialGradient(cx, hy, 0, cx, hy, H * .62); p.sun.addColorStop(0, '#ffb45ccc'); p.sun.addColorStop(.18, '#e8752e66'); p.sun.addColorStop(1, '#e8752e00'); }
      p.pk = [Math.max(p.pk[0], M.lo), Math.max(p.pk[1], M.md), Math.max(p.pk[2], M.hi)]; p.tr += p.dt * (M.go ? 2.4 + 3.4 * M.md : .5); while (p.tr >= 1) { p.tr -= 1; p.n++; p.h.shift(); p.h.push(p.pk); p.pk = [0, 0, 0]; }
      c.fillStyle = p.sky; c.fillRect(0, 0, W, hy + 1); c.fillStyle = '#dff4ff'; for (var i = 0; i < 90; i++) { c.globalAlpha = .3 + .6 * rnd(i, 3) * (.6 + .4 * Math.sin(M.ph * 2 + i)); c.fillRect(rnd(i, 1) * W, rnd(i, 2) * hy * .85, 1.6, 1.6); } c.globalAlpha = .55 + .45 * M.lo; c.fillStyle = p.sun; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
      c.fillStyle = '#0d2036'; c.beginPath(); c.moveTo(0, hy + 1); for (i = 0; i <= 26; i++) { var o = Math.abs(i / 13 - 1); c.lineTo(W * i / 26, hy - H * .19 * (.1 + .9 * o) * (i % 2 ? .55 + .45 * rnd(i, 5) : .3 + .3 * rnd(i, 5))); } c.lineTo(W, hy + 1); c.fill(); c.fillStyle = '#081321'; c.fillRect(0, hy, W, G);
      var hill = function (a, q) { return Math.max(0, (1 - Math.exp(-a * 1.3)) * (.16 + .1 * Math.sin(a * 2 + q[3]) + .75 * q[0] * Math.exp(-(a - 1.6) * (a - 1.6)) + 1.5 * q[1] * Math.exp(-(a - 4.2) * (a - 4.2) / 3))); }, front = 1.1 + (1 - M.k) * 11;
      for (r = R - 1; r >= 0; r--) {
        var z = 1 + (r + 1 - p.tr) * DZ, id = p.n + r, q = p.h[r].concat(id * .5), s = G / z, fade = Math.min(1, (R - r - 1 + p.tr) / 6), lit = M.k > .05 && Math.abs(z - front) < .55;
        for (side = -1; side <= 1; side += 2) {
          c.beginPath(); for (var g = 0; g < 13; g++) { var a = 9 * Math.pow(g / 12, 2), x = cx + side * (.62 + a) * s, y = hy + (1 - hill(a, q)) * s; if (g) c.lineTo(x, y); else c.moveTo(x, y); }
          c.lineTo(cx + side * 10 * s, hy + s * 2); c.lineTo(cx + side * .62 * s, hy + s); c.fillStyle = mixc('#0a1a2b', '#14344a', Math.min(1, z / 11)); c.fill(); c.strokeStyle = lit ? '#ffb347' : '#7fd4e6'; c.globalAlpha = (lit ? .9 : .75 / (1 + z * .22)) * fade; c.lineWidth = Math.max(.7, 2.2 / Math.sqrt(z)); c.stroke(); c.globalAlpha = fade;
          var pick = rnd(id, side * 3 + 7), far = 1 + 2.6 * Math.pow(rnd(id, side + 13), 2), tall = (.8 + .7 * rnd(id, side + 21)) * s, X = cx + side * far * s, Yb = hy + (1 - hill(far - .62, q)) * s;
          if (id % 6 === (side < 0 ? 0 : 3)) { X = cx + side * .72 * s; Yb = hy + s; c.strokeStyle = '#6f93a6'; c.lineWidth = Math.max(1, .035 * s); c.beginPath(); c.moveTo(X, Yb); c.lineTo(X, Yb - 1.45 * s); c.lineTo(X - side * .28 * s, Yb - 1.5 * s); c.stroke(); var lx = X - side * .28 * s, ly = Yb - 1.47 * s; c.fillStyle = '#ffb347'; c.globalAlpha = fade * (.14 + .22 * M.k); c.beginPath(); c.arc(lx, ly, .2 * s, 0, TAU); c.fill(); c.beginPath(); c.arc(lx, ly, .1 * s, 0, TAU); c.fill(); c.globalAlpha = fade; c.fillStyle = '#fff0cf'; c.beginPath(); c.arc(lx, ly, .036 * s, 0, TAU); c.fill(); }
          else if (pick < .78) { c.fillStyle = mixc('#06101b', '#12303f', Math.min(1, z / 9)); c.strokeStyle = '#4f9fb5'; c.lineWidth = Math.max(.6, 1.4 / Math.sqrt(z)); c.beginPath(); c.moveTo(X - .03 * tall, Yb + 2); for (var e = 0; e < 3; e++) { c.lineTo(X - (.3 - e * .08) * tall, Yb - (.14 + e * .28) * tall); c.lineTo(X - (.12 - e * .03) * tall, Yb - (.42 + e * .26) * tall); } c.lineTo(X, Yb - 1.08 * tall); for (e = 2; e >= 0; e--) { c.lineTo(X + (.12 - e * .03) * tall, Yb - (.42 + e * .26) * tall); c.lineTo(X + (.3 - e * .08) * tall, Yb - (.14 + e * .28) * tall); } c.lineTo(X + .03 * tall, Yb + 2); c.fill(); c.globalAlpha = fade * .55; c.stroke(); }
          c.globalAlpha = 1;
        }
        if (r === 0 || r % 26 === 13) continue;
      }
      if (!p.road) { p.road = c.createLinearGradient(0, hy, 0, H); p.road.addColorStop(0, '#2a3a4c'); p.road.addColorStop(.5, '#131c28'); }
      c.fillStyle = p.road; c.beginPath(); poly(c, [cx, hy, cx + .47 * G, H, cx - .47 * G, H]); c.fill();
      if (M.k > .04) { k = G / front; var k2 = G / (front * 1.25 + .3); c.globalAlpha = .45 * M.k; c.fillStyle = '#ffb347'; c.beginPath(); poly(c, [cx - .46 * k, hy + k, cx + .46 * k, hy + k, cx + .46 * k2, hy + k2, cx - .46 * k2, hy + k2]); c.fill(); c.globalAlpha = 1; }
      c.fillStyle = '#9fe6f2'; for (side = -1; side <= 1; side += 2) { c.beginPath(); poly(c, [cx, hy, cx + side * .448 * G, H, cx + side * .47 * G, H]); c.fill(); }
      c.fillStyle = '#ffb347'; for (i = -(p.n % 3); i < R * 2; i += 3) { var z0 = Math.max(1, 1 + (i + 1 - p.tr) * DZ), z1 = 1 + (i + 2.4 - p.tr) * DZ; if (z1 <= z0) continue; k = G / z0; k2 = G / z1; c.beginPath(); poly(c, [cx - .014 * k, hy + k, cx + .014 * k, hy + k, cx + .014 * k2, hy + k2, cx - .014 * k2, hy + k2]); c.fill(); }
      var way = (p.n + p.tr) * DZ; for (i = 0; i < 4; i++) { var com = i < 2, len = com ? 30 : 22, at = (i % 2) * len * .45 + 6 - way * (com ? 1.8 : .4), zz = 1.1 + ((at % len) + len) % len; k = G / zz; x = cx + (com ? -.23 : .23) * k; y = hy + k; c.globalAlpha = Math.min(1, (len + 1.1 - zz) / 4); c.fillStyle = '#05090f'; c.beginPath(); poly(c, [x - .18 * k, y - .02 * k, x - .18 * k, y - .15 * k, x - .1 * k, y - .28 * k, x + .1 * k, y - .28 * k, x + .18 * k, y - .15 * k, x + .18 * k, y - .02 * k]); c.fill(); for (side = -1; side <= 1; side += 2) { c.fillStyle = com ? '#fff0cf' : '#ff5a3c'; c.beginPath(); c.arc(x + side * .12 * k, y - .12 * k, .028 * k, 0, TAU); c.fill(); if (com) { c.globalAlpha *= .3; c.beginPath(); c.arc(x + side * .12 * k, y - .12 * k, .08 * k, 0, TAU); c.fill(); c.globalAlpha /= .3; } } c.globalAlpha = 1; }
    },
    fireworks: function (c, W, H, p) {
      var sh = H * .7, s = Math.min(W, H), COL = ['#ffc46b', '#ff6f7d', '#7fd8ff', '#b9f08a', '#ffe9c4'], i, j;
      if (!p.sky) { p.sky = c.createLinearGradient(0, 0, 0, sh); p.sky.addColorStop(0, '#050816'); p.sky.addColorStop(1, '#1b2147'); p.sea = c.createLinearGradient(0, sh, 0, H); p.sea.addColorStop(0, '#12233f'); p.sea.addColorStop(1, '#060d1b'); p.up = [[0, .5, .34, 0, 1], [.35, .32, .24, 2, .8], [.6, .7, .28, 1, .8]].map(function (a) { return { age: a[0], x: a[1], y: a[2], col: a[3], R: a[4], n: a[3] }; }); }
      p.hit = function () { var b = beats, big = b % 4 === 0; p.up.push({ age: -.16, x: big ? .5 : .5 + (b % 2 ? 1 : -1) * (.1 + .3 * rnd(b, 1)), y: big ? .3 : .16 + .32 * rnd(b, 2), col: b % 5, R: big ? 1.25 : .7 + .3 * rnd(b, 3), n: b }); };
      c.fillStyle = p.sky; c.fillRect(0, 0, W, sh); c.fillStyle = '#fff'; for (i = 0; i < 80; i++) { c.globalAlpha = .2 + .5 * rnd(i, 4); c.fillRect(rnd(i, 5) * W, rnd(i, 6) * sh * .9, 1.5, 1.5); } c.globalAlpha = 1; c.fillStyle = p.sea; c.fillRect(0, sh, W, H - sh);
      var glow = 0; p.up.forEach(function (u) { if (u.age > 0) glow += (1 - u.age) * u.R; }); c.globalAlpha = Math.min(.5, glow * .16); c.fillStyle = '#ff9a5c'; c.fillRect(0, sh - H * .02, W, H * .02); c.globalAlpha = 1;
      p.up = p.up.filter(function (u) { u.age += p.dt * (u.age < 0 ? .5 : .52); return u.age < 1; }); if (!p.up.length && !M.go) p.hit(beats += 1); c.lineCap = 'round';
      p.up.forEach(function (u) {
        var x = u.x * W, y = u.y * H, R = u.R * s * .36, a = u.age; if (a < 0) { var e = 1 - a * a / .0256; c.strokeStyle = '#ffe9c4'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, sh + (y - sh) * Math.max(0, e - .14)); c.lineTo(x, sh + (y - sh) * e); c.stroke(); return; }
        var out = 1 - Math.pow(1 - a, 3), fall = R * .5 * a * a, N = 60, col = COL[u.col]; c.strokeStyle = col; c.lineWidth = Math.max(1, s * .0068 * (1.25 - a)); c.globalAlpha = Math.min(1, (1 - a) * 2.6); c.beginPath();
        for (i = 0; i < N; i++) { if (a > .6 && Math.sin(a * 90 + i * 2.7) < -.1) continue; var g = i / N * TAU + u.n, v = R * (i % 3 === 2 ? .55 : 1) * (.86 + .2 * rnd(i, u.n)), r0 = v * Math.max(0, out - .5 * (1 - a)), r1 = v * out; c.moveTo(x + Math.cos(g) * r0, y + Math.sin(g) * r0 + fall * .45); c.lineTo(x + Math.cos(g) * r1, y + Math.sin(g) * r1 + fall); } c.stroke();
        c.fillStyle = '#fff6dd'; c.beginPath(); for (i = 0; i < N; i++) { g = i / N * TAU + u.n; v = R * (i % 3 === 2 ? .55 : 1) * (.86 + .2 * rnd(i, u.n)) * out; if (a > .6 && Math.sin(a * 90 + i * 2.7) < -.1) continue; var sx = x + Math.cos(g) * v, sy = y + Math.sin(g) * v + fall, sr = s * .0085 * (1.15 - a); c.moveTo(sx + sr, sy); c.arc(sx, sy, sr, 0, TAU); } c.fill();
        c.strokeStyle = col; c.lineWidth = Math.max(1.4, s * .005); c.beginPath(); for (j = 0; j < 8; j++) { var l = R * (.8 - .05 * j) * (1 - a) * (.4 + .6 * rnd(j, u.n)), wy = sh + (H - sh) * (.08 + .11 * j), dx = Math.sin(M.ph * 2 + j * 1.7) * s * .014; c.moveTo(x + dx - l / 2, wy); c.lineTo(x + dx + l / 2, wy); } c.globalAlpha *= .6; c.stroke(); c.globalAlpha = 1;
      });
      c.fillStyle = '#070b18'; c.beginPath(); c.moveTo(0, sh + 2); for (i = 0; i <= 60; i++) { var q = i / 60, d = .3 + .7 * Math.abs(q - .5) * 2; c.lineTo(q * W, sh - H * .09 * d * (.6 + .26 * Math.sin(q * 13 + 2) + .14 * Math.sin(q * 41))); } c.lineTo(W, sh + 2); c.fill(); c.fillStyle = '#ffcf8a'; for (i = 0; i < 70; i++) { q = rnd(i, 7); c.fillRect(q * W, sh - H * .05 * Math.abs(q - .5) * 2 * rnd(i, 8) - 3, 2, 2); }
      [[.41, .16, 1], [.6, .1, .7], [.17, .2, 1.1], [.86, .13, .8]].forEach(function (b, n) { var x = b[0] * W + Math.sin(M.ph * .5 + n) * 3, y = sh + (H - sh) * b[1] + Math.sin(M.ph + n) * 1.5, l = s * .11 * b[2], h = s * .17 * b[2]; c.fillStyle = '#060a14'; c.beginPath(); poly(c, [x - l * .5, y, x + l * .62, y - l * .05, x + l * .36, y + l * .2, x - l * .36, y + l * .2]); c.fill(); c.fillStyle = '#c9b79a'; c.beginPath(); poly(c, [x - l * .04, y - h, x - l * .46, y - l * .08, x - l * .04, y - l * .08]); poly(c, [x + l * .05, y - h * .88, x + l * .5, y - l * .1, x + l * .05, y - l * .08]); c.fill(); });
    },
    ridgeline: function (c, W, H, p) {
      var N = 30, ph = M.ph, RA = ['#ff5a3c', '#ff8f2e', '#ffc23d', '#8fd65a', '#2fc4a8', '#3a9fd6']; c.fillStyle = '#090b10'; c.fillRect(0, 0, W, H); 
      for (var i = 0; i < N; i++) { var d = i / (N - 1), base = H * (.24 + .7 * d), f1 = .8 + 1.8 * rnd(i, 1), f2 = 2.4 + 3 * rnd(i, 2), o1 = TAU * rnd(i, 3), o2 = TAU * rnd(i, 4), r = H * .2 * (.5 + .5 * d) * (.6 + .5 * rnd(i, 5)), pos = (1 - d) * (RA.length - 1), n = Math.min(RA.length - 2, pos | 0);
        c.beginPath(); for (var x = -8; x <= W + 8; x += 10) { var u = x / W, env = .22 + .78 * Math.exp(-Math.pow((u - .5) * 2.7, 2)), a = .5 + .5 * Math.sin(u * f1 * TAU + o1 + ph * .3), b = .5 + .5 * Math.sin(u * f2 * TAU + o2 - ph * .5), y = base - r * env * (a * a * (.25 + 1.4 * M.lo + .5 * M.k) + b * b * (.15 + 1.1 * M.md) + M.hi * (.13 * Math.sin(u * 61 + ph * 4 + i) + .08 * Math.sin(u * 137 - ph * 6 + i * 2))); if (x < 0) c.moveTo(x, y); else c.lineTo(x, y); }
        c.strokeStyle = mixc(RA[n], RA[n + 1], pos - n); c.lineWidth = 1.8 + 1.6 * d; c.stroke(); c.lineTo(W + 9, base + H * .07); c.lineTo(-9, base + H * .07); c.fillStyle = '#090b10'; c.fill(); }
    }
  };
  var PANES = all('.pane').map(function (el) { return { el: el, cv: el.querySelector('canvas'), name: el.dataset.b, dt: 0 }; }), strip = sec.querySelector('.track8 canvas'), sc = strip.getContext('2d'), rng = sec.querySelector('.track8 input'), go = sec.querySelector('.beatgo');
  var turn = 0, bars = {};
  function size() {
    bars.key = 0;
    var box = sec.querySelector('.panes'), W = box.clientWidth, H = box.clientHeight, col = innerWidth <= 800, w = col ? W : Math.ceil((W - 18) * 4.6 / 7.6), dpr = Math.min(devicePixelRatio || 1, 1.25);
    PANES.forEach(function (p) { var h = col ? H * .6 : H; p.cv.width = w * dpr; p.cv.height = h * dpr; p.cv.style.width = w + 'px'; p.cv.style.height = h + 'px'; p.W = w; p.H = h; p.c = p.cv.getContext('2d', { alpha: false }); p.c.setTransform(dpr, 0, 0, dpr, 0, 0); p.sky = p.road = null; if (p.name === 'terrain') p.h = null; });
    strip.width = strip.clientWidth * dpr; strip.height = strip.clientHeight * dpr; sc.setTransform(dpr, 0, 0, dpr, 0, 0); if (near) paint(0);
  }
  function paint(dt) {
    turn++; PANES.forEach(function (p, k) {   // the open world every frame, the three slim ones in turn
      p.owed = (p.owed || 0) + dt; if (dt && !p.el.classList.contains('wide') && turn % 3 !== k % 3 && innerWidth > 800) return; var w = Math.min(p.W, p.el.clientWidth + 2), c = p.c; p.dt = p.owed; p.owed = 0; c.save(); if (w < p.W - 4) { c.beginPath(); c.rect((p.W - w) / 2, 0, w, p.H); c.clip(); } DRAW[p.name](c, p.W, p.H, p); c.restore(); });
    var W = strip.clientWidth, H = strip.clientHeight, ink = getComputedStyle(sec).color, n = Math.floor(W / 6), at = t / dur; sc.clearRect(0, 0, W, H); if (!L) return;
    var key = W + ink; if (key !== bars.key) {   // drawn once: the bars that were heard, and the same bars pale
      bars.key = key; [0, 1].forEach(function (q) { var o = bars[q] = document.createElement('canvas'), g = o.getContext('2d'); o.width = strip.width; o.height = strip.height; g.scale(strip.width / W, strip.width / W); g.globalAlpha = q ? 1 : .3;
        for (var i = 0; i < n; i++) { var f = Math.floor(i / n * L.all.length), e = Math.floor((i + 1) / n * L.all.length), v = 0, l = 0; for (; f < e; f++) { v = Math.max(v, L.all[f]); l = Math.max(l, L.lo[f]); } var h = 4 + v * (H - 8); g.fillStyle = ink; g.fillRect(i * 6, (H - h) / 2, 3.4, h); l *= h * .55; g.fillStyle = '#e8641c'; g.fillRect(i * 6, (H - l) / 2, 3.4, l); } });
    }
    var X = Math.max(1, Math.floor(at * strip.width)), Z = W / strip.width; sc.drawImage(bars[1], 0, 0, X, strip.height, 0, 0, X * Z, H); sc.drawImage(bars[0], X, 0, strip.width - X, strip.height, X * Z, 0, (strip.width - X) * Z, H);
    sc.globalAlpha = 1; sc.fillStyle = '#e8641c'; sc.fillRect(at * W - 1.5, 0, 3, H); sc.beginPath(); sc.arc(at * W, 6, 6, 0, TAU); sc.fill(); if (document.activeElement !== rng) rng.value = at * 1000;
  }
  function stopSound() { if (src) { try { src.stop(); } catch (e) { } src = null; } }
  function label() { go.textContent = run && src ? 'Pause' : 'Play it with sound'; }
  function sound() { if (!buf) return; ac = ac || new AudioContext(); ac.resume(); stopSound(); src = ac.createBufferSource(); src.buffer = buf; src.loop = true; src.connect(ac.destination); from = ac.currentTime - t; src.start(0, t); }
  go.addEventListener('click', function () { if (run && src) { run = false; stopSound(); } else { dispatchEvent(new Event('nd-quiet')); run = true; sound(); } label(); wake(); });
  addEventListener('nd-deck', function () { if (src) { stopSound(); label(); } });
  document.addEventListener('visibilitychange', function () { if (document.hidden && src) { stopSound(); label(); } });
  rng.addEventListener('input', function () { t = rng.value / 1000 * dur * .999; if (src) sound(); wake(); });
  PANES.forEach(function (p) { p.el.querySelector('button').addEventListener('click', function () { PANES.forEach(function (o) { o.el.classList.toggle('wide', o === p); o.el.querySelector('button').setAttribute('aria-expanded', o === p); }); if (still) { p.el.addEventListener('transitionend', function () { paint(0); }, { once: true }); paint(0); } }); });
  var last = 0, going = false; function frame(now) { if (!near) { going = false; return; } var dt = Math.min(.05, (now - last) / 1000); last = now; step(dt); paint(still ? 0 : dt); if (still && !src) { going = false; return; } requestAnimationFrame(frame); }
  function wake() { if (near && !going) { going = true; last = performance.now(); requestAnimationFrame(frame); } }
  new IntersectionObserver(function (e) { near = e[0].isIntersecting; if (near) wake(); else if (src) { stopSound(); label(); } }).observe(sec);
  new IntersectionObserver(function (e, o) {   // the tune is made and read just before it is needed
    if (!e[0].isIntersecting) return; o.disconnect(); if (!window.OfflineAudioContext || !window.ndCook) return;
    window.ndCook({ bpm: 112, four: true, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]], lead: [76, 72, 0, 74, 76, 0, 79, 77, 76, 0, 72, 74, 71, 0, 74, 0], wave: 'triangle' }).then(function (b) { buf = b; dur = b.duration; L = read(b); wake(); });
  }, { rootMargin: '900px' }).observe(sec);
  size(); addEventListener('resize', size); addEventListener('load', size);
})();
