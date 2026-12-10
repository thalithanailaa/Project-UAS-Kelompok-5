(function () {
  'use strict';
  var KEY = 'sk-session';
  var ACC = [
    { role: 'user', email: 'user@shoppiere.id', pass: 'user123', name: 'Athira (User)' },
    { role: 'admin', email: 'admin@shoppiere.id', pass: 'admin123', name: 'Admin Knack' }
  ];

  function session() {
    try {
      return JSON.parse(localStorage.getItem(KEY));
    } catch (e) {
      return null;
    }
  }

  function login(role, email, pass) {
    var a = ACC.filter(function (x) {
      return x.role === role && x.email === email.trim().toLowerCase() && x.pass === pass;
    })[0];
    if (!a) return null;
    try {
      localStorage.setItem(KEY, JSON.stringify({ role: a.role, name: a.name, email: a.email }));
    } catch (e) {
      return 'storage';
    }
    return a;
  }

  function logout() {
    try {
      localStorage.removeItem(KEY);
    } catch (e) {}
    location.replace('login.html');
  }

  function requireAuth() {
    var s = session();
    if (!s) {
      location.replace('login.html');
      return null;
    }
    return s;
  }

  window.SKAuth = {
    session: session,
    login: login,
    logout: logout,
    requireAuth: requireAuth,
    accounts: ACC
  };

  var path = location.pathname.toLowerCase();
  if (path.indexOf('login.html') === -1) {
    requireAuth();
  }
})();
