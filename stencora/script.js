// Shared by every Stencora page.
// 1. The light / dark switch: the phone's setting until the reader picks one; the pick is saved for this site.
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
      try { localStorage.setItem('stencora-theme', next); } catch (e) {}
      label(btn);
    });
  });
})();

// 2. Contents list: open on wide screens, folded on phones (closes after a tap), and the section being read highlighted.
(function () {
  var toc = document.getElementById('toc');
  if (!toc) return;
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
  var desktop = window.matchMedia('(min-width: 861px)');
  function sync() { toc.open = desktop.matches; }
  sync();
  if (desktop.addEventListener) desktop.addEventListener('change', sync);
  else if (desktop.addListener) desktop.addListener(sync);
  links.forEach(function (a) {
    a.addEventListener('click', function () { if (!desktop.matches) toc.open = false; });
  });
  var sections = Array.prototype.slice.call(document.querySelectorAll('article section'));
  function setActive(id) {
    links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + id); });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }
})();
