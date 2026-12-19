(function () {
  'use strict';
  var S = window.SITE, T = window.TYPES, Art = window.Art;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var nf = new Intl.NumberFormat('tr-TR');
  var nf1 = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  var eur = function (n) { return '€' + nf.format(n); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var params = new URLSearchParams(location.search);
  var page = document.body.getAttribute('data-page');

  var LOGO =
    '<svg viewBox="0 0 96 64" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M3 40 L66 15" stroke-width="1.4"/><path d="M70 13 L55 16 L61 25 Z" fill="currentColor" stroke-width="1"/>' +
    '<path d="M63 6 C82 10 92 28 86 44 C84 30 76 16 63 6 Z" fill="currentColor" stroke-width="1"/>' +
    '<path d="M9 56 C22 40 38 46 54 52 C68 57 80 52 87 43" stroke-width="3.2"/><path d="M9 56 C30 52 40 54 52 56" stroke-width="1.2"/></svg>';

  function mailto(subject, body) {
    return 'mailto:' + S.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  /* ---------- üst menü ve alt bilgi ---------- */
  var nav = [
    ['index.html', 'Ana sayfa', 'home'],
    ['satilik.html', 'Satılık yatlar', 'sales'],
    ['kiralama.html', 'Kiralama', 'charter'],
    ['malzeme.html', 'Malzeme', 'parts'],
    ['hizmetler.html', 'Hizmetler', 'services'],
    ['hakkimizda.html', 'Hakkımızda', 'about']
  ];

  function brand(href) {
    return '<a class="brand" href="' + href + '">' + LOGO +
      '<span><b>Yankı Yacht Design</b><small>Exclusive Yacht Design and Engineering</small></span></a>';
  }

  var hd = $('#site-header');
  if (hd) {
    hd.outerHTML =
      '<a class="skip" href="#main">İçeriğe geç</a>' +
      '<header class="site-header"><div class="wrap">' + brand('index.html') +
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav">Menü</button>' +
      '<nav class="nav" id="nav" aria-label="Ana menü">' +
      nav.map(function (n) {
        return '<a href="' + n[0] + '"' + (page === n[2] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
      }).join('') +
      '<a class="btn" href="iletisim.html">Teklif al</a></nav></div></header>';
    var mb = $('.menu-btn'), nv = $('#nav');
    mb.addEventListener('click', function () {
      var open = nv.classList.toggle('open');
      mb.setAttribute('aria-expanded', open);
    });
  }

  var ft = $('#site-footer');
  if (ft) {
    ft.outerHTML =
      '<footer class="site-footer"><div class="wrap"><div class="cols">' +
      '<div>' + brand('index.html') +
      '<p>' + esc(S.address) + '<br>' + esc(S.city) + '</p></div>' +
      '<div><h3>Sayfalar</h3><ul>' +
      nav.map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + '</a></li>'; }).join('') +
      '<li><a href="iletisim.html">İletişim</a></li></ul></div>' +
      '<div><h3>İletişim</h3><ul>' +
      '<li>' + esc(S.person) + ', ' + esc(S.role) + '</li>' +
      '<li><a href="tel:' + S.phoneHref + '">' + esc(S.phone) + '</a></li>' +
      '<li><a href="mailto:' + S.email + '">' + esc(S.email) + '</a></li></ul></div>' +
      '</div><p class="legal">Bu site bir okul projesi örneğidir. Yat ilanları, fiyatlar, ürünler ve kiralama bilgileri kurgusaldır; gerçek bir satış ya da kiralama teklifi değildir.</p></div></footer>';
  }

  /* ---------- ortak bileşenler ---------- */
  function specList(items) {
    return '<dl class="specs">' + items.map(function (i) {
      return '<div><dt>' + i[0] + '</dt><dd>' + i[1] + '</dd></div>';
    }).join('') + '</dl>';
  }

  function saleRow(y) {
    var flag = y.tag ? '<span class="flag">' + y.tag + '</span>' : '';
    var href = 'iletisim.html?konu=' + encodeURIComponent('Satılık yat') + '&yat=' + encodeURIComponent(y.name);
    return '<li class="row"><div class="thumb">' + Art.profile(y.type) + '</div>' +
      '<div><h3>' + esc(y.name) + flag + '</h3>' +
      '<p class="meta">' + T[y.type] + ', ' + y.year + ' model, ' + esc(y.place) + '</p>' +
      specList([
        ['Boy', nf1.format(y.loa) + ' m'], ['Genişlik', nf1.format(y.beam) + ' m'],
        ['Su çekimi', nf1.format(y.draft) + ' m'], ['Kabin', y.cabins], ['Misafir', y.guests]
      ]) +
      '<p class="note">' + esc(y.note) + '</p></div>' +
      '<div class="buy"><p class="price">' + eur(y.price) + '<small>Satış fiyatı</small></p>' +
      '<a class="btn small" href="' + href + '">' + esc(y.name) + ' için bilgi iste</a></div></li>';
  }

  /* ---------- ana sayfa ---------- */
  if (page === 'home') {
    $('#hero-art').innerHTML = Art.hero();
    $('#services-index').innerHTML = window.SERVICES.map(function (s) {
      return '<li><h3>' + s.name + '</h3><p>' + s.text + '</p><a class="go" href="' + s.link + '">İncele</a></li>';
    }).join('');
    var feat = ['poyraz', 'mavi-yolcu', 'kuzey-isigi'];
    $('#featured').innerHTML = window.SALES.filter(function (y) { return feat.indexOf(y.id) > -1; }).map(saleRow).join('');
    $('#dests').innerHTML = window.DESTS.map(function (d) {
      return '<div><h3>' + d.name + '</h3><p>' + d.text + '</p></div>';
    }).join('');
    $('#part-cats').innerHTML = window.PART_CATS.map(function (c) {
      return '<li><a class="btn ghost small" href="malzeme.html?kat=' + encodeURIComponent(c) + '">' + c + '</a></li>';
    }).join('');
  }

  /* ---------- satılık yatlar ---------- */
  if (page === 'sales') {
    var list = $('#list'), fT = $('#f-type'), fP = $('#f-price'), fL = $('#f-len'), fS = $('#f-sort'), cnt = $('#count');
    fT.innerHTML = '<option value="">Hepsi</option>' + Object.keys(T).map(function (k) { return '<option value="' + k + '">' + T[k] + '</option>'; }).join('');
    function renderSales() {
      var rows = window.SALES.filter(function (y) {
        if (fT.value && y.type !== fT.value) return false;
        if (fP.value && y.price > +fP.value) return false;
        if (fL.value === 's' && y.loa >= 20) return false;
        if (fL.value === 'm' && (y.loa < 20 || y.loa >= 30)) return false;
        if (fL.value === 'l' && y.loa < 30) return false;
        return true;
      });
      var by = fS.value;
      rows.sort(function (a, b) {
        if (by === 'pa') return a.price - b.price;
        if (by === 'pd') return b.price - a.price;
        if (by === 'ld') return b.loa - a.loa;
        return b.year - a.year;
      });
      list.innerHTML = rows.length ? rows.map(saleRow).join('') :
        '<li class="empty">Bu filtrelere uyan ilan yok. Fiyat veya boy sınırını genişletin.</li>';
      cnt.textContent = rows.length + ' ilan';
    }
    [fT, fP, fL, fS].forEach(function (el) { el.addEventListener('change', renderSales); });
    renderSales();
  }

  /* ---------- kiralama ---------- */
  if (page === 'charter') {
    var fleet = $('#fleet'), sel = $('#c-yacht');
    fleet.innerHTML = window.CHARTER.map(function (c) {
      return '<li class="row"><div class="thumb">' + Art.profile(c.type) + '</div>' +
        '<div><h3>' + esc(c.name) + '</h3><p class="meta">' + T[c.type] + ', kalkış: ' + esc(c.base) + '</p>' +
        specList([['Boy', nf1.format(c.loa) + ' m'], ['Kabin', c.cabins], ['Misafir', c.guests], ['Mürettebat', c.crew]]) + '</div>' +
        '<div class="buy"><p class="price">' + eur(c.week) + '<small>Haftalık, sezona göre değişir</small></p>' +
        '<button class="btn small" type="button" data-yacht="' + esc(c.name) + '">' + esc(c.name) + ' için teklif iste</button></div></li>';
    }).join('');
    sel.innerHTML = '<option value="">Henüz seçmedim</option>' + window.CHARTER.map(function (c) {
      return '<option>' + esc(c.name) + '</option>';
    }).join('');
    fleet.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-yacht]');
      if (!b) return;
      sel.value = b.getAttribute('data-yacht');
      $('#teklif').scrollIntoView({ behavior: 'smooth' });
      sel.focus({ preventScroll: true });
    });
    $('#dests').innerHTML = window.DESTS.map(function (d) {
      return '<div><h3>' + d.name + '</h3><p>' + d.text + '</p></div>';
    }).join('');
    $('#charter-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, v = function (n) { return f.elements[n].value || '-'; };
      location.href = mailto('Kiralama teklifi: ' + v('yacht'),
        'Ad soyad: ' + v('name') + '\nE-posta: ' + v('email') + '\nYat: ' + v('yacht') + '\nBölge: ' + v('region') +
        '\nBaşlangıç tarihi: ' + v('start') + '\nSüre (gece): ' + v('nights') + '\nKişi sayısı: ' + v('guests') + '\nNot: ' + v('note'));
    });
  }

  /* ---------- malzeme ---------- */
  if (page === 'parts') {
    var cat = params.get('kat') || '', q = '', quote = [];
    try { quote = JSON.parse(sessionStorage.getItem('quote') || '[]'); } catch (e) { quote = []; }
    var tbody = $('#parts-body'), catsEl = $('#cats'), qList = $('#quote-list'), qBtn = $('#quote-send'), qs = $('#search');
    catsEl.innerHTML = ['Tümü'].concat(window.PART_CATS).map(function (c) {
      var val = c === 'Tümü' ? '' : c;
      return '<li><button type="button" data-cat="' + esc(val) + '" aria-pressed="' + (val === cat) + '">' + c + '</button></li>';
    }).join('');
    function save() { try { sessionStorage.setItem('quote', JSON.stringify(quote)); } catch (e) { /* önemli değil */ } }
    function renderParts() {
      var rows = window.PARTS.filter(function (p) {
        return (!cat || p.cat === cat) && (!q || (p.name + ' ' + p.code).toLowerCase().indexOf(q) > -1);
      });
      tbody.innerHTML = rows.length ? rows.map(function (p) {
        var inList = quote.indexOf(p.code) > -1;
        return '<tr><td class="code">' + p.code + '</td><td>' + esc(p.name) + '</td><td>' + p.cat + '</td>' +
          '<td><span class="stock ' + (p.stock ? 'yes' : 'no') + '">' + (p.stock ? 'Stokta' : 'Sipariş üzerine') + '</span></td>' +
          '<td><button class="btn ghost small" type="button" data-code="' + p.code + '"' + (inList ? ' disabled' : '') + '>' + (inList ? 'Listede' : 'Listeye ekle') + '</button></td></tr>';
      }).join('') : '<tr><td colspan="5" class="empty">Aradığınız ürün listede yok. İletişim sayfasından yazın, sizin için temin edelim.</td></tr>';
      $$('button', catsEl).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cat') === cat); });
    }
    function renderQuote() {
      qList.innerHTML = quote.length ? quote.map(function (code) {
        var p = window.PARTS.filter(function (x) { return x.code === code; })[0];
        return '<li><span>' + esc(p.name) + '</span><button type="button" data-rm="' + code + '">Çıkar</button></li>';
      }).join('') : '<li class="none">Liste boş. Ürünlerin yanındaki düğmeyle ekleyin.</li>';
      qBtn.disabled = !quote.length;
      qBtn.setAttribute('aria-disabled', !quote.length);
    }
    catsEl.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-cat]'); if (!b) return;
      cat = b.getAttribute('data-cat'); renderParts();
    });
    qs.addEventListener('input', function () { q = qs.value.trim().toLowerCase(); renderParts(); });
    tbody.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-code]'); if (!b) return;
      quote.push(b.getAttribute('data-code')); save(); renderParts(); renderQuote();
    });
    qList.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-rm]'); if (!b) return;
      quote = quote.filter(function (c) { return c !== b.getAttribute('data-rm'); });
      save(); renderParts(); renderQuote();
    });
    qBtn.addEventListener('click', function () {
      var lines = quote.map(function (code) {
        var p = window.PARTS.filter(function (x) { return x.code === code; })[0];
        return '- ' + p.code + ' ' + p.name + ' (adet: )';
      });
      location.href = mailto('Yedek parça teklifi', 'Merhaba,\nAşağıdaki ürünler için fiyat teklifi rica ederim.\n\n' + lines.join('\n') + '\n\nAd soyad:\nTelefon:\nYat adı ve modeli:');
    });
    renderParts(); renderQuote();
  }

  /* ---------- hizmetler ---------- */
  if (page === 'services') {
    $('#steps').innerHTML = window.STEPS.map(function (s) {
      return '<li><h3>' + s.name + '</h3><p>' + s.text + '</p></li>';
    }).join('');
  }

  /* ---------- iletişim ---------- */
  if (page === 'contact') {
    var f = $('#contact-form');
    if (params.get('konu')) f.elements.topic.value = params.get('konu');
    if (params.get('yat')) f.elements.message.value = params.get('yat') + ' hakkında bilgi almak istiyorum.';
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { return f.elements[n].value || '-'; };
      location.href = mailto(v('topic') + ': ' + v('name'),
        v('message') + '\n\nAd soyad: ' + v('name') + '\nE-posta: ' + v('email') + '\nTelefon: ' + v('phone'));
    });
  }
})();
