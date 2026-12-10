/* da3wa — invitation renderer */
(function () {
  'use strict';
  var D = window.DA3WA;
  var esc = D.esc;

  var params = new URLSearchParams(location.search);
  var hash = location.hash.replace(/^#/, '');
  var token = params.get('t') || (hash.indexOf('t=') === 0 ? hash.slice(2) : '');
  var embedded = document.getElementById('invite-data');
  var data = D.normalize(embedded ? JSON.parse(embedded.textContent) : D.decode(token));
  var d = data;
  var theme = D.design(d.d);
  document.body.classList.add('party-invite');
  document.body.style.setProperty('--paper', theme.paper);
  document.body.style.setProperty('--ink', theme.ink);
  document.title = 'دعوة ' + d.g + ' و ' + d.b + ' | ' + D.fmtDate(d.t);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme.paper);

  /* ---------- small builders ---------- */

  function photos() {
    return d.ps.map(function (code) { return { src: D.photoSrc(code), alt: D.photoAlt(code) }; });
  }

  function cdCells(cls, labels) {
    return ['days', 'hours', 'minutes', 'seconds'].map(function (k, i) {
      return '<div class="' + cls + '__c"><span class="' + cls + '__n" data-cd="' + k + '">—</span><span class="' + cls + '__l">' + labels[i] + '</span></div>';
    }).join('');
  }

  function galHTML(list, cls, size) {
    return '<div class="gal ' + (cls || '') + '">' + list.map(function (x, i) {
      return '<figure class="gal__item"><img src="' + x.src + '" alt="' + esc(x.alt) + '" loading="lazy" decoding="async" data-lb="' + i + '"' +
        (size ? ' width="' + size + '" height="' + size + '"' : '') + '></figure>';
    }).join('') + '</div>';
  }

  function gridHTML(list, cls) {
    return '<div class="' + cls + '">' + list.map(function (x, i) {
      return '<figure><img src="' + x.src + '" alt="' + esc(x.alt) + '" loading="lazy" decoding="async" data-lb="' + i + '"></figure>';
    }).join('') + '</div>';
  }

  function mapHTML(cls) {
    return '<div class="map ' + (cls || '') + '">' +
      '<iframe src="' + D.mapsEmbed(d.mq) + '" title="خريطة ' + esc(d.vn) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
      '<a class="btn map__btn" href="' + D.mapsLink(d.mq) + '" target="_blank" rel="noopener">الاتجاهات على الخريطة</a>' +
      '</div>';
  }

  function rsvpByLine() {
    if (!d.rb) return '';
    return 'آخر ميعاد للتأكيد: ' + D.fmtDate(d.rb);
  }

  function rsvpHTML(cls) {
    var opts = '';
    for (var i = 1; i <= 6; i++) opts += '<option value="' + i + '">' + D.ar(i) + '</option>';
    return '<form class="rsvp ' + (cls || '') + '" data-rsvp novalidate>' +
      '<div><label class="rsvp__lbl" for="r-name">اسمك</label>' +
      '<input id="r-name" type="text" name="name" autocomplete="name" placeholder="الاسم زي ما تحب يظهر"></div>' +
      '<div><span class="rsvp__lbl">هتحضر؟</span><div class="rsvp__chips">' +
      '<label class="rsvp__chip"><input type="radio" name="attend" value="yes" checked><span>هحضر</span></label>' +
      '<label class="rsvp__chip"><input type="radio" name="attend" value="no"><span>مش هقدر</span></label>' +
      '</div></div>' +
      '<div><label class="rsvp__lbl" for="r-g">عدد الأفراد</label><select id="r-g" name="guests">' + opts + '</select></div>' +
      '<div><label class="rsvp__lbl" for="r-note">كلمة للعروسين (اختياري)</label><textarea id="r-note" name="note" rows="2" placeholder="ألف مبروك ❤"></textarea></div>' +
      '<button class="btn btn--wide" type="submit">أكد الحضور و ابعته على واتساب</button>' +
      '<p class="rsvp__status" role="status"></p>' +
      (rsvpByLine() ? '<p class="rsvp__note">' + rsvpByLine() + '</p>' : '') +
      '</form>';
  }

  function calBtn(cls) {
    return '<a class="btn btn--ghost ' + (cls || '') + '" href="' + D.calendarLink(d) + '" target="_blank" rel="noopener">ضيف الموعد للتقويم</a>';
  }

  var H = { photos: photos, cdCells: cdCells, gridHTML: gridHTML, mapHTML: mapHTML, rsvpHTML: rsvpHTML, calBtn: calBtn };
  document.getElementById('inv').innerHTML = window.PARTY.invite(d, H, theme);

  /* ---------- wiring ---------- */

  var cdEls = {
    days: document.querySelector('[data-cd="days"]'),
    hours: document.querySelector('[data-cd="hours"]'),
    minutes: document.querySelector('[data-cd="minutes"]'),
    seconds: document.querySelector('[data-cd="seconds"]')
  };
  var lineEls = document.querySelectorAll('[data-cd-line]');
  var fullEl = document.querySelector('[data-cd-full]');
  var fill = document.getElementById('n-fill');
  var C = 339.3;

  D.startCountdown(d.t, cdEls, function (r) {
    var line = r.done ? 'الفرح بدأ 🎉' : 'باقي ' + D.ar(r.days) + ' يوم و ' + D.ar(r.hours) + ' ساعة';
    for (var i = 0; i < lineEls.length; i++) lineEls[i].textContent = line;
    if (fullEl) fullEl.textContent = r.done ? 'بدأ' : D.ar(r.days) + ' يوم · ' + D.ar(r.hours) + ' ساعة · ' + D.ar(r.minutes) + ' دقيقة';
    if (fill) fill.setAttribute('stroke-dashoffset', String(C - C * Math.min(r.days, 100) / 100));
  });

  /* lightbox */
  var lb = document.getElementById('lb');
  var lbImg = lb.querySelector('img');
  document.addEventListener('click', function (e) {
    var img = e.target.closest ? e.target.closest('[data-lb]') : null;
    if (img && img.tagName === 'IMG') {
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      lb.hidden = false;
    }
    var goto = e.target.closest ? e.target.closest('[data-goto]') : null;
    if (goto) {
      var target = document.querySelector(goto.getAttribute('data-goto'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  lb.addEventListener('click', function () { lb.hidden = true; lbImg.removeAttribute('src'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.hidden = true; });

  /* music + share dock */
  var dock = document.getElementById('dock');
  var audio = document.getElementById('bgm');
  var musicBtn = document.getElementById('music-btn');
  var shareBtn = document.getElementById('share-btn');
  var inviteUrl = location.href;

  dock.hidden = false;
  (function () {
    var last = window.scrollY, t;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (Math.abs(y - last) > 6) dock.classList.add('is-away');
      last = y;
      clearTimeout(t);
      t = setTimeout(function () { dock.classList.remove('is-away'); }, 900);
    }, { passive: true });
  })();
  musicBtn.addEventListener('click', function () {
    if (!window.MUSIC) return;
    if (window.MUSIC.isPlaying()) {
      window.MUSIC.stop();
      musicBtn.setAttribute('aria-pressed', 'false');
      return;
    }
    musicBtn.setAttribute('aria-pressed', 'true');
    window.MUSIC.play(d.d).catch(function () { musicBtn.setAttribute('aria-pressed', 'false'); });
  });
  var studioBtn = document.getElementById('studio-btn');
  if (studioBtn) {
    if (embedded || window.location.protocol==='file:') studioBtn.hidden = true;
    else studioBtn.href = 'studio.html?t=' + encodeURIComponent(token || '') + '&p=1';
  }
  if (d.showMusic === false || !window.MUSIC) musicBtn.hidden=true;

  shareBtn.addEventListener('click', function (e) {
    e.preventDefault();
    var text = 'دعوة فرح ' + d.g + ' و ' + d.b + '\n' + D.fmtDate(d.t) + ' — ' + d.vn;
    if (navigator.share) {
      navigator.share({ title: 'دعوة فرح ' + d.g + ' و ' + d.b, text: text, url: inviteUrl }).catch(function () {});
    } else {
      window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + inviteUrl), '_blank', 'noopener');
    }
  });

  /* RSVP */
  var form = document.querySelector('[data-rsvp]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameEl = form.querySelector('[name="name"]');
      var guestsEl = form.querySelector('[name="guests"]');
      var noteEl = form.querySelector('[name="note"]');
      var attendEl = form.querySelector('[name="attend"]:checked');
      var status = form.querySelector('.rsvp__status');
      var name = (nameEl.value || '').trim();
      if (name.length < 2) {
        status.textContent = 'اكتب اسمك الأول على الأقل.';
        status.classList.add('is-error');
        nameEl.focus();
        return;
      }
      var attend = attendEl ? attendEl.value : 'yes';
      var guests = guestsEl ? guestsEl.value : '1';
      var note = (noteEl.value || '').trim();
      var entry = { n: name, a: attend, g: Number(guests), note: note, t: Date.now() };
      D.addRsvp(embedded ? location.pathname : (token || 'demo'), entry);

      var lines = [
        'تأكيد حضور فرح ' + d.g + ' و ' + d.b,
        'الاسم: ' + name,
        attend === 'yes' ? 'هحضر' : 'مش هقدر أحضر',
        attend === 'yes' ? 'عدد الأفراد: ' + D.ar(guests) : '',
        note ? 'ملاحظة: ' + note : ''
      ].filter(Boolean).join('\n');
      var wa = D.waLink(d.ph, lines);

      form.innerHTML = '<div class="rsvp__done">' +
        '<h3>وصلنا ردك يا ' + esc(name) + '</h3>' +
        '<p>' + (attend === 'yes' ? 'هنسجلك في الكشف، مستنيينك.' : 'وحشتنا، و هنفتقدك.' ) + '</p>' +
        '<a class="btn btn--wide" href="' + wa + '" target="_blank" rel="noopener">ابعت الرد على واتساب</a>' +
        '<p style="font-size:12px">لو واتساب مفتحش لوحده، دوس على الزر اللي فوق.</p>' +
        '</div>';
      window.open(wa, '_blank', 'noopener');
    });
  }

  /* deep link to a section */
  if (location.hash.length > 1) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) setTimeout(function () { target.scrollIntoView(); }, 60);
  }

  /* reveal */
  var rv = document.querySelectorAll('.party-gallery img');
  if ('IntersectionObserver' in window && rv.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    for (var i = 0; i < rv.length; i++) { rv[i].classList.add('rv'); io.observe(rv[i]); }
  }
})();
