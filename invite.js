/* da3wa — invitation renderer */
(function () {
  'use strict';
  var D = window.DA3WA;
  var esc = D.esc;

  var params = new URLSearchParams(location.search);
  var hash = location.hash.replace(/^#/, '');
  var token = params.get('t') || (hash.indexOf('t=') === 0 ? hash.slice(2) : '');
  var data = D.normalize(D.decode(token));
  var d = data;
  var THEME = { qasr: '#14100D', baysa: '#FFFFFF', zafla: '#FFF7E8', hikaya: '#F6F1E7', noor: '#0B0F1A', botania: '#FBF8F1', maraya: '#0A0A0B', bahr: '#F3F8FA', teen: '#F6E9DE', sharbat: '#FFF3F6', halawa: '#FFF9E6', fanous: '#1B1224', arousa: '#FDF6FF', naanaa: '#EFFBF4', baladi: '#FFF1E6', layl: '#0B1020', qamar: '#141033', ward: '#FFF1F3', yasmin: '#F7FAF3', najma: '#FFF8E7', basma: '#F4F1FF', sada: '#FFFFFF', khayt: '#F5F1E8', waraq: '#FBF6EC', risala: '#FDFAF3', turath: '#0F2A24', mashrabiya: '#0B2B33', nahas: '#1A1210', khut: '#111111', malak: '#0A0A0C', jawhara: '#07110F', hob: '#FFF3F0', sama: '#EFF6FD' };

  document.body.dataset.design = d.d;
  document.title = 'دعوة ' + d.g + ' و ' + d.b + ' — ' + D.fmtDate(d.t);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME[d.d] || '#14100D');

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

  /* ---------- 1. qasr ---------- */

  function qasr() {
    var p = photos();
    return '<header class="q-hero">' +
      '<img class="q-hero__bg" src="' + p[0].src + '" alt="" fetchpriority="high" decoding="async">' +
      '<div class="q-hero__veil"></div>' +
      '<span class="q-orn q-orn--a" aria-hidden="true"></span><span class="q-orn q-orn--b" aria-hidden="true"></span>' +
      '<span class="q-orn q-orn--c" aria-hidden="true"></span><span class="q-orn q-orn--d" aria-hidden="true"></span>' +
      '<div class="q-hero__in">' +
      '<p class="q-verse">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>' +
      '<p class="q-kicker">دعوة زفاف</p>' +
      '<h1 class="q-names"><span>' + esc(d.g) + '</span><em>و</em><span>' + esc(d.b) + '</span></h1>' +
      '<p class="q-inv">يتشرفان بدعوتكم لحضور حفل زفافهما</p>' +
      '<p class="q-date">' + D.fmtDate(d.t) + ' · ' + D.fmtTime(d.t) + '</p>' +
      '<div class="q-cd">' + cdCells('q-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
      '<a class="q-cue" href="#q-details" aria-label="التفاصيل"></a>' +
      '</div></header>' +
      '<main>' +
      '<section class="q-sec" id="q-details"><div class="wrap">' +
      '<p class="q-eyebrow">الموعد و المكان</p><h2 class="q-title">حيث نلتقي</h2>' +
      '<div class="q-orn-line" aria-hidden="true"><i></i></div>' +
      '<div class="q-cards">' +
      '<article class="q-card"><h3>التاريخ</h3><p>' + D.fmtDate(d.t) + '</p><small>' + D.fmtDateShort(d.t) + '</small></article>' +
      '<article class="q-card"><h3>الوقت</h3><p>' + D.fmtTime(d.t) + '</p><small>الاستقبال قبل الموعد بنص ساعة</small></article>' +
      '<article class="q-card"><h3>المكان</h3><p>' + esc(d.vn) + '</p><small>' + esc(d.va) + '</small></article>' +
      '</div>' +
      '<div class="q-actions"><a class="btn" href="' + D.mapsLink(d.mq) + '" target="_blank" rel="noopener">الاتجاهات</a>' + calBtn() + '</div>' +
      '</div></section>' +
      (d.ag && d.ag.length ? '<section class="q-sec q-sec--alt"><div class="wrap">' +
        '<p class="q-eyebrow">برنامج الليلة</p><h2 class="q-title">الليلة خطوة بخطوة</h2>' +
        '<div class="q-orn-line" aria-hidden="true"><i></i></div>' +
        '<ol class="q-tl">' + d.ag.map(function (row) {
          return '<li><time>' + esc(row[0]) + '</time><div><h3>' + esc(row[1]) + '</h3><p>' + esc(row[2] || '') + '</p></div></li>';
        }).join('') + '</ol></div></section>' : '') +
      '<section class="q-sec"><div class="wrap">' +
      '<p class="q-eyebrow">من التحضيرات</p><h2 class="q-title">لمحات من الليلة</h2>' +
      '<div class="q-orn-line" aria-hidden="true"><i></i></div>' + galHTML(p, 'q-gal', 600) +
      '</div></section>' +
      '<section class="q-sec q-sec--alt"><div class="wrap">' +
      '<p class="q-eyebrow">المكان</p><h2 class="q-title">' + esc(d.vn) + '</h2>' +
      '<div class="q-orn-line" aria-hidden="true"><i></i></div>' +
      '<p class="q-lede">' + esc(d.va) + '</p><div style="margin-top:16px">' + mapHTML() + '</div>' +
      '</div></section>' +
      '<section class="q-sec"><div class="wrap">' +
      '<p class="q-quote">' + esc(d.msg || '') + '</p>' +
      '<div class="q-orn-line" aria-hidden="true"><i></i></div>' +
      '<p class="q-eyebrow">تأكيد الحضور</p><h2 class="q-title">تشرفنا بوجودك</h2>' +
      '<div style="margin-top:18px">' + rsvpHTML() + '</div>' +
      '</div></section></main>' +
      '<footer class="q-foot"><p class="q-foot__mark">' + esc(d.g) + ' &nbsp;و&nbsp; ' + esc(d.b) + '</p>' +
      '<p class="q-foot__meta">' + D.fmtDate(d.t) + ' — ' + esc(d.vn) + '</p></footer>';
  }

  /* ---------- 2. baysa ---------- */

  function baysa() {
    var p = photos();
    return '<div class="b-top"><span>' + esc(d.g) + ' و ' + esc(d.b) + '</span><span class="b-top__cd" data-cd-line>—</span></div>' +
      '<main class="b-main">' +
      '<section class="b-hero">' +
      '<p class="b-kicker">دعوة زفاف</p>' +
      '<h1 class="b-names">' + esc(d.g) + '<span>و</span>' + esc(d.b) + '</h1>' +
      '<p class="b-date">' + D.fmtDate(d.t) + ' · ' + D.fmtTime(d.t) + '</p>' +
      '<div class="b-rule"></div>' +
      '<p>' + esc(d.msg || '') + '</p>' +
      '</section>' +
      '<figure class="b-photo"><img src="' + p[0].src + '" alt="' + esc(p[0].alt) + '" fetchpriority="high" data-lb="0"></figure>' +
      '<section class="b-sec"><p class="b-num">٠١</p><h2>الموعد</h2>' +
      '<div class="b-facts">' +
      '<div><span>التاريخ</span><span>' + D.fmtDate(d.t) + '</span></div>' +
      '<div><span>الوقت</span><span>' + D.fmtTime(d.t) + '</span></div>' +
      '<div><span>العدّاد</span><span data-cd-line>—</span></div>' +
      '</div>' +
      '<div class="b-rule"></div>' + calBtn() + '</section>' +
      '<section class="b-sec"><p class="b-num">٠٢</p><h2>المكان</h2>' +
      '<div class="b-facts"><div><span>القاعة</span><span>' + esc(d.vn) + '</span></div>' +
      '<div><span>العنوان</span><span>' + esc(d.va) + '</span></div></div>' +
      '<div class="b-rule"></div>' + mapHTML() + '</section>' +
      '<section class="b-sec"><p class="b-num">٠٣</p><h2>صور</h2>' + gridHTML(p.slice(0, 4), 'b-grid') + '</section>' +
      '<section class="b-sec"><p class="b-num">٠٤</p><h2>تأكيد الحضور</h2>' +
      '<p style="color:var(--muted);font-size:14px;margin-bottom:14px">' + (rsvpByLine() || '') + '</p>' +
      rsvpHTML('b-form') + '</section>' +
      '<footer class="b-foot">' + esc(d.g) + ' و ' + esc(d.b) + ' — ' + D.fmtDate(d.t) + '</footer>' +
      '</main>';
  }

  /* ---------- 3. zafla ---------- */

  function zafla() {
    var p = photos();
    var marq = '<span>ألف مبروك</span><span>·</span><span>' + esc(d.g) + ' و ' + esc(d.b) + '</span><span>·</span><span>' + D.fmtDate(d.t) + '</span><span>·</span>';
    return '<div class="z-marquee" aria-hidden="true"><div class="z-marquee__in">' + marq + marq + marq + marq + '</div></div>' +
      '<header class="z-hero">' +
      '<span class="z-badge">فرحنا بقى قريب!</span>' +
      '<h1 class="z-names">' + esc(d.g) + ' <b>و</b> ' + esc(d.b) + '</h1>' +
      '<p class="z-tag">' + D.fmtDate(d.t) + ' · ' + esc(d.vn) + '</p>' +
      '<div class="z-cd">' + cdCells('z-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
      '<div class="z-pol">' + p.slice(1, 4).map(function (x, i) {
        return '<figure><img src="' + x.src + '" alt="' + esc(x.alt) + '" loading="lazy" data-lb="' + (i + 1) + '"></figure>';
      }).join('') + '</div>' +
      '<button class="z-big" type="button" data-goto="#z-rsvp">أكد حضورك</button>' +
      '</header>' +
      '<main>' +
      '<section class="z-sec"><h2>المكان</h2><div class="z-card">' +
      '<p style="font-size:19px;font-weight:700">' + esc(d.vn) + '</p>' +
      '<p style="color:var(--muted);font-size:14px;margin-bottom:12px">' + esc(d.va) + '</p>' +
      mapHTML() + '</div></section>' +
      (d.ag && d.ag.length ? '<section class="z-sec"><h2>برنامج الليلة</h2><div class="z-chips">' +
        d.ag.map(function (r) { return '<span class="z-chip"><b>' + esc(r[0]) + '</b> ' + esc(r[1]) + '</span>'; }).join('') +
        '</div></section>' : '') +
      '<section class="z-sec"><h2>صور</h2>' + gridHTML(p.slice(0, 4), 'z-gal') + '</section>' +
      '<section class="z-sec z-rsvp" id="z-rsvp"><h2>تأكيد الحضور</h2>' +
      '<div class="z-card">' + rsvpHTML() + '</div></section>' +
      '</main>' +
      '<footer class="z-foot">' + esc(d.g) + ' و ' + esc(d.b) + ' — مستنيينك!</footer>';
  }

  /* ---------- 4. hikaya ---------- */

  function hikaya() {
    var p = photos();
    return '<main>' +
      '<article class="h-paper">' +
      '<span class="h-stamp">' + D.fmtDateShort(d.t) + '</span>' +
      '<h1 class="h-title">' + esc(d.g) + ' و ' + esc(d.b) + '</h1>' +
      '<p class="h-sub">دعوة زفاف</p>' +
      '<div class="h-orn" aria-hidden="true"></div>' +
      '<div class="h-body">' +
      '<p class="h-drop">إلى من نحب، إلى اللي كانوا معانا في كل خطوة، بنكتب لكم الدعوة دي بقلوب مليانة.</p>' +
      '<p>' + esc(d.msg || '') + '</p>' +
      '<p>الجمعة اللي جاية دي مش مجرد ليلة، دي حكاية كملت. و عايزين نحكيها معاكم.</p>' +
      '</div>' +
      '<p class="h-sign">' + esc(d.g) + ' و ' + esc(d.b) + '<small>الجمعة ' + D.fmtDate(d.t) + '</small></p>' +
      '</article>' +
      '<section class="h-cd"><p class="h-cd__t">باقي على الفرح</p>' +
      '<div class="h-cd__row">' + cdCells('h-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div></section>' +
      (d.ag && d.ag.length ? '<section class="h-chapters"><ol class="h-tl">' +
        d.ag.map(function (r) {
          return '<li><span class="h-year">' + esc(r[0]) + '</span><h3>' + esc(r[1]) + '</h3><p>' + esc(r[2] || '') + '</p></li>';
        }).join('') + '</ol></section>' : '') +
      '<section class="h-inv"><div class="h-inv__card">' +
      '<p class="h-inv__names">' + esc(d.g) + ' و ' + esc(d.b) + '</p>' +
      '<div class="h-inv__rows">' +
      '<div class="h-inv__row"><span>التاريخ</span><i></i><span>' + D.fmtDate(d.t) + '</span></div>' +
      '<div class="h-inv__row"><span>الوقت</span><i></i><span>' + D.fmtTime(d.t) + '</span></div>' +
      '<div class="h-inv__row"><span>المكان</span><i></i><span>' + esc(d.vn) + '</span></div>' +
      '<div class="h-inv__row"><span>العنوان</span><i></i><span>' + esc(d.va) + '</span></div>' +
      '</div>' +
      '<div style="display:grid;gap:10px">' + mapHTML() + '<a class="btn" href="' + D.mapsLink(d.mq) + '" target="_blank" rel="noopener">الاتجاهات</a>' + calBtn() + '</div>' +
      '</div></section>' +
      '<section class="h-photos">' +
      '<figure><img src="' + p[1].src + '" alt="' + esc(p[1].alt) + '" loading="lazy" data-lb="1"><figcaption>' + esc(p[1].alt) + '</figcaption></figure>' +
      '<figure><img src="' + (p[2] || p[1]).src + '" alt="' + esc((p[2] || p[1]).alt) + '" loading="lazy" data-lb="2"><figcaption>' + esc((p[2] || p[1]).alt) + '</figcaption></figure>' +
      '</section>' +
      '<section class="h-rsvp"><div class="h-rsvp__head"><h2>تأكيد الحضور</h2><p>' + (rsvpByLine() || '') + '</p></div>' + rsvpHTML() + '</section>' +
      '</main>' +
      '<footer class="h-foot">' + esc(d.g) + ' و ' + esc(d.b) + ' — ' + esc(d.vn) + '</footer>';
  }

  /* ---------- 5. noor ---------- */

  function noor() {
    var p = photos();
    return '<div class="n-bg" aria-hidden="true"><span class="n-blob n-blob--1"></span><span class="n-blob n-blob--2"></span><span class="n-blob n-blob--3"></span></div>' +
      '<header class="n-hero">' +
      '<p class="n-kicker">Invitation</p>' +
      '<h1 class="n-names"><span class="n-n">' + esc(d.g) + '</span><span class="n-w">و</span><span class="n-n">' + esc(d.b) + '</span></h1>' +
      '<p class="n-date">' + D.fmtDate(d.t) + ' · ' + D.fmtTime(d.t) + '</p>' +
      '<div class="n-ring"><svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle class="n-track" cx="60" cy="60" r="54"></circle>' +
      '<circle class="n-fill" cx="60" cy="60" r="54" stroke-dasharray="339.3" stroke-dashoffset="339.3" id="n-fill"></circle>' +
      '</svg><div class="n-ring__in"><span class="n-ring__n" data-cd="days">—</span><span class="n-ring__l">يوم باقي</span></div></div>' +
      '</header>' +
      '<main class="n-stack">' +
      '<section class="n-glass"><h2>التفاصيل</h2><div class="n-facts">' +
      '<div><span>التاريخ</span><span>' + D.fmtDate(d.t) + '</span></div>' +
      '<div><span>الوقت</span><span>' + D.fmtTime(d.t) + '</span></div>' +
      '<div><span>المكان</span><span>' + esc(d.vn) + '</span></div>' +
      '<div><span>العنوان</span><span>' + esc(d.va) + '</span></div>' +
      '<div><span>الساعات</span><span data-cd-full>—</span></div>' +
      '</div></section>' +
      '<section class="n-glass"><h2>المكان على الخريطة</h2>' + mapHTML() + '</section>' +
      '<section class="n-glass"><h2>صور</h2>' + gridHTML(p.slice(0, 3), 'n-gal') + '</section>' +
      '<section class="n-glass n-rsvp"><h2>تأكيد الحضور</h2><p style="color:var(--muted);font-size:14px;margin-bottom:12px">' + (rsvpByLine() || '') + '</p>' + rsvpHTML() + '</section>' +
      '</main>' +
      '<footer class="n-foot">' + esc(d.g) + ' و ' + esc(d.b) + ' — ' + D.fmtDate(d.t) + '</footer>' +
      '<div class="n-cta"><button class="btn" type="button" data-goto=".n-rsvp">أكد الحضور</button>' +
      '<a class="btn btn--ghost" href="' + D.mapsLink(d.mq) + '" target="_blank" rel="noopener" style="background:rgba(11,15,26,.6)">الاتجاهات</a></div>';
  }

  /* ---------- 6. botania ---------- */

  function botania() {
    var p = photos();
    function corner(cls) {
      return '<svg class="e-corner ' + cls + '" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2">' +
        '<path d="M2 2h26M2 2v26"/><path d="M10 10c8 4 14 10 18 18"/><path d="M14 22c-2 5 1 9 5 9s6-4 4-8"/>' +
        '<path d="M22 14c5-2 9 1 9 5s-4 6-8 4"/></svg>';
    }
    function sprig() {
      return '<svg class="e-sprig" viewBox="0 0 130 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1">' +
        '<path d="M2 12h40M88 12h40"/><path d="M65 4c-6 4-6 12 0 16 6-4 6-12 0-16Z"/><path d="M52 12c4-4 9-4 13 0-4 4-9 4-13 0Z"/><path d="M78 12c-4-4-9-4-13 0 4 4 9 4 13 0Z"/></svg>';
    }
    return '<div class="e-cover" id="e-cover"><div class="e-env"><div class="e-env__flap"></div><div class="e-env__seal">' + esc(d.g.charAt(0)) + ' و ' + esc(d.b.charAt(0)) + '</div>' +
      '<button class="e-open" type="button" id="e-open">افتح الدعوة</button>' +
      '<p class="e-hint">دعوة من ' + esc(d.g) + ' و ' + esc(d.b) + '</p></div></div>' +
      '<main>' +
      '<section class="e-card"><div class="e-frame">' + corner('e-corner--a') + corner('e-corner--b') + corner('e-corner--c') + corner('e-corner--d') +
      '<p class="e-kicker">دعوة زفاف</p>' +
      '<h1 class="e-names">' + esc(d.g) + '<br><span>و</span><br>' + esc(d.b) + '</h1>' +
      '<p class="e-inv">يتشرفان بدعوتكم لحضور حفل زفافهما</p>' + sprig() +
      '<p class="e-date">' + D.fmtDate(d.t) + '</p>' +
      '<p class="e-time">' + D.fmtTime(d.t) + ' — ' + esc(d.vn) + '</p>' +
      '<div class="e-cd">' + cdCells('e-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
      '</div></section>' +
      '<section class="e-sec"><h2>كلمة منّا</h2>' + sprig() + '<p>' + esc(d.msg || '') + '</p></section>' +
      '<section class="e-sec"><h2>المكان</h2>' + sprig() +
      '<p>' + esc(d.vn) + '<br><span style="color:var(--muted);font-size:14px">' + esc(d.va) + '</span></p>' +
      '<div style="margin-top:14px">' + mapHTML() + '</div></section>' +
      '<section class="e-sec"><h2>لمحات</h2>' + sprig() + gridHTML(p.slice(1, 5), 'e-gal') + '</section>' +
      '<section class="e-sec e-rsvp"><h2>تأكيد الحضور</h2>' + sprig() + rsvpHTML() + '</section>' +
      '</main>' +
      '<footer class="e-foot">' + esc(d.g) + ' و ' + esc(d.b) + ' — ' + D.fmtDate(d.t) + '</footer>';
  }

/* ---------- 7. maraya ---------- */

  function maraya() {
    var p = photos();
    return '<header class="m-hero">' +
      '<div class="m-arcs" aria-hidden="true"><span></span><span></span><span></span></div>' +
      '<p class="m-kicker">دعوة زفاف</p>' +
      '<div class="m-mono"><div class="m-diamond"><span>' + esc(d.g) + '</span><i>و</i><span>' + esc(d.b) + '</span></div></div>' +
      '<p class="m-date">' + D.fmtDate(d.t) + '</p>' +
      '<p class="m-time">' + D.fmtTime(d.t) + ' — ' + esc(d.vn) + '</p>' +
      '<div class="m-cd">' + cdCells('m-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
      '</header>' +
      '<main>' +
      '<section class="m-sec"><div class="m-wrap"><h2 class="m-title">التفاصيل</h2>' +
      '<div class="m-rows">' +
      '<div class="m-row"><span>التاريخ</span><i></i><b>' + D.fmtDate(d.t) + '</b></div>' +
      '<div class="m-row"><span>الوقت</span><i></i><b>' + D.fmtTime(d.t) + '</b></div>' +
      '<div class="m-row"><span>المكان</span><i></i><b>' + esc(d.vn) + '</b></div>' +
      '<div class="m-row"><span>العنوان</span><i></i><b>' + esc(d.va) + '</b></div>' +
      '</div>' +
      '<div class="m-acts"><a class="btn" href="' + D.mapsLink(d.mq) + '" target="_blank" rel="noopener">الاتجاهات</a>' + calBtn() + '</div>' +
      '</div></section>' +
      '<section class="m-sec m-sec--alt"><div class="m-wrap m-split">' +
      '<figure class="m-photo"><img src="' + p[1].src + '" alt="' + esc(p[1].alt) + '" loading="lazy" data-lb="1"></figure>' +
      '<div><h2 class="m-title m-title--start">كلمة</h2><p class="m-msg">' + esc(d.msg || '') + '</p></div>' +
      '</div></section>' +
      (d.ag && d.ag.length ? '<section class="m-sec"><div class="m-wrap"><h2 class="m-title">برنامج الليلة</h2><ol class="m-agenda">' +
        d.ag.map(function (r) { return '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span><em>' + esc(r[2] || '') + '</em></li>'; }).join('') +
        '</ol></div></section>' : '') +
      '<section class="m-sec m-sec--alt"><div class="m-wrap"><h2 class="m-title">المكان</h2>' + mapHTML() + '</div></section>' +
      '<section class="m-sec"><div class="m-wrap"><h2 class="m-title">تأكيد الحضور</h2>' +
      '<p class="m-sub">' + (rsvpByLine() || '') + '</p>' + rsvpHTML() + '</div></section>' +
      '</main>' +
      '<footer class="m-foot"><span>' + esc(d.g) + ' و ' + esc(d.b) + '</span><small>' + D.fmtDate(d.t) + '</small></footer>';
  }

  /* ---------- 8. bahr ---------- */

  function bahr() {
    var p = photos();
    return '<header class="w-hero">' +
      '<div class="w-sky" aria-hidden="true"><span class="w-sun"></span></div>' +
      '<p class="w-kicker">دعوة زفاف</p>' +
      '<h1 class="w-names">' + esc(d.g) + ' <span>و</span> ' + esc(d.b) + '</h1>' +
      '<p class="w-date">' + D.fmtDate(d.t) + ' · ' + D.fmtTime(d.t) + '</p>' +
      '<div class="w-cd">' + cdCells('w-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
      '<div class="w-wave" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 60c180-50 360 50 540 20s360-80 540-40 300 60 360 50v90H0z"/></svg></div>' +
      '</header>' +
      '<main>' +
      '<section class="w-sec"><figure class="w-arch"><img src="' + p[0].src + '" alt="' + esc(p[0].alt) + '" fetchpriority="high" data-lb="0"></figure>' +
      '<p class="w-msg">' + esc(d.msg || '') + '</p></section>' +
      '<section class="w-sec w-sec--tint"><div class="w-cards">' +
      '<article><h3>التاريخ</h3><p>' + D.fmtDate(d.t) + '</p><small>' + D.fmtDateShort(d.t) + '</small></article>' +
      '<article><h3>الوقت</h3><p>' + D.fmtTime(d.t) + '</p><small>استقبال قبل الموعد بنص ساعة</small></article>' +
      '<article><h3>المكان</h3><p>' + esc(d.vn) + '</p><small>' + esc(d.va) + '</small></article>' +
      '</div><div class="w-acts"><a class="btn" href="' + D.mapsLink(d.mq) + '" target="_blank" rel="noopener">الاتجاهات</a>' + calBtn() + '</div></section>' +
      (d.ag && d.ag.length ? '<section class="w-sec"><h2>برنامج الليلة</h2><div class="w-chips">' +
        d.ag.map(function (r) { return '<span><b>' + esc(r[0]) + '</b> ' + esc(r[1]) + '</span>'; }).join('') + '</div></section>' : '') +
      '<section class="w-sec w-sec--tint"><h2>المكان</h2>' + mapHTML() + '</section>' +
      '<section class="w-sec"><h2>تأكيد الحضور</h2><p class="w-sub">' + (rsvpByLine() || '') + '</p>' + rsvpHTML() + '</section>' +
      '<section class="w-sec"><div class="w-gal">' + gridHTML(p.slice(1, 5), 'w-grid') + '</div></section>' +
      '</main>' +
      '<footer class="w-foot">' + esc(d.g) + ' و ' + esc(d.b) + ' — ' + D.fmtDate(d.t) + '</footer>';
  }

  /* ---------- 9. teen ---------- */

  function teen() {
    var p = photos();
    return '<header class="t-hero">' +
      '<span class="t-badge">' + D.fmtDateShort(d.t) + '</span>' +
      '<h1 class="t-names">' + esc(d.g) + '<br><span>و</span> ' + esc(d.b) + '</h1>' +
      '<p class="t-tag">' + esc(d.vn) + ' · ' + D.fmtTime(d.t) + '</p>' +
      '<div class="t-collage">' + p.slice(1, 4).map(function (x, i) {
        return '<figure class="t-ph t-ph--' + (i + 1) + '"><img src="' + x.src + '" alt="' + esc(x.alt) + '" loading="lazy" data-lb="' + (i + 1) + '"></figure>';
      }).join('') + '</div>' +
      '<div class="t-cd">' + cdCells('t-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
      '<p class="t-msg">' + esc(d.msg || '') + '</p>' +
      '</header>' +
      '<main>' +
      '<section class="t-sec"><p class="t-num">٠١</p><h2>الموعد</h2>' +
      '<div class="t-facts"><div><span>التاريخ</span><b>' + D.fmtDate(d.t) + '</b></div>' +
      '<div><span>الوقت</span><b>' + D.fmtTime(d.t) + '</b></div></div>' +
      '<div class="t-acts">' + calBtn() + '</div></section>' +
      '<section class="t-sec"><p class="t-num">٠٢</p><h2>المكان</h2>' +
      '<div class="t-facts"><div><span>القاعة</span><b>' + esc(d.vn) + '</b></div>' +
      '<div><span>العنوان</span><b>' + esc(d.va) + '</b></div></div>' +
      '<div class="t-map">' + mapHTML() + '</div></section>' +
      (d.ag && d.ag.length ? '<section class="t-sec"><p class="t-num">٠٣</p><h2>الليلة</h2><ol class="t-agenda">' +
        d.ag.map(function (r) { return '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></li>'; }).join('') + '</ol></section>' : '') +
      '<section class="t-sec"><p class="t-num">٠٤</p><h2>صور</h2>' + gridHTML(p.slice(0, 4), 't-grid') + '</section>' +
      '<section class="t-sec"><p class="t-num">٠٥</p><h2>تأكيد الحضور</h2>' +
      '<p class="t-sub">' + (rsvpByLine() || '') + '</p>' + rsvpHTML() + '</section>' +
      '</main>' +
      '<footer class="t-foot">' + esc(d.g) + ' و ' + esc(d.b) + '</footer>';
  }

  var TPL = { qasr: qasr, baysa: baysa, zafla: zafla, hikaya: hikaya, noor: noor, botania: botania, maraya: maraya, bahr: bahr, teen: teen };
  var H = { photos: photos, cdCells: cdCells, galHTML: galHTML, gridHTML: gridHTML, mapHTML: mapHTML, rsvpHTML: rsvpHTML, esc: esc, D: D };
  if (window.CUTE) {
    Object.keys(window.CUTE).forEach(function (k) {
      TPL[k] = function () { return window.CUTE[k](d, H); };
    });
  }
  if (window.V2) {
    Object.keys(window.V2.DESIGNS).forEach(function (k) {
      TPL[k] = function () { return window.V2.build(d, H); };
    });
  }

  document.getElementById('inv').innerHTML = (TPL[d.d] || qasr)();
  /* فاصل بين الاسمين: معين صغير بدل حرف "و" (كان بيتقري ٩) */
  [].forEach.call(document.querySelectorAll('#inv h1 span, #inv h1 em, #inv h1 b, #inv h1 i, #inv .m-diamond i, #inv .v2-and'), function (el) {
    if (el.children.length === 0 && el.textContent.replace(/\s+/g, '') === '\u0648') {
      el.textContent = '';
      el.classList.add('sep-dia');
      el.setAttribute('aria-label', '\u0648');
    }
  });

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
  if (studioBtn) studioBtn.href = 'studio.html?t=' + encodeURIComponent(token || '') + '&p=1';

  shareBtn.addEventListener('click', function (e) {
    e.preventDefault();
    var text = 'دعوة فرح ' + d.g + ' و ' + d.b + '\n' + D.fmtDate(d.t) + ' — ' + d.vn;
    if (navigator.share) {
      navigator.share({ title: 'دعوة فرح ' + d.g + ' و ' + d.b, text: text, url: inviteUrl }).catch(function () {});
    } else {
      window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + inviteUrl), '_blank', 'noopener');
    }
  });

  /* botania envelope */
  var cover = document.getElementById('e-cover');
  var openBtn = document.getElementById('e-open');
  var previewMode = params.get('p') === '1';
  if (cover && previewMode) {
    cover.style.display = 'none';
  } else if (cover) {
    document.body.classList.add('e-locked');
    openBtn.addEventListener('click', function () {
      cover.classList.add('is-open');
      document.body.classList.remove('e-locked');
      if (d.mus) { var pr = audio.play(); if (pr && pr.catch) pr.catch(function () {}); }
      setTimeout(function () { cover.style.display = 'none'; }, 600);
    });
  }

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
      D.addRsvp(token || 'demo', entry);

      var lines = [
        'تأكيد حضور فرح ' + d.g + ' و ' + d.b,
        'الاسم: ' + name,
        attend === 'yes' ? 'هحضر' : 'مش هقدر أحضر',
        attend === 'yes' ? 'عدد الأفراد: ' + guests : '',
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
  var rv = document.querySelectorAll('main > section, .q-hero__in > *, .z-hero > *, .e-card, .h-paper > *');
  if ('IntersectionObserver' in window && rv.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    for (var i = 0; i < rv.length; i++) { rv[i].classList.add('rv'); io.observe(rv[i]); }
  }
})();
