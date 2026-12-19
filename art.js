/* Yankı Yacht Design — çizim dili: gemi inşaatındaki "hat planı" (lines plan) */
(function () {
  var NS = 'http://www.w3.org/2000/svg';

  function sea(y) {
    return (
      '<g class="a-sea">' +
      '<path d="M0 ' + y + ' H420"/>' +
      '<path d="M20 ' + (y + 10) + ' H150 M190 ' + (y + 10) + ' H330 M360 ' + (y + 10) + ' H420" opacity=".55"/>' +
      '<path d="M0 ' + (y + 20) + ' H70 M110 ' + (y + 20) + ' H260 M300 ' + (y + 20) + ' H420" opacity=".3"/>' +
      '</g>'
    );
  }

  var shapes = {
    motor:
      '<path class="a-hull" d="M40 110 C140 106 260 102 382 94 C376 118 362 138 340 148 L62 148 C52 136 44 122 40 110 Z"/>' +
      '<path d="M90 108 L112 76 L290 72 L322 102"/>' +
      '<path d="M122 90 L284 86" opacity=".6"/>' +
      '<path d="M150 72 L160 52 L250 50 L262 71"/>' +
      '<path d="M205 50 V24 M190 34 H220"/>' +
      '<path d="M40 110 H382" opacity=".35"/>',

    sail:
      '<path class="a-hull" d="M60 118 C150 116 260 114 350 108 C344 128 330 142 310 148 L84 148 C72 140 64 130 60 118 Z"/>' +
      '<path d="M190 114 V14"/>' +
      '<path class="a-sail" d="M186 20 C150 60 120 90 92 112 L186 112 Z"/>' +
      '<path class="a-sail" d="M196 26 C240 60 290 90 332 110 L196 110 Z"/>' +
      '<path d="M190 14 L352 108 M190 14 L62 118" opacity=".3"/>',

    cat:
      '<path d="M70 128 C150 126 250 124 346 120 C340 136 328 146 312 150 L92 150 C80 144 72 136 70 128 Z" opacity=".4"/>' +
      '<path class="a-hull" d="M50 118 C150 116 260 114 360 108 C354 128 340 142 320 148 L74 148 C62 140 54 130 50 118 Z"/>' +
      '<path d="M110 116 L130 88 L280 86 L318 112"/>' +
      '<path d="M138 98 L278 96" opacity=".6"/>' +
      '<path d="M210 86 V16"/>' +
      '<path class="a-sail" d="M206 20 C184 50 170 72 160 86 L206 86 Z"/>' +
      '<path class="a-sail" d="M214 24 C240 50 262 70 290 86 L214 86 Z"/>',

    gulet:
      '<path class="a-hull" d="M38 88 C120 104 250 108 362 104 L404 88 L372 116 C354 138 336 146 316 148 L86 148 C54 140 40 116 38 88 Z"/>' +
      '<path d="M110 104 L120 82 L250 84 L262 105"/>' +
      '<path d="M130 94 L244 96" opacity=".6"/>' +
      '<path d="M150 82 V22 M272 104 V34"/>' +
      '<path class="a-sail" d="M154 26 L154 80 L104 90 Z"/>' +
      '<path class="a-sail" d="M276 38 L276 102 L216 104 Z"/>'
  };

  var labels = {
    motor: 'Motor yat çizimi',
    sail: 'Yelkenli çizimi',
    cat: 'Katamaran çizimi',
    gulet: 'Gulet çizimi'
  };

  window.Art = {
    profile: function (type) {
      var t = shapes[type] ? type : 'motor';
      return (
        '<svg class="art" viewBox="0 0 420 190" role="img" aria-label="' + labels[t] + '" xmlns="' + NS + '">' +
        shapes[t] + sea(142) +
        '</svg>'
      );
    },

    /* Ana sayfa: istasyon çizgileri, su hatları ve gövde profili */
    hero: function () {
      var i, x, st = '', wl = '';
      for (i = 0; i <= 10; i++) {
        x = 140 + i * 86;
        st += '<path d="M' + x + ' 70 V404"/>' +
          '<text x="' + x + '" y="428" text-anchor="middle">' + i + '</text>';
      }
      [300, 336, 372].forEach(function (y, k) {
        wl += '<path d="M90 ' + y + ' H1090"' + (k === 1 ? ' class="wl"' : '') + '/>';
      });
      return (
        '<svg class="hero-art" viewBox="0 0 1200 460" role="img" aria-label="Motor yatın yandan hat planı çizimi" xmlns="' + NS + '">' +
        '<g class="grid">' + st + wl + '</g>' +
        '<g class="draw">' +
          '<path pathLength="1" d="M140 284 C400 270 760 262 1010 238 C1034 282 1020 322 985 352 C800 372 450 372 180 352 L140 284 Z"/>' +
          '<path pathLength="1" d="M300 272 L340 214 L640 204 L700 262"/>' +
          '<path pathLength="1" d="M360 238 L640 230" class="soft"/>' +
          '<path pathLength="1" d="M430 204 L450 170 L590 166 L610 202"/>' +
          '<path pathLength="1" d="M520 166 V92 M492 112 H548"/>' +
          '<path pathLength="1" d="M140 284 L180 352" class="soft"/>' +
        '</g>' +
        '<g class="dim">' +
          '<path d="M140 52 H1010 M140 44 V60 M1010 44 V60"/>' +
          '<text x="575" y="42" text-anchor="middle">Boy 38,40 m</text>' +
        '</g>' +
        '</svg>'
      );
    }
  };
})();
