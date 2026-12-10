(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  var t = document.getElementById('theme');
  if (t) {
    t.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') === 'dark' ||
        (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var next = dark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('sk-theme', next);
      } catch (e) {}
    });
  }

  var nav = document.getElementById('nav');
  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (window.SKAuth) {
    var s = SKAuth.session();
    var authLink = document.getElementById('nav-auth');
    var logoutBtn = document.getElementById('nav-logout');
    if (s && authLink) {
      authLink.textContent = s.role === 'admin' ? 'Dashboard' : s.name.split(' ')[0];
      authLink.href = 'dashboard.html';
    }
    if (s && logoutBtn) {
      logoutBtn.hidden = false;
      logoutBtn.addEventListener('click', function () {
        SKAuth.logout();
      });
    }
  }

  function count(el) {
    var end = +el.getAttribute('data-count');
    var suf = el.getAttribute('data-suffix') || '';
    var t0 = null;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / 1200, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(count);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) {
      io.observe(el);
    });
  } else {
    els.forEach(function (el) {
      el.classList.add('in');
    });
  }

  var n = document.getElementById('calc-n');
  if (n) {
    var out = document.getElementById('calc-n-out');
    var l = document.getElementById('calc-l');
    var eq = document.getElementById('calc-eq');
    var upd = function () {
      var v = +n.value;
      var liter = v * 2700;
      out.textContent = v;
      l.textContent = liter.toLocaleString('id-ID');
      var hari = Math.round(liter / 2);
      eq.textContent = '≈ kebutuhan air minum satu orang selama ' + hari.toLocaleString('id-ID') + ' hari (estimasi 2 L/hari).';
    };
    n.addEventListener('input', upd);
    upd();
  }
})();
