(function () {
  'use strict';

  var KEY = 'sk-bag';
  var ORDERS_KEY = 'sk-orders';
  var internalNav = false;
  var bag = load();
  var discountRate = 0;
  var timerInterval = null;

  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (!Array.isArray(d)) return [];
      return d.map(function (item) {
        if (!item.qty) item.qty = 1;
        return item;
      });
    } catch (e) {
      return [];
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(bag));
    } catch (e) {}
  }

  function saveOrder(order) {
    try {
      var orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      if (!Array.isArray(orders)) orders = [];
      orders.unshift(order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (e) {}
  }

  function rp(n) {
    return 'Rp' + Math.round(n).toLocaleString('id-ID');
  }

  function liter(n) {
    return Math.round(n).toLocaleString('id-ID') + ' L';
  }

  function inBag(name) {
    return bag.some(function (b) { return b.name === name; });
  }

  var modalEl = document.getElementById('konfirmasi');
  var modal = new bootstrap.Modal(modalEl);
  var toastEl = document.getElementById('toast-tas');
  var toast = new bootstrap.Toast(toastEl, { delay: 2400 });

  function say(text) {
    toastEl.querySelector('.toast-body').textContent = text;
    toast.show();
  }

  function konfirmasi(judul, teks, yaLabel, onYes) {
    document.getElementById('k-title').textContent = judul;
    document.getElementById('k-text').textContent = teks;
    var yes = document.getElementById('k-yes');
    yes.textContent = yaLabel || 'Ya, lanjut';
    yes.onclick = function () {
      modal.hide();
      onYes();
    };
    modal.show();
  }

  var sessionUser = (window.SKAuth && SKAuth.session()) ? SKAuth.session() : { name: 'Rani', email: 'user@shoppiere.id' };

  var oc = document.createElement('div');
  oc.className = 'offcanvas offcanvas-end bag-panel';
  oc.id = 'bag-panel';
  oc.tabIndex = -1;
  oc.setAttribute('aria-labelledby', 'bag-title');
  oc.innerHTML =
    '<div class="offcanvas-header">' +
      '<h2 class="mb-0" id="bag-title">Tas &amp; Checkout</h2>' +
      '<button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Tutup tas"></button>' +
    '</div>' +
    '<div class="offcanvas-body d-flex flex-column">' +
      '<ul class="bag-list list-unstyled" id="bag-list"></ul>' +
      '<p class="bag-empty" id="bag-empty">Tas masih kosong. <a href="katalog.html">Cari baju dulu</a>.</p>' +
      '<div id="bag-checkout-area">' +
        '<div class="chk-sec">' +
          '<h3>Data Pengiriman</h3>' +
          '<input type="text" id="chk-name" class="chk-inp" placeholder="Nama Lengkap Penerima *" value="' + sessionUser.name + '">' +
          '<input type="tel" id="chk-phone" class="chk-inp" placeholder="Nomor WhatsApp / HP *" value="081288990011">' +
          '<textarea id="chk-addr" class="chk-inp" rows="2" placeholder="Alamat Lengkap (Jalan, Kec, Kota, Kode Pos) *">Sawangan, Kota Depok, Jawa Barat 16511</textarea>' +
        '</div>' +
        '<div class="chk-sec">' +
          '<h3>Opsi Pengiriman</h3>' +
          '<div class="chk-opts">' +
            '<label class="chk-opt"><input type="radio" name="sk-ship" value="0" checked><b>Hemat</b><small>Rp0 (Gratis)</small></label>' +
            '<label class="chk-opt"><input type="radio" name="sk-ship" value="12000"><b>Reguler</b><small>Rp12.000</small></label>' +
            '<label class="chk-opt"><input type="radio" name="sk-ship" value="25000"><b>Instant</b><small>Rp25.000</small></label>' +
          '</div>' +
        '</div>' +
        '<div class="chk-sec">' +
          '<h3>Voucher Promo (Coba: KNACK15)</h3>' +
          '<div class="promo-row">' +
            '<input type="text" id="chk-promo" class="chk-inp" placeholder="Kode promo">' +
            '<button type="button" class="zbtn alt" id="chk-apply-promo">Pakai</button>' +
          '</div>' +
          '<small id="chk-promo-msg" class="d-block mt-1"></small>' +
        '</div>' +
        '<div class="chk-sec">' +
          '<h3>Metode Pembayaran</h3>' +
          '<label class="pay-opt"><span><input type="radio" name="sk-pay" value="QRIS" checked><b>QRIS Instan</b></span><span class="pay-tag">E-WALLET / M-BANKING</span></label>' +
          '<label class="pay-opt"><span><input type="radio" name="sk-pay" value="VA_BCA"><b>BCA Virtual Account</b></span><span class="pay-tag">OTOMATIS</span></label>' +
          '<label class="pay-opt"><span><input type="radio" name="sk-pay" value="VA_MANDIRI"><b>Mandiri Virtual Account</b></span><span class="pay-tag">OTOMATIS</span></label>' +
          '<label class="pay-opt"><span><input type="radio" name="sk-pay" value="COD"><b>COD (Bayar di Tempat)</b></span><span class="pay-tag">TUNAI</span></label>' +
        '</div>' +
        '<div class="bag-foot mt-3" id="bag-foot">' +
          '<div class="d-flex justify-content-between small"><span>Subtotal Produk</span><span id="bag-sub"></span></div>' +
          '<div class="d-flex justify-content-between small"><span>Ongkos Kirim</span><span id="bag-ship"></span></div>' +
          '<div class="d-flex justify-content-between small" id="bag-disc-row" hidden><span>Diskon Voucher (15%)</span><span id="bag-disc"></span></div>' +
          '<div class="d-flex justify-content-between small mb-2"><span>Air yang dihemat</span><b id="bag-water"></b></div>' +
          '<div class="d-flex justify-content-between align-items-center mb-3 pt-2 border-top border-dark"><span>Total Bayar</span><b id="bag-total"></b></div>' +
          '<button class="zbtn w-100 mb-2" id="bag-checkout" type="button">Bayar Sekarang</button>' +
          '<button class="zbtn alt w-100" id="bag-clear" type="button">Kosongkan tas</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(oc);
  var panel = new bootstrap.Offcanvas(oc);

  var pgModalEl = document.createElement('div');
  pgModalEl.className = 'modal fade';
  pgModalEl.id = 'pg-modal';
  pgModalEl.tabIndex = -1;
  pgModalEl.setAttribute('aria-hidden', 'true');
  pgModalEl.innerHTML =
    '<div class="modal-dialog modal-dialog-centered">' +
      '<div class="modal-content">' +
        '<div class="modal-header">' +
          '<div><small class="d-block text-uppercase fw-bold" id="pg-order-id"></small><h2 class="modal-title mb-0">Payment Gateway</h2></div>' +
          '<span class="pg-timer" id="pg-timer">15:00</span>' +
        '</div>' +
        '<div class="modal-body" id="pg-body"></div>' +
        '<div class="modal-footer" id="pg-footer">' +
          '<button type="button" class="zbtn" id="pg-confirm">Simulasi Bayar Lunas</button>' +
          '<button type="button" class="zbtn alt" data-bs-dismiss="modal">Tutup</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(pgModalEl);
  var pgModal = new bootstrap.Modal(pgModalEl);

  pgModalEl.addEventListener('hidden.bs.modal', function () {
    if (timerInterval) clearInterval(timerInterval);
  });

  function calcTotals() {
    var sub = 0, water = 0, count = 0;
    bag.forEach(function (b) {
      var q = b.qty || 1;
      sub += b.price * q;
      water += b.water * q;
      count += q;
    });
    var shipEl = document.querySelector('input[name="sk-ship"]:checked');
    var ship = shipEl ? parseInt(shipEl.value, 10) : 0;
    var disc = Math.round(sub * discountRate);
    var total = sub + ship - disc;
    return { sub: sub, ship: ship, disc: disc, total: total, water: water, count: count };
  }

  function render() {
    var t = calcTotals();
    var countEl = document.getElementById('bag-count');
    if (countEl) countEl.textContent = t.count;

    var list = document.getElementById('bag-list');
    list.innerHTML = '';

    bag.forEach(function (b) {
      var q = b.qty || 1;
      var li = document.createElement('li');
      var info = document.createElement('div');
      var n = document.createElement('b');
      n.textContent = b.name;
      var s = document.createElement('small');
      s.className = 'd-block';
      s.textContent = rp(b.price) + ' · hemat ' + liter(b.water);

      var qbox = document.createElement('div');
      qbox.className = 'qty-box';
      var btnMin = document.createElement('button');
      btnMin.type = 'button';
      btnMin.textContent = '-';
      btnMin.addEventListener('click', function () {
        if (q > 1) {
          b.qty = q - 1;
        } else {
          bag = bag.filter(function (x) { return x.name !== b.name; });
        }
        save();
        render();
      });

      var qVal = document.createElement('span');
      qVal.textContent = q;

      var btnPlus = document.createElement('button');
      btnPlus.type = 'button';
      btnPlus.textContent = '+';
      btnPlus.addEventListener('click', function () {
        b.qty = q + 1;
        save();
        render();
      });

      qbox.appendChild(btnMin);
      qbox.appendChild(qVal);
      qbox.appendChild(btnPlus);

      info.appendChild(n);
      info.appendChild(s);
      info.appendChild(qbox);

      var rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'rm';
      rm.textContent = 'Hapus';
      rm.addEventListener('click', function () {
        bag = bag.filter(function (x) { return x.name !== b.name; });
        save();
        render();
        say(b.name + ' dikeluarkan dari tas');
      });

      li.appendChild(info);
      li.appendChild(rm);
      list.appendChild(li);
    });

    document.getElementById('bag-sub').textContent = rp(t.sub);
    document.getElementById('bag-ship').textContent = t.ship === 0 ? 'Gratis (Rp0)' : rp(t.ship);
    document.getElementById('bag-water').textContent = liter(t.water);
    document.getElementById('bag-total').textContent = rp(t.total);

    var discRow = document.getElementById('bag-disc-row');
    if (t.disc > 0) {
      discRow.hidden = false;
      document.getElementById('bag-disc').textContent = '- ' + rp(t.disc);
    } else {
      discRow.hidden = true;
    }

    document.getElementById('bag-empty').hidden = bag.length > 0;
    document.getElementById('bag-checkout-area').hidden = bag.length === 0;

    document.querySelectorAll('.add-bag').forEach(function (btn) {
      var added = inBag(btn.getAttribute('data-name'));
      btn.textContent = added ? 'Di tas ✓' : '+ Tas';
      btn.classList.toggle('alt', added);
      btn.setAttribute('aria-pressed', added ? 'true' : 'false');
    });
  }

  document.querySelectorAll('input[name="sk-ship"]').forEach(function (r) {
    r.addEventListener('change', render);
  });

  document.getElementById('chk-apply-promo').addEventListener('click', function () {
    var code = document.getElementById('chk-promo').value.trim().toUpperCase();
    var msg = document.getElementById('chk-promo-msg');
    if (code === 'KNACK15' || code === 'SHOPPIE12') {
      discountRate = 0.15;
      msg.textContent = 'Voucher ' + code + ' aktif! Diskon 15% diterapkan.';
      msg.style.color = 'green';
    } else {
      discountRate = 0;
      msg.textContent = 'Kode voucher tidak valid. Coba KNACK15.';
      msg.style.color = 'crimson';
    }
    render();
  });

  var openBtn = document.getElementById('open-bag');
  if (openBtn) {
    openBtn.addEventListener('click', function () {
      panel.show();
    });
  }

  document.querySelectorAll('.add-bag').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var nama = btn.getAttribute('data-name');
      if (inBag(nama)) {
        panel.show();
        return;
      }
      bag.push({
        name: nama,
        price: +btn.getAttribute('data-price'),
        water: +btn.getAttribute('data-water'),
        qty: 1
      });
      save();
      render();
      say(nama + ' masuk tas');
    });
  });

  document.getElementById('bag-clear').addEventListener('click', function () {
    konfirmasi('Kosongkan tas?', 'Semua baju di tas akan dikeluarkan.', 'Ya, kosongkan', function () {
      bag = [];
      discountRate = 0;
      save();
      render();
      say('Tas dikosongkan');
    });
  });

  function startPgTimer(sec) {
    if (timerInterval) clearInterval(timerInterval);
    var rem = sec;
    var el = document.getElementById('pg-timer');
    timerInterval = setInterval(function () {
      var m = String(Math.floor(rem / 60)).padStart(2, '0');
      var s = String(rem % 60).padStart(2, '0');
      el.textContent = m + ':' + s;
      if (--rem < 0) {
        clearInterval(timerInterval);
        el.textContent = 'EXPIRED';
      }
    }, 1000);
  }

  document.getElementById('bag-checkout').addEventListener('click', function () {
    var name = document.getElementById('chk-name').value.trim();
    var phone = document.getElementById('chk-phone').value.trim();
    var addr = document.getElementById('chk-addr').value.trim();

    if (!name || !phone || !addr) {
      say('Lengkapi Nama, No. HP, dan Alamat pengiriman terlebih dahulu');
      return;
    }

    var t = calcTotals();
    var method = document.querySelector('input[name="sk-pay"]:checked').value;
    var orderId = 'SK-' + Date.now().toString().slice(-6);

    document.getElementById('pg-order-id').textContent = 'ORDER ID: ' + orderId;
    var pgBody = document.getElementById('pg-body');
    var pgFooter = document.getElementById('pg-footer');
    pgFooter.hidden = false;

    var detailHtml = '<div class="d-flex justify-content-between fw-bold border-bottom pb-2 mb-2"><span>Total Tagihan</span><span>' + rp(t.total) + '</span></div>';

    if (method === 'QRIS') {
      detailHtml +=
        '<div class="pg-box">' +
          '<small class="text-uppercase fw-bold d-block">Scan QRIS Shoppiere Knack</small>' +
          '<img class="pg-qr" src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' + orderId + '-' + t.total + '" alt="QRIS Code">' +
          '<small class="d-block">Mendukung GoPay, OVO, DANA, ShopeePay, &amp; Mobile Banking</small>' +
        '</div>';
    } else if (method === 'COD') {
      detailHtml +=
        '<div class="pg-box">' +
          '<small class="text-uppercase fw-bold d-block">Bayar di Tempat (COD)</small>' +
          '<div class="pg-va">' + rp(t.total) + '</div>' +
          '<small class="d-block">Siapkan uang tunai saat kurir tiba di: <b>' + addr + '</b></small>' +
        '</div>';
    } else {
      var bankName = method === 'VA_BCA' ? 'BCA Virtual Account' : 'Mandiri Virtual Account';
      var vaCode = (method === 'VA_BCA' ? '88010' : '89020') + phone.slice(-8);
      detailHtml +=
        '<div class="pg-box">' +
          '<small class="text-uppercase fw-bold d-block">' + bankName + '</small>' +
          '<div class="pg-va" id="va-code-text">' + vaCode + '</div>' +
          '<button type="button" class="zbtn alt py-1 px-3" style="min-height:34px;font-size:11px" id="copy-va-btn">Salin Nomor VA</button>' +
        '</div>';
    }

    detailHtml += '<small class="d-block text-muted">Penerima: <b>' + name + '</b> (' + phone + ') · Hemat air <b>' + liter(t.water) + '</b></small>';
    pgBody.innerHTML = detailHtml;

    var copyBtn = document.getElementById('copy-va-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        navigator.clipboard.writeText(document.getElementById('va-code-text').textContent);
        say('Nomor Virtual Account disalin');
      });
    }

    document.getElementById('pg-confirm').onclick = function () {
      if (timerInterval) clearInterval(timerInterval);
      var newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString('id-ID'),
        customer: name,
        phone: phone,
        address: addr,
        method: method,
        total: t.total,
        water: t.water,
        items: bag.slice(),
        status: 'LUNAS',
        shippingStatus: 'Dikemas',
        courier: 'JNE Reguler',
        resi: 'SK-' + Math.floor(10000000 + Math.random() * 90000000),
        shippingNote: 'Pesanan lunas, sedang dikemas oleh tim Shoppiere Knack.'
      };
      saveOrder(newOrder);

      bag = [];
      discountRate = 0;
      save();
      render();

      pgFooter.hidden = true;
      pgBody.innerHTML =
        '<div class="text-center py-4">' +
          '<span class="tag mb-3">PEMBAYARAN BERHASIL</span>' +
          '<h3 class="mb-2">PESANAN DIPROSES!</h3>' +
          '<p class="small">Terima kasih <b>' + name + '</b>. Transaksi <b>' + orderId + '</b> sebesar <b>' + rp(t.total) + '</b> telah lunas dan tercatat di Dashboard.</p>' +
          '<div class="d-flex gap-2 justify-content-center mt-4">' +
            '<a href="dashboard.html" class="zbtn">Cek Dashboard</a>' +
            '<button type="button" class="zbtn alt" data-bs-dismiss="modal">Selesai</button>' +
          '</div>' +
        '</div>';
    };

    panel.hide();
    startPgTimer(900);
    pgModal.show();
  });

  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var url = a.href;
      konfirmasi('Keluar dari Shoppiere Knack?', 'Kamu akan membuka situs lain: ' + url, 'Ya, keluar', function () {
        window.open(url, '_blank', 'noopener');
      });
    });
  });

  document.querySelectorAll('a:not([href^="http"])').forEach(function (a) {
    a.addEventListener('click', function () { internalNav = true; });
  });

  window.addEventListener('beforeunload', function (e) {
    if (bag.length > 0 && !internalNav) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  var mulai = document.getElementById('mulai');
  if (mulai) {
    mulai.addEventListener('click', function () {
      internalNav = true;
      window.location.href = 'katalog.html';
    });
  }

  var grid = document.getElementById('grid');
  if (grid) {
    var cols = Array.prototype.slice.call(grid.children);
    var fSize = document.getElementById('f-size'), fSort = document.getElementById('f-sort'), fQ = document.getElementById('f-q');
    var apply = function () {
      var size = fSize.value, q = fQ.value.trim().toLowerCase(), shown = 0;
      var sorted = cols.slice();
      if (fSort.value) sorted.sort(function (a, b) {
        var d = a.firstElementChild.dataset.price - b.firstElementChild.dataset.price;
        return fSort.value === 'asc' ? d : -d;
      });
      sorted.forEach(function (c) {
        var it = c.firstElementChild;
        var ok = (!size || it.dataset.size === size) && (!q || it.dataset.name.toLowerCase().indexOf(q) > -1);
        c.hidden = !ok;
        if (ok) shown++;
        grid.appendChild(c);
      });
      document.getElementById('count').textContent = 'Menampilkan ' + shown + ' item';
      document.getElementById('empty').hidden = shown > 0;
    };
    [fSize, fSort].forEach(function (el) { el.addEventListener('change', apply); });
    fQ.addEventListener('input', apply);
    document.getElementById('filter').addEventListener('reset', function () { setTimeout(apply, 0); });
    document.getElementById('filter').addEventListener('submit', function (e) { e.preventDefault(); });
  }

  render();
})();
