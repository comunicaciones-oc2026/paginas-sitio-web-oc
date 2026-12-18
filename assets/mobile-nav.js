/* Menú hamburguesa para tablet y celular (≤ 1024 px).
   Lee los menús que ya existen en la página y los muestra en un panel lateral. */
(function () {
  var MQ = window.matchMedia('(max-width: 1024px)');
  var GROUPS = [
    { sel: 'header nav[aria-label="Navegación principal"], header nav.cv-mainnav', title: 'Observatorio del Cáncer', extra: 'header .cv-contact' },
    { sel: 'nav.cv-subnav', title: 'CONVERGENCIA', hideWrap: true },
    { sel: 'nav[aria-label="Secciones de esta página"]', title: 'En esta página' }
  ];
  var built = false, btn, panel, backdrop, lastFocus;

  function usable(a) {
    if (!a || a.hasAttribute('hidden')) return false;
    if ((a.getAttribute('style') || '').replace(/\s/g, '').indexOf('display:none') !== -1) return false;
    var href = a.getAttribute('href');
    return href && href !== '#' && a.textContent.trim();
  }

  function collect() {
    var out = [];
    GROUPS.forEach(function (g) {
      var nav = document.querySelector(g.sel);
      if (!nav) return;
      var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
      if (g.extra) links = links.concat(Array.prototype.slice.call(document.querySelectorAll(g.extra)));
      links = links.filter(usable);
      if (!links.length) return;
      if (g.hideWrap) {
        // Oculta la franja oscura completa que contiene el submenú
        var wrap = nav.parentElement && nav.parentElement.parentElement;
        if (wrap && !wrap.closest('header') && wrap !== document.body) wrap.classList.add('mnav-hide');
      }
      out.push({ title: g.title, links: links });
    });
    return out;
  }

  function build() {
    var groups = collect();
    if (!groups.length) return false;

    backdrop = document.createElement('div');
    backdrop.className = 'mnav-backdrop';
    backdrop.addEventListener('click', close);

    panel = document.createElement('nav');
    panel.className = 'mnav-panel';
    panel.id = 'mnav-panel';
    panel.setAttribute('aria-label', 'Menú');
    panel.setAttribute('aria-hidden', 'true');

    var here = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
    groups.forEach(function (g) {
      var sec = document.createElement('div');
      sec.className = 'mnav-group';
      var h = document.createElement('p');
      h.className = 'mnav-title';
      h.textContent = g.title;
      var ul = document.createElement('ul');
      ul.className = 'mnav-list';
      g.links.forEach(function (src) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        var href = src.getAttribute('href');
        a.href = href;
        a.textContent = src.textContent.replace(/\s+/g, ' ').trim();
        if (src.target) { a.target = src.target; a.rel = 'noopener'; }
        if (/^https?:/.test(href) && href.indexOf(location.host) === -1) {
          var s = document.createElement('span');
          s.className = 'mnav-ext';
          s.setAttribute('aria-hidden', 'true');
          s.textContent = '↗';
          a.appendChild(s);
        }
        var p = href.split('#')[0].replace(/\/$/, '');
        if (p && p === here && href.indexOf('#') === -1) a.setAttribute('aria-current', 'page');
        a.addEventListener('click', function () { close(false); });
        li.appendChild(a);
        ul.appendChild(li);
      });
      sec.appendChild(h);
      sec.appendChild(ul);
      panel.appendChild(sec);
    });

    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mnav-btn';
    btn.setAttribute('aria-controls', 'mnav-panel');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menú');
    btn.innerHTML =
      '<svg class="mnav-bars" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
      '<svg class="mnav-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    btn.addEventListener('click', function () { document.documentElement.classList.contains('mnav-open') ? close() : open(); });

    document.body.appendChild(backdrop);
    document.body.appendChild(panel);
    document.body.appendChild(btn);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
    place();
    built = true;
    return true;
  }

  // La página puede volver a dibujarse: reaplica el ocultamiento de la franja del submenú
  function hideSubnav() {
    var nav = document.querySelector('nav.cv-subnav');
    var wrap = nav && nav.parentElement && nav.parentElement.parentElement;
    if (wrap && !wrap.closest('header') && wrap !== document.body && !wrap.classList.contains('mnav-hide')) wrap.classList.add('mnav-hide');
  }

  // Centra el botón verticalmente en el encabezado
  function place() {
    if (!btn) return;
    hideSubnav();
    var h = document.querySelector('header');
    var top = 16;
    if (h) {
      var r = h.getBoundingClientRect();
      top = Math.max(12, r.top + (r.height - 48) / 2);
      if (r.height > 120) top = Math.max(12, r.top + 16);
    }
    btn.style.top = Math.round(top) + 'px';
  }

  function open() {
    lastFocus = document.activeElement;
    document.documentElement.classList.add('mnav-open');
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', 'Cerrar menú');
    panel.setAttribute('aria-hidden', 'false');
    var first = panel.querySelector('a');
    if (first) setTimeout(function () { first.focus(); }, 50);
  }

  function close(restore) {
    if (!btn) return;
    document.documentElement.classList.remove('mnav-open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menú');
    panel.setAttribute('aria-hidden', 'true');
    if (restore !== false && lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onKey(e) {
    if (!document.documentElement.classList.contains('mnav-open')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {
      var f = [btn].concat(Array.prototype.slice.call(panel.querySelectorAll('a')));
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  }

  MQ.addEventListener ? MQ.addEventListener('change', function (e) { if (!e.matches) close(false); }) : null;

  // Las páginas se dibujan con JavaScript: esperar a que existan los menús
  function tryBuild() { return built || build(); }
  function start() {
    if (tryBuild()) return;
    var obs = new MutationObserver(function () { if (tryBuild()) obs.disconnect(); });
    obs.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { obs.disconnect(); }, 15000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
