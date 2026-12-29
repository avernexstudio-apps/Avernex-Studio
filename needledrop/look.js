/* Light and dark: a record as tall as the screen rolls across, and the new look is there behind it. Used by every page. */
window.roll = function (set, night) {
  var root = document.documentElement;
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { set(); return Promise.resolve(); }
  var D = Math.round(innerHeight * 1.08), el = document.createElement('div'), rays = '', i;
  for (i = 0; i < 24; i++) rays += '<path d="M100 ' + (i % 2 ? 41 : 34) + 'L103.500 60h-7z" transform="rotate(' + i * 15 + ' 100 100)"/>';
  el.className = 'roll8'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg viewBox="0 0 200 200"><defs><path id="arc8" d="M28 100a72 72 0 0 1 144 0"/><path id="arc9" d="M18 100a82 82 0 0 0 164 0"/></defs>' + (night
    ? '<circle cx="100" cy="100" r="100" fill="#1d3557"/><g fill="#fff3dc"><circle cx="38" cy="66" r="2"/><circle cx="160" cy="62" r="2.500"/><circle cx="30" cy="118" r="1.600"/><circle cx="171" cy="112" r="1.800"/></g><circle cx="100" cy="100" r="46" fill="#fbefd2"/><g fill="#dcc998"><circle cx="84" cy="116" r="10"/><circle cx="117" cy="84" r="7"/><circle cx="121" cy="117" r="5"/><circle cx="83" cy="80" r="4"/></g>'
    : '<circle cx="100" cy="100" r="100" fill="#e8622a"/><g fill="#ffe2a6">' + rays + '</g><circle cx="100" cy="100" r="37" fill="#ffd27a"/><circle cx="100" cy="100" r="29" fill="none" stroke="#e8622a" stroke-width="2.500"/><circle cx="100" cy="100" r="21" fill="none" stroke="#e8622a" stroke-width="2"/>')
    + '<circle cx="100" cy="100" r="5" fill="#141418"/><g fill="#fff3dc" font-family="Shrikhand, serif" font-size="23" text-anchor="middle"><text><textPath href="#arc8" startOffset="50%">' + (night ? 'Good night' : 'Good morning') + '</textPath></text><text font-size="14"><textPath href="#arc9" startOffset="50%">Needledrop</textPath></text></g></svg>';
  root.style.setProperty('--D', D + 'px'); root.style.setProperty('--turn', ((innerWidth + D) / D).toFixed(3) + 'rad'); root.dataset.roll = night ? 'right' : 'left';
  return document.startViewTransition(function () { set(); document.body.appendChild(el); }).finished.catch(function () {}).then(function () { el.remove(); delete root.dataset.roll; });
};
