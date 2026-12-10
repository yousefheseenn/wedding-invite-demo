/* da3wa — site + order flow */
(function () {
  'use strict';
  var D = window.DA3WA;
  var esc = D.esc;
  var WA = '201102906890';

  /* ---------- design cards ---------- */

  var cardsBox = document.getElementById('design-cards');
  cardsBox.innerHTML = D.DESIGNS.map(function (t) {
    var token = D.encode({ d: t.id });
    return '<article class="card">' +
      '<div class="card__prev"><iframe title="معاينة ' + esc(t.name) + '" data-src="invite.html?t=' + token + '&p=1" loading="lazy" tabindex="-1" scrolling="no"></iframe></div>' +
      '<div class="card__body">' +
      '<div class="card__row"><h3 class="card__name">' + esc(t.name) + '</h3><span class="card__tag">' + esc(t.tag) + '</span></div>' +
      '<p class="card__desc">' + esc(t.desc) + '</p>' +
      '<div class="card__sw">' + t.colors.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</div>' +
      '<div class="card__acts">' +
      '<a class="btn btn--ghost btn--sm" href="invite.html?t=' + token + '&p=1" target="_blank" rel="noopener">شوف الدعوة</a>' +
      '<button class="btn btn--sm" type="button" data-pick="' + t.id + '">اختار التصميم</button>' +
      '</div></div></article>';
  }).join('');

  /* ---------- features ---------- */

  var ICONS = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    map: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.4"/>',
    photo: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 17 5-5 4 4 3-3 4 4"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    link: '<path d="M9 15 15 9"/><path d="M10 6.5 12 4.5a4 4 0 0 1 6 6l-2 2"/><path d="M14 17.5 12 19.5a4 4 0 0 1-6-6l2-2"/>',
    chart: '<path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/>',
    zap: '<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/>'
  };
  var FEATURES = [
    ['clock', 'عداد تنازلي', 'الوقت الباقي على الفرح بيتحدث كل ثانية.'],
    ['map', 'المكان على الخريطة', 'خريطة جوه الدعوة و زر اتجاهات بيفتح جوجل مابس.'],
    ['photo', 'معرض صور', 'صوركم في شكل يتنقل بصباع، و بتكبر بالضغط.'],
    ['music', 'موسيقى', 'أغنية تشتغل في الخلفية لما الضيف يحب.'],
    ['check', 'تأكيد حضور', 'الضيف يكتب اسمه و عدد الأفراد، و الرد يوصلك على واتساب.'],
    ['cal', 'ضيف للتقويم', 'زر واحد و الموعد يتحفظ في تقويم الضيف.'],
    ['link', 'لينك خاص', 'كل عميل له لينك لوحده، و الضيوف بيفتحوه من غير تسجيل.'],
    ['chart', 'لوحة ردود', 'تشوف مين أكد و عدد الأفراد في مكان واحد.'],
    ['zap', 'خفيف و سريع', 'صفحة واحدة صغيرة، بتفتح على نت ضعيف من غير تطبيق.']
  ];
  document.getElementById('features-grid').innerHTML = FEATURES.map(function (f) {
    return '<div class="feat__item"><span class="feat__ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[f[0]] + '</svg></span>' +
      '<div><h3>' + esc(f[1]) + '</h3><p>' + esc(f[2]) + '</p></div></div>';
  }).join('');

  /* ---------- lazy iframes + scale ---------- */

  function scaleCards() {
    var frames = document.querySelectorAll('.card__prev');
    for (var i = 0; i < frames.length; i++) {
      var w = frames[i].clientWidth;
      if (w) frames[i].style.setProperty('--s', String(w / 390));
    }
  }
  scaleCards();
  window.addEventListener('resize', scaleCards);

  function loadFrame(f) {
    if (!f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-src'));
  }
  var lazyFrames = document.querySelectorAll('iframe[data-src]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { loadFrame(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: '400px' });
    for (var i = 0; i < lazyFrames.length; i++) io.observe(lazyFrames[i]);
  } else {
    for (var j = 0; j < lazyFrames.length; j++) loadFrame(lazyFrames[j]);
  }

  /* ---------- order: design picker + photos ---------- */

  var form = document.getElementById('order-form');
  document.getElementById('design-pick').innerHTML = D.DESIGNS.map(function (t, i) {
    return '<label class="pick__item"><input type="radio" name="d" value="' + t.id + '"' + (i === 0 ? ' checked' : '') + '>' +
      '<span><i style="background:linear-gradient(135deg,' + t.colors[1] + ',' + t.colors[0] + ')"></i>' + esc(t.name) + '</span></label>';
  }).join('');

  var PHOTO_SET = [
    ['c', 'الغلاف'], ['g1', 'بوكيه'], ['g2', 'ترابيزة'], ['g3', 'حنة'], ['g4', 'القصر']
  ];
  document.getElementById('photo-chk').innerHTML = PHOTO_SET.map(function (p, i) {
    return '<label><input type="checkbox" name="ps" value="' + p[0] + '"' + (i < 4 ? ' checked' : '') + '>' +
      '<img src="' + D.PHOTOS[p[0]] + '" alt="' + esc(p[1]) + '" loading="lazy"></label>';
  }).join('');

  document.addEventListener('click', function (e) {
    var pick = e.target.closest ? e.target.closest('[data-pick]') : null;
    if (!pick) return;
    var id = pick.getAttribute('data-pick');
    var radio = form.querySelector('input[name="d"][value="' + id + '"]');
    if (radio) radio.checked = true;
    update();
    document.getElementById('order').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- build data from the form ---------- */

  function parseAgenda(text) {
    var rows = [];
    String(text || '').split('\n').forEach(function (line) {
      var parts = line.split('|').map(function (s) { return s.trim(); });
      if (parts.length >= 2 && parts[0] && parts[1]) rows.push([parts[0], parts[1], parts[2] || '']);
    });
    return rows;
  }

  function buildData() {
    var v = function (name) { var el = form.querySelector('[name="' + name + '"]'); return el ? el.value.trim() : ''; };
    var chosen = form.querySelector('input[name="d"]:checked');
    var photos = [];
    var boxes = form.querySelectorAll('input[name="ps"]:checked');
    for (var i = 0; i < boxes.length; i++) photos.push(boxes[i].value);
    ['p1', 'p2'].forEach(function (k) { var u = v(k); if (u) photos.push(u); });
    var data = {
      v: 1,
      d: chosen ? chosen.value : 'qasr',
      g: v('g'),
      b: v('b'),
      vn: v('vn'),
      va: v('va'),
      mq: v('mq'),
      ph: v('ph'),
      msg: v('msg'),
      ps: photos,
      mus: form.querySelector('[name="mus"]').checked ? 'music.mp3' : ''
    };
    var t = v('t');
    if (t) {
      var dt = new Date(t);
      if (!isNaN(dt.getTime())) {
        var off = -dt.getTimezoneOffset();
        var sign = off >= 0 ? '+' : '-';
        var pad = function (n) { return (n < 10 ? '0' : '') + n; };
        data.t = t.length === 16 ? t + ':00' + sign + pad(Math.floor(Math.abs(off) / 60)) + ':' + pad(Math.abs(off) % 60) : t;
      }
    }
    var rb = v('rb');
    if (rb) data.rb = rb;
    var ag = parseAgenda(v('ag'));
    if (ag.length) data.ag = ag;
    return data;
  }

  /* ---------- live preview + link ---------- */

  var frame = document.getElementById('preview-frame');
  var linkbox = document.getElementById('linkbox');
  var linkOut = document.getElementById('link-out');
  var qrImg = document.getElementById('qr-img');
  var statusEl = document.getElementById('order-status');
  var dashLink = document.getElementById('dash-link');
  var waOrder = document.getElementById('wa-order');
  var currentUrl = '';

  function baseUrl() {
    return location.href.replace(/[^\/]*$/, '');
  }

  function update() {
    var data = buildData();
    var token = D.encode(data);
    var url = baseUrl() + 'invite.html?t=' + token;
    currentUrl = url;
    if (frame) frame.setAttribute('src', 'invite.html?t=' + token + '&p=1');
    linkOut.value = url;
    qrImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=8&data=' + encodeURIComponent(url);
    dashLink.href = 'dashboard.html?t=' + token;
    var studioLink = document.getElementById('studio-link');
    if (studioLink) studioLink.href = 'studio.html?t=' + token;
    var design = D.design(data.d);
    var text = 'عايز دعوة فرح على تصميم «' + design.name + '»\n' +
      'العروسين: ' + data.g + ' و ' + data.b + '\n' +
      'التاريخ: ' + D.fmtDate(data.t || '2027-03-12T19:00:00+02:00') + '\n' +
      'المكان: ' + data.vn + '\n' +
      'لينك الدعوة: ' + url + '\n\nو عايز أعرف السعر و نكمل.';
    waOrder.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
    return data;
  }

  var timer = null;
  function updateSoon() {
    clearTimeout(timer);
    timer = setTimeout(update, 450);
  }

  form.addEventListener('input', updateSoon);
  form.addEventListener('change', updateSoon);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = buildData();
    if (!data.g || data.g.length < 2 || !data.b || data.b.length < 2) {
      statusEl.textContent = 'اكتب اسم العريس و اسم العروسة.';
      statusEl.classList.add('is-error');
      form.querySelector('[name="g"]').focus();
      return;
    }
    if (!data.t) {
      statusEl.textContent = 'اختار تاريخ و وقت الفرح.';
      statusEl.classList.add('is-error');
      return;
    }
    statusEl.classList.remove('is-error');
    update();
    linkbox.hidden = false;
    statusEl.textContent = 'دعوتك جاهزة تحت. ابعتلنا على واتساب عشان نأكد الطلب و السعر.';
    linkbox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('copy-btn').addEventListener('click', function () {
    var btn = this;
    var done = function () { btn.textContent = 'اتنسخ ✓'; setTimeout(function () { btn.textContent = 'انسخ'; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentUrl).then(done, function () { linkOut.select(); });
    } else {
      linkOut.select();
    }
  });

  /* first paint */
  update();
  linkbox.hidden = true;
})();
