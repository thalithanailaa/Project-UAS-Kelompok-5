(function () {
  'use strict';
  var s = SKAuth.session();
  if (!s) { location.replace('login.html'); return; }
  var admin = s.role === 'admin';
  var $ = function (id) { return document.getElementById(id); };
  function rp(n) { return 'Rp' + Number(n || 0).toLocaleString('id-ID'); }
  function lt(n) { return Number(n || 0).toLocaleString('id-ID') + ' L'; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var SHIP_KEY = 'sk-shipments';
  var PRODUK = [
    ['Jaket Denim Oversize', 'M', 145000, 9, 2700],
    ['Kemeja Flanel Kotak', 'L', 85000, 8, 2700],
    ['Celana Cargo Vintage', 'M', 120000, 9, 3800],
    ['Cardigan Rajut Krem', 'S', 95000, 9, 2200],
    ['Varsity Jacket Merah', 'L', 175000, 8, 3000],
    ['Baby Tee Putih', 'S', 55000, 9, 2700],
    ['Rok Plisket Navy', 'M', 90000, 9, 2000],
    ['Kaos Band Vintage', 'XL', 110000, 8, 2700]
  ];

  var DEFAULT_SHIPS = [
    {
      id: 'ORD-8821',
      name: 'Jaket Denim Oversize (M)',
      qty: 1,
      recipient: 'Rani (User) - Sawangan, Depok',
      courier: 'JNE Reguler',
      resi: 'SK-10492811',
      status: 'Sudah Sampai',
      shipDate: '06/12/2026',
      arriveDate: '08/12/2026',
      note: 'Paket telah tiba & diterima langsung dalam kondisi mulus.'
    },
    {
      id: 'ORD-8822',
      name: 'Kaos Band Vintage (XL) & Celana Cargo',
      qty: 2,
      recipient: 'Rani (User) - Depok',
      courier: 'SiCepat BEST',
      resi: 'SK-20948172',
      status: 'Diantar',
      shipDate: '07/12/2026',
      arriveDate: '-',
      note: 'Kurir sedang dalam perjalanan mengantar ke alamat penerima.'
    },
    {
      id: 'ORD-8823',
      name: 'Varsity Jacket Merah (L)',
      qty: 1,
      recipient: 'Rani (User) - Depok',
      courier: 'J&T Express',
      resi: 'SK-30918274',
      status: 'Dikemas',
      shipDate: '08/12/2026',
      arriveDate: '-',
      note: 'Lolos quality check & sedang proses pengemasan rapi.'
    }
  ];

  var bag = [];
  var orders = [];
  var shipments = [];
  try {
    bag = JSON.parse(localStorage.getItem('sk-bag') || '[]');
    if (!Array.isArray(bag)) bag = [];
    orders = JSON.parse(localStorage.getItem('sk-orders') || '[]');
    if (!Array.isArray(orders)) orders = [];
    var rawShips = localStorage.getItem(SHIP_KEY);
    if (rawShips) {
      shipments = JSON.parse(rawShips);
      if (!Array.isArray(shipments)) shipments = [];
    } else {
      shipments = DEFAULT_SHIPS.slice();
      localStorage.setItem(SHIP_KEY, JSON.stringify(shipments));
    }
  } catch (e) {
    shipments = DEFAULT_SHIPS.slice();
  }

  // Sync any checkout orders from localStorage ('sk-orders') that aren't in shipments yet
  var changed = false;
  orders.forEach(function (o) {
    if (!shipments.some(function (sh) { return sh.id === o.id; })) {
      var itemNames = Array.isArray(o.items) && o.items.length
        ? o.items.map(function (it) { return it.name + (it.qty > 1 ? ' (' + it.qty + 'x)' : ''); }).join(', ')
        : 'Paket Pesanan Shoppiere Knack';
      var totalQty = Array.isArray(o.items)
        ? o.items.reduce(function (acc, it) { return acc + (it.qty || 1); }, 0)
        : 1;
      shipments.unshift({
        id: o.id,
        name: itemNames,
        qty: totalQty,
        recipient: (o.customer || s.name) + (o.address ? ' - ' + o.address : ''),
        courier: o.courier || 'JNE Reguler',
        resi: o.resi || ('SK-' + String(o.id).replace(/\D/g, '')),
        status: o.shippingStatus || 'Dikemas',
        shipDate: o.date || new Date().toLocaleDateString('id-ID'),
        arriveDate: '-',
        note: o.shippingNote || 'Pesanan lunas, sedang dikemas oleh admin.'
      });
      changed = true;
    }
  });
  if (changed) saveShipments();

  function saveShipments() {
    try { localStorage.setItem(SHIP_KEY, JSON.stringify(shipments)); } catch (e) {}
  }

  // Sidebar Menu
  var menu = admin
    ? [['Monitor Pengiriman', '#monitor-section'], ['Katalog & Transaksi', '#btitle'], ['Home', 'index.html'], ['Katalog Publik', 'katalog.html']]
    : [['Kondisi Barang Saya', '#monitor-section'], ['Riwayat & Tas', '#btitle'], ['Home', 'index.html'], ['Katalog', 'katalog.html'], ['Edukasi', 'edukasi.html']];

  menu.forEach(function (m, idx) {
    var n = el('a', 'sl' + (idx === 0 ? ' on' : ''), m[0]);
    n.href = m[1];
    if (idx === 0) n.setAttribute('aria-current', 'page');
    $('menu').appendChild(n);
  });
  $('out').addEventListener('click', SKAuth.logout);

  // Monitor Filter & State
  var activeFilter = 'ALL';
  var searchQuery = '';

  function badgeClass(st) {
    if (st === 'Dikemas') return 'sbadge dikemas';
    if (st === 'Diantar') return 'sbadge diantar';
    return 'sbadge sampai';
  }

  function renderMonitor() {
    var mbody = $('mbody');
    mbody.innerHTML = '';

    var filtered = shipments.filter(function (item) {
      var okStatus = activeFilter === 'ALL' || item.status === activeFilter;
      var okQuery = !searchQuery ||
        item.name.toLowerCase().indexOf(searchQuery) >= 0 ||
        item.resi.toLowerCase().indexOf(searchQuery) >= 0 ||
        item.recipient.toLowerCase().indexOf(searchQuery) >= 0 ||
        item.courier.toLowerCase().indexOf(searchQuery) >= 0;
      return okStatus && okQuery;
    });

    if (!filtered.length) {
      mbody.appendChild(el('p', 'mb-0 small', 'Tidak ada data pengiriman yang sesuai dengan filter atau pencarian.'));
      return;
    }

    if (!admin) {
      // USER VIEW: Kondisi Barang Cards with 3-Step Visual Tracker
      var grid = el('div', 'row g-3');
      filtered.forEach(function (item) {
        var col = el('div', 'col-md-6 col-xl-4');
        var card = el('div', 'mcard');

        var top = el('div');
        var head = el('div', 'd-flex justify-content-between align-items-start gap-2 mb-2');
        var resiTag = el('span', 'small fw-bold', item.courier + ' • ' + item.resi);
        var badge = el('span', badgeClass(item.status), item.status);
        head.appendChild(resiTag);
        head.appendChild(badge);
        top.appendChild(head);

        top.appendChild(el('h3', 'h5 mb-1', item.name));
        top.appendChild(el('p', 'small mb-2', 'Penerima: ' + item.recipient));

        var noteBox = el('div', 'p-2 small mb-2', 'Kondisi: ' + (item.note || '-'));
        noteBox.style.background = 'var(--soft)';
        noteBox.style.border = '1px solid var(--line)';
        top.appendChild(noteBox);

        var dates = el('div', 'small', 'Kirim: ' + (item.shipDate || '-') + '  |  Sampai: ' + (item.arriveDate || '-'));
        dates.style.color = 'var(--mute)';
        top.appendChild(dates);
        card.appendChild(top);

        // 3-Stage Stepper (Dikemas -> Diantar -> Sudah Sampai)
        var bot = el('div');
        var stepWrap = el('div', 'mstep');
        var s1 = el('div', 'mstep-bar on-1');
        var s2 = el('div', 'mstep-bar' + (item.status === 'Diantar' || item.status === 'Sudah Sampai' ? ' on-2' : ''));
        var s3 = el('div', 'mstep-bar' + (item.status === 'Sudah Sampai' ? ' on-3' : ''));
        stepWrap.appendChild(s1);
        stepWrap.appendChild(s2);
        stepWrap.appendChild(s3);
        bot.appendChild(stepWrap);

        var lbls = el('div', 'mstep-lbl');
        lbls.appendChild(el('span', 'act', '1. Dikemas'));
        lbls.appendChild(el('span', (item.status === 'Diantar' || item.status === 'Sudah Sampai') ? 'act' : '', '2. Diantar'));
        lbls.appendChild(el('span', item.status === 'Sudah Sampai' ? 'act' : '', '3. Sudah Sampai'));
        bot.appendChild(lbls);

        card.appendChild(bot);
        col.appendChild(card);
        grid.appendChild(col);
      });
      mbody.appendChild(grid);
    } else {
      // ADMIN VIEW: Full Monitor Table with 1-Click Status Update, Edit & Delete
      var wrap = el('div', 'table-responsive');
      var tbl = el('table', 'dt');
      var thead = el('thead');
      var hrow = el('tr');
      ['Resi & Ekspedisi', 'Barang & Penerima', 'Status Kondisi', 'Catatan Kondisi', 'Tanggal', 'Aksi'].forEach(function (h) {
        var th = el('th', '', h);
        th.scope = 'col';
        hrow.appendChild(th);
      });
      thead.appendChild(hrow);
      tbl.appendChild(thead);

      var tbody = el('tbody');
      filtered.forEach(function (item) {
        var tr = el('tr');

        var tdResi = el('td');
        tdResi.appendChild(el('strong', 'd-block', item.resi));
        tdResi.appendChild(el('small', '', item.courier));
        tr.appendChild(tdResi);

        var tdItem = el('td');
        tdItem.appendChild(el('strong', 'd-block', item.name));
        tdItem.appendChild(el('small', '', item.recipient));
        tr.appendChild(tdItem);

        var tdStatus = el('td');
        var sel = document.createElement('select');
        sel.className = 'form-select form-select-sm fw-bold';
        sel.style.minWidth = '145px';
        ['Dikemas', 'Diantar', 'Sudah Sampai'].forEach(function (st) {
          var opt = document.createElement('option');
          opt.value = st;
          opt.textContent = st;
          if (item.status === st) opt.selected = true;
          sel.appendChild(opt);
        });
        sel.addEventListener('change', function () {
          item.status = this.value;
          if (this.value === 'Sudah Sampai' && (!item.arriveDate || item.arriveDate === '-')) {
            item.arriveDate = new Date().toLocaleDateString('id-ID');
          }
          if (!item.note || item.note.indexOf('Pesanan lunas') === 0 || item.note.indexOf('Kurir sedang') === 0 || item.note.indexOf('Lolos quality') === 0) {
            if (this.value === 'Dikemas') item.note = 'Barang sedang dikemas rapi oleh admin.';
            if (this.value === 'Diantar') item.note = 'Paket sedang diantar kurir ke alamat tujuan.';
            if (this.value === 'Sudah Sampai') item.note = 'Paket sudah sampai di tujuan dengan baik.';
          }
          saveShipments();
          renderStats();
          renderMonitor();
          addRecent('Status ' + item.resi + ' diubah → ' + item.status);
        });
        tdStatus.appendChild(sel);
        tr.appendChild(tdStatus);

        var tdNote = el('td', 'small', item.note || '-');
        tr.appendChild(tdNote);

        var tdDate = el('td', 'small');
        tdDate.innerHTML = 'Kirim: ' + (item.shipDate || '-') + '<br>Sampai: ' + (item.arriveDate || '-');
        tr.appendChild(tdDate);

        var tdAct = el('td');
        var actWrap = el('div', 'd-flex gap-1');
        var btnEdit = el('button', 'zbtn sm alt', 'Edit');
        btnEdit.type = 'button';
        btnEdit.addEventListener('click', function () { openShipForm(item); });

        var btnDel = el('button', 'zbtn sm alt', 'Hapus');
        btnDel.type = 'button';
        btnDel.addEventListener('click', function () {
          if (confirm('Hapus data pengiriman ' + item.resi + '?')) {
            shipments = shipments.filter(function (x) { return x.id !== item.id; });
            saveShipments();
            renderStats();
            renderMonitor();
          }
        });
        actWrap.appendChild(btnEdit);
        actWrap.appendChild(btnDel);
        tdAct.appendChild(actWrap);
        tr.appendChild(tdAct);

        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      wrap.appendChild(tbl);
      mbody.appendChild(wrap);
    }
  }

  // Filter Pills Event
  Array.prototype.forEach.call(document.querySelectorAll('.mfilter'), function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = this.getAttribute('data-f');
      Array.prototype.forEach.call(document.querySelectorAll('.mfilter'), function (b) {
        if (b === btn) { b.classList.add('on'); b.classList.remove('alt'); }
        else { b.classList.remove('on'); b.classList.add('alt'); }
      });
      renderMonitor();
    });
  });

  // Admin Add/Edit Form Handlers
  function openShipForm(item) {
    var form = $('ship-form');
    form.hidden = false;
    if (item) {
      $('sf-heading').textContent = 'Edit Pengiriman (' + item.resi + ')';
      $('sf-id').value = item.id;
      $('sf-name').value = item.name;
      $('sf-recipient').value = item.recipient;
      $('sf-courier').value = item.courier;
      $('sf-resi').value = item.resi;
      $('sf-status').value = item.status;
      $('sf-note').value = item.note || '';
    } else {
      $('sf-heading').textContent = 'Tambah Pengiriman Baru';
      form.reset();
      $('sf-id').value = '';
      $('sf-courier').value = 'JNE Reguler';
      $('sf-resi').value = 'SK-' + Math.floor(10000000 + Math.random() * 90000000);
    }
    form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  if (admin) {
    $('btn-add-ship').hidden = false;
    $('btn-add-ship').addEventListener('click', function () { openShipForm(null); });
    $('sf-cancel').addEventListener('click', function () { $('ship-form').hidden = true; });
    $('ship-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var editId = $('sf-id').value;
      var st = $('sf-status').value;
      var payload = {
        id: editId || ('ORD-' + Date.now().toString().slice(-4)),
        name: $('sf-name').value.trim(),
        qty: 1,
        recipient: $('sf-recipient').value.trim(),
        courier: $('sf-courier').value.trim(),
        resi: $('sf-resi').value.trim(),
        status: st,
        shipDate: new Date().toLocaleDateString('id-ID'),
        arriveDate: st === 'Sudah Sampai' ? new Date().toLocaleDateString('id-ID') : '-',
        note: $('sf-note').value.trim() || ('Status barang: ' + st)
      };
      if (editId) {
        var idx = shipments.findIndex(function (x) { return x.id === editId; });
        if (idx >= 0) {
          payload.shipDate = shipments[idx].shipDate;
          if (st !== 'Sudah Sampai') payload.arriveDate = '-';
          shipments[idx] = payload;
        }
        addRecent('Edit pengiriman ' + payload.resi);
      } else {
        shipments.unshift(payload);
        addRecent('Tambah resi baru ' + payload.resi);
      }
      saveShipments();
      $('ship-form').hidden = true;
      renderStats();
      renderMonitor();
    });
  }

  function addRecent(txt) {
    var li = el('li', '', txt);
    var list = $('rlist');
    list.insertBefore(li, list.firstChild);
  }

  function renderStats() {
    var statsEl = $('stats');
    statsEl.innerHTML = '';
    var cDikemas = shipments.filter(function (x) { return x.status === 'Dikemas'; }).length;
    var cDiantar = shipments.filter(function (x) { return x.status === 'Diantar'; }).length;
    var cSampai = shipments.filter(function (x) { return x.status === 'Sudah Sampai'; }).length;

    var stats = admin
      ? [['Dikemas', cDikemas + ' Paket'], ['Diantar', cDiantar + ' Paket'], ['Sudah Sampai', cSampai + ' Paket']]
      : [['Paket Dikemas', cDikemas], ['Sedang Diantar', cDiantar], ['Sudah Sampai', cSampai]];

    stats.forEach(function (x) {
      var c = el('div', 'col-sm-4'), d = el('div', 'dstat');
      d.appendChild(el('small', '', x[0])); d.appendChild(el('b', '', x[1]));
      c.appendChild(d); statsEl.appendChild(c);
    });
  }

  // Configure Headers & Secondary Table
  document.title = (admin ? 'Monitor Pengiriman Admin' : 'Kondisi Barang User') + ' | Shoppiere Knack';
  $('role').textContent = admin ? 'ADMIN MONITOR' : 'USER TRACKING';
  $('dtitle').textContent = admin ? 'Monitor Pengiriman' : 'Kondisi Barang';
  $('hello').textContent = admin
    ? 'Halo, ' + s.name + '. Kelola status pengiriman barang (Dikemas, Diantar, Sudah Sampai) secara real-time.'
    : 'Halo, ' + s.name + '. Pantau kondisi terkini paket pesananmu di bawah ini.';
  $('mtitle').textContent = admin ? 'Kelola Status Pengiriman Barang' : 'Status & Kondisi Paket Kamu';
  $('msubtitle').textContent = admin
    ? 'Ubah status dropdown atau tambah nomor resi baru; perubahan langsung tampil di akun user.'
    : 'Lacak tahapan pengiriman dari Dikemas → Diantar → Sudah Sampai.';

  renderStats();
  renderMonitor();

  // Secondary Box: Transaksi / Tas / Katalog
  var cols, rows, btitle, recent;
  if (admin) {
    btitle = orders.length ? 'Riwayat Transaksi Checkout' : 'Daftar Produk Katalog';
    if (orders.length) {
      cols = ['Order ID', 'Penerima', 'Metode', 'Total', 'Pembayaran'];
      rows = orders.map(function (o) { return [o.id, o.customer, o.method, rp(o.total), o.status]; });
    } else {
      cols = ['Nama', 'Ukuran', 'Harga', 'Kondisi'];
      rows = PRODUK.map(function (p) { return [p[0], p[1], rp(p[2]), p[3] + '/10']; });
    }
    recent = shipments.slice(0, 3).map(function (sh) { return sh.resi + ' (' + sh.status + ')'; })
      .concat(['Masuk sebagai ' + s.name]);
  } else {
    btitle = orders.length ? 'Riwayat Pesanan & Pembayaran' : 'Isi Tas Belanja';
    if (orders.length) {
      cols = ['No. Pesanan', 'Tanggal', 'Metode Bayar', 'Total', 'Status'];
      rows = orders.map(function (o) { return [o.id, o.date, o.method, rp(o.total), o.status]; });
    } else {
      cols = ['Nama', 'Qty', 'Harga', 'Air dihemat'];
      rows = bag.map(function (b) { var q = b.qty || 1; return [b.name, q + 'x', rp(b.price * q), lt(b.water * q)]; });
    }
    recent = shipments.slice(0, 3).map(function (sh) { return sh.name + ' → ' + sh.status; })
      .concat(['Masuk sebagai ' + s.name]);
  }

  $('btitle').textContent = btitle;
  var body = $('bbody');
  if (!rows.length) {
    var p = el('p', 'mb-0', 'Belum ada transaksi atau item di tas. ');
    var a = el('a', '', 'Cari baju dulu'); a.href = 'katalog.html';
    p.appendChild(a); body.appendChild(p);
  } else {
    var wrap = el('div', 'table-responsive'), t = el('table', 'dt'), hr = el('tr');
    cols.forEach(function (c) { var th = el('th', '', c); th.scope = 'col'; hr.appendChild(th); });
    t.appendChild(el('thead')).appendChild(hr);
    var tb = el('tbody');
    rows.forEach(function (r) { var tr = el('tr'); r.forEach(function (v) { tr.appendChild(el('td', '', v)); }); tb.appendChild(tr); });
    t.appendChild(tb); wrap.appendChild(t); body.appendChild(wrap);
  }

  $('q').addEventListener('input', function () {
    searchQuery = this.value.trim().toLowerCase();
    renderMonitor();
    var tb = body.querySelector('tbody');
    if (tb) {
      Array.prototype.forEach.call(tb.children, function (tr) {
        tr.hidden = searchQuery && tr.textContent.toLowerCase().indexOf(searchQuery) < 0;
      });
    }
  });

  recent.forEach(function (r) { $('rlist').appendChild(el('li', '', r)); });
})();
