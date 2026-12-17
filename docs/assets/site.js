(function () {
  'use strict';
  var menu = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');
  var english = document.documentElement.lang === 'en';
  if (menu && nav) {
    nav.id = 'main-navigation';
    menu.setAttribute('aria-controls', nav.id);
    menu.addEventListener('click', function () {
      var opened = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(opened));
      menu.setAttribute('aria-label', english ? (opened ? 'Close menu' : 'Open menu') : (opened ? 'Fechar menu' : 'Abrir menu'));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        var wasOpen = nav.classList.contains('open');
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        nav.querySelectorAll('details[open]').forEach(function (item) { item.open = false; });
        if (wasOpen) menu.focus();
      }
    });
  }
  document.querySelectorAll('.language-switch a').forEach(function (link) {
    link.addEventListener('click', function () {
      try { localStorage.setItem('stoa-language', link.dataset.lang); } catch (_) {}
    });
  });
  if (document.body.dataset.route === '/' && !english && !document.referrer) {
    try {
      if (localStorage.getItem('stoa-language') === 'en') {
        window.location.replace('/stoa-website/en/');
      }
    } catch (_) {}
  }
}());

(function () {
  try {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    document.querySelectorAll('.chapel-card,.card-copy,.principles > *').forEach(function (x, i) { x.classList.add('js-rv'); x.style.transitionDelay = Math.min(i % 4, 3) * 80 + 'ms'; io.observe(x); });
    var art = document.querySelector('.hero-art'), el = art && art.firstElementChild;
    if (el) {
      var ry = 0, rx = 0, tx = 0, ty = 0, hov = false, t0 = Math.random() * 9;
      art.addEventListener('pointermove', function (e) { var b = art.getBoundingClientRect(), px = (e.clientX - b.left) / b.width - .5, py = (e.clientY - b.top) / b.height - .5; tx = px * 20; ty = -py * 14; el.style.setProperty('--mx', ((px + .5) * 100) + '%'); el.style.setProperty('--my', ((py + .5) * 100) + '%'); hov = true; });
      art.addEventListener('pointerleave', function () { hov = false; });
      (function k(n) { if (!hov) { var s = n / 1000 + t0; tx = Math.sin(s * .5) * 8; ty = Math.sin(s * .7) * 4; el.style.setProperty('--mx', (50 + Math.sin(s * .5) * 30) + '%'); } ry += (tx - ry) * .07; rx += (ty - rx) * .07; el.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) rotateX(' + rx.toFixed(2) + 'deg)'; requestAnimationFrame(k); })(0);
    }
    document.querySelectorAll('.chapel-card').forEach(function (c) {
      c.addEventListener('pointermove', function (e) { var b = c.getBoundingClientRect(); c.style.transform = 'perspective(800px) rotateY(' + (((e.clientX - b.left) / b.width - .5) * 7).toFixed(1) + 'deg) rotateX(' + (-((e.clientY - b.top) / b.height - .5) * 7).toFixed(1) + 'deg) translateY(-3px)'; });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
  } catch (_) {}
}());
