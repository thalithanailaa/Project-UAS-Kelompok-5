(function () {
  'use strict';
  var existing = SKAuth.session();
  if (existing) {
    location.replace(existing.role === 'admin' ? 'dashboard.html' : 'index.html');
    return;
  }

  var role = 'user';
  var btns = document.querySelectorAll('.role');
  var f = document.getElementById('login');
  var err = document.getElementById('err');
  var em = document.getElementById('email');
  var pw = document.getElementById('pass');
  var ttl = document.getElementById('role-title');
  var hint = document.getElementById('hint');

  function acc() {
    return SKAuth.accounts.filter(function (x) {
      return x.role === role;
    })[0];
  }

  function setRole(r) {
    role = r;
    btns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-role') === r ? 'true' : 'false');
    });
    ttl.textContent = 'Masuk sebagai ' + (r === 'admin' ? 'Admin' : 'User');
    hint.textContent = acc().email + ' / ' + acc().pass;
    err.textContent = '';
  }

  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      setRole(b.getAttribute('data-role'));
    });
  });

  document.getElementById('demo').addEventListener('click', function () {
    em.value = acc().email;
    pw.value = acc().pass;
    err.textContent = '';
  });

  document.getElementById('show').addEventListener('click', function () {
    var hide = pw.type === 'password';
    pw.type = hide ? 'text' : 'password';
    this.textContent = hide ? 'Sembunyikan' : 'Tampilkan';
    this.setAttribute('aria-pressed', hide ? 'true' : 'false');
  });

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var r = SKAuth.login(role, em.value, pw.value);
    if (r === 'storage') {
      err.textContent = 'Browser memblokir penyimpanan. Aktifkan localStorage untuk masuk.';
      return;
    }
    if (!r) {
      err.textContent = 'Email atau kata sandi salah untuk peran ' + (role === 'admin' ? 'Admin' : 'User') + '.';
      pw.value = '';
      pw.focus();
      return;
    }
    location.href = r.role === 'admin' ? 'dashboard.html' : 'index.html';
  });

  setRole('user');
})();
