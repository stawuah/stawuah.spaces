(function () {
  var toggle = document.getElementById('hamburger');
  var menu = document.getElementById('mobile-routes');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('hidden') === false;
    toggle.setAttribute('aria-expanded', String(open));
  });
})();

/* theme: follows the system setting until the visitor picks one with the toggle */
(function () {
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return !!(media && media.matches);
  }

  var nav = document.querySelector('header nav');
  if (!nav) return;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-toggle';
  btn.innerHTML =
    '<svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
    '<svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function sync() {
    var dark = isDark();
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0e1012' : '#ffffff');
  }

  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
  });

  if (media && media.addEventListener) {
    media.addEventListener('change', function () { if (!stored()) sync(); });
  }

  var tools = document.createElement('div');
  tools.className = 'nav-tools';
  var burger = document.getElementById('hamburger');
  nav.appendChild(tools);
  tools.appendChild(btn);
  if (burger) tools.appendChild(burger);

  sync();
})();

// career bullets: show the first few, the rest behind "See more"
(function () {
  var lists = document.querySelectorAll('ul.xp-work[data-show]');
  Array.prototype.forEach.call(lists, function (ul) {
    var n = parseInt(ul.getAttribute('data-show'), 10) || 0;
    if (ul.children.length <= n) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'xp-more';
    btn.setAttribute('aria-expanded', 'false');
    if (ul.id) btn.setAttribute('aria-controls', ul.id);
    btn.textContent = 'See more';
    ul.parentNode.insertBefore(btn, ul.nextSibling);

    btn.addEventListener('click', function () {
      var open = ul.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'See less' : 'See more';
    });
  });
})();
