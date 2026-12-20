// Dark/light toggle. Without a stored choice the site follows the system setting.
// The icon (moon in light mode, sun in dark mode) is switched by CSS.
(function () {
  var button = document.querySelector('.theme-toggle');
  if (!button) return;
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');

  function current() {
    return root.getAttribute('data-theme') || (system.matches ? 'dark' : 'light');
  }

  // Browser toolbar colour (meta theme-color): by default each tag follows the
  // system setting through its media query; a manual choice overrides both.
  var metas = document.querySelectorAll('meta[name="theme-color"]');

  function renderThemeColor() {
    var chosen = root.getAttribute('data-theme');
    metas.forEach(function (meta) {
      var own = meta.media.indexOf('dark') !== -1 ? 'dark' : 'light';
      meta.setAttribute('content', meta.getAttribute('data-' + (chosen || own)));
    });
  }

  function render() {
    renderThemeColor();
    var dark = current() === 'dark';
    var label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
  }

  button.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: toggle still works for this page */ }
    render();
  });

  system.addEventListener('change', render);
  render();
})();
