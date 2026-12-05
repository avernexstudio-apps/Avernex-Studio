// The map section: every country from the app's own map (map-data.js, made by scripts/make-site-map.py), drawn in
// dots. Hover shows a country's name; tap one or search for it to see its flag, capital and continent. A little plane
// flies a trail between six expedition countries while the map is on screen (parked, with Reduce motion).
// Works without GSAP; neutral areas are dashed and not tappable.
(function () {
  var M = window.STAMP_MAP, svg = document.querySelector('.atlas2 .dots');
  if (!M || !svg) return;
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var box = svg.parentNode, tip = box.querySelector('.tip'), card = box.querySelector('.card-info');
  var CONT = { asia: 'Asia', europe: 'Europe', africa: 'Africa', 'north-america': 'North America', 'south-america': 'South America', oceania: 'Oceania', antarctica: 'Antarctica' };
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e);
    return e;
  }

  var gN = el('g', { class: 'neutral' });
  M.neutral.forEach(function (d) { el('path', { d: d }, gN); });
  var gL = el('g', { class: 'land' }), byId = {}, pts = [];
  M.countries.forEach(function (c) {
    c.el = el('path', { d: c.dots, class: c.deep ? 'c deep' : 'c' }, gL);
    byId[c.id] = c;
    c.dots.replace(/M([\d.]+) ([\d.]+)/g, function (_, x, y) { pts.push([+x, +y, c]); });
  });

  // The trail: a raised curve between each pair of stops.
  var ROUTE = ['br', 'fr', 'eg', 'in', 'jp', 'au'].map(function (id) { return byId[id]; }).filter(Boolean);
  var d = '';
  ROUTE.forEach(function (c, i) {
    var p = c.pin;
    if (!i) { d = 'M' + p[0] + ' ' + p[1]; return; }
    var q = ROUTE[i - 1].pin, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2 - Math.abs(p[0] - q[0]) * 0.32 - 12;
    d += 'Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + p[0] + ' ' + p[1];
  });
  // The trail is dotted, so it is drawn in through a mask: a solid copy whose dash the scroll reveal pulls along.
  var mask = el('mask', { id: 'trail-mask' }, el('defs', {}));
  var reveal = el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': 6 }, mask);
  var trail = el('path', { d: d, class: 'trail', mask: 'url(#trail-mask)' });
  var gP = el('g', { class: 'pins' }), rings = {};
  M.countries.forEach(function (c) { if (c.deep) el('circle', { cx: c.pin[0], cy: c.pin[1], r: 2.6, class: 'pin' }, gP); });
  ROUTE.forEach(function (c) { rings[c.id] = el('circle', { cx: c.pin[0], cy: c.pin[1], r: 6, class: 'ring' }, gP); });
  var plane = el('g', { class: 'plane' });
  el('path', { d: 'M-10-2.2L8.5-1.1Q12 0 8.5 1.1L-10 2.2Z' }, plane);
  el('path', { class: 'wing', d: 'M1.5-1.2L-4.5-9.5H-1L6-1.1ZM1.5 1.2L-4.5 9.5H-1L6 1.1ZM-9.2-1.5L-12-6H-9.6L-7-1.5ZM-9.2 1.5L-12 6H-9.6L-7 1.5Z' }, plane);

  var len = trail.getTotalLength();
  reveal.style.strokeDasharray = len;
  // For landing.js's scroll reveal (it hides these, then brings them in).
  window.STAMP_MAP_EL = { countries: M.countries, pins: gP.querySelectorAll('.pin'), reveal: reveal, len: len, plane: plane };
  // Where each stop sits along the trail, so its ring can pulse as the plane lands.
  var stops = ROUTE.map(function (c) {
    var best = 0, bd = 1e9;
    for (var s = 0; s <= len; s += 2) {
      var pt = trail.getPointAtLength(s), dd = (pt.x - c.pin[0]) * (pt.x - c.pin[0]) + (pt.y - c.pin[1]) * (pt.y - c.pin[1]);
      if (dd < bd) { bd = dd; best = s; }
    }
    return { at: best, id: c.id };
  });
  function placePlane(s) {
    var a = trail.getPointAtLength(Math.max(0, s - 1)), b = trail.getPointAtLength(Math.min(len, s + 1));
    var p = trail.getPointAtLength(s), ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    plane.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')');
  }
  if (reduce) placePlane(stops[stops.length - 2].at);
  else {
    var DUR = 16000, t0 = null, last = 0, lastS = 0, raf = 0, on = false;
    var tick = function (now) {
      if (t0 === null) t0 = now - last * DUR;
      var k = ((now - t0) % DUR) / DUR;
      var s = k * len;
      var from = k < last ? -1 : lastS; // a new lap starts from the beginning
      stops.forEach(function (st) {
        if (st.at > from && st.at <= s) { var r = rings[st.id]; r.classList.remove('hit'); void r.getBBox(); r.classList.add('hit'); }
      });
      last = k; lastS = s;
      placePlane(s);
      raf = on ? requestAnimationFrame(tick) : 0;
    };
    new IntersectionObserver(function (es) {
      on = es[0].isIntersecting;
      if (on && !raf) { t0 = null; raf = requestAnimationFrame(tick); }
    }).observe(svg);
    placePlane(0);
  }

  // Hit testing: the nearest dot within a few units is the country under the pointer.
  function at(ev) {
    var r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * M.w, y = (ev.clientY - r.top) / r.height * M.h;
    var best = null, bd = 49;
    for (var i = 0; i < pts.length; i++) {
      var dx = pts[i][0] - x, dy = pts[i][1] - y, dd = dx * dx + dy * dy;
      if (dd < bd) { bd = dd; best = pts[i][2]; }
    }
    return best;
  }
  var hover = null, chosen = null;
  function setHover(c, ev) {
    if (hover && hover !== c) hover.el.classList.remove('on');
    hover = c;
    if (!c) { tip.hidden = true; return; }
    c.el.classList.add('on');
    var b = box.getBoundingClientRect();
    tip.textContent = c.name;
    tip.style.left = (ev.clientX - b.left) + 'px';
    tip.style.top = (ev.clientY - b.top) + 'px';
    tip.hidden = false;
  }
  function choose(c) {
    if (chosen) chosen.el.classList.remove('sel');
    chosen = c;
    if (!c) { card.hidden = true; inp.value = ''; return; }
    c.el.classList.add('sel');
    var img = card.querySelector('img');
    img.src = 'img/flags/' + c.id + '.webp';
    img.alt = 'Flag of ' + c.name;
    card.querySelector('b').textContent = c.name;
    card.querySelector('span').textContent = (c.capital ? 'Capital: ' + c.capital + ' · ' : '') + (CONT[c.continent] || '');
    card.querySelector('em').textContent = c.deep ? 'Full expedition and stamp in the app' : '';
    card.hidden = false;
    card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
    inp.value = c.name;
  }
  svg.addEventListener('pointermove', function (ev) { if (ev.pointerType === 'mouse') setHover(at(ev), ev); });
  svg.addEventListener('pointerleave', function () { setHover(null); });
  svg.addEventListener('click', function (ev) { choose(at(ev)); });

  // Find a country: a combobox (search box + list). Matching ignores accents; names that start with the text come first.
  var pick = box.querySelector('.pick'), inp = pick.querySelector('input'), list = pick.querySelector('ul');
  var norm = function (t) { return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var sorted = M.countries.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
  sorted.forEach(function (c) { c.key = norm(c.name); });
  var shown = [], act = -1, shutT = 0;
  function setAct(i) {
    var old = list.children[act];
    if (old) old.setAttribute('aria-selected', 'false');
    act = i;
    var li = shown.length ? list.children[i] : null;
    if (!li) { inp.removeAttribute('aria-activedescendant'); return; }
    li.setAttribute('aria-selected', 'true');
    inp.setAttribute('aria-activedescendant', li.id);
    li.scrollIntoView({ block: 'nearest' });
  }
  function render() {
    var q = norm(inp.value.trim());
    shown = sorted.filter(function (c) { return c.key.indexOf(q) >= 0; });
    if (q) shown.sort(function (a, b) { return (b.key.indexOf(q) === 0) - (a.key.indexOf(q) === 0); });
    list.textContent = '';
    act = -1;
    if (!shown.length) {
      var none = document.createElement('li');
      none.className = 'none'; none.textContent = 'No country with that name';
      list.appendChild(none);
    }
    shown.forEach(function (c) {
      var li = document.createElement('li'), img = document.createElement('img'), name = document.createElement('span'), cont = document.createElement('small');
      li.id = 'pk-' + c.id; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
      img.src = 'img/flags/' + c.id + '.webp'; img.alt = ''; img.loading = 'lazy'; img.width = 30; img.height = 20;
      img.onerror = function () { img.style.visibility = 'hidden'; };
      name.textContent = c.name; cont.textContent = CONT[c.continent] || '';
      li.append(img, name, cont);
      // pointerdown + preventDefault keeps focus in the box, so blur doesn't close the list before the pick lands.
      li.addEventListener('pointerdown', function (e) { e.preventDefault(); take(c); });
      list.appendChild(li);
    });
    if (q && shown.length) setAct(0);
  }
  function open() {
    clearTimeout(shutT);
    list.classList.remove('out');
    list.hidden = false;
    inp.setAttribute('aria-expanded', 'true');
  }
  function shut() {
    if (list.hidden) return;
    inp.setAttribute('aria-expanded', 'false');
    inp.removeAttribute('aria-activedescendant');
    if (reduce) { list.hidden = true; return; }
    list.classList.add('out');
    shutT = setTimeout(function () { list.hidden = true; list.classList.remove('out'); }, 140);
  }
  function take(c) { choose(c); shut(); }
  inp.addEventListener('focus', function () { render(); open(); });
  inp.addEventListener('input', function () { render(); open(); });
  inp.addEventListener('blur', shut);
  inp.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (list.hidden) { render(); open(); }
      if (shown.length) setAct(e.key === 'ArrowDown' ? Math.min(shown.length - 1, act + 1) : Math.max(0, act - 1));
    } else if (e.key === 'Enter') {
      if (!list.hidden && shown[act]) { e.preventDefault(); take(shown[act]); }
    } else if (e.key === 'Escape') {
      if (!list.hidden) shut(); else { inp.value = ''; choose(null); }
    }
  });
})();
