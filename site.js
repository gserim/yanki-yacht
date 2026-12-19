(function () {
  'use strict';
  var S = window.SITE, T = window.TYPES, Art = window.Art, LG = window.LOGO;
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

  /* ---------- logo ---------- */
  function markSvg(cls) {
    return '<svg class="' + (cls || 'lg-mark') + '" viewBox="' + LG.mvb.join(' ') + '" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="' + LG.mark + '"/></svg>';
  }
  function wordSvg(cls) {
    return '<svg class="' + (cls || 'lg-word') + '" viewBox="' + LG.tvb.join(' ') + '" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="' + LG.text + '"/></svg>';
  }
  function lockupSvg(cls) {
    return '<svg class="' + (cls || 'lg-lockup') + '" viewBox="' + LG.lvb.join(' ') + '" role="img" aria-label="Yankı Yacht Design"><g fill="currentColor" fill-rule="evenodd"><path d="' + LG.mark + '"/><path d="' + LG.text + '"/></g></svg>';
  }

  /* ---------- fotoğraf ---------- */
  function img(key, w, alt, cls) {
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + ph(key, w) + '" alt="' + esc(alt == null ? PH[key][2] : alt) +
      '" loading="lazy" decoding="async" onerror="this.classList.add(\'broken\')">';
  }
  function mailto(subject, body) {
    return 'mailto:' + S.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  /* ---------- üst menü ve alt bilgi ---------- */
  var nav = [
    ['index.html', 'Ana sayfa', 'home'],
    ['satilik.html', 'Satılık yatlar', 'sales'],
    ['kiralama.html', 'Kiralama', 'charter'],
    ['tasarim.html', 'Tasarım', 'design'],
    ['malzeme.html', 'Malzeme', 'parts'],
    ['hizmetler.html', 'Hizmetler', 'services'],
    ['hakkimizda.html', 'Hakkımızda', 'about']
  ];

  function brand(href) {
    return '<a class="brand" href="' + href + '" aria-label="Yankı Yacht Design, ana sayfa">' + markSvg() + wordSvg() + '</a>';
  }

  var hd = $('#site-header');
  if (hd) {
    hd.outerHTML =
      '<a class="skip" href="#main">İçeriğe geç</a>' +
      '<header class="site-header"><div class="wrap">' + brand('index.html') +
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav">Menü</button>' +
      '<nav class="nav" id="nav" aria-label="Ana menü">' +
      nav.map(function (n) {
        var cur = page === n[2] || (page === 'yacht' && n[2] === 'sales');
        return '<a href="' + n[0] + '"' + (cur ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
      }).join('') +
      '<a class="btn sand" href="iletisim.html">Teklif al</a></nav></div></header>';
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
      '<div>' + lockupSvg('lg-lockup foot-lockup') +
      '<p class="addr">' + esc(S.address) + '<br>' + esc(S.city) + '</p></div>' +
      '<div><h3>Sayfalar</h3><ul>' +
      nav.map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + '</a></li>'; }).join('') +
      '<li><a href="iletisim.html">İletişim</a></li></ul></div>' +
      '<div><h3>İletişim</h3><ul>' +
      '<li>' + esc(S.person) + ', ' + esc(S.role) + '</li>' +
      '<li><a href="tel:' + S.phoneHref + '">' + esc(S.phone) + '</a></li>' +
      '<li><a href="mailto:' + S.email + '">' + esc(S.email) + '</a></li></ul></div>' +
      '</div><p class="legal">Bu site bir okul projesi örneğidir. Yat ilanları, fiyatlar, ürünler ve kiralama bilgileri kurgusaldır; gerçek bir satış ya da kiralama teklifi değildir. Sitedeki fotoğraflar örnek amaçlıdır ve <a href="hakkimizda.html#gorseller">Unsplash</a> kaynaklıdır; gösterilen kurgusal yatlara ait değildir.</p></div></footer>';
  }

  /* ---------- ışık kutusu ---------- */
  var LB = { el: null, items: [], i: 0, opener: null };
  LB.build = function () {
    if (LB.el) return;
    var d = document.createElement('div');
    d.className = 'lb';
    d.hidden = true;
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.setAttribute('aria-label', 'Fotoğraf görüntüleyici');
    d.innerHTML = '<button type="button" class="lb-x">Kapat</button>' +
      '<button type="button" class="lb-p" aria-label="Önceki fotoğraf">&#8249;</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="lb-n" aria-label="Sonraki fotoğraf">&#8250;</button>';
    document.body.appendChild(d);
    LB.el = d;
    $('.lb-x', d).addEventListener('click', LB.close);
    $('.lb-p', d).addEventListener('click', function () { LB.step(-1); });
    $('.lb-n', d).addEventListener('click', function () { LB.step(1); });
    d.addEventListener('click', function (e) { if (e.target === d || e.target.tagName === 'FIGURE') LB.close(); });
    document.addEventListener('keydown', function (e) {
      if (d.hidden) return;
      if (e.key === 'Escape') LB.close();
      else if (e.key === 'ArrowLeft') LB.step(-1);
      else if (e.key === 'ArrowRight') LB.step(1);
      else if (e.key === 'Tab') {
        var f = $$('button', d).filter(function (b) { return !b.hidden; });
        var idx = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
  };
  LB.show = function () {
    var it = LB.items[LB.i], im = $('img', LB.el);
    im.classList.remove('broken');
    im.onerror = function () { im.classList.add('broken'); };
    im.src = ph(it.key, 1800);
    im.alt = it.cap;
    $('figcaption', LB.el).innerHTML = esc(it.cap) + ' <span class="lb-n-count">' + (LB.i + 1) + ' / ' + LB.items.length + '</span> ' +
      '<a href="' + phPage(it.key) + '" target="_blank" rel="noopener">Unsplash’ta aç</a>';
    $('.lb-p', LB.el).hidden = $('.lb-n', LB.el).hidden = LB.items.length < 2;
  };
  LB.open = function (items, i, opener) {
    LB.build();
    LB.items = items; LB.i = i; LB.opener = opener || null;
    LB.el.hidden = false;
    document.documentElement.classList.add('lb-open');
    LB.show();
    $('.lb-x', LB.el).focus();
  };
  LB.step = function (d) { LB.i = (LB.i + d + LB.items.length) % LB.items.length; LB.show(); };
  LB.close = function () {
    LB.el.hidden = true;
    document.documentElement.classList.remove('lb-open');
    if (LB.opener && document.contains(LB.opener)) LB.opener.focus();
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]');
    if (!b) return;
    e.preventDefault();
    var scope = b.closest('[data-lbgroup]') || document;
    var els = $$('[data-lb]', scope).filter(function (x) { return !x.hidden && !x.closest('[hidden]'); });
    var items = els.map(function (x) { return { key: x.getAttribute('data-lb'), cap: x.getAttribute('data-cap') || PH[x.getAttribute('data-lb')][2] }; });
    LB.open(items, Math.max(0, els.indexOf(b)), b);
  });

  /* ---------- ortak bileşenler ---------- */
  function specList(items) {
    return '<dl class="specs">' + items.map(function (i) {
      return '<div><dt>' + i[0] + '</dt><dd>' + i[1] + '</dd></div>';
    }).join('') + '</dl>';
  }
  function yhref(id) { return 'yat.html?id=' + encodeURIComponent(id); }
  function byId(id) { return window.SALES.filter(function (y) { return y.id === id; })[0]; }

  function saleRow(y) {
    var flag = y.tag ? '<span class="flag">' + y.tag + '</span>' : '';
    var href = 'iletisim.html?konu=' + encodeURIComponent('Satılık yat') + '&yat=' + encodeURIComponent(y.name);
    return '<li class="row"><a class="thumb" href="' + yhref(y.id) + '" aria-label="' + esc(y.name) + ' ilanını aç">' + img(y.ext[0], 720, T[y.type] + ' ' + y.name) + '</a>' +
      '<div><h3><a href="' + yhref(y.id) + '">' + esc(y.name) + '</a>' + flag + '</h3>' +
      '<p class="meta">' + T[y.type] + ', ' + y.year + ' model, ' + esc(y.place) + '</p>' +
      specList([
        ['Boy', nf1.format(y.loa) + ' m'], ['Genişlik', nf1.format(y.beam) + ' m'],
        ['Su çekimi', nf1.format(y.draft) + ' m'], ['Kabin', y.cabins], ['Misafir', y.guests]
      ]) +
      '<p class="note">' + esc(y.note) + '</p></div>' +
      '<div class="buy"><p class="price">' + eur(y.price) + '<small>Satış fiyatı</small></p>' +
      '<a class="btn small" href="' + yhref(y.id) + '">İç mekânı incele</a>' +
      '<a class="textlink" href="' + href + '">Bilgi iste</a></div></li>';
  }

  function yCard(y) {
    return '<li class="ycard"><a href="' + yhref(y.id) + '"><span class="ph">' + img(y.ext[0], 800, T[y.type] + ' ' + y.name) + '</span>' +
      '<h3>' + esc(y.name) + (y.tag ? '<span class="flag">' + y.tag + '</span>' : '') + '</h3>' +
      '<p class="meta">' + T[y.type] + ', ' + nf1.format(y.loa) + ' m, ' + y.year + ' model, ' + esc(y.place) + '</p>' +
      '<p class="price">' + eur(y.price) + '</p></a></li>';
  }

  window.YY = { $: $, $$: $$, nf: nf, nf1: nf1, eur: eur, esc: esc, img: img, mailto: mailto, specList: specList, yCard: yCard, yhref: yhref, byId: byId, LB: LB, params: params };

  /* ---------- ana sayfa ---------- */
  if (page === 'home') {
    var hr = $('#hero-photo');
    if (hr) hr.innerHTML = '<img src="' + ph('mo1', 2000) + '" alt="Açık denizde beyaz motor yat" fetchpriority="high" onerror="this.classList.add(\'broken\')">';
    var hl = $('#hero-logo');
    if (hl) hl.innerHTML = lockupSvg('lg-lockup hero-lockup');
    var hp = $('#intro-photo');
    if (hp) hp.innerHTML = img('mo7', 1100, 'Gün batımında marinada motor yat');
    $('#services-index').innerHTML = window.SERVICES.map(function (s) {
      return '<li><h3>' + s.name + '</h3><p>' + s.text + '</p><a class="go" href="' + s.link + '">İncele</a></li>';
    }).join('');
    var feat = ['poyraz', 'mavi-yolcu', 'kuzey-isigi'];
    $('#featured').innerHTML = feat.map(function (id) { return yCard(byId(id)); }).join('');
    var mos = [
      ['sal1', 'Salon: açık tonlu paneller ve kıvrımlı hatlar'],
      ['kab2', 'Ana kabin: yatak başı paneli ve gizli aydınlatma'],
      ['ban1', 'Banyo: koyu mermer ve ahşap lavabo dolabı'],
      ['sal4', 'Yemek alanı: salon ve denizle aynı hizada'],
      ['muf2', 'Mutfak: kıvrımlı, ahşap kaplı dolap hatları']
    ];
    $('#mosaic').innerHTML = mos.map(function (m, i) {
      return '<li class="m' + i + '"><button type="button" data-lb="' + m[0] + '" data-cap="' + esc(m[1]) + '">' + img(m[0], i === 0 ? 1100 : 700, m[1]) + '<span>' + m[1] + '</span></button></li>';
    }).join('');
    var cr = [
      ['pus1', 'Pirinç pusula gülü', 'Seyir aletleri el işi pirinçten, kullanıldıkça kararır ve karakter kazanır.'],
      ['tik3', 'Tik güverte', 'Derzler elle doldurulur, güverte güneşe ve tuzlu suya yıllarca dayanır.'],
      ['tik5', 'Paslanmaz donanım', 'Kapaklar ve menteşeler tuzlu suya göre seçilir.'],
      ['pus5', 'Pirinç fener', 'Gece seyri için çalışan, ama salonda da güzel duran parçalar.']
    ];
    $('#craft').innerHTML = cr.map(function (c) {
      return '<li><button type="button" data-lb="' + c[0] + '" data-cap="' + esc(c[1]) + '">' + img(c[0], 700, c[1]) + '</button><h3>' + c[1] + '</h3><p>' + c[2] + '</p></li>';
    }).join('');
    var ha = $('#hero-art');
    if (ha) ha.innerHTML = Art.hero();
    $('#steps').innerHTML = window.STEPS.map(function (s) {
      return '<li><h3>' + s.name + '</h3><p>' + s.text + '</p></li>';
    }).join('');
    $('#dests').innerHTML = window.DESTS.map(function (d) {
      return '<li><span class="ph">' + img(d.photo, 700, d.name + ' manzarası') + '</span><h3>' + d.name + '</h3><p>' + d.text + '</p></li>';
    }).join('');
    $('#part-cats').innerHTML = window.PART_CATS.map(function (c) {
      return '<li><a class="btn ghost small" href="malzeme.html?kat=' + encodeURIComponent(c) + '">' + c + '</a></li>';
    }).join('');
  }

  /* ---------- satılık yatlar ---------- */
  if (page === 'sales') {
    var list = $('#list'), fT = $('#f-type'), fP = $('#f-price'), fL = $('#f-len'), fS = $('#f-sort'), cnt = $('#count');
    fT.innerHTML = '<option value="">Hepsi</option>' + Object.keys(T).map(function (k) { return '<option value="' + k + '">' + T[k] + '</option>'; }).join('');
    var renderSales = function () {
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
    };
    [fT, fP, fL, fS].forEach(function (el) { el.addEventListener('change', renderSales); });
    renderSales();
  }

  /* ---------- kiralama ---------- */
  if (page === 'charter') {
    var fleet = $('#fleet'), sel = $('#c-yacht');
    fleet.innerHTML = window.CHARTER.map(function (c) {
      var y = byId(c.id);
      return '<li class="row"><a class="thumb" href="' + yhref(c.id) + '" aria-label="' + esc(c.name) + ' iç mekânını incele">' + img(y.ext[0], 720, T[c.type] + ' ' + c.name) + '</a>' +
        '<div><h3><a href="' + yhref(c.id) + '">' + esc(c.name) + '</a></h3><p class="meta">' + T[c.type] + ', kalkış: ' + esc(c.base) + '</p>' +
        specList([['Boy', nf1.format(c.loa) + ' m'], ['Kabin', c.cabins], ['Misafir', c.guests], ['Mürettebat', c.crew]]) +
        '<p class="note"><a href="' + yhref(c.id) + '#tur">Kabinleri ve iç mekânı gör</a></p></div>' +
        '<div class="buy"><p class="price">' + eur(c.week) + '<small>Haftalık, sezona göre değişir</small></p>' +
        '<button class="btn small" type="button" data-yacht="' + esc(c.name) + '">' + esc(c.name) + ' için teklif iste</button></div></li>';
    }).join('');
    sel.innerHTML = '<option value="">Henüz seçmedim</option>' + window.CHARTER.map(function (c) {
      return '<option>' + esc(c.name) + '</option>';
    }).join('');
    if (params.get('yat')) sel.value = params.get('yat');
    fleet.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-yacht]');
      if (!b) return;
      sel.value = b.getAttribute('data-yacht');
      $('#teklif').scrollIntoView({ behavior: 'smooth' });
      sel.focus({ preventScroll: true });
    });
    $('#dests').innerHTML = window.DESTS.map(function (d) {
      return '<li><span class="ph">' + img(d.photo, 700, d.name + ' manzarası') + '</span><h3>' + d.name + '</h3><p>' + d.text + '</p></li>';
    }).join('');
    $('#charter-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, v = function (n) { return f.elements[n].value || '-'; };
      location.href = mailto('Kiralama teklifi: ' + v('yacht'),
        'Ad soyad: ' + v('name') + '\nE-posta: ' + v('email') + '\nYat: ' + v('yacht') + '\nBölge: ' + v('region') +
        '\nBaşlangıç tarihi: ' + v('start') + '\nSüre (gece): ' + v('nights') + '\nKişi sayısı: ' + v('guests') + '\nNot: ' + v('note'));
    });
  }

  /* ---------- tasarım portföyü ---------- */
  if (page === 'design') {
    var CATS = [['', 'Tümü'], ['dis', 'Dış tasarım'], ['ic', 'İç mekân'], ['mobilya', 'Mobilya'], ['detay', 'Detay işçilik']];
    var WORK = [
      ['mo1', 'dis', 'Motor yat: uzun, alçak siluet ve geniş arka güverte'],
      ['mo6', 'dis', 'Büyük motor yat: üç güverteli düzen, sade çizgiler'],
      ['sa4', 'dis', 'Yelkenli: kokpit ve ip düzeni dümenciye göre kuruldu'],
      ['ka1', 'dis', 'Katamaran: iki gövde arasında geniş ortak alan'],
      ['gu1', 'dis', 'Gulet: geleneksel pruva, çağdaş iç mekân'],
      ['mo7', 'dis', 'Marinada akşam ışığında motor yat'],
      ['mo5', 'dis', 'Koyda demirli yat, havadan'],
      ['sal1', 'ic', 'Salon: açık tonlu paneller ve kıvrımlı hatlar'],
      ['sal3', 'ic', 'Ahşap kaplı iç mekân ve merdiven'],
      ['kos1', 'ic', 'Kaptan köşkü: seyir aletleri tek konsolda'],
      ['kab2', 'ic', 'Ana kabin: yatak başı paneli ve gizli aydınlatma'],
      ['kab4', 'ic', 'Ahşap kaplı kabin'],
      ['ban1', 'ic', 'Banyo: koyu mermer ve ahşap lavabo dolabı'],
      ['ban4', 'ic', 'Çift lavabolu mermer banyo'],
      ['muf1', 'ic', 'Mutfak: ahşap dolaplar, taş tezgâh'],
      ['sal2', 'mobilya', 'Salon oturma grubu: sabit, derin ve rahat'],
      ['sal4', 'mobilya', 'Yemek masası ve sandalyeler'],
      ['muf2', 'mobilya', 'Kıvrımlı dolap hatları, ahşap kaplama'],
      ['kab1', 'mobilya', 'Yatak başı paneli ve komodinler'],
      ['ill1', 'mobilya', 'Yuvarlak lombanın etrafında çekmece ve perde düzeni'],
      ['pus1', 'detay', 'Pirinç pusula gülü'],
      ['pus3', 'detay', 'Pirinç pusula, gimbal yuvası'],
      ['pus5', 'detay', 'Pirinç fener ve pusula'],
      ['tik1', 'detay', 'Tik güverte ve ahşap detaylar'],
      ['tik3', 'detay', 'Tik pruva güvertesi'],
      ['tik5', 'detay', 'Tik üzerinde paslanmaz kapak'],
      ['tik7', 'detay', 'Pruvada halat ve tik'],
      ['tik8', 'detay', 'Güverte donanımı']
    ];
    var cur = params.get('kat') || '';
    var gal = $('#work'), fb = $('#work-filters');
    fb.innerHTML = CATS.map(function (c) { return '<li><button type="button" data-c="' + c[0] + '" aria-pressed="false">' + c[1] + '</button></li>'; }).join('');
    var renderWork = function () {
      var seen = {};
      var rows = WORK.filter(function (w) {
        if (cur) return w[1] === cur;
        if (seen[w[0]]) return false;
        seen[w[0]] = 1; return true;
      });
      gal.innerHTML = rows.map(function (w) {
        return '<li><button type="button" data-lb="' + w[0] + '" data-cap="' + esc(w[2]) + '">' + img(w[0], 800, w[2]) + '<span>' + w[2] + '</span></button></li>';
      }).join('');
      $$('button', fb).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-c') === cur); });
      $('#work-count').textContent = rows.length + ' görsel';
    };
    fb.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]'); if (!b) return;
      cur = b.getAttribute('data-c'); renderWork();
    });
    renderWork();
    var ha2 = $('#hero-art');
    if (ha2) ha2.innerHTML = Art.hero();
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
    var save = function () { try { sessionStorage.setItem('quote', JSON.stringify(quote)); } catch (e) { /* önemli değil */ } };
    var renderParts = function () {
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
    };
    var renderQuote = function () {
      qList.innerHTML = quote.length ? quote.map(function (code) {
        var p = window.PARTS.filter(function (x) { return x.code === code; })[0];
        return '<li><span>' + esc(p.name) + '</span><button type="button" data-rm="' + code + '">Çıkar</button></li>';
      }).join('') : '<li class="none">Liste boş. Ürünlerin yanındaki düğmeyle ekleyin.</li>';
      qBtn.disabled = !quote.length;
      qBtn.setAttribute('aria-disabled', !quote.length);
    };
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
    var sp = $('#svc-photo');
    if (sp) sp.innerHTML = img('sal3', 1100, 'Ahşap kaplamalı iç mekân');
  }

  var al = $('#about-logo');
  if (al) al.innerHTML = lockupSvg('lg-lockup');

  /* ---------- hakkımızda: görsel kaynakları ---------- */
  var cr2 = $('#credits');
  if (cr2) {
    cr2.innerHTML = Object.keys(window.PH).map(function (k) {
      return '<li><a href="' + phPage(k) + '" target="_blank" rel="noopener">' + esc(window.PH[k][2]) + '</a></li>';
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
