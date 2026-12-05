// Shared by every Stamp Trail page.
// 1. Light / dark: the phone's setting until the reader picks one; the pick is saved for this site.
//    (Each page's <head> applies a saved pick before it paints, so there is no flash.)
(function () {
  var root = document.documentElement;
  var dark = window.matchMedia('(prefers-color-scheme: dark)');
  function current() { return root.dataset.theme || (dark.matches ? 'dark' : 'light'); }
  function label(btn) { btn.setAttribute('aria-label', current() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); }
  Array.prototype.forEach.call(document.querySelectorAll('.theme-toggle'), function (btn) {
    label(btn);
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('stamptrail-theme', next); } catch (e) {}
      label(btn);
    });
  });
})();

// 2. Contents: open on wide screens, folded on phones (closes after a tap), the section being read highlighted.
(function () {
  var toc = document.getElementById('toc');
  if (!toc) return;
  var links = Array.prototype.slice.call(toc.querySelectorAll('a'));
  var desktop = window.matchMedia('(min-width: 861px)');
  function sync() { toc.open = desktop.matches; }
  sync();
  if (desktop.addEventListener) desktop.addEventListener('change', sync);
  else if (desktop.addListener) desktop.addListener(sync);
  links.forEach(function (a) { a.addEventListener('click', function () { if (!desktop.matches) toc.open = false; }); });
  var sections = Array.prototype.slice.call(document.querySelectorAll('article.doc section[id]'));
  function setActive(id) { links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + id); }); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }
})();

// 3. Doc pages: the hero comes in out of a blur (style.css), each section rises in as you reach it, and its heading
//    gets its orange stroke.
(function () {
  var heads = Array.prototype.slice.call(document.querySelectorAll('article.doc h2'));
  if (!heads.length) return;
  var secs = Array.prototype.slice.call(document.querySelectorAll('article.doc section'));
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('IntersectionObserver' in window)) { heads.forEach(function (h) { h.classList.add('seen'); }); return; }
  // Sections already on screen stay shown; only those further down wait to rise in.
  secs.forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in'); });
  document.documentElement.classList.add('reveal-on');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add(e.target.tagName === 'H2' ? 'seen' : 'in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  heads.concat(secs).forEach(function (el) { io.observe(el); });
  // A section opened from the contents (or a link with #) is shown at once.
  var show = function () { var t = location.hash && document.getElementById(location.hash.slice(1)); if (t && t.classList) t.classList.add('in'); };
  window.addEventListener('hashchange', show);
  show();
})();

// 4. Top bar: one pill glides to the link under the pointer (back to the current page when it leaves); the bar
//    firms up once the page scrolls; on phones the menu button opens and closes the links (Escape closes too).
(function () {
  var bar = document.querySelector('.topbar'), nav = bar && bar.querySelector('nav');
  if (!nav) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  var here = nav.querySelector('[aria-current="page"]');
  var pill = document.createElement('span');
  pill.className = 'nav-pill'; pill.setAttribute('aria-hidden', 'true');
  nav.insertBefore(pill, nav.firstChild);
  nav.classList.add('has-pill');
  function to(a) {
    links.forEach(function (l) { l.classList.toggle('lit', l === a); });
    if (!a) { pill.style.width = '0px'; return; }
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + a.offsetLeft + 'px)';
  }
  links.forEach(function (a) {
    a.addEventListener('pointerenter', function () { to(a); });
    a.addEventListener('focus', function () { to(a); });
  });
  nav.addEventListener('pointerleave', function () { to(here); });
  window.addEventListener('load', function () { to(here); });
  window.addEventListener('resize', function () { to(here); });
  to(here);
  // The bar slides away while scrolling down (out of the way of the scroll scenes) and comes back on any scroll up.
  // It stays while the menu is open or a link in it has focus.
  var lastY = window.scrollY;
  var onScroll = function () {
    var y = window.scrollY;
    bar.classList.toggle('scrolled', y > 12);
    if (Math.abs(y - lastY) < 6) return;
    var keep = y < 120 || y < lastY || nav.classList.contains('open') || bar.contains(document.activeElement);
    bar.classList.toggle('away', !keep);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  var btn = bar.querySelector('.menu-btn');
  if (!btn) return;
  function setOpen(open) { btn.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); }
  btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
  links.forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', function (e) { if (!bar.contains(e.target)) setOpen(false); });
})();
