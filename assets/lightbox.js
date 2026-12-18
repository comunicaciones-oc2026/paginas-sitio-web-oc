/* Visor de imágenes con descarga (Atrévete).
   - Fotos de contenido: al hacer clic se agrandan.
   - Galería "#Atrévete en acción": abre este visor (con anterior/siguiente) en vez del visor original.
   - Botón "Descargar" baja la imagen en JPG (o PNG si tiene transparencia). */
(function () {
  var css = '' +
    '.zlb-zoom{cursor:zoom-in}' +
    '.zlb{position:fixed;inset:0;z-index:10000;background:rgba(10,14,30,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:72px 16px 24px;box-sizing:border-box}' +
    '.zlb[hidden]{display:none}' +
    '.zlb-fig{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;width:100%;gap:12px}' +
    '.zlb-img{max-width:min(100%,1400px);max-height:100%;object-fit:contain;border-radius:8px;box-shadow:0 10px 40px rgba(0,0,0,.5);background:#fff1}' +
    '.zlb-cap{color:#fff;font:400 15px/1.45 system-ui,sans-serif;text-align:center;max-width:900px;margin:14px auto 0}' +
    '.zlb-bar{position:absolute;top:14px;right:14px;left:14px;display:flex;justify-content:flex-end;gap:10px}' +
    '.zlb-b{font:600 15px system-ui,sans-serif;height:48px;min-width:48px;padding:0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.1);color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;text-decoration:none;box-sizing:border-box}' +
    '.zlb-b:hover{background:rgba(255,255,255,.22)}' +
    '.zlb-b:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '.zlb-b svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.zlb-nav{flex:none;padding:0}' +
    '.zlb-nav[hidden]{display:none}' +
    '@media (max-width:640px){.zlb-fig{position:relative}.zlb-nav{position:absolute;bottom:8px;z-index:1}.zlb-prev{left:8px}.zlb-next{right:8px}.zlb-dl span{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var I = {
    x: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    l: '<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
    r: '<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
    d: '<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>'
  };
  var box, img, cap, dl, prev, next, list = [], idx = 0, opener = null;

  function build() {
    box = document.createElement('div');
    box.className = 'zlb'; box.hidden = true;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Imagen ampliada');
    box.innerHTML =
      '<div class="zlb-bar"><a class="zlb-b zlb-dl" download aria-label="Descargar imagen">' + I.d + '<span>Descargar</span></a>' +
      '<button type="button" class="zlb-b zlb-x" aria-label="Cerrar">' + I.x + '</button></div>' +
      '<div class="zlb-fig"><button type="button" class="zlb-b zlb-nav zlb-prev" aria-label="Imagen anterior">' + I.l + '</button>' +
      '<img class="zlb-img" alt="">' +
      '<button type="button" class="zlb-b zlb-nav zlb-next" aria-label="Imagen siguiente">' + I.r + '</button></div>' +
      '<p class="zlb-cap"></p>';
    document.body.appendChild(box);
    img = box.querySelector('.zlb-img'); cap = box.querySelector('.zlb-cap'); dl = box.querySelector('.zlb-dl');
    prev = box.querySelector('.zlb-prev'); next = box.querySelector('.zlb-next');
    box.querySelector('.zlb-x').onclick = close;
    prev.onclick = function () { show(idx - 1); };
    next.onclick = function () { show(idx + 1); };
    box.addEventListener('click', function (e) { if (e.target === box || e.target.classList.contains('zlb-fig')) close(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowLeft' && list.length > 1) show(idx - 1);
      else if (e.key === 'ArrowRight' && list.length > 1) show(idx + 1);
      else if (e.key === 'Tab') {
        var f = [].slice.call(box.querySelectorAll('a,button')).filter(function (b) { return !b.hidden; });
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  function idOf(src) { var m = /([0-9a-f]{32})/.exec(src || ''); return m && m[1]; }
  function dlUrl(src) {
    var id = idOf(src); if (!id) return src;
    return '/assets/img/descargas/' + id + (src.indexOf('1994476222db') > -1 ? '.png' : '.jpg');
  }
  function show(i) {
    idx = (i + list.length) % list.length;
    var it = list[idx];
    img.src = it.src; img.alt = it.alt || '';
    var u = dlUrl(it.src);
    dl.href = u;
    dl.setAttribute('download', 'atrevete-' + (idx + 1) + '-' + (idOf(it.src) || 'imagen').slice(0, 8) + u.slice(u.lastIndexOf('.')));
    cap.textContent = (it.alt || '') + (list.length > 1 ? '  ·  ' + (idx + 1) + ' de ' + list.length : '');
    prev.hidden = next.hidden = list.length < 2;
  }
  function open(items, i) {
    if (!box) build();
    opener = document.activeElement;
    list = items; show(i);
    box.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    box.querySelector('.zlb-x').focus();
  }
  function close() {
    box.hidden = true; img.removeAttribute('src');
    document.documentElement.style.overflow = '';
    if (opener && opener.focus) try { opener.focus(); } catch (e) {}
  }

  function zoomable(el) {
    if (!el || el.tagName !== 'IMG' || !el.closest('main, section') ) return false;
    if (el.closest('a, button, header, footer, .zlb')) return false;
    if (/logo-/.test(el.getAttribute('src') || '')) return false;
    var r = el.getBoundingClientRect();
    return r.width >= 120 && r.height >= 100;
  }
  function galleryItems() {
    return [].slice.call(document.querySelectorAll('#galeria button img')).map(function (im) {
      return { src: im.currentSrc || im.src, alt: im.alt };
    });
  }

  // Captura antes que React para que la galería use este visor.
  window.addEventListener('click', function (e) {
    if (box && !box.hidden) return;
    var t = e.target;
    var gb = t.closest && t.closest('#galeria button');
    if (gb && gb.querySelector('img')) {
      e.preventDefault(); e.stopPropagation();
      var imgs = [].slice.call(document.querySelectorAll('#galeria button img'));
      open(galleryItems(), Math.max(0, imgs.indexOf(gb.querySelector('img'))));
      return;
    }
    if (zoomable(t)) {
      e.preventDefault(); e.stopPropagation();
      open([{ src: t.currentSrc || t.src, alt: t.alt }], 0);
    }
  }, true);

  // Accesibilidad: hacer las fotos ampliables alcanzables con teclado (React re-renderiza, por eso se repite).
  function mark() {
    [].forEach.call(document.querySelectorAll('img'), function (im) {
      if (im.dataset.zlb) return;
      if (!zoomable(im)) return;
      im.dataset.zlb = '1';
      im.classList.add('zlb-zoom');
      im.tabIndex = 0;
      im.setAttribute('role', 'button');
      im.setAttribute('aria-label', 'Ampliar imagen' + (im.alt ? ': ' + im.alt : ''));
      im.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open([{ src: im.currentSrc || im.src, alt: im.alt }], 0); }
      });
    });
  }
  var pend = false;
  new MutationObserver(function () {
    if (pend) return; pend = true;
    setTimeout(function () { pend = false; mark(); }, 200);
  }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', mark);
  setTimeout(mark, 800);
})();
