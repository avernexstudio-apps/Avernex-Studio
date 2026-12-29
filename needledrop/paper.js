/* Mixtape (tap songs onto a timed side) and Yesterday's edition (pages that land as you scroll). */
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = function (s, r) { return (r || document).querySelector(s); }, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var mmss = function (s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };

  /* ---- Mixtape ---- */
  var mix = $('.mix'), SIDE = 1800, side = 'A', busy = false, sealed = false, on = { A: [0, 1, 3], B: [] };
  var SONGS = [[3, 'Golden Neon', 252, '#a9650f'], [8, 'Low Tide Radio', 218, '#1d7787'], [5, 'Second Sunrise', 305, '#2f5f96'], [0, 'Saffron Hum', 204, '#b8361f'], [12, 'Midnight Line', 281, '#1b2a4d'], [4, 'Koi Pond', 176, '#17695f'], [7, 'Long Way Round', 230, '#a3631a'], [13, 'Static Bloom', 267, '#c2401f'], [1, 'Blue Hour', 332, '#2d6f97'], [16, 'Orange Moon', 195, '#2c2c31'], [20, 'Northern Line', 243, '#a3192b'], [9, 'Small Rooms', 168, '#24386b'], [18, 'Velvet', 224, '#a23636'], [21, 'Orbit', 295, '#165064'], [6, 'Marble Fox', 189, '#16494b'], [14, 'Tape Garden', 276, '#6b4a33']];
  var pic = function (i) { return 'img/cover/' + ('0' + SONGS[i][0]).slice(-2) + '.webp'; }, sum = function (l) { return l.reduce(function (n, i) { return n + SONGS[i][2]; }, 0); }, where = function (i) { return on.A.indexOf(i) > -1 ? 'A' : on.B.indexOf(i) > -1 ? 'B' : ''; };
  var ribbon = $('.ribbon'), box = $('.picks'), now = $('.mixnow'), cass = $('.cass'), name = $('.tapename'), bFill = $('[data-do=fill]'), bTurn = $('[data-do=turn]'), bSeal = $('[data-do=seal]'), segs = {}, wound = 0;
  for (var m = 0; m < 30; m += 5) ribbon.insertAdjacentHTML('beforeend', '<span class="min" style="left:' + m / .3 + '%">' + (m || 'Start') + (m ? ' min' : '') + '</span>');
  ribbon.insertAdjacentHTML('beforeend', '<span class="left60"></span>'); var rest = $('.left60');
  box.innerHTML = SONGS.map(function (s, i) { return '<button type="button" class="pick" data-i="' + i + '" aria-pressed="false"><img src="' + pic(i) + '" width="480" height="480" alt="" loading="lazy"><i></i>' + mmss(s[2]) + '</button>'; }).join('');
  var picks = all('.pick', box), wrote = {};
  function draw(note) {
    var list = on[side], t = sum(list), at = 0;
    Object.keys(segs).forEach(function (k) { if (list.indexOf(+k) < 0) { segs[k].remove(); delete segs[k]; } });
    list.forEach(function (i) {
      var el = segs[i], s = SONGS[i];
      if (!el) { el = segs[i] = document.createElement('div'); el.className = 'seg in'; el.style.setProperty('--c', s[3]); el.innerHTML = '<img src="' + pic(i) + '" alt=""><b>' + s[1] + '</b>'; el.style.left = at / SIDE * 100 + '%'; ribbon.appendChild(el); el.offsetWidth; el.classList.remove('in'); }
      el.style.left = at / SIDE * 100 + '%'; el.style.width = s[2] / SIDE * 100 + '%'; at += s[2];
    });
    rest.textContent = SIDE - t > 100 ? mmss(SIDE - t) + ' left' : ''; rest.style.left = t / SIDE * 100 + '%';
    picks.forEach(function (b, i) { var w = where(i), s = SONGS[i]; b.setAttribute('aria-pressed', !!w); b.classList.toggle('long', !w && s[2] > SIDE - t); if (w) $('i', b).textContent = w + (on[w].indexOf(i) + 1); b.setAttribute('aria-label', s[1] + ', ' + mmss(s[2]) + (w ? ', on side ' + w + '. Take it off' : '. Add to side ' + side)); });
    all('.cols > div').forEach(function (d, k) {
      var q = 'AB'[k]; $('h3 span', d).textContent = mmss(sum(on[q])); $('ol', d).innerHTML = on[q].map(function (i) { return '<li' + (wrote[i] === q ? '' : ' class="wet"') + '>' + SONGS[i][1] + '</li>'; }).join('');
      on[q].forEach(function (i) { wrote[i] = q; });
    });
    SONGS.forEach(function (_, i) { if (!where(i)) delete wrote[i]; });
    var L = side === 'A' ? 'A' : 'B', R = L === 'A' ? 'B' : 'A'; $('.spool.lft').style.setProperty('--full', sum(on[L]) / SIDE * .62); $('.spool.rgt').style.setProperty('--full', sum(on[R]) / SIDE * .62);
    var turn = (sum(on.A) + sum(on.B)) / 3; if (turn !== wound) { wound = turn; all('.hub').forEach(function (h) { h.style.rotate = turn + 'deg'; }); }
    $('.side').textContent = side; var full = SIDE - t < 100;
    bFill.textContent = full ? 'Empty side ' + side : 'Fill it for me'; bTurn.textContent = 'Turn to side ' + (side === 'A' ? 'B' : 'A'); bSeal.textContent = sealed ? 'Open it' : 'Seal it for a year';
    bFill.disabled = sealed; mix.classList.toggle('sealed', sealed);
    now.textContent = note || (sealed ? 'Sealed. The songs stay hidden until that day.' : 'Side ' + side + ': ' + mmss(t) + ' of 30:00' + (full ? '. It ends where the tape does.' : ''));
  }
  function fly(b, i) {
    var to = segs[i]; if (still || !to || !b.animate) return; var a = $('img', b).getBoundingClientRect(), r = ribbon.getBoundingClientRect(), x = r.left + parseFloat(to.style.left) / 100 * r.width + 8, h = r.height - 14, im = new Image();
    im.src = pic(i); im.className = 'flyer'; im.width = im.height = a.width; document.body.appendChild(im);
    im.animate([{ transform: 'translate(' + a.left + 'px,' + a.top + 'px)' }, { transform: 'translate(' + (a.left + x) / 2 + 'px,' + (Math.min(a.top, r.top) - 60) + 'px) scale(.9) rotate(-8deg)', offset: .5 }, { transform: 'translate(' + x + 'px,' + (r.top + 7) + 'px) scale(' + h / a.width + ')' }], { duration: 480, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = function () { im.remove(); };
  }
  function add(i) { on[side].push(i); draw(); fly(picks[i], i); }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.pick'); if (!b || busy) return; var i = +b.dataset.i, w = where(i), left = SIDE - sum(on[side]);
    if (sealed) return draw('Open the tape first, then change its songs.');
    if (w) { on[w].splice(on[w].indexOf(i), 1); return draw(); }
    if (SONGS[i][2] > left) return draw(SONGS[i][1] + ' is ' + mmss(SONGS[i][2]) + '. Side ' + side + ' has ' + mmss(left) + ' left.');
    add(i);
  });
  /* the songs that together end closest to where the tape does */
  function best(pool, left) { var got = { 0: [] }; pool.forEach(function (i) { Object.keys(got).forEach(function (k) { var n = +k + SONGS[i][2]; if (n <= left && !got[n]) got[n] = got[k].concat(i); }); }); return got[Math.max.apply(null, Object.keys(got))]; }
  bFill.addEventListener('click', function () {
    if (busy || sealed) return; if (SIDE - sum(on[side]) < 100) { on[side] = []; return draw(); }
    var pool = SONGS.map(function (_, i) { return i; }).filter(function (i) { return !where(i); }).sort(function () { return Math.random() - .5; }), l = best(pool, SIDE - sum(on[side]));
    if (!l.length) return draw('No song is short enough for what is left. Take one off first.');
    busy = true; (function next() { if (!l.length) { busy = false; return; } add(l.shift()); setTimeout(next, still ? 0 : 170); })();
  });
  bTurn.addEventListener('click', function () {
    if (busy) return; var flip = function () { side = side === 'A' ? 'B' : 'A'; draw(); }; if (still || !cass.animate) return flip();
    busy = true; cass.animate([{ transform: 'perspective(1400px) rotateY(0)' }, { transform: 'perspective(1400px) translateY(-14px) rotateY(90deg)' }], { duration: 240, easing: 'ease-in' }).onfinish = function () { flip(); cass.animate([{ transform: 'perspective(1400px) translateY(-14px) rotateY(-90deg)' }, { transform: 'perspective(1400px) rotateY(0)' }], { duration: 340, easing: 'cubic-bezier(.2,.9,.3,1)' }).onfinish = function () { busy = false; }; };
  });
  bSeal.addEventListener('click', function () { if (busy) return; if (!sealed && !on.A.length && !on.B.length) return draw('Put a song on it first.'); var d = new Date(); d.setFullYear(d.getFullYear() + 1); $('.seal p').textContent = 'Not before ' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); sealed = !sealed; draw(); });
  name.addEventListener('input', function () { $('.spine60 b').textContent = name.value || 'No name yet'; });
  on.A.forEach(function (i) { wrote[i] = 'A'; }); draw();

  /* ---- Yesterday's edition: where every page lies is a pure function of the scroll ---- */
  var press = $('.press'), table = $('.table'), cap = $('.caption8'), sheets = all('.sheet'), open = null, last = -1, W, H, drawn;
  var PLACE = innerWidth < 801 ? { newspaper: [18, 51, -2], receipt: [46, 51, 2], museum: [13, 80, -2], boarding: [69, 51, -1.5], polaroid: [38, 80, 2], swiss: [63, 80, -1.5], carousel: [87, 80, 2], trainboard: [89, 49, 1.5] } : { newspaper: [44.6, 61, -1.2], receipt: [59.6, 60, 3], museum: [30.2, 62, -3], boarding: [71, 63.5, -2.2], polaroid: [18.8, 63, 2.4], swiss: [82, 61.5, 2.6], carousel: [7.8, 62, -2.6], trainboard: [92.6, 65, -2] }, ORDER = Object.keys(PLACE);
  sheets.forEach(function (s) { s.style.zIndex = s.dataset.n === 'newspaper' ? 9 : 8 - ORDER.indexOf(s.dataset.n); });
  function measure() { W = table.clientWidth; H = table.clientHeight; sheets.forEach(function (s) { s.w = s.offsetWidth; s.h = s.offsetHeight; }); drawn = null; }
  function at(s, p) { var q = PLACE[s.dataset.n], e = 1 - Math.pow(1 - p, 3), k = ORDER.indexOf(s.dataset.n), y = Math.min(q[1] / 100 * H, H - s.h / 2 - 8); return 'translate(' + (q[0] / 100 * W - s.w / 2 + (1 - e) * (k % 2 ? 1 : -1) * W * .06).toFixed(1) + 'px,' + (y - s.h / 2 + (1 - e) * H).toFixed(1) + 'px) rotate(' + (q[2] + (1 - e) * (k % 2 ? 24 : -20)).toFixed(2) + 'deg) scale(' + (1 + (1 - e) * .28).toFixed(3) + ')'; }
  function big(s) { var k = Math.min(H * .95 / s.h, W * .9 / s.w); return 'translate(' + (W / 2 - s.w / 2) + 'px,' + (H / 2 - s.h / 2) + 'px) scale(' + k + ')'; }
  function lay() {
    var r = press.getBoundingClientRect(), f = still ? 99 : (H * .55 - r.top) / (H * .42); if (r.bottom < 0 || r.top > innerHeight) f = f < 0 ? -1 : f; if (f === drawn) return; drawn = f;
    if (open && Math.abs(f - last) > .35) shut();
    sheets.forEach(function (s) { if (s === open) return; var p = Math.max(0, Math.min(1, (f - ORDER.indexOf(s.dataset.n) * 1.02) / 1.5)); if (s.p === p && !s.dirty) return; s.p = p; s.dirty = false; s.style.visibility = p > 0 ? 'visible' : 'hidden'; s.style.transform = at(s, p); });
  }
  function shut() { if (!open) return; var s = open; open = null; s.classList.remove('lift'); s.classList.add('drop'); s.setAttribute('aria-expanded', false); s.style.transform = at(s, s.p); table.classList.remove('reading'); setTimeout(function () { s.classList.remove('drop'); }, 520); }
  sheets.forEach(function (s) { s.addEventListener('click', function () { if (s === open) return shut(); shut(); open = s; last = drawn; s.classList.remove('drop'); s.classList.add('lift'); s.setAttribute('aria-expanded', true); s.style.transform = big(s); var t = s.getAttribute('aria-label').split(/, in the | world: /); cap.innerHTML = '<b></b><span></span>'; cap.firstChild.textContent = t[0]; cap.lastChild.textContent = 'From the ' + t[1] + ' world: ' + t[2] + '.'; cap.style.left = 'calc(50% + ' + (s.w * Math.min(H * .95 / s.h, W * .9 / s.w) / 2 + 36) + 'px)'; table.classList.add('reading'); }); });
  $('.shade8').addEventListener('click', shut); addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  if (still) press.classList.add('still8');
  var asked = false, ask = function () { if (!asked) { asked = true; requestAnimationFrame(function () { asked = false; lay(); }); } };
  measure(); lay(); addEventListener('scroll', ask, { passive: true }); addEventListener('resize', function () { shut(); measure(); sheets.forEach(function (s) { s.dirty = true; }); ask(); }); addEventListener('load', function () { measure(); sheets.forEach(function (s) { s.dirty = true; }); ask(); });
})();
