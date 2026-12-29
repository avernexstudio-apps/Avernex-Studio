/* Hands on: a turntable that behaves like one, with sound. Then the ten Homes: 24 covers that rearrange themselves. */
(function () {
  var root = document.documentElement, $ = function (s) { return document.querySelector(s); }, all = function (s, e) { return [].slice.call((e || document).querySelectorAll(s)); };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, gsap = window.gsap, clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var paint = function (l) { all('[data-look]:not(html)').forEach(function (m) { m.src = m.dataset.look.replace('*', l); }); };
  addEventListener('look', function (e) { paint(e.detail); }); paint(root.dataset.look || 'dark');

  /* ---- sound: three small tunes written here, played by a head that can go any speed, backwards too ---- */
  var TUNES = [
    { bpm: 84, chords: [[53, 57, 60, 64], [52, 55, 59, 62], [57, 60, 64, 67], [55, 59, 60, 64]], lead: [76, 0, 72, 74, 0, 72, 69, 0, 67, 0, 69, 72, 0, 0, 74, 0], wave: 'sine' },
    { bpm: 104, chords: [[48, 55, 60, 64], [45, 52, 57, 60], [53, 57, 60, 65], [55, 59, 62, 67]], lead: [72, 76, 79, 76, 81, 79, 76, 0, 74, 76, 79, 0, 76, 74, 72, 0], wave: 'triangle' },
    { bpm: 70, chords: [[50, 57, 60, 65], [46, 53, 58, 62], [43, 50, 58, 62], [45, 52, 57, 61]], lead: [77, 0, 0, 76, 74, 0, 0, 0, 72, 0, 70, 0, 69, 0, 0, 0], wave: 'sine' }];
  var ac, head, tune = 0, cooked = [];
  var cook = function (t) {
    var beat = 60 / t.bpm, len = beat * 16, rate = 32000, o = new OfflineAudioContext(1, Math.round(len * rate), rate), out = o.createDynamicsCompressor(), noise = o.createBuffer(1, rate / 4, rate), nd = noise.getChannelData(0); out.connect(o.destination);
    for (var i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    var note = function (m, at, dur, vol, wave, cut) { var s = o.createOscillator(), g = o.createGain(), f = o.createBiquadFilter(); s.type = wave; s.frequency.value = 440 * Math.pow(2, (m - 69) / 12); f.frequency.value = cut; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .012); g.gain.exponentialRampToValueAtTime(.001, at + dur); s.connect(f); f.connect(g); g.connect(out); s.start(at); s.stop(at + dur); };
    var hit = function (at, dur, vol, type, freq) { var s = o.createBufferSource(), g = o.createGain(), f = o.createBiquadFilter(); s.buffer = noise; f.type = type; f.frequency.value = freq; g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(.001, at + dur); s.connect(f); f.connect(g); g.connect(out); s.start(at, 0, Math.min(dur, .24)); };
    var kick = function (at) { var s = o.createOscillator(), g = o.createGain(); s.frequency.setValueAtTime(120, at); s.frequency.exponentialRampToValueAtTime(44, at + .13); g.gain.setValueAtTime(.55, at); g.gain.exponentialRampToValueAtTime(.001, at + .3); s.connect(g); g.connect(out); s.start(at); s.stop(at + .32); };
    for (var b = 0; b < 16; b++) {
      var at = b * beat, ch = t.chords[b >> 2];
      if (b % 4 === 0 || b % 4 === 2) ch.forEach(function (m, k) { note(m, at + k * .012 + (b % 4 ? beat / 2 : 0), Math.min(beat * 2.1, len - at - beat / 2), .11, 'sine', 2400); note(m + 12, at + k * .012 + (b % 4 ? beat / 2 : 0), beat * .9, .03, 'triangle', 3000); });
      note(ch[0] - 12, at, beat * .9, .24, 'triangle', 420); if (t.four || b % 2 === 0) kick(at); if (b % 2) hit(at, .16, .13, 'bandpass', 1900); hit(at + beat / 2, .05, .07, 'highpass', 7000);
      if (t.lead[b]) { note(t.lead[b], at + beat / 2, beat * 1.4 > len - at - beat / 2 ? beat / 2 : beat * 1.4, .1, t.wave, 2600); }
    }
    for (i = 0; i < len * 7; i++) hit(Math.random() * (len - .02), .004, .05 * Math.random() + .001, 'highpass', 3000);   // the crackle
    return o.startRendering();
  };
  window.ndCook = cook; addEventListener('nd-quiet', function () { play(false); });   // the beat section plays its own tune, one at a time
  var HEAD = 'registerProcessor("head",class extends AudioWorkletProcessor{constructor(){super();this.p=0;this.r=0;this.t=0;this.port.onmessage=e=>{var d=e.data;if(d.b){this.b=d.b;this.k=d.k}if(d.p!=null)this.p=d.p;if(d.r!=null)this.t=d.r}}process(i,o){var b=this.b,c=o[0][0];if(!b)return true;for(var n=0;n<c.length;n++){this.r+=(this.t-this.r)*.004;this.p+=this.r*this.k;if(this.p<0)this.p+=b.length;if(this.p>=b.length)this.p-=b.length;var f=this.p|0,q=this.p-f,g=Math.min(1,Math.abs(this.r)*4);c[n]=(b[f]*(1-q)+b[(f+1)%b.length]*q)*g*.8}return true}})';
  var wake = function () {   // only ever from a press, so the page is silent until someone touches the deck
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    if (!window.AudioWorkletNode) return; ac = new AudioContext();
    ac.audioWorklet.addModule(URL.createObjectURL(new Blob([HEAD], { type: 'text/javascript' }))).then(function () { head = new AudioWorkletNode(ac, 'head', { outputChannelCount: [1] }); head.connect(ac.destination); load(); }).catch(function () { head = null; });
  };
  var load = function () { if (!head) return; var n = tune; (cooked[n] = cooked[n] || cook(TUNES[n])).then(function (b) { if (n === tune) head.port.postMessage({ b: b.getChannelData(0), k: b.sampleRate / ac.sampleRate, p: 0 }); }); };
  document.addEventListener('visibilitychange', function () { if (document.hidden && on) play(false); });

  /* ---- the deck ---- */
  var LEN = 150, REST = 3.9, IN = 28, OUT = 48.4, pos = 0, turn = 0, speed = 0, armAt = REST, on = false, hold = null, seen = false, sent = 0, shown = -1;
  var deck = $('.deck'), disc = $('.disc'), arm = $('.arm'), label = $('.label'), go = $('.go'), fader = $('.fader'), cap = $('.cap'), at = $('.at'), now = $('.now'), sleeves = all('.sleeves button');
  var clock = function (s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  var play = function (v) { if (v) dispatchEvent(new Event('nd-deck')); on = v; go.classList.toggle('on', v); go.setAttribute('aria-label', v ? 'Stop' : 'Start'); };
  var tick = function (dt) {
    if (!hold || hold.what !== disc) speed += ((on && armAt > IN - 3 ? 1 : 0) - speed) * (1 - Math.exp(-dt * (on ? 7 : 4)));   // a motor picks up, a platter runs out
    if (!hold) { turn += speed * 200 * dt; if (on || speed > .02) pos += speed * dt; if (pos >= LEN) { pos = 0; play(false); } }
    else if (hold.what === disc) { hold.v *= Math.exp(-dt * 14); speed = hold.v; }
    if (!hold || hold.what !== arm) armAt += ((on || speed > .15 || hold ? IN + (OUT - IN) * pos / LEN : REST) - armAt) * (1 - Math.exp(-dt * 6));
    if (head && Math.abs(speed - sent) > .001) { sent = speed; head.port.postMessage({ r: Math.abs(speed) < .01 ? 0 : clamp(speed, -5, 5) }); }
    draw();
  };
  var draw = function () {
    disc.style.transform = 'rotate(' + turn.toFixed(2) + 'deg)'; arm.style.transform = 'rotate(' + armAt.toFixed(3) + 'deg)'; cap.style.transform = 'translateY(' + (deck.clientHeight * (.431 + .414 * pos / LEN)).toFixed(1) + 'px)';
    var s = Math.round(pos); if (s === shown) return; shown = s; fader.value = s; at.textContent = clock(s) + ' of ' + clock(LEN); fader.setAttribute('aria-valuetext', at.textContent);
  };
  var from = function (e, x, y) { var b = deck.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height * y, e.clientX - b.left - b.width * x) * 180 / Math.PI; };
  var grab = function (el, down, move, up) {
    el.addEventListener('pointerdown', function (e) { if (e.button) return; e.preventDefault(); wake(); el.setPointerCapture(e.pointerId); hold = { what: el, t: e.timeStamp, v: 0 }; el.classList.add('held'); down(e); });
    el.addEventListener('pointermove', function (e) { if (hold && hold.what === el) move(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { el.addEventListener(n, function () { if (hold && hold.what === el) { hold = null; el.classList.remove('held'); up && up(); } }); });
  };
  grab(disc, function (e) { hold.a = from(e, .3966, .5); }, function (e) { var a = from(e, .3966, .5), d = (a - hold.a + 540) % 360 - 180, dt = Math.max(4, e.timeStamp - hold.t) / 1000; hold.a = a; hold.t = e.timeStamp; turn += d; pos = clamp(pos + d / 360 * LEN / 12, 0, LEN - 1); hold.v = hold.v * .5 + d / dt / 200 * .5; });   // the app's rule: one turn is a twelfth of the song
  grab(arm, function (e) { hold.a = from(e, .7966, .2425) - armAt; }, function (e) { armAt = clamp(from(e, .7966, .2425) - hold.a, 0, OUT); if (armAt > IN) pos = (armAt - IN) / (OUT - IN) * LEN; }, function () { if (armAt > IN - 6) { pos = clamp((armAt - IN) / (OUT - IN), 0, .99) * LEN; play(true); } else { pos = 0; play(false); } });
  go.addEventListener('click', function () { wake(); play(!on); });
  fader.addEventListener('input', function () { pos = +fader.value; shown = -1; draw(); });
  sleeves.forEach(function (b, i) { b.addEventListener('click', function () {
    wake(); if (i === tune) { play(true); return; } tune = i; load(); pos = 0;
    sleeves.forEach(function (s, k) { s.setAttribute('aria-pressed', k === i); }); var n = b.getAttribute('aria-label').slice(5).split(' by '); now.children[0].textContent = n[0]; now.children[1].textContent = n[1];
    var src = b.firstChild.src, set = function () { label.src = src; };
    if (gsap && !still) gsap.timeline({ onComplete: function () { play(true); } }).to(label, { scale: 1.5, opacity: 0, duration: .22, ease: 'power2.in', onComplete: set }).fromTo(label, { scale: 1.7, opacity: 0 }, { scale: 1, opacity: 1, duration: .45, ease: 'bounce.out', delay: .05 }); else { set(); play(true); }
  }); });
  new IntersectionObserver(function (e) { seen = e[0].intersectionRatio > .12; if (!seen) { play(false); speed = 0; if (head) { sent = 0; head.port.postMessage({ r: 0 }); } } }, { threshold: [0, .12, .2] }).observe(deck);
  var last = 0; (function loop(t) { if (seen) tick(clamp((t - last) / 1000, 0, .05)); last = t; requestAnimationFrame(loop); })(0); draw();

  if (gsap && window.ScrollTrigger && !still) gsap.timeline({ scrollTrigger: { trigger: '.hands', start: 'top 55%', once: true } })
    .from('.hands h2, .talk > p:not(.now):not(.fine)', { y: 50, opacity: 0, duration: .7, ease: 'power3.out', stagger: .1 })
    .from('.deck', { x: 260, rotation: 5, opacity: 0, duration: 1, ease: 'power3.out' }, 0)
    .from('.sleeves button', { y: -240, rotation: function (i) { return [-30, 18, 26][i]; }, opacity: 0, duration: .7, ease: 'back.out(1.2)', stagger: .11 }, .35)
    .from('.now, .fine', { opacity: 0, duration: .5 }, .95);

  /* ---- ten Homes: 24 covers and the scroll. Each arrangement says where every cover stands (ten lists of places); the scroll slides between two lists. ---- */
  var homes = $('.homes'), stage = $('.floor'), say = $('.say'), tabs = all('.tabs button'), shots = all('.mobile img'), N = 24, covers = [], cur = -1, f = 0, up = 0, drawn = null, W, H;
  if (!gsap) return; homes.classList.add('live');
  var TITLE = 'Saffron Hum|Blue Hour|In full colour|Golden Neon|Koi Pond|Second Sunrise|Marble Fox|Long Way Round|Low Tide Radio|Small Rooms|Hollow Pines|Rooftops|Midnight Line|Static Bloom|Tape Garden|For next spring|Orange Moon|Field Notes|Velvet|Paper Boats|Northern Line|Orbit|Tin Roof|After the Rain'.split('|');
  var WHO = 'The Paper Lanterns|Hollow Pines|Mira Sol|Copper Lake|Saffron Hum|Night Bus Orchestra|The Slow Hours|Juno Vale|Ada Wren|Marble Fox|Tin Roof Choir|The Quiet Engine|Static Bloom|Paper Driftwood'.split('|');
  var CLOTH = ['#c23a22', '#2d6f97', '#0b5a5c', '#b9741a', '#1c7a70', '#2f5f96', '#16494b', '#cf8a2e', '#2a93a3', '#24386b', '#0d3038', '#1f4a3c', '#1b2a4d', '#d64a26', '#6b4a33', '#2f5a41', '#26262a', '#b3752a', '#a83b3b', '#24506b', '#b01c30', '#165064', '#6d2433', '#2f6f8f'];
  for (var i = 0; i < N; i++) {
    var n = (i * 7 + 3) % N, pic = 'img/cover/' + ('0' + n).slice(-2) + '.webp', m = document.createElement('div'); m.className = i ? 'cov small' : 'cov';
    m.innerHTML = '<img class="round" alt="" src="' + pic + '"><img class="flat" alt="" src="' + pic + '"><span class="spine" style="background-color:' + CLOTH[n] + '"><b>' + TITLE[n] + '</b><i>' + WHO[i % 14] + '</i></span>' + (i < 14 ? '<span class="who">' + WHO[i] + (i === 1 ? '<small>42 plays</small>' : '') + '</span>' : '');
    stage.appendChild(m); covers.push(m);
  }
  var gone = function (x, y, s) { return { x: x, y: y, s: s, o: 0, n: 1 }; }, box = function (x, y, w, h, cls, inner) { return '<div class="' + cls + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px">' + (inner || '') + '</div>'; }, PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5V19L19 12Z"/></svg>';
  // Every arrangement gives: at(i) = a cover's middle and size, counted from the stage's top left; back and front = what stands behind and before the covers.
  var MAKE = {
    classic: function () {
      var c = H * .84, p = 14, big = c - p * 2, L = c + 34, mw = (W - L - 36) / 3, q = Math.min((mw - 30) / 2, (H - 216) / 2), row = (W - L) / 11;
      return { at: function (i) { if (!i) return { x: c / 2, y: p + big / 2 * .9, s: big * .9 }; if (i < 13) { var k = i - 1, b = Math.floor(k / 4); return { x: L + b * (mw + 18) + mw / 2 + (k % 2 ? 1 : -1) * (q / 2 + 3), y: 46 + q / 2 + (k % 4 > 1 ? q + 6 : 0), s: q }; } return { x: L + (i - 13 + .5) * row, y: H - row / 2 + 4, s: row - 10 }; },
        back: box(0, 0, c, H, 'card') + [0, 1, 2].map(function (b) { return box(L + b * (mw + 18), 36, mw, q * 2 + 78, 'card'); }).join(''),
        front: box(p + 10, H - 76, c - 110, 70, 'line2', '<b>Golden Neon</b><span>The Paper Lanterns</span>') + box(c - 78, H - 72, 60, 60, 'play', PLAY) + box(L, -6, 400, 34, 'head', 'Made for today') + ['Tuesday mix|New every day', 'Late nights|For this hour', 'New songs|Added this week'].map(function (t, b) { t = t.split('|'); return box(L + b * (mw + 18) + 16, 46 + q * 2 + 14, mw - 30, 50, 'line2 less', '<b>' + t[0] + '</b><span>' + t[1] + '</span>'); }).join('') };
    },
    crate: function () {
      var s = H * .64, bw = s * 1.2, mid = [W * .17, W * .5, W * .83], bh = H * .27, by = H - bh;
      return { at: function (i) { var b = i % 3, k = Math.floor(i / 3), f = b === 1 && !k; return { x: mid[b], y: H * .57 - k * H * .05 + (f ? H * .07 : 0), s: s, z: -k * 40, rx: f ? -40 : 5, n: 100 - k }; },
        back: mid.map(function (x) { return box(x - bw / 2, H * .36, bw, H * .6, 'posts', '<i></i><i></i>'); }).join(''),
        front: mid.map(function (x, b) { return box(x - bw / 2, by, bw, bh, 'box', '<i></i><i></i><u></u><u></u><b>' + ['Newest', 'Favourites', 'Soundtracks'][b] + '</b>'); }).join('') };
    },
    wall: function () { var s = Math.min(H / 3, W / 8), l = (W - s * 8) / 2, t = (H - s * 3) / 2; return { at: function (i) { var on = i === 10; return { x: l + (i % 8 + .5) * s, y: t + (Math.floor(i / 8) + .5) * s, s: on ? s * 1.2 : s - 6, n: on ? 80 : 10 }; }, front: box(l + 2.5 * s - s * .6, t + 1.5 * s - s * .6, s * 1.2, s * 1.2, 'ringed', '<i></i><i></i><i></i><i></i>') }; },
    onehand: function () {
      var g = 14, tw = (W - g * 2) / 3, th = H * .205, ty = H - th * 2 - g, big = ty - 22, T = ['Mixtapes', 'Yesterday', 'New songs', 'Favourites', 'Tuesday mix', 'Shuffle all'];
      return { at: function (i) { if (!i) return { x: W / 2, y: big / 2, s: big, n: 60 }; if (i > 18) return gone(W / 2, H * .7, 60); var b = Math.floor((i - 1) / 3), k = (i - 1) % 3; return { x: b % 3 * (tw + g) + tw - th * (.62 + (2 - k) * .5), y: ty + Math.floor(b / 3) * (th + g) + th * (.5 + (k - 1) * (k - 1) * .05), s: th * .8, rz: (k - 1) * 11, n: 20 + k }; },
        back: T.map(function (t, b) { return box(b % 3 * (tw + g), ty + Math.floor(b / 3) * (th + g), tw, th, 'card tile' + (b === 5 ? ' hot' : ''), '<b>' + t + '</b>'); }).join(''), front: box(W / 2 + big / 2 + 28, big / 2 - 40, 340, 80, 'line2 large', '<b>Golden Neon</b><span>The Paper Lanterns</span>') + box(W / 2 - big / 2 - 110, big / 2 - 36, 72, 72, 'play', PLAY) };
    },
    bigcover: function () { var s = H * .85; return { at: function (i) { var d = i % 2 ? (i + 1) / 2 : -i / 2, a = Math.abs(d); return a > 3 ? gone(W / 2 + d * W * .1, s / 2, s * .5) : { x: W / 2 + d * W * .088 + Math.sign(d) * s * .4, y: s / 2, s: d ? s * .8 : s, ry: -Math.sign(d) * 46, z: -a * 60, n: 60 - a }; }, front: box(W / 2 + s / 2 - 62, s - 62, 88, 88, 'play square', PLAY) + box(W / 2 - s / 2, s + 12, s - 40, 64, 'line2 large', '<b>Golden Neon</b><span>The Paper Lanterns</span>') }; },
    timeline: function () {
      var C = [1, 3, 2, 4, 3, 5, 2, 4], M = 'January February March April May June July August'.split(' '), g = W / 8, base = H - 74, s = Math.min(base / 5, g * .7);
      return { at: function (i) { var c = 0, k = i; while (k >= C[c]) k -= C[c++]; return { x: (c + .5) * g, y: base - s * (k + .5) - 4, s: s - 7 }; }, back: box(g / 2, base + 15, W - g, 3, 'rail'), front: M.map(function (t, c) { return box(c * g, base + 6, g, 68, 'month', '<i></i><b>' + t + '</b><span>' + C[c] + (C[c] > 1 ? ' songs' : ' song') + '</span>'); }).join('') };
    },
    shelf: function () { // two boards; books stand with their backs to you, six records show their face
      var rh = H / 2, board = 20, tall_ = Math.min(rh - board - 14, W / 6.3), x = [0, 0], face = { 0: 1, 5: 1, 11: 1, 12: 1, 17: 1, 23: 1 }, P = [], thick = function (i) { return (.31 + .025 * (i * 5 % 4)) * tall_; };
      for (var i = 0; i < N; i++) { var r = i < 12 ? 0 : 1, s = face[i] ? tall_ * .9 : tall_ * (.84 + .16 * ((i * 7 % 5) / 4)), w = face[i] ? s : thick(i); P.push({ r: r, s: s, w: w, x: x[r] + w / 2, f: face[i] }); x[r] += w + (face[i] || face[i + 1] ? 14 : 3); }
      return { at: function (i) { var p = P[i], gap = (W - x[p.r] + 14) / 2, y = p.r * rh + rh - board - p.s / 2; return p.f ? { x: gap + p.x, y: y, s: p.s, n: 40 } : { x: gap + p.x, y: y, s: p.s, ry: 90, z: -p.s / 2, k: p.w / 150, n: 20 }; }, back: [0, 1].map(function (r) { return box(-20, r * rh + rh - board, W + 30, board, 'board'); }).join('') };
    },
    stations: function () { var R = W * .36, d = H * .3, s = H * .62; return { at: function (i) { var a = (i > 12 ? i - N : i) * .3, h = Math.abs(a) > 1.6; return h ? gone(W / 2 + Math.sign(a) * R, s / 2, s * .4) : { x: W / 2 + Math.sin(a) * R, y: s / 2 + 6 + (1 - Math.cos(a)) * H * .08, z: (Math.cos(a) - 1) * 260, s: s * (a ? .88 : 1), rz: Math.sin(a) * 9, n: Math.round(60 - Math.abs(a) * 10) }; }, back: box(0, H - d + 12, W, d - 12, 'dialbox', '<div class="scale"></div>'), front: box(W / 2 - 2, H - d + 12, 4, d * .5, 'pin2') + 'Rock|Late nights|Tuesday mix|Everything|Favourites|Not played yet|Jazz'.split('|').map(function (t, k) { return box(W / 7 * k, H - 42, W / 7, 30, 'st' + (k === 3 ? ' on' : ''), t); }).join('') }; },
    bubbles: function () {
      var P = [], q = 7, k, it, j, R = [.2, .325, .215, .2, .185, .19, .15, .15, .14, .16, .145, .15, .13, .135]; R.forEach(function (r, k) { q = (q * 48271) % 2147483647; P.push({ r: r * H, x: W / 2 + (k === 1 ? 0 : (k % 2 ? 1 : -1) * (.06 + k * .033) * W), y: H / 2 + (k === 1 ? 0 : (q % 100 - 50) / 100 * H * .8) }); });
      for (it = 0; it < 500; it++) for (k = 0; k < P.length; k++) { var a = P[k]; if (it < 300) { a.x += (W / 2 - a.x) * .003; a.y += (H / 2 - a.y) * .008; } for (j = 0; j < P.length; j++) if (j !== k) { var b = P[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1, o = a.r + b.r + 9 - d; if (o > 0) { a.x += dx / d * o * .5; a.y += dy / d * o * .5; } } a.y = clamp(a.y, a.r, H - a.r); a.x = clamp(a.x, a.r, W - a.r); }
      return { at: function (i) { return i < P.length ? { x: P[i].x, y: P[i].y, s: P[i].r * 2 } : gone(W / 2, H / 2, 40); } };
    },
    board: function () {
      var g = 14, u = Math.min((H + g) / 4, (W + g) / 11), l = (W + g - u * 11) / 2, C = [[0, 0, 3], [7, 0, 2], [9, 0, 2], [4, 2, 2], [9, 2, 2], [6, 2, 1], [6, 3, 1], [7, 2, 1], [7, 3, 1], [8, 2, 1], [8, 3, 1]], at = function (x, y, w, h, c, t) { return box(l + x * u, y * u, w * u - g, h * u - g, c, t); };
      return { at: function (i) { var c = C[i]; return c ? { x: l + (c[0] + c[2] / 2) * u - g / 2, y: (c[1] + c[2] / 2) * u - g / 2, s: c[2] * u - g } : gone(l + 8 * u, 2 * u, u * .5); },
        back: at(0, 3, 3, 1, 'card tile', '<b>Golden Neon</b><span>Newest on your phone</span>') + at(3, 0, 1, 2, 'card hot mid', PLAY) + at(3, 2, 1, 2, 'card tile low', '<b>36</b><span>songs, shuffled</span>') + at(4, 0, 3, 2, 'card tile chart', '<b>225</b><span>minutes<br>this week</span><div>' + [52, 88, 84, 8, 92, 90, 36].map(function (v, k) { return '<i style="height:' + v + '%"><em>' + 'MTWTFSS'[k] + '</em></i>'; }).join('') + '</div>') };
    }
  };
  var PLACES = [];
  var measure = function () {
    stage.style.cssText = ''; W = stage.clientWidth; H = stage.clientHeight; var fit = Math.min(1, W / 1120); if (fit < 1) { W /= fit; H /= fit; stage.style.cssText = 'right:auto;bottom:auto;width:' + W + 'px;height:' + H + 'px;transform-origin:0 0;transform:scale(' + fit + ')'; } // smaller windows get the same scene, smaller
    all('.set', stage).forEach(function (e) { e.remove(); });
    tabs.forEach(function (b, k) { var a = MAKE[b.dataset.l](); PLACES[k] = covers.map(function (c, i) { var p = a.at(i); return [p.x - W / 2, p.y - H / 2, p.z || 0, p.rx || 0, p.ry || 0, p.rz || 0, p.s / (i ? 340 : 480), p.o === 0 ? 0 : 1, p.n || 10]; }); if (b.dataset.l === 'shelf') covers.forEach(function (c, i) { c.style.setProperty('--k', (a.at(i).k || .4) / (i ? .7083 : 1)); });
      ['back', 'front'].forEach(function (f) { if (!a[f]) return; var e = document.createElement('div'); e.className = 'set ' + f; e.dataset.l = b.dataset.l; e.innerHTML = a[f]; stage.insertBefore(e, stage.firstChild); }); }); sets = all('.set', stage);
  };
  var ease = function (t) { return .5 - Math.cos(Math.PI * t) / 2; }, sets = [], tints = [];
  // soon: this piece is needed one stop from here, so it is painted now, unseen; otherwise the scroll stumbles the moment it shows
  var op = function (el, v, soon) { v = Math.max(soon ? .004 : 0, Math.round(clamp(v, 0, 1) * 200) / 200); if (el.o === v) return; if (!v !== !el.o || el.o == null) el.style.visibility = v ? '' : 'hidden'; el.style.opacity = el.o = v; }; // hidden = gives its graphics memory back
  tabs.forEach(function (b) { var e = document.createElement('div'); e.className = 'tint'; e.dataset.l = b.dataset.l; tints.push(e); stage.parentNode.insertBefore(e, stage.parentNode.querySelector('h2')); });
  // f: 0 = the first arrangement, 9 = the last. Everything you see is worked out from f, and f only from the scroll: nothing here runs by itself.
  var put = function (f, up) {
    var k = Math.min(8, Math.floor(f)), t = clamp((f - k - .1) / .8, 0, 1), A = PLACES[k], B = PLACES[k + 1], la = tabs[k].dataset.l, lb = tabs[k + 1].dataset.l, near = function (l) { var n = ORDER.indexOf(l); return Math.abs(n - k - .5) < 2; }, books = near('shelf'), balls = near('bubbles');
    covers.forEach(function (c, i) {
      var e = ease(clamp(t * 1.25 - (i * 5 % N) / N * .25, 0, 1)), a = A[i], b = B[i], v = function (n) { return a[n] + (b[n] - a[n]) * e; }, lift = Math.sin(e * Math.PI) * 130, r = up == null ? 0 : 1 - ease(clamp(up * 1.5 - (i * 5 % N) / N * .5, 0, 1)), part = function (l) { return la === l ? 1 - e : lb === l ? e : 0; }, m = c.children, ball = part('bubbles');
      c.style.transform = 'translate(-50%,-50%) translate3d(' + v(0).toFixed(2) + 'px,' + (v(1) + r * H * 1.2).toFixed(2) + 'px,' + (v(2) + lift).toFixed(2) + 'px) rotate(' + (v(5) + r * (i % 2 ? 50 : -50)).toFixed(3) + 'deg) rotateX(' + v(3).toFixed(3) + 'deg) rotateY(' + v(4).toFixed(3) + 'deg) scale(' + v(6).toFixed(5) + ')';
      op(c, v(7)); var z = Math.round(e < .5 ? a[8] : b[8]); if (c.z !== z) c.style.zIndex = c.z = z;
      op(m[0], ball ? 1 : 0, balls); op(m[1], (.62 - ball) * 4); op(m[2], part('shelf') * 4, books); if (m[3]) op(m[3], ball * 3 - 1.9, balls);
    });
    sets.forEach(function (e) { var o = e.dataset.l === la ? 1 - t / .3 : e.dataset.l === lb ? (t - .7) / .3 : 0; op(e, o, near(e.dataset.l)); var y = Math.round((1 - e.o) * 26); if (e.y !== y) e.style.transform = 'translateY(' + (e.y = y) + 'px)'; });
    tints.forEach(function (e, n) { op(e, n === k ? 1 : n === k + 1 ? t : 0); }); shots.forEach(function (e, n) { var y = n <= k ? 0 : n === k + 1 ? Math.round((1 - ease(clamp(t * 1.4 - .2, 0, 1))) * 1000) / 10 : 100; if (e.y !== y) e.style.transform = 'translateY(' + (e.y = y) + '%)'; op(e, n >= k - 1 && n <= k + 2 ? 1 : 0); });
    op(say, Math.abs(t - .5) * 5 - .4); name(k + (t > .5 ? 1 : 0));
  };
  var ORDER = tabs.map(function (b) { return b.dataset.l; });
  var name = function (n) {
    if (n === cur) return; cur = n; var b = tabs[n]; tabs.forEach(function (t, k) { t.setAttribute('aria-pressed', k === n); });
    sets.forEach(function (e) { e.classList.toggle('here', e.dataset.l === b.dataset.l); }); say.children[0].textContent = b.textContent; say.children[1].textContent = b.parentNode.lastChild.textContent; var row = b.closest('.tabs'); if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - row.clientWidth / 2 + b.offsetWidth / 2, behavior: still ? 'auto' : 'smooth' });
  };
  measure(); new IntersectionObserver(function (e, o) { if (!e[0].isIntersecting) return; o.disconnect(); all('.cov .flat').concat(shots).reduce(function (q, m) { m.loading = 'eager'; return q.then(function () { return m.decode(); }).catch(function () {}); }, Promise.resolve()); }, { rootMargin: '900px' }).observe(homes);   // every picture ready before it is asked for
  $('.tabs').addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], t = d && tabs[(tabs.indexOf(document.activeElement) + d + 10) % 10]; if (t) { e.preventDefault(); t.focus({ preventScroll: true }); t.click(); } });
  if (!window.ScrollTrigger || still) { put(0); tabs.forEach(function (b, n) { b.addEventListener('click', function () { put(f = n); }); }); up = null; addEventListener('resize', function () { var n = cur; measure(); cur = -1; put(n); }); return; }

  homes.classList.add('ride');
  var hall = $('.hall'), away = true, wide = innerWidth;
  tabs.forEach(function (b, n) { b.addEventListener('click', function () { scrollTo({ top: homes.getBoundingClientRect().top + scrollY + (homes.offsetHeight - hall.offsetHeight) * n / 9, behavior: 'smooth' }); }); });
  gsap.ticker.add(function (t, ms) { // where the page stands is where the covers stand; the small lag only rounds off the steps of a mouse wheel
    var r = homes.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) { away = true; return; }
    var k = away ? 1 : 1 - Math.exp(-Math.min(ms, 50) / 90), to = clamp(-r.top / (homes.offsetHeight - hall.offsetHeight), 0, 1) * 9, in_ = clamp(1.1 - r.top / innerHeight * 1.25, 0, 1); away = false;
    f += (to - f) * k; up += (in_ - up) * k; if (Math.abs(to - f) < .0004) f = to; if (Math.abs(in_ - up) < .001) up = in_;
    var key = f + '|' + up; if (key !== drawn) { drawn = key; put(f, up); }
  });
  addEventListener('resize', function () { if (innerWidth === wide && innerWidth < 900) return; wide = innerWidth; measure(); cur = -1; drawn = null; });
  put(0, 0);
})();
