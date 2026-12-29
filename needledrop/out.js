/* The section after the hero: the world inside the phone comes out and fills the page. One world after another as you scroll. */
(function () {
  var root = document.documentElement, $ = function (s, e) { return (e || document).querySelector(s); }, all = function (s, e) { return [].slice.call((e || document).querySelectorAll(s)); };
  var out = $('.out'), show = $('.show'), scenes = $('.scenes'), items = all('.world'), jump = $('.jump'), hero = $('.phone');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, gsap = window.gsap, look = root.dataset.look || 'dark';
  if (!gsap || !window.ScrollTrigger) return;
  root.classList.add(still ? 'out-still' : 'out-on');

  var ORDER = ['pulse', 'koi', 'newspaper', 'dewdrop', 'line', 'seashore'];
  var FACE = { pulse: 'Grotesk', koi: 'Gloock', newspaper: 'Fraktur', dewdrop: 'Nunito', line: 'Work', seashore: 'Merienda' };
  var W, H, S, tall, PW, PH, PY;
  var measure = function () { W = show.clientWidth; H = show.clientHeight; tall = W < 800 || W < H; S = tall ? Math.min(W / 390, H / 844) : H / 760; PW = 206 * S; PH = PW * 2.13; PY = 286 * S; if (tall) { PH = H * .4; PW = PH / 2.13; PY = 150; } show.style.setProperty('--under', PY + PH + 'px'); };
  var mode = function (w) { return w === 'newspaper' ? 'light' : look; }; // the paper is printed once
  var px = function (o) { return Object.keys(o).map(function (k) { return k + ':' + o[k] + 'px'; }).join(';'); };

  /* Pulse: the app's own ribbon formula (src/worlds/pulse/shape.ts), across the whole page */
  var BASS = { band: 'low', freq: 1, speed: .8, reach: .46, off: 0, twist: 1.5, punch: .8 }, MIDS = { band: 'mid', freq: 1.6, speed: 1.1, reach: .4, off: 2, twist: -1.2, punch: .3 }, AIR = { band: 'high', freq: 2.4, speed: 1.7, reach: .24, off: 4, twist: 0, punch: .2 };
  var ribbon = function (c, w, h, lv, r, n) {
    var amp = r.reach * (.12 + lv[r.band]) * (1 + r.punch * lv.kick), ph = lv.phase * r.speed + r.off, step = n > 1 ? 26 : 12;
    c.beginPath();
    for (var s = 0; s < n; s++) for (var k = n > 1 ? s / (n - 1) : 0, x = 0; x <= w + step; x += step) {
      var u = Math.min(1, x / w), swell = Math.sin(u * r.freq * Math.PI * 2 + ph + k * r.twist) + .35 * lv.high * Math.sin(u * r.freq * 5.3 * Math.PI + ph * 2.7);
      var d = Math.abs(u - .5) * 2 - (1 - lv.kick), beat = r.punch * .5 * lv.kick * Math.exp(-40 * d * d) * Math.cos(17 * d), v = Math.sin(Math.PI * u) * (amp * (1 - .6 * k) * swell - beat * (1 - .5 * k));
      c[x ? 'lineTo' : 'moveTo'](x, h + Math.sign(v) * (1 - Math.exp(-1.3 * Math.abs(v))) * h * .96);
    }
  };
  var silk = function (cv, lv) {
    var c = cv.getContext('2d'), w = cv.width, h = cv.height / 2, dark = look === 'dark', a = dark ? '#FF6B3D' : '#D63A12', b = dark ? '#3DDCFF' : '#0B7FA6';
    c.clearRect(0, 0, w, h * 2); c.lineJoin = 'round';
    [[AIR, 1, dark ? '#F3F1EC' : '#141416', 1, .4], [MIDS, 6, b, 1.2, .5], [MIDS, 1, b, 3, .95], [BASS, 7, a, 1.4, .55], [BASS, 1, a, 16, .14], [BASS, 1, a, 4.5, 1]].forEach(function (l) { ribbon(c, w, h, lv, l[0], l[1]); c.strokeStyle = l[2]; c.lineWidth = l[3]; c.globalAlpha = l[4]; c.stroke(); });
  };

  /* Line: the app's own pen stroke (src/worlds/line), carried on to both edges of the page */
  var PEN = 'M-620 306C-480 350 -330 262 -240 312C-180 346 -130 336 -60 330C30 350 58 306 50 244C14 246 14 142 50 144C80 146 78 242 50 244C36 200 40 172 50 144C58 -30 282 -30 290 144C326 142 326 246 290 244C262 242 260 146 290 144C300 172 304 200 290 244C284 300 262 330 214 318C176 308 196 284 220 300C258 326 320 336 400 312C470 290 520 320 500 334C478 348 462 312 520 306C620 296 700 340 960 306';
  var TICKS = ['M6 168L-8 162M4 194H-12M6 220L-8 226', 'M334 168L348 162M336 194H352M334 220L348 226'];

  var STORY = 'At the drop of a needle, The Paper Lanterns had the whole house listening to \u201cGolden Neon\u201d. Readers will know it from \u201cLong Way Round\u201d. It runs for about 3 minutes, and witnesses say not one of them was wasted. \u201cI only meant to hear the start,\u201d said one listener, still in a coat. A cat on the windowsill declined to comment, but stayed to the end. Our correspondent will remain by the speaker.';
  // shells: from the middle of the page, from the top, width (in the app's pixels), which one
  var SHELLS = [[-250, 520, 190, 1], [196, 392, 148, 0], [250, 610, 142, 3], [-190, 408, 76, 4], [-330, 690, 62, 6], [160, 690, 74, 5], [-212, 330, 46, 9], [330, 470, 50, 7], [410, 700, 60, 8]];

  /* Koi: the app's own shoal (src/worlds/koi/geom.ts). A fish is a spine whose every point lies on its ring, so the body bends round it; a wave runs down to the tail. */
  var GIRTH = [.3, .74, .96, 1, .92, .76, .56, .36, .2], RINGS = [170, 245, 318];
  var SHOAL = [[2, 1, .4, 1, 0], [2, 1, 2.6, .9, 1], [2, 1, 4.55, .98, 2], [1, -1, 1.1, .8, 1], [1, -1, 4.2, .86, 0], [0, 1, 5.6, .66, 2]]; // ring, way round, start, length, coat
  var COAT = { light: { shade: 'rgba(18,70,60,.2)', fin: 'rgba(255,244,226,.82)', white: '#FFFDF6', gold: '#F0A02C', red: '#DE4322', ink: '#22302E', petal: '#F3A3AC', line: '255,255,255', a: .85 }, dark: { shade: 'rgba(0,15,14,.5)', fin: 'rgba(255,226,190,.7)', white: '#FFF3DC', gold: '#FFB548', red: '#FF6233', ink: '#1B2C2B', petal: '#C9707E', line: '191,230,212', a: .36 } };
  var pond = function (cv, t) {
    var c = cv.getContext('2d'), k = COAT[look], u = tall ? W / 760 : S, cx = W / 2, cy = tall ? PY + PW * .8 : H * .535, N = GIRTH.length;
    c.clearRect(0, 0, W, H);
    var ring = function (r, a, w) { c.beginPath(); c.arc(cx, cy, r, 0, 7); c.strokeStyle = 'rgba(' + k.line + ',' + a + ')'; c.lineWidth = w * u; c.stroke(); };
    RINGS.forEach(function (r) { ring(r * u, k.a, 2.6); });
    for (var q = 0; q < 3; q++) { var z = (t * .11 + q / 3) % 1; ring((90 + z * 330) * u, k.a * .75 * (1 - z), 1.4); } // slow rings running out from the raft
    var blob = function (P, col) { var n = P.length, m = function (a, b) { return [(P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2]; }, o = m(n - 1, 0); c.beginPath(); c.moveTo(o[0], o[1]); for (var i = 0; i < n; i++) { var e = m(i, (i + 1) % n); c.quadraticCurveTo(P[i][0], P[i][1], e[0], e[1]); } c.fillStyle = col; c.fill(); };
    var leaf = function (x, y, a, l, w, col) { var ca = Math.cos(a), sa = Math.sin(a), at = function (f, g) { return [x + ca * l * f - sa * w * g, y + sa * l * f + ca * w * g]; }, p1 = at(.45, 1.25), p2 = at(1, .1), p3 = at(.45, -1.25); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]); c.quadraticCurveTo(p3[0], p3[1], x, y); c.fillStyle = col; c.fill(); };
    SHOAL.forEach(function (f, i) {
      var R = RINGS[f[0]] * u, L = 138 * u * f[3], B = L * .135, seg = L / (N - 1), dir = f[1], glide = .55 * Math.sin(t * .62 + f[0] * 2), beat = t * 5.4 + 1.6 * Math.sin(t * .62 + f[0] * 2) + i * 2, v = f[2] + dir * (t + glide) * (62 + 6 * f[0]) / RINGS[f[0]], X = [], Y = [], nx = [], ny = [], j; // swims, glides, swims
      for (j = 0; j < N; j++) { var a = v - dir * j * seg / R; X.push(Math.cos(a)); Y.push(Math.sin(a)); nx.push(X[j]); ny.push(Y[j]); var w = R + Math.sin(beat - j * .75) * B * (.12 + 1.15 * Math.pow(j / N, 2)); X[j] = cx + X[j] * w; Y[j] = cy + Y[j] * w; }
      var flesh = function (a, b, g, col, dx, dy) { var P = []; for (var j = a; j <= b; j++) P.push([X[j] + nx[j] * GIRTH[j] * B * g + dx, Y[j] + ny[j] * GIRTH[j] * B * g + dy]); for (j = b; j >= a; j--) P.push([X[j] - nx[j] * GIRTH[j] * B * g + dx, Y[j] - ny[j] * GIRTH[j] * B * g + dy]); blob(P, col); };
      var e = N - 1, dr = 11 * u, ta = Math.atan2(Y[e] - Y[e - 1], X[e] - X[e - 1]) + Math.sin(beat - N * .75) * .4, ba = Math.atan2(Y[3] - Y[2], X[3] - X[2]), row = .95 + .3 * Math.sin(t * 2.4 + i), side = function (j, o) { return [X[j] + nx[j] * B * o, Y[j] + ny[j] * B * o]; }, s1 = side(2, .8), s2 = side(2, -.8), s3 = side(5, .5), s4 = side(5, -.5), turn = Math.sin(ba) * nx[2] - 0, sg = (Math.cos(ba) * ny[2] - turn) > 0 ? 1 : -1;
      flesh(0, e, 1.08, k.shade, dr, dr * 1.5); leaf(X[e - 1] + dr, Y[e - 1] + dr * 1.5, ta, L * .3, B * .5, k.shade);
      leaf(X[e - 1], Y[e - 1], ta + .3, L * .34, B * .44, k.fin); leaf(X[e - 1], Y[e - 1], ta - .3, L * .34, B * .44, k.fin);
      leaf(s1[0], s1[1], ba + sg * row, L * .23, B * .4, k.fin); leaf(s2[0], s2[1], ba - sg * row, L * .23, B * .4, k.fin); leaf(s3[0], s3[1], ba + sg * .7, L * .13, B * .24, k.fin); leaf(s4[0], s4[1], ba - sg * .7, L * .13, B * .24, k.fin);
      flesh(0, e, 1, f[4] === 1 ? k.gold : k.white, 0, 0);
      var coat = f[4] === 2 ? k.ink : k.red;
      if (f[4] === 1) flesh(2, 6, .28, k.white, 0, 0); else { flesh(1, 2, .66, coat, 0, 0); flesh(3, 5, .72, coat, nx[4] * B * .24, ny[4] * B * .24); flesh(6, 7, .8, coat, 0, 0); if (f[4] === 2) { c.fillStyle = k.red; c.beginPath(); c.arc(X[1], Y[1], B * .34, 0, 7); c.fill(); } }
      c.beginPath(); for (j = 2; j < 7; j++) c[j > 2 ? 'lineTo' : 'moveTo'](X[j], Y[j]); c.strokeStyle = k.fin; c.lineWidth = B * .16; c.lineCap = 'round'; c.stroke(); // the back fin
      c.fillStyle = '#101A18'; [.4, -.4].forEach(function (o) { c.beginPath(); c.arc(X[0] * .5 + X[1] * .5 + nx[1] * B * o, Y[0] * .5 + Y[1] * .5 + ny[1] * B * o, B * .12, 0, 7); c.fill(); });
    });
    for (q = 0; q < 14; q++) { var h = function (n) { var v = Math.sin(q * 12.9898 + n * 78.233) * 43758.5; return v - Math.floor(v); }, g = 11 * u * Math.max(0, Math.sin(t * 1.4 + q * 2.4)), x = h(1) * W, y = H * (.1 + .86 * h(2)); if (g > .8) { c.beginPath(); c.moveTo(x, y - g * 1.7); [[g, 0], [0, g * 1.7], [-g, 0], [0, -g * 1.7]].forEach(function (o) { c.quadraticCurveTo(x, y, x + o[0], y + o[1]); }); c.fillStyle = 'rgba(255,255,255,.9)'; c.fill(); }
      var m = (h(3) + t * (.008 + .008 * h(4))) % 1; leaf(m * (W + 60) - 30, H * (.1 + .84 * h(6)) + Math.sin(m * 9 + q) * 14 * u, q * 1.3 + t * .3, (13 + 6 * h(5)) * u, 4 * u, k.petal); }
  };

  /* Dewdrop: water on glass. A drop gathers where it is, gets too heavy, lets go, stops and slides again, drinks the beads it meets and leaves a wet line that dries. */
  var glass = function (cv) {
    var c = cv.getContext('2d'), bead = document.createElement('canvas'), b = bead.getContext('2d'), R = Math.random, half = PW / 2, prev = 0; bead.width = bead.height = 96;
    b.fillStyle = 'rgba(0,18,43,.2)'; b.beginPath(); b.arc(52, 58, 34, 0, 7); b.fill(); var g = b.createRadialGradient(48, 70, 0, 48, 66, 62); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.5, 'rgba(255,255,255,.22)'); g.addColorStop(1, 'rgba(10,42,85,.45)'); b.fillStyle = g; b.strokeStyle = 'rgba(255,255,255,.6)'; b.lineWidth = 2.5; b.beginPath(); b.arc(48, 48, 35, 0, 7); b.fill(); b.stroke(); b.fillStyle = 'rgba(255,255,255,.96)'; b.beginPath(); b.ellipse(37, 34, 9, 6, -.5, 0, 7); b.fill();
    var free = function (x, y) { var q = Math.abs(x - W / 2); return q > half + 14 * S && (tall || q < W * .195 || y < H * .3 || y > H * .74 || q > W * .455); }; // never over the words
    var lane = function () { var q = tall ? half + (W / 2 - half) * R() : R() < .72 ? half + 26 * S + R() * (W * .185 - half - 26 * S) : W * (.462 + .03 * R()); return W / 2 + (R() < .5 ? -1 : 1) * q; };
    var fresh = function (o) { do { o.x = R() * W; o.y = R() * H; } while (!free(o.x, o.y)); o.full = (3 + R() * R() * 15) * S; o.r = 0; o.wait = R() * 5; return o; };
    var beads = Array.from({ length: tall ? 60 : 170 }, function () { var o = fresh({}); o.r = o.full; return o; }), crumbs = [];
    var hang = function (o, at) { o.x = lane(); o.y = H * (.06 + .5 * R()); o.full = (9 + 5 * R()) * S; o.r = 0; o.v = 0; o.gone = false; o.clock = at; o.line = []; o.next = 0; o.stop = 0; return o; };
    var runs = Array.from({ length: tall ? 4 : 9 }, function (_, i) { return hang({}, -i * .8); });
    var drop = function (x, y, r, sx, sy) { c.drawImage(bead, x - r * 1.37 * sx, y - r * 1.37 * sy, r * 2.74 * sx, r * 2.74 * sy); };
    var sheet = document.createElement('canvas'), z = sheet.getContext('2d'), dirty = true; sheet.width = W; sheet.height = H; sheet.style.cssText = cv.style.cssText; cv.parentNode.insertBefore(sheet, cv);
    var step = function (dt, t) {
      c.clearRect(0, 0, W, H);
      runs.forEach(function (o, i) {
        o.clock += dt; if (o.clock < 0) return;
        if (!o.gone) { o.r = o.full * (1 - Math.pow(1 - Math.min(1, o.clock / 2.2), 3)); if (o.clock > 2.5) o.gone = true; }
        else {
          if (t > o.stop) { o.aim = R() < .3 ? 14 * S : (110 + 330 * R()) * S; o.stop = t + .25 + R() * .7; } // stick, slip, stick
          o.v += (o.aim - o.v) * Math.min(1, dt * (o.aim > o.v ? 2.2 : 7)); o.y += o.v * dt; o.x += Math.sin(o.y * .021 / S + i * 2) * o.v * dt * .1;
          o.line.push([o.x, o.y, t]); if (o.y > o.next) { o.next = o.y + (16 + 34 * R()) * S; crumbs.push({ x: o.x + (R() - .5) * 3 * S, y: o.y - o.r * 1.5, r: (1.3 + 2.2 * R()) * S, t: t }); }
          beads.forEach(function (d) { if (d.r > 1 && Math.hypot(d.x - o.x, d.y - o.y) < d.r + o.r) { o.r = Math.min(17 * S, o.r + d.r * .09); fresh(d); dirty = true; o.v *= .8; } });
          if (o.y > H + 60) hang(o, -R() * 2.5);
        }
        while (o.line.length && t - o.line[0][2] > 2.6) o.line.shift();
        var n = o.line.length; if (n < 3) return; // one tapered shape, widest at the drop
        var wide = function (q) { return o.r * (.2 + .5 * (1 - (t - q[2]) / 2.6)); }, wet = c.createLinearGradient(0, o.line[0][1], 0, o.y); wet.addColorStop(0, 'rgba(255,255,255,0)'); wet.addColorStop(1, 'rgba(255,255,255,.3)');
        c.beginPath(); for (var j = 0; j < n; j += 3) { var q = o.line[j]; c[j ? 'lineTo' : 'moveTo'](q[0] - wide(q), q[1]); } c.lineTo(o.x, o.y); for (j = n - 1; j >= 0; j -= 3) { q = o.line[j]; c.lineTo(q[0] + wide(q), q[1]); } c.fillStyle = wet; c.fill();
      });
      beads.forEach(function (d) { if (d.r < d.full && (d.wait -= dt) <= 0) { d.r = Math.min(d.full, d.r + dt * 3.2 * S); if (d.r === d.full) dirty = true; else drop(d.x, d.y, d.r, 1, 1); } });
      if (dirty) { dirty = false; z.clearRect(0, 0, W, H); beads.forEach(function (d) { if (d.r === d.full) z.drawImage(bead, d.x - d.r * 1.37, d.y - d.r * 1.37, d.r * 2.74, d.r * 2.74); }); }
      crumbs = crumbs.filter(function (d) { var a = 1 - (t - d.t) / 5; if (a <= 0) return false; drop(d.x, d.y, d.r * Math.sqrt(a), 1, 1.1); return true; });
      runs.forEach(function (o) { if (o.clock < 0 || o.r < .5) return; var k = Math.min(1, o.v / (380 * S)), w = o.gone ? 0 : Math.max(0, o.clock - 1.9) * Math.sin(o.clock * 26) * .09; drop(o.x, o.y, o.r, 1 - .16 * k - w, 1.08 + .5 * k + w); });
    };
    for (var i = 0; i < 100; i++) step(.05, prev += .05); // the glass has been wet for a while when you arrive
    return function (dt) { step(dt, prev += dt); };
  };
  // both keep moving from the first frame, also while their world is still opening
  var stir = function (d, w) {
    if (d.stir || (w !== 'koi' && w !== 'dewdrop')) return; d.stir = true; var cv = d.querySelector('canvas');
    gsap.ticker.add(function f(t, ms) { if (!d.isConnected) return gsap.ticker.remove(f); if (!document.hidden) w === 'koi' ? pond(cv, t) : d.glass(Math.min(ms, 50) / 1000); });
  };

  var build = function (w) {
    var d = document.createElement('div'); d.className = 'scene'; d.dataset.w = w;
    var put = function (h) { var i = document.createElement('i'); i.innerHTML = h; d.appendChild(i); return i; };
    var pic = function (f, x, y, wd, ht, cls) { return '<img class="' + (cls || '') + '" src="img/out/' + look + '/' + f + '.webp" alt="" style="' + px({ left: x, top: y, width: wd, height: ht }) + '">'; };
    var phone = function () { put('<div class="ph" style="' + px({ left: -PW / 2, top: PY, width: PW, height: PH }) + '"><img src="img/' + w + '-' + mode(w) + '.webp" alt=""></div>'); };
    var u, y;
    if (w === 'pulse') {
      var L = PW * 3.6, ring = { left: -PW / 2, top: PY, width: PW, height: PH };
      put('<b class="cool" style="' + px({ left: -L * .24, top: PY + PH * .42 - L / 2, width: L, height: L }) + '"></b><b class="warm" style="' + px({ left: -L * .76, top: PY + PH * .34 - L / 2, width: L, height: L }) + '"></b>');
      put('<canvas width="' + W + '" height="' + Math.round(330 * S) + '" style="' + px({ left: -W / 2, top: tall ? PY + PH / 2 - 165 * S : H - 330 * S }) + '"></canvas>'); silk(d.querySelector('canvas'), { low: .75, mid: .6, high: .3, kick: 0, phase: 0 });
      put('<b class="ring echo" style="' + px(ring) + '"></b><b class="ring" style="' + px(ring) + '"></b>'); phone();
    }
    if (w === 'koi') { u = tall ? W / 386 * 1.1 : 2 * S; y = (tall ? PY + PW * .8 : H * .535) - 192 * u; put('<canvas class="swim" width="' + W + '" height="' + H + '" style="' + px({ left: -W / 2, top: 0 }) + '"></canvas>'); pond(d.querySelector('canvas'), 3); put(pic('koi-pads', -283 * u, y, 566 * u, 384 * u, 'pads')); phone(); }
    if (w === 'newspaper') {
      var date = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), half = function (t) { return '<span>' + t.split(' ').join('</span> <span>') + '</span>'; };
      d.insertAdjacentHTML('beforeend', '<div class="under"></div><div class="paper"><div class="mast">The Needledrop</div><div class="strip"><span>' + date + '</span><span>2:30 \u00b7 Price: one listen</span></div><p class="story">' + half(STORY) + '</p><div class="notes"><p><b>The weather</b>Low bass over the hills, clearing by the chorus.</p><p><b>Small notices</b>WANTED: quiet neighbours who like it loud.</p></div></div>'); phone();
    }
    if (w === 'dewdrop') {
      put('<b class="blur" style="' + px({ left: -W / 2, top: 0, width: W, height: H }) + '"></b><canvas width="' + W + '" height="' + H + '" style="' + px({ left: -W / 2, top: 0 }) + '"></canvas>'); d.glass = glass(d.querySelector('canvas'));
      put([[-300, 90, 128], [-262, 560, 150], [150, 120, 104], [214, 520, 132], [-200, 330, 74], [150, 350, 58], [-420, 640, 88], [400, 60, 92], [380, 640, 104]].filter(function (l) { return !tall || l[1] * S > PY - 10 && l[1] * S + l[2] < PY + PH; }).map(function (l) { return '<b class="lens" style="' + px({ left: l[0] * (tall ? .5 : 1) * S, top: l[1] * S, width: l[2] * S, height: l[2] * 1.06 * S }) + '"><u></u></b>'; }).join(''));
      phone();
    }
    if (w === 'line') {
      u = tall ? 1.25 * S : 1.72 * S; y = PY - 84 * u;
      put('<svg style="' + px({ left: -170 * u - 700 * u, top: y - 20 * u, width: 1740 * u, height: 400 * u }) + '" viewBox="-700 -20 1740 400"><path class="pen" pathLength="1" d="' + PEN + '"/><path class="tick l" d="' + TICKS[0] + '"/><path class="tick r" d="' + TICKS[1] + '"/><path class="nib" d="M0 0L-4.5 -14L-3.5 -24H3.5L4.5 -14ZM0 -3V-13"/></svg>'); phone();
    }
    if (w === 'seashore') {
      u = Math.max(W, H) / 1888; put(pic('sand', -W * .51, 0, W * 1.02, Math.max(H, 1100 * u))); y = (tall ? 200 : 236) * S; u = Math.max(u, (y + 56 * S) / 330); y -= 330 * u; // the sea reaches past the top edge, also when a wave runs up
      put(pic('sea', -970 * u, y + 50 * S, 1940 * u, 480 * u, 'wet') + pic('sea', -970 * u, y, 1940 * u, 480 * u, 'water')); // wet: how far the last wave came, dark sand that dries
      put(SHELLS.map(function (s) { return pic('shell' + s[3], s[0] * (tall ? .6 : 1) * S, s[1] * S, s[2] * (tall ? .6 : 1) * S, 0, 'shell').replace('height:0px', 'height:auto'); }).join('')); phone();
    }
    return d;
  };
  /* each world arrives in its own way… */
  var enter = function (d, w) {
    var t = gsap.timeline(), q = function (c) { return all('.' + c, d); }; stir(d, w);
    if (w === 'pulse') t.from(all('canvas', d), { scaleY: 0, duration: 1.1, ease: 'elastic.out(1,.55)' }, .2);
    if (w === 'koi') t.from(q('swim'), { scale: .55, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0).from(q('pads'), { scale: 1.25, opacity: 0, duration: 1.1, ease: 'power3.out' }, .1);
    if (w === 'newspaper') t.from(q('paper'), { rotation: -540, scale: .1, duration: 1, ease: 'power3.out' }, .1).from(q('under'), { rotation: 0, scale: .1, duration: .7, ease: 'power3.out' }, .5).from(q('ph'), { scale: 1.25, opacity: 0, duration: .45, ease: 'back.out(1.6)' }, .95);
    if (w === 'dewdrop') t.from(q('lens'), { scale: 0, duration: .8, ease: 'elastic.out(1,.6)', stagger: .06 }, .3);
    if (w === 'line') { var p = d.querySelector('.pen'), nib = d.querySelector('.nib'), len = p.getTotalLength(), o = { v: 0 }; t.to(o, { v: 1, duration: 2.6, ease: 'power2.inOut', onUpdate: function () { var a = p.getPointAtLength(o.v * len); p.style.strokeDashoffset = 1 - o.v; nib.setAttribute('transform', 'translate(' + a.x + ' ' + a.y + ') rotate(28)'); } }, .15).from(q('tick'), { opacity: 0, duration: .3 }, 2.1); }
    if (w === 'seashore') t.from(q('water'), { y: -260 * S, duration: 1.2, ease: 'power3.out' }, 0).from(q('shell'), { y: function (i) { return -SHELLS[i][1] * S; }, rotation: function (i) { return i % 2 ? 210 : -170; }, opacity: 0, duration: 1.5, ease: 'power2.out', stagger: .12 }, .3);
    return t;
  };
  /* …then keeps moving */
  var live = function (d, w) {
    stir(d, w);
    var q = function (c) { return all('.' + c, d); }, o = { repeat: -1, yoyo: true, ease: 'sine.inOut' }, go = function (e, v, s) { return gsap.to(e, Object.assign({ duration: s }, o, v)); };
    if (w === 'pulse') { // a steady 104 beats a minute stands in for a song
      var cv = d.querySelector('canvas'), ring = q('ring'), ph = q('ph')[0], warm = q('warm')[0], t0 = gsap.ticker.time;
      gsap.ticker.add(function f(t) {
        if (!d.isConnected) return gsap.ticker.remove(f);
        if (document.hidden) return;
        var b = (t - t0) * 104 / 60, k = Math.exp(-3.2 * (b % 1)) * (Math.floor(b) % 4 ? .7 : 1);
        silk(cv, { low: .75 + .35 * k, mid: .6 + .25 * Math.sin(b * .8), high: .3 + .2 * Math.sin(b * 1.7), kick: k, phase: t - t0 });
        ph.style.transform = 'scale(' + (1 + .022 * k) + ')'; warm.style.opacity = .55 + .45 * k;
        ring[1].style.opacity = k; ring[1].style.transform = 'scale(' + (1.02 + .1 * (1 - k)) + ')'; ring[0].style.opacity = k * k * .8; ring[0].style.transform = 'scale(' + (1.04 + .2 * (1 - k)) + ')';
      });
    }
    if (w === 'koi') { go(q('pads'), { rotation: 3 }, 6); }
    if (w === 'newspaper') gsap.to(all('.story span', d), { opacity: 1, duration: .25, stagger: .16 });
    if (w === 'dewdrop') { q('lens').forEach(function (l, i) { go(l, { scaleX: 1.035, scaleY: .97 }, 1.5 + i % 3 * .3); }); }
    if (w === 'line') { go(q('l'), { x: -6 }, .62); go(q('r'), { x: 6 }, .62); go(q('tick'), { opacity: .35 }, .62); }
    if (w === 'seashore') { go(q('water'), { y: 46 * S }, 3.3); go(q('wet'), { opacity: .34 }, 3.3); }
  };
  var drop = function (d) { d.t && d.t.kill(); gsap.killTweensOf(all('*', d)); gsap.killTweensOf(d); d.remove(); };
  var ready = function (d, w) { return Promise.race([Promise.all(all('img', d).map(function (m) { return m.decode().catch(function () {}); }).concat(document.fonts.load('60px ' + FACE[w]))), new Promise(function (r) { setTimeout(r, 2500); })]); };

  var now = -1, token = 0;
// worlds open out of the phone, as they do in the app: a round window grows while the scene inside is scaled back by as much (both cheap; an animated clip-path repaints everything)
  var hole = function (o, from, to, time, ease, end) {
    var d = o.firstChild, x = W / 2, y = PY + PW * 1.06, R = Math.hypot(x, Math.max(y, H - y)) * 1.02, k = { v: from };
    o.style.cssText = px({ left: x - R, top: y - R, width: 2 * R, height: 2 * R }) + ';border-radius:50%;overflow:hidden;will-change:transform';
    d.style.cssText = px({ left: R - x, top: R - y, width: W, height: H }) + ';right:auto;bottom:auto;will-change:transform;transform-origin:' + x + 'px ' + y + 'px';
    var set = function () { var v = Math.max(k.v, .02); o.style.transform = 'scale(' + v + ')'; d.style.transform = 'scale(' + 1 / v + ')'; o.style.visibility = k.v < .021 ? 'hidden' : ''; };
    set(); gsap.killTweensOf(o); o.t && o.t.kill(); o.t = gsap.to(k, { v: to, duration: time, ease: ease, onUpdate: set, onComplete: end });
  };
  var go = function (i, quick) {
    if (i === now) return;
    var first = now < 0, me = ++token, old = all('.port', scenes), w = ORDER[i];
    now = i;
    var bits = function () { return all('.is-on .tell > *, .is-on figure', out); }, swap = function () { items.forEach(function (l, k) { l.classList.toggle('is-on', k === i); }); };
    if (i < 0 || still) swap(); else gsap.to(bits(), { opacity: 0, duration: .18, overwrite: true }); // the next world's words wait for its scene
    all('button', jump).forEach(function (b, k) { k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    if (i < 0) { // back up into the hero: the world goes into the phone again
      root.classList.remove('wall-off'); out.classList.remove('open'); delete out.dataset.w;
      old.forEach(function (o) { hole(o, 1, 0, .5, 'power2.in', function () { drop(o); }); });
      return;
    }
    var d = build(w), o = document.createElement('div'); o.className = 'port'; o.appendChild(d);
    ready(d, w).then(function () {
      if (me !== token) return;
      gsap.killTweensOf(bits()); gsap.set(bits(), { clearProps: 'all' }); swap(); out.classList.add('open'); out.dataset.w = w; scenes.appendChild(o);
      if (still || quick) { old.forEach(drop); root.classList.add('wall-off'); if (!still) live(d, w); else d.classList.add('done'); return; }
      hole(o, 0, 1, .9, 'power2.inOut', function () { o.removeAttribute('style'); d.removeAttribute('style'); old.forEach(drop); root.classList.add('wall-off'); });
      if (first && hero && w !== 'newspaper') { var b = hero.getBoundingClientRect(); gsap.from($('.ph', d), { scale: b.width / PW, y: b.top + b.height / 2 - PY - PW * 1.065, duration: 1, ease: 'power3.inOut' }); }
      enter(d, w).then(function () { if (d.isConnected) live(d, w); });
      gsap.fromTo(bits(), { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power3.out', stagger: .08, delay: .65, clearProps: 'all' });
    });
  };
  var paint = function () { all('[data-src]', out).forEach(function (m) { m.src = m.dataset.src.replace('*', /newspaper/.test(m.dataset.src) ? 'light' : look); }); };
  addEventListener('look', function (e) { look = e.detail; paint(); if (now >= 0) { var i = now; now = -2; go(i, true); } });
  measure(); paint();
  // the next worlds' pictures are fetched and decoded while the wall still turns, so no scene waits for them
  var KEEP = [], early = function () { ORDER.forEach(function (w) { all('img', build(w)).forEach(function (m) { KEEP.push(m); m.decode().catch(function () {}); }); document.fonts.load('60px ' + FACE[w]); }); };
  window.INTRO && INTRO.then ? INTRO.then(function () { setTimeout(early, 600); }) : setTimeout(early, 6000);
  var wide = innerWidth; addEventListener('resize', function () { if (innerWidth === wide && tall) return; wide = innerWidth; measure(); if (now >= 0) { var i = now; now = -2; go(i, true); } });
  if (still) { go(0); jump.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) go(ORDER.indexOf(b.dataset.w)); }); return; }

  gsap.registerPlugin(ScrollTrigger);
  var st = ScrollTrigger.create({ trigger: out, start: 'top top', end: 'bottom bottom', onUpdate: pick, onRefresh: pick, onLeaveBack: function () { go(-1); } });
  function pick(s) { if (scrollY < s.start + 8) go(-1); else go(Math.min(ORDER.length - 1, Math.floor(s.progress * ORDER.length))); }
  jump.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) scrollTo({ top: st.start + (st.end - st.start) * (ORDER.indexOf(b.dataset.w) + .4) / ORDER.length, behavior: 'smooth' }); });
})();
