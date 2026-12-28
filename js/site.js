/* Shared behaviour for every page: theme switch, header shadow, counters,
   back-to-top button. Written in plain JavaScript, no libraries. */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE_KEY = 'fcit-theme';

  /* ---- 1. Light / dark theme switch ---------------------------------- */
  function paintToggle(theme) {
    var dark = theme === 'dark';
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(dark));
      buttons[i].setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      buttons[i].setAttribute('title', dark ? 'Light theme' : 'Dark theme');
    }
  }

  function setTheme(theme, remember) {
    root.setAttribute('data-theme', theme);
    paintToggle(theme);
    if (remember) {
      try { window.localStorage.setItem(STORE_KEY, theme); } catch (err) { /* private mode */ }
    }
  }

  var toggles = document.querySelectorAll('[data-theme-toggle]');
  for (var t = 0; t < toggles.length; t++) {
    toggles[t].addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next, true);
    });
  }
  paintToggle(root.getAttribute('data-theme') || 'light');

  /* Follow the system setting while the visitor has not chosen a theme. */
  if (window.matchMedia) {
    var media = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function (event) {
      var saved = null;
      try { saved = window.localStorage.getItem(STORE_KEY); } catch (err) { saved = null; }
      if (!saved) { setTheme(event.matches ? 'dark' : 'light', false); }
    };
    if (media.addEventListener) { media.addEventListener('change', onChange); }
    else if (media.addListener) { media.addListener(onChange); }
  }

  /* ---- 2. Header shadow + back-to-top button ------------------------- */
  var header = document.getElementById('site-header');
  var toTop = document.getElementById('to-top');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) { header.classList.toggle('is-stuck', y > 8); }
    if (toTop) { toTop.classList.toggle('is-visible', y > 500); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- 3. Numbers that count up when they scroll into view ----------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    var run = function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (isNaN(target)) { return; }
      var start = null;
      var step = function (now) {
        if (start === null) { start = now; }
        var progress = Math.min((now - start) / 1100, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-US');
        if (progress < 1) { window.requestAnimationFrame(step); }
        else { el.textContent = target.toLocaleString('en-US'); }
      };
      window.requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            run(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      for (var c = 0; c < counters.length; c++) { observer.observe(counters[c]); }
    } else {
      for (var d = 0; d < counters.length; d++) { counters[d].textContent = counters[d].getAttribute('data-count'); }
    }
  }
})();
