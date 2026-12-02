// Contents list: open on wide screens, folded on phones (closes after a tap), and the section being read highlighted.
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
