/* Theme toggle and footer year. No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  var toggle = document.querySelector('[data-theme-toggle]');
  var COLORS = { light: '#fbfaf7', dark: '#121311' };

  function activeTheme() {
    // Light is the default; dark applies only after the visitor picks it.
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function render() {
    var theme = activeTheme();
    if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'dark'));

    // Keep the browser chrome colour in step with the theme.
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', COLORS[theme]);
  }

  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      var next = activeTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        /* Storage unavailable: the choice lasts for this page only. */
      }
      render();
    });
  }

  render();

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
