(function () {
  'use strict';
  var Y = window.YY, T = window.TYPES;
  var $ = Y.$, $$ = Y.$$, esc = Y.esc, nf1 = Y.nf1, nf = Y.nf, img = Y.img;
  var root = $('#yacht-root');
  var y = Y.byId(Y.params.get('id') || '');

  if (!y) {
    document.title = 'İlan bulunamadı | Yankı Yacht Design';
    root.innerHTML = '<section class="section"><div class="wrap"><h1>İlan bulunamadı</h1><p style="margin-top:1rem">Bu ilan yayından kalkmış ya da bağlantı hatalı olabilir.</p><a class="btn" href="satilik.html">Tüm satılık yatlara dön</a></div></section>';
    return;
  }

  var st = window.STYLES[y.style];
  var A = y.loa * y.beam;                       // yaklaşık yerleşim alanı, m²
  var m2 = function (v) { return nf1.format(v) + ' m²'; };
  var yi = window.SALES.indexOf(y);
  var charter = window.CHARTER.filter(function (c) { return c.id === y.id; })[0];
  var baths = y.loa < 14 ? 1 : (y.loa < 18 ? 2 : y.cabins);
  var ceil = { motor: '2,15 m', gulet: '2,05 m', sail: '1,95 m', cat: '2,10 m' }[y.type];
  var f = { motor: 0.22, gulet: 0.2, sail: 0.15, cat: 0.24 }[y.type];

  document.title = y.name + ', ' + T[y.type] + ' | Yankı Yacht Design';
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', y.name + ': ' + nf1.format(y.loa) + ' m ' + T[y.type].toLowerCase() + ', ' + y.cabins + ' kabin. Fotoğraflar, iç mekân turu ve teknik özellikler.');

  /* ---------- odalar ---------- */
  function rotate(arr) { var k = yi % arr.length; return arr.slice(k).concat(arr.slice(0, k)); }

  var salonExtra = {
    motor: 'Zemin arka güverteyle aynı seviyede; arka kapı açıldığında salon ve kokpit tek bir mekân gibi kullanılıyor.',
    gulet: 'Tavan kirişleri ve yan camlar, geleneksel gulet salonunun sıcaklığını korurken içeri daha fazla ışık alıyor.',
    sail: 'Mobilyalar seyirde de güvenli olacak şekilde zemine sabitlendi; oturma grubu gerektiğinde seyir yatağına dönüşüyor.',
    cat: 'Salon iki gövdenin arasındaki köprü güvertesinde; tavandan zemine uzanan camlar deniz seviyesinde bir manzara veriyor.'
  }[y.type];
  var galleyExtra = {
    motor: 'Mürettebatla misafirlerin birbirine karışmadan çalışabilmesi için mutfağın servis geçişi ayrı tutuldu.',
    gulet: 'Mutfak, gulet işletmesine göre tasarlandı: ocak ve soğutma alanı kalabalık sofralar için büyük tutuldu.',
    sail: 'Ocak, yatma açısına göre dengelenen askı üzerinde; her çekmecede seyirde açılmayı önleyen kilit var.',
    cat: 'Mutfak, salona bakan açık bir tezgâhla düzenlendi; yemek hazırlayan kişi sohbetin dışında kalmıyor.'
  }[y.type];
  var helmText = {
    motor: 'Kaptan köşkü, çevreye geniş görüş sağlayacak yükseklikte. Radar, harita plotteri ve otopilot tek konsolda toplandı; koltuk ve pedlere ' + st.kumas.split(' ve ')[0] + ' döşeme seçildi.',
    gulet: 'Dümen ve seyir masası kıç güvertede, gölgelikli bir köşede. Kaptan, misafirleri rahatsız etmeden hem seyri hem de güverteyi görebiliyor.',
    sail: 'Seyir masası içeride, dümen ve göstergeler kokpitte. İki alanı birlikte tasarladık: harita kâğıdının üstüne bakmadan da rota kontrolü yapılabiliyor.',
    cat: 'Dümen, köprü güvertesinin üstünde, iki gövdeyi de görecek yükseklikte. Yelken kontrolleri dümenciye uzanabileceği mesafede toplandı.'
  }[y.type];
  var masterExtra = {
    motor: 'Yatak, yatın ön tarafında ve geniş yan camlara bakıyor; hacim, güverteye açılan ayrı bir kapıyla ayrılabiliyor.',
    gulet: 'Ana kabin kıçta, tüm genişliği kullanan bir hacim; arka pencerelerden gün batımını görebilirsiniz.',
    sail: 'Ana kabin pruvada, V biçimli yatakla; dolap ve çekmeceler yatağın altında sıralanıyor.',
    cat: 'Ana kabin kendi gövdesinin tamamını kullanıyor; yatağın iki yanından geçilebiliyor.'
  }[y.type];
  var guestN = y.cabins - 1;

  var ROOMS = [
    { id: 'salon', ad: 'Salon', alan: A * f, photos: rotate(st.rooms.salon),
      baslik: 'Salon, yatın günlük yaşam merkezi',
      metin: [
        st.agac.charAt(0).toUpperCase() + st.agac.slice(1) + ' kaplı paneller, ' + st.kumas + ' döşemeli oturma grubu ve ' + st.metal + ' detaylar ' + st.renk + ' bir palet kuruyor. ' + st.isik.charAt(0).toUpperCase() + st.isik.slice(1) + ' aydınlatma akşamları hacmi yumuşatıyor.',
        salonExtra, y.dnote
      ],
      ozellik: [['Alan', m2(A * f)], ['Tavan yüksekliği', ceil], ['Kaplama', st.agac], ['Döşeme', st.kumas], ['Zemin', st.doseme], ['Metal', st.metal], ['Aydınlatma', st.isik]] },
    { id: 'mutfak', ad: 'Mutfak', alan: A * f * 0.38, photos: rotate(st.rooms.mutfak),
      baslik: 'Mutfak, işleyen bir çalışma alanı',
      metin: [
        'Dolap hatları ' + st.agac + ' kaplamayla örüldü; ocak, fırın, buzdolabı ve derin dondurucu sık kullanılan bir çalışma üçgeninde yer alıyor.',
        galleyExtra
      ],
      ozellik: [['Alan', m2(A * f * 0.38)], ['Tezgâh', { klasik: 'Granit', modern: 'Mineral kompozit', sicak: 'Kuvars' }[y.style]], ['Dolap', st.agac], ['Ocak ve fırın', 'Dört gözlü ocak, ankastre fırın'], ['Soğutma', 'Buzdolabı ve derin dondurucu'], ['Depolama', 'Sürgülü çekmeceler, nem emici raflar']] },
    { id: 'kosk', ad: y.type === 'sail' ? 'Seyir masası ve dümen' : 'Kaptan köşkü', alan: A * (y.type === 'sail' ? 0.04 : 0.055), photos: rotate(st.rooms.kosk),
      baslik: y.type === 'sail' ? 'Seyir masası ve dümen' : 'Kaptan köşkü, seyrin komuta noktası',
      metin: [helmText, 'Kullanılan pusula ' + (y.style === 'modern' ? 'dijital' : 'pirinç, gimbal yuvalı') + '; ' + st.metal + ' kapak ve tutamaklar tuzlu havaya göre seçildi.'],
      ozellik: [['Alan', m2(A * (y.type === 'sail' ? 0.04 : 0.055))], ['Seyir', 'Radar, harita plotteri, AIS, VHF'], ['Otopilot', 'Var'], ['Pusula', y.style === 'modern' ? 'Dijital' : 'Pirinç, gimbal yuvalı'], ['Koltuk', st.kumas.split(' ve ')[0]]] },
    { id: 'misafir', ad: 'Misafir kabinleri', alan: A * 0.075 * guestN, photos: rotate(st.rooms.misafir),
      baslik: guestN + ' misafir kabini, her biri kendi hacminde',
      metin: [
        'Kabinler çift kişilik ya da iki tek kişilik yatak olarak düzenlenebiliyor. ' + st.agac.charAt(0).toUpperCase() + st.agac.slice(1) + ' kaplı dolaplar, ' + st.renk + ' renk düzeni ve yatak başı okuma lambaları ortak bir dil taşıyor.',
        'Lombalardan ve açılır kapaklardan gelen havalandırma sayesinde kabinler sıcak havada da serin kalıyor.'
      ],
      ozellik: [['Kabin sayısı', guestN], ['Kabin başı alan', m2(A * 0.075)], ['Yatak', '2 tek ya da 1 çift kişilik'], ['Dolap', st.agac], ['Klima', y.type === 'sail' ? 'Opsiyonel' : 'Her kabinde ayrı']] },
    { id: 'banyo', ad: 'Banyo', alan: A * 0.04 * baths, photos: rotate(st.rooms.banyo),
      baslik: baths + ' banyo, ıslak ve kuru alan ayrı',
      metin: [
        { klasik: 'Beyaz mermer yüzeyler ve maun lavabo dolabı, klasik bir yat banyosunun sıcaklığını veriyor.', modern: 'Açık gri mermer ve fırçalı çelik armatürler, banyoyu hafif ve temiz gösteriyor.', sicak: 'Koyu damarlı mermer ve mat bronz armatürler, banyoya sakin ve koyu bir ton katıyor.' }[y.style],
        'Duş alanı ayrı bir camla ayrıldı; sessiz egzoz fanı ve ısıtmalı havlu askısı standart.'
      ],
      ozellik: [['Banyo sayısı', baths], ['Alan (toplam)', m2(A * 0.04 * baths)], ['Yüzey', { klasik: 'Beyaz mermer', modern: 'Açık gri mermer', sicak: 'Koyu damarlı mermer' }[y.style]], ['Armatür', st.metal], ['Duş', 'Ayrı duş kabini'], ['Havalandırma', 'Sessiz egzoz fanı']] },
    { id: 'ana', ad: 'Ana kabin', alan: A * (y.type === 'sail' ? 0.09 : 0.17), photos: rotate(st.rooms.ana),
      baslik: 'Ana kabin, yatın en sakin köşesi',
      metin: [
        st.agac.charAt(0).toUpperCase() + st.agac.slice(1) + ' yatak başı paneli, ' + st.kumas + ' yatak örtüsü ve gizli ' + st.isik.split(',')[0] + ' aydınlatma, kabine otel odası dinginliği veriyor.',
        masterExtra
      ],
      ozellik: [['Alan', m2(A * (y.type === 'sail' ? 0.09 : 0.17))], ['Yatak', y.type === 'sail' ? 'V yatak, 160 × 190 cm' : 'Çift kişilik, 160 × 200 cm'], ['Yatak başı', st.agac], ['Döşeme', st.kumas], ['Banyo', 'Kabine bağlı'], ['Dolap', 'Kıyafet dolabı ve çekmeceler']] },
    { id: 'guverte', ad: y.type === 'sail' ? 'Kokpit' : 'Güverte', alan: A * 0.3, photos: rotate(st.rooms.guverte),
      baslik: y.type === 'sail' ? 'Kokpit ve güverte' : 'Arka güverte ve açık yaşam alanları',
      metin: [
        'Güverte tik döşeli; derzler elle doldurulur ve yüzey güneşe ve tuzlu suya yıllarca dayanır. ' + (y.type === 'sail' ? 'Kokpitte yemek masası ve dümenci koltuğu birlikte düşünüldü.' : 'Arka güvertedeki yemek masası salonun uzantısı gibi kullanılıyor.'),
        { motor: 'Pruvada güneşlenme minderi, ' + (y.loa >= 24 ? 'flybridge’de bar ve açık yemek alanı ' : 'üst güvertede gölgelikli oturma alanı ') + 've kıçta yüzme platformu var.', gulet: 'Pruva güvertesinde güneşlenme minderleri, kıçta gölgelikli geniş yemek masası ve yüzme platformu var.', sail: 'Pruvada güneşlenme alanı, kıçta yüzme platformu ve sabit bir kokpit masası var.', cat: 'Ağ trambolini, pruva güneşlenme alanı ve kıçta yüzme platformu katamaranın en çok kullanılan alanlarını oluşturuyor.' }[y.type]
      ],
      ozellik: [['Alan', m2(A * 0.3)], ['Zemin', 'Tik'], ['Yemek alanı', Math.min(y.guests + 2, 12) + ' kişilik açık masa'], ['Gölgelik', y.type === 'sail' ? 'Bimini' : 'Sert gölgelik'], ['Yüzme platformu', 'Var, merdivenli']] }
  ];

  /* ---------- şematik yerleşim planı ---------- */
  var PL = { x0: 40, y0: 30, w: 740, h: 170 };
  var PLAN = {
    guverte: { rects: [[0, 0, .17, 1]], label: [.085, .5] },
    salon: { rects: [[.17, 0, .42, 1]], label: [.295, .5] },
    mutfak: { rects: [[.42, 0, .57, .5]], label: [.495, .25] },
    kosk: { rects: [[.42, .5, .57, 1]], label: [.495, .75] },
    misafir: { rects: [[.57, 0, .74, .5], [.57, .5, .74, 1]], label: [.655, .25] },
    banyo: { rects: [[.74, 0, .85, 1]], label: [.795, .5] },
    ana: { rects: [[.85, 0, 1, 1]], label: [.925, .5] }
  };
  function hullPath() {
    if (y.type === 'cat') return 'M40,30 L690,30 C740,34 770,50 780,64 L690,98 L690,132 L780,166 C770,180 740,196 690,200 L40,200 Z';
    return 'M40,30 L600,30 C700,30 770,86 782,115 C770,144 700,200 600,200 L40,200 Z';
  }
  function planSvg(active) {
    var out = '<svg class="plan" viewBox="0 0 820 230" role="group" aria-label="Şematik yerleşim planı. Bir bölüme tıklayarak turda o bölümü açın.">' +
      '<defs><clipPath id="hullclip"><path d="' + hullPath() + '"/></clipPath></defs><g clip-path="url(#hullclip)">';
    ROOMS.forEach(function (r) {
      var p = PLAN[r.id];
      out += '<g class="pr' + (r.id === active ? ' on' : '') + '" data-room="' + r.id + '" tabindex="0" role="button" aria-label="' + esc(r.ad) + '" aria-pressed="' + (r.id === active) + '">';
      p.rects.forEach(function (q) {
        out += '<rect x="' + (PL.x0 + q[0] * PL.w).toFixed(1) + '" y="' + (PL.y0 + q[1] * PL.h).toFixed(1) + '" width="' + ((q[2] - q[0]) * PL.w).toFixed(1) + '" height="' + ((q[3] - q[1]) * PL.h).toFixed(1) + '"/>';
      });
      out += '</g>';
    });
    out += '</g><path class="hull" d="' + hullPath() + '"/>';
    ROOMS.forEach(function (r) {
      var p = PLAN[r.id];
      out += '<text class="pl' + (r.id === active ? ' on' : '') + '" x="' + (PL.x0 + p.label[0] * PL.w).toFixed(1) + '" y="' + (PL.y0 + p.label[1] * PL.h + 4).toFixed(1) + '" text-anchor="middle">' + esc({ misafir: 'Kabinler', kosk: y.type === 'sail' ? 'Seyir' : 'Köşk', guverte: y.type === 'sail' ? 'Kokpit' : 'Güverte', ana: 'Ana kabin' }[r.id] || r.ad) + '</text>';
    });
    out += '<text class="bow" x="804" y="118" text-anchor="middle">Pruva</text><text class="bow" x="20" y="118" text-anchor="middle">Kıç</text></svg>';
    return out;
  }

  /* ---------- teknik veri ---------- */
  var engines = {
    motor: y.loa >= 30 ? '2 × 1.800 hp dizel' : (y.loa >= 24 ? '2 × 1.200 hp dizel' : '2 × 800 hp dizel'),
    gulet: y.loa >= 25 ? '1 × 500 hp dizel' : '1 × 360 hp dizel',
    sail: y.loa >= 14 ? '1 × 110 hp saf dizel' : '1 × 75 hp saf dizel',
    cat: '2 × 57 hp saf dizel'
  }[y.type];
  var speed = { motor: y.loa >= 30 ? '16 knot seyir, 20 knot azami' : '18 knot seyir, 24 knot azami', gulet: '8 knot seyir, 10 knot azami', sail: '6–7 knot seyir (yelkenle), 8 knot (makineyle)', cat: '7–8 knot seyir (yelkenle), 8 knot (makineyle)' }[y.type];
  var hull = { motor: 'Cam elyaf takviyeli polyester (GRP), sandviç yapı', gulet: 'Ahşap (maun ve kayın), epoksi kaplı', sail: 'Cam elyaf takviyeli polyester (GRP)', cat: 'Karbon takviyeli sandviç yapı' }[y.type];
  var r50 = function (v) { return Math.round(v / 50) * 50; };
  var fuel = { motor: y.loa * y.loa * 15, gulet: y.loa * y.loa * 8, sail: y.loa * y.loa * 3, cat: y.loa * y.loa * 4 }[y.type];
  var crew = y.type === 'motor' ? (y.loa >= 30 ? 3 : (y.loa >= 24 ? 2 : 1)) : (y.type === 'gulet' ? (y.loa >= 25 ? 3 : 2) : 0);
  var specs = [
    ['Tip', T[y.type]], ['Boy', nf1.format(y.loa) + ' m'], ['Genişlik', nf1.format(y.beam) + ' m'], ['Su çekimi', nf1.format(y.draft) + ' m'],
    ['Model yılı', y.year], ['Gövde', hull], ['Ana makine', engines], ['Hız', speed],
    ['Yakıt deposu', nf.format(r50(fuel)) + ' L'], ['Tatlı su', nf.format(r50(y.loa * y.loa * 5)) + ' L'],
    ['Kabin', y.cabins], ['Banyo', baths], ['Misafir', y.guests], ['Mürettebat kabini', crew ? crew + ' kişilik' : 'Yok'],
    ['Bayrak', 'Türkiye'], ['Konum', y.place]
  ];
  var equip = {
    motor: ['Stabilizatör', 'Pruva pervanesi', 'Radar, harita plotteri, AIS', (y.loa >= 24 ? '21' : '12') + ' kVA jeneratör', 'Tüm kabinlerde klima', 'Tender ve vinç', 'Uydu internet'],
    gulet: ['Ana yelken ve flok takımı', 'Pruva pervanesi', 'Radar, harita plotteri, AIS', '12 kVA jeneratör', 'Tüm kabinlerde klima', 'Tender', 'Gölgelikli yemek alanı'],
    sail: ['Ana yelken, jenova ve gennaker', 'Pruva pervanesi', 'Harita plotteri, AIS, VHF', 'Güneş paneli', 'Seyir otopilotu', 'Tender', 'Bimini'],
    cat: ['Ana yelken ve jenova', 'Güneş panelleri', 'Lityum akü paketi', 'Harita plotteri, AIS, VHF', 'Su yapıcı', 'Tender', 'Ağ trambolini']
  }[y.type];
  if (y.loa >= 24 && y.type === 'motor') equip.push('Flybridge’de açık yemek alanı');

  /* ---------- sayfa ---------- */
  var gal = y.ext.slice();
  ROOMS.forEach(function (r) { gal.push(r.photos[0]); });
  var galCap = function (k, i) { return i < y.ext.length ? y.name + ', dış görünüm' : y.name + ', ' + ROOMS[i - y.ext.length].ad.toLowerCase(); };
  var tourPhoto = function (r, k) { return '<button type="button" class="tour-main" data-lb="' + k + '" data-cap="' + esc(y.name + ', ' + r.ad.toLowerCase()) + '">' + img(k, 1300, y.name + ', ' + r.ad.toLowerCase()) + '<span>Büyüt</span></button>'; };

  var buyHtml = '<p class="price">' + Y.eur(y.price) + '<small>Satış fiyatı</small></p>' +
    '<a class="btn" href="#gorusme">Görüntüleme talep et</a>' +
    (charter ? '<p class="charter-note">Kiralamaya da açık: haftalık ' + Y.eur(charter.week) + ' <a href="kiralama.html?yat=' + encodeURIComponent(y.name) + '#teklif">Kiralama teklifi iste</a></p>' : '');

  root.innerHTML =
    '<section class="yhead"><div class="wrap">' +
    '<p class="crumb"><a href="satilik.html">Satılık yatlar</a> / ' + esc(y.name) + '</p>' +
    '<div class="yhead-grid"><div><h1>' + esc(y.name) + (y.tag ? '<span class="flag">' + y.tag + '</span>' : '') + '</h1>' +
    '<p class="meta">' + T[y.type] + ', ' + y.year + ' model, ' + esc(y.place) + '</p>' +
    '<p class="lead">' + esc(y.note) + '</p></div><div class="buy">' + buyHtml + '</div></div></div></section>' +

    '<section class="ygal"><div class="wrap" data-lbgroup>' +
    '<div class="ygal-grid">' + gal.slice(0, 5).map(function (k, i) {
      return '<button type="button" class="g' + i + '" data-lb="' + k + '" data-cap="' + esc(galCap(k, i)) + '">' + img(k, i === 0 ? 1400 : 700, galCap(k, i)) + '</button>';
    }).join('') + '</div>' +
    '<div class="ygal-all">' + gal.slice(5).map(function (k, i) {
      return '<button type="button" data-lb="' + k + '" data-cap="' + esc(galCap(k, i + 5)) + '"></button>';
    }).join('') + '</div>' +
    '<p class="ygal-foot"><a class="textlink" href="#tur">İç mekân turuna geç</a><button type="button" class="textbtn" id="all-photos">Tüm fotoğraflar (' + gal.length + ')</button></p>' +
    '<p class="foot-note">Fotoğraflar örnek amaçlıdır ve bu kurgusal ilana ait değildir.</p></div></section>' +

    '<section class="section"><div class="wrap">' +
    Y.specList([['Boy', nf1.format(y.loa) + ' m'], ['Genişlik', nf1.format(y.beam) + ' m'], ['Su çekimi', nf1.format(y.draft) + ' m'], ['Kabin', y.cabins], ['Banyo', baths], ['Misafir', y.guests], ['Model', y.year]]).replace('class="specs"', 'class="specs big"') +
    '</div></section>' +

    '<section class="section alt tour-sec" id="tur"><div class="wrap">' +
    '<div class="section-head"><div><h2>İç mekân turu</h2><p class="muted">Bölümü seçin ya da plandan tıklayın. ' + esc(st.ad) + ' tasarım dili.</p></div></div>' +
    '<div class="tour"><div class="tour-nav"><div id="plan"></div><ul class="tabs" role="tablist" aria-label="Bölümler" id="tabs"></ul></div>' +
    '<div class="tour-body" id="tour-body" role="tabpanel" aria-live="polite"></div></div></div></section>' +

    '<section class="section"><div class="wrap two-col">' +
    '<div><h2>Teknik özellikler</h2><dl class="detail" style="margin-top:1.2rem">' + specs.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl></div>' +
    '<div><h2>Donanım</h2><ul class="equip">' + equip.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ul>' +
    '<h3 style="margin-top:2rem">Tasarımcının notu</h3><p class="muted" style="margin-top:.5rem">' + esc(y.dnote) + '</p></div>' +
    '</div></section>' +

    '<section class="section alt" id="gorusme"><div class="wrap two-col">' +
    '<div><h2>' + esc(y.name) + ' için görüntüleme talebi</h2><p class="muted" style="margin-top:.8rem">Formu doldurup gönderdiğinizde e-posta uygulamanız hazır bir mesajla açılır. Mesajı gönderdiğinizde bir iş günü içinde dönüş yaparız.</p></div>' +
    '<form class="panel" id="view-form"><div class="form-grid">' +
    '<label class="field">Ad soyad<input name="name" autocomplete="name" required></label>' +
    '<label class="field">Telefon<input name="phone" type="tel" autocomplete="tel"></label>' +
    '<label class="field">E-posta<input name="email" type="email" autocomplete="email" required></label>' +
    '<label class="field">Uygun tarih<input name="date" type="date"></label>' +
    '<label class="field full">Notunuz<textarea name="note" style="min-height:5rem"></textarea></label>' +
    '<div class="full"><button class="btn" type="submit">Mesajı hazırla</button></div></div></form></div></section>' +

    '<section class="section"><div class="wrap"><div class="section-head"><h2>Benzer yatlar</h2><a class="link-more" href="satilik.html">Tüm ilanlar</a></div>' +
    '<ul class="fleet-grid" id="similar"></ul></div></section>';

  /* ---------- tur davranışı ---------- */
  var cur = Y.params.get('oda') && ROOMS.some(function (r) { return r.id === Y.params.get('oda'); }) ? Y.params.get('oda') : 'salon';
  var pidx = 0;
  var tabs = $('#tabs'), body = $('#tour-body'), plan = $('#plan');
  tabs.innerHTML = ROOMS.map(function (r) {
    return '<li role="presentation"><button type="button" role="tab" data-r="' + r.id + '" id="tab-' + r.id + '" aria-controls="tour-body"><span>' + esc(r.ad) + '</span><small>' + m2(r.alan) + '</small></button></li>';
  }).join('');

  function renderTour(focusTab) {
    var r = ROOMS.filter(function (x) { return x.id === cur; })[0];
    if (pidx >= r.photos.length) pidx = 0;
    plan.innerHTML = planSvg(cur);
    $$('button[role=tab]', tabs).forEach(function (b) {
      var on = b.getAttribute('data-r') === cur;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
    });
    body.setAttribute('aria-labelledby', 'tab-' + cur);
    body.innerHTML = '<div class="tour-photo" data-lbgroup>' + tourPhoto(r, r.photos[pidx]) +
      (r.photos.length > 1 ? '<ul class="thumbs">' + r.photos.map(function (k, i) {
        return '<li><button type="button" data-p="' + i + '" aria-pressed="' + (i === pidx) + '" aria-label="' + esc(r.ad) + ', fotoğraf ' + (i + 1) + '">' + img(k, 240, '') + '</button></li>';
      }).join('') + '</ul>' : '') + '</div>' +
      '<div class="tour-text"><h3>' + esc(r.baslik) + '</h3>' + r.metin.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
      '<dl class="detail">' + r.ozellik.map(function (o) { return '<div><dt>' + o[0] + '</dt><dd>' + o[1] + '</dd></div>'; }).join('') + '</dl></div>';
    if (focusTab) { var t = $('#tab-' + cur); if (t) t.focus(); }
  }
  function go(id, focusTab) { cur = id; pidx = 0; renderTour(focusTab); }

  tabs.addEventListener('click', function (e) { var b = e.target.closest('button[data-r]'); if (b) go(b.getAttribute('data-r')); });
  tabs.addEventListener('keydown', function (e) {
    var ids = ROOMS.map(function (r) { return r.id; }), i = ids.indexOf(cur);
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(ids[(i + 1) % ids.length], true); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(ids[(i + ids.length - 1) % ids.length], true); }
  });
  plan.addEventListener('click', function (e) { var g = e.target.closest('[data-room]'); if (g) go(g.getAttribute('data-room')); });
  plan.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var g = e.target.closest('[data-room]'); if (!g) return;
    e.preventDefault(); go(g.getAttribute('data-room'));
  });
  body.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-p]'); if (!b) return;
    pidx = +b.getAttribute('data-p'); renderTour(false);
    var t = $('button[data-p="' + pidx + '"]', body); if (t) t.focus();
  });
  renderTour(false);
  $('#all-photos').addEventListener('click', function () { $('.ygal-grid button').click(); });

  /* ---------- benzer yatlar ---------- */
  var sim = window.SALES.filter(function (x) { return x.id !== y.id; });
  sim.sort(function (a, b) {
    var sa = (a.type === y.type ? 0 : 1000000000) + Math.abs(a.price - y.price);
    var sb = (b.type === y.type ? 0 : 1000000000) + Math.abs(b.price - y.price);
    return sa - sb;
  });
  $('#similar').innerHTML = sim.slice(0, 3).map(Y.yCard).join('');

  $('#view-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var fm = e.target, v = function (n) { return fm.elements[n].value || '-'; };
    location.href = Y.mailto('Görüntüleme talebi: ' + y.name,
      y.name + ' (' + T[y.type] + ', ' + y.year + ') için görüntüleme talep ediyorum.\n\nAd soyad: ' + v('name') + '\nTelefon: ' + v('phone') + '\nE-posta: ' + v('email') + '\nUygun tarih: ' + v('date') + '\nNot: ' + v('note'));
  });
})();
