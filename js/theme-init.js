/* Runs in <head> before the stylesheets paint, so a dark-theme visitor never
   sees a white flash. The rest of the theme logic lives in site.js. */
(function () {
  var choice = null;
  try {
    choice = new URLSearchParams(window.location.search).get('theme') ||
             window.localStorage.getItem('fcit-theme');
  } catch (err) { choice = null; }
  if (choice !== 'dark' && choice !== 'light') {
    choice = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', choice);
})();
