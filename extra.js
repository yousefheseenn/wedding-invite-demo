/* da3wa — تصميمات "كيوت" مصرية: ورق و قصاصات و كروت و حركة خفيفة.
   كل تصميم هنا ليه ترتيب و عناصر و حركة مختلفة، مش لون مختلف بس. */
window.CUTE = (function () {
  'use strict';

  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function cover(p, i, extra) {
    return '<img src="' + p[i].src + '" alt="' + p[i].alt + '" loading="lazy" decoding="async" data-lb="' + i + '"' + (extra || '') + '>';
  }

  function progRows(d, cls) {
    if (!d.ag || !d.ag.length) return '';
    return '<ul class="' + cls + '">' + d.ag.map(function (r) {
      return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span>' + (r[2] ? '<i>' + r[2] + '</i>' : '') + '</li>';
    }).join('') + '</ul>';
  }

  /* ================= ١. شربات — بولارويد و شرايط ورق ================= */
  function sharbat(d, H) {
    var p = H.photos();
    var D = H.D;
    return '<div class="sb">' +
      '<header class="sb-hero">' +
        '<div class="sb-pol">' + cover(p, 0) + '<span class="sb-tape sb-tape--a"></span><span class="sb-tape sb-tape--b"></span>' +
          '<figcaption>هنتجوز!</figcaption></div>' +
        '<h1 class="sb-names">' + H.esc(d.g) + ' <span>و</span> ' + H.esc(d.b) + '</h1>' +
        '<div class="sb-stamp"><b>' + D.ar(parseInt(d.t.slice(8, 10), 10)) + '</b><span>' + MONTHS[parseInt(d.t.slice(5, 7), 10) - 1] + ' ' + D.ar(parseInt(d.t.slice(0, 4), 10)) + '</span></div>' +
        '<p class="sb-where">' + H.esc(d.vn) + ' · ' + H.esc(d.va.split('،')[1] || d.va) + '</p>' +
      '</header>' +
      '<div class="sb-cd">' + H.cdCells('sb-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
      '<main class="sb-main">' +
        '<section class="sb-note sb-note--a"><h2>مكان الفرح</h2><p class="sb-line">' + H.esc(d.vn) + '</p>' +
          '<p class="sb-small">' + H.esc(d.va) + '</p>' + H.mapHTML() + '</section>' +
        (d.msg ? '<section class="sb-note sb-note--b"><h2>كلمة مننا</h2><p class="sb-msg">' + H.esc(d.msg) + '</p></section>' : '') +
        (d.ag && d.ag.length ? '<section class="sb-note sb-note--a"><h2>الليلة هتمشي إزاي</h2>' + progRows(d, 'sb-prog') + '</section>' : '') +
        '<section class="sb-note sb-note--b"><h2>صورنا</h2>' + H.gridHTML(p.slice(1, 5), 'sb-gal') + '</section>' +
        '<section class="sb-note sb-note--rsvp" id="sb-rsvp"><h2>تعالى؟</h2>' + H.rsvpHTML() + '</section>' +
      '</main>' +
      '<footer class="sb-foot">' + H.esc(d.g) + ' و ' + H.esc(d.b) + ' · مستنيينك</footer>' +
      '</div>';
  }

  /* ================= ٢. حلاوة — قصاصات و مسار منقّط ================= */
  function halawa(d, H) {
    var p = H.photos();
    var D = H.D;
    var stops = [];
    stops.push('<section class="hl-stop"><span class="hl-dot">١</span><div class="hl-scrap hl-scrap--r">' +
      '<h2 class="hl-h">مكان الفرح</h2><p class="hl-big">' + H.esc(d.vn) + '</p><p class="hl-small">' + H.esc(d.va) + '</p>' + H.mapHTML() + '</div></section>');
    if (d.ag && d.ag.length) {
      stops.push('<section class="hl-stop"><span class="hl-dot">٢</span><div class="hl-scrap hl-scrap--l">' +
        '<h2 class="hl-h">برنامج الليلة</h2>' + progRows(d, 'hl-prog') + '</div></section>');
    }
    stops.push('<section class="hl-stop"><span class="hl-dot">٣</span><div class="hl-scrap hl-scrap--r">' +
      '<h2 class="hl-h">صور</h2>' + H.gridHTML(p.slice(1, 5), 'hl-gal') + '</div></section>');
    stops.push('<section class="hl-stop hl-stop--end" id="hl-rsvp"><span class="hl-dot">٤</span><div class="hl-scrap hl-scrap--l">' +
      '<h2 class="hl-h">أكد حضورك</h2>' + H.rsvpHTML() + '</div></section>');
    return '<div class="hl">' +
      '<header class="hl-hero">' +
        '<span class="hl-torn">ألف مبروك</span>' +
        '<h1 class="hl-names">' + H.esc(d.g) + '<em>و</em>' + H.esc(d.b) + '</h1>' +
        '<p class="hl-when">' + D.fmtDate(d.t) + '</p>' +
        '<div class="hl-photo">' + cover(p, 0) + '</div>' +
        '<div class="hl-cd">' + H.cdCells('hl-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
        '<button class="hl-jump" type="button" data-goto="#hl-rsvp">يلا بينا</button>' +
      '</header>' +
      '<main class="hl-trail">' + stops.join('') + '</main>' +
      '<footer class="hl-foot">' + H.esc(d.g) + ' و ' + H.esc(d.b) + ' — ألف مبروك</footer>' +
      '</div>';
  }

  /* ================= ٣. فانوس — فوانيس معلقة ================= */
  function fanous(d, H) {
    var p = H.photos();
    var D = H.D;
    function lamp(cls) {
      return '<svg class="fn-lamp ' + cls + '" viewBox="0 0 40 60" aria-hidden="true">' +
        '<path d="M20 2v8" stroke="currentColor" stroke-width="2" fill="none"/>' +
        '<path d="M12 10h16l-2 6H14z" fill="currentColor" opacity=".85"/>' +
        '<path d="M11 16h18l-3 26a6 6 0 0 1-12 0z" fill="currentColor" opacity=".28"/>' +
        '<path d="M11 16h18l-3 26a6 6 0 0 1-12 0z" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
        '<path d="M20 46v8M15 54h10" stroke="currentColor" stroke-width="2" fill="none"/></svg>';
    }
    return '<div class="fn">' +
      '<div class="fn-string">' + lamp('fn-lamp--1') + lamp('fn-lamp--2') + lamp('fn-lamp--3') + '</div>' +
      '<header class="fn-hero">' +
        '<div class="fn-card">' +
          '<span class="fn-thread"></span>' +
          '<p class="fn-kicker">دعوة فرح</p>' +
          '<h1 class="fn-names">' + H.esc(d.g) + ' <span>و</span> ' + H.esc(d.b) + '</h1>' +
          '<p class="fn-date">' + D.fmtDate(d.t) + '</p>' +
          '<div class="fn-photo">' + cover(p, 0) + '</div>' +
        '</div>' +
        '<div class="fn-cd">' + H.cdCells('fn-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
      '</header>' +
      '<main class="fn-main">' +
        '<section class="fn-hang"><span class="fn-hang__s"></span><div class="fn-box">' +
          '<h2>المكان</h2><p class="fn-big">' + H.esc(d.vn) + '</p><p class="fn-small">' + H.esc(d.va) + '</p>' + H.mapHTML() + '</div></section>' +
        (d.ag && d.ag.length ? '<section class="fn-hang fn-hang--alt"><span class="fn-hang__s"></span><div class="fn-box">' +
          '<h2>البرنامج</h2>' + progRows(d, 'fn-prog') + '</div></section>' : '') +
        '<section class="fn-hang"><span class="fn-hang__s"></span><div class="fn-box">' +
          '<h2>صور</h2>' + H.gridHTML(p.slice(1, 5), 'fn-gal') + '</div></section>' +
        '<section class="fn-hang" id="fn-rsvp"><span class="fn-hang__s"></span><div class="fn-box">' +
          '<h2>نورتنا؟</h2>' + H.rsvpHTML() + '</div></section>' +
      '</main>' +
      '<footer class="fn-foot">' + H.esc(d.g) + ' و ' + H.esc(d.b) + ' · كل سنة و انتوا طيبين</footer>' +
      '</div>';
  }

  /* ================= ٤. عروسة — سكرابوك و ستيكرز ================= */
  function arousa(d, H) {
    var p = H.photos();
    var D = H.D;
    var cards = p.slice(0, 4).map(function (x, i) {
      return '<figure class="ar-card ar-card--' + (i + 1) + '">' + cover(p, i) + '<span class="ar-tape"></span></figure>';
    }).join('');
    return '<div class="ar">' +
      '<header class="ar-hero">' +
        '<span class="ar-sticker ar-sticker--1">ألف مبروك</span>' +
        '<h1 class="ar-names">' + H.esc(d.g) + ' <i>&</i> ' + H.esc(d.b) + '</h1>' +
        '<div class="ar-stampbox"><span>احفظوا التاريخ</span><b>' + D.fmtDate(d.t) + '</b></div>' +
        '<div class="ar-collage">' + cards + '</div>' +
        '<p class="ar-arrow">شوفوا التفاصيل تحت<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M6 4c10 18 24 26 44 28M40 24l10 8-12 4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></p>' +
      '</header>' +
      '<main class="ar-main">' +
        '<div class="ar-cd">' + H.cdCells('ar-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
        '<section class="ar-sec"><h2 class="ar-h"><span>المكان</span></h2><p class="ar-big">' + H.esc(d.vn) + '</p><p class="ar-small">' + H.esc(d.va) + '</p>' + H.mapHTML() + '</section>' +
        (d.msg ? '<section class="ar-sec"><h2 class="ar-h"><span>كلمة</span></h2><p class="ar-msg">' + H.esc(d.msg) + '</p></section>' : '') +
        (d.ag && d.ag.length ? '<section class="ar-sec"><h2 class="ar-h"><span>البرنامج</span></h2>' + progRows(d, 'ar-prog') + '</section>' : '') +
        '<section class="ar-sec"><h2 class="ar-h"><span>صور</span></h2>' + H.gridHTML(p.slice(1, 5), 'ar-gal') + '</section>' +
        '<section class="ar-sec ar-rsvp" id="ar-rsvp"><h2 class="ar-h"><span>تعالى</span></h2>' + H.rsvpHTML() + '</section>' +
      '</main>' +
      '<footer class="ar-foot">' + H.esc(d.g) + ' و ' + H.esc(d.b) + '</footer>' +
      '</div>';
  }

  /* ================= ٥. نعناع — فقاعات كلام ================= */
  function naanaa(d, H) {
    var p = H.photos();
    var D = H.D;
    function bub(tag, body, cls, id) {
      return '<section class="nn-bub ' + cls + '"' + (id ? ' id="' + id + '"' : '') + '>' +
        '<span class="nn-tag">' + tag + '</span>' + body + '</section>';
    }
    return '<div class="nn">' +
      '<header class="nn-hero">' +
        '<div class="nn-face">' + cover(p, 0) + '</div>' +
        '<div class="nn-say">' + H.esc(d.g) + ' و ' + H.esc(d.b) + ' بيتجوزوا!</div>' +
        '<p class="nn-date">' + D.fmtDate(d.t) + '</p>' +
        '<div class="nn-cd">' + H.cdCells('nn-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>' +
      '</header>' +
      '<main class="nn-main">' +
        bub('فين؟', '<p class="nn-big">' + H.esc(d.vn) + '</p><p class="nn-small">' + H.esc(d.va) + '</p>' + H.mapHTML(), 'nn-bub--a') +
        (d.ag && d.ag.length ? bub('البرنامج', progRows(d, 'nn-prog'), 'nn-bub--b') : '') +
        bub('صور', H.gridHTML(p.slice(1, 5), 'nn-gal'), 'nn-bub--a') +
        bub('هتيجي؟', H.rsvpHTML(), 'nn-bub--rsvp', 'nn-rsvp') +
      '</main>' +
      '<footer class="nn-foot">' + H.esc(d.g) + ' و ' + H.esc(d.b) + ' — مستنيين ردك</footer>' +
      '</div>';
  }

  /* ================= ٦. بلدي — نقشة و تذاكر ================= */
  function baladi(d, H) {
    var p = H.photos();
    var D = H.D;
    var band = '<div class="bl-band" aria-hidden="true"></div>';
    return '<div class="bl">' +
      band +
      '<header class="bl-hero">' +
        '<p class="bl-kicker">دعوة فرح</p>' +
        '<h1 class="bl-names">' + H.esc(d.g) + '<span>و</span>' + H.esc(d.b) + '</h1>' +
        '<div class="bl-arch">' + cover(p, 0) + '</div>' +
        '<p class="bl-when">' + D.fmtDate(d.t) + ' · ' + H.esc(d.vn) + '</p>' +
      '</header>' +
      '<main class="bl-main">' +
        '<section class="bl-card"><h2 class="bl-h">العداد</h2><div class="bl-cd">' + H.cdCells('bl-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div></section>' +
        '<section class="bl-card"><h2 class="bl-h">المكان</h2><p class="bl-big">' + H.esc(d.vn) + '</p><p class="bl-small">' + H.esc(d.va) + '</p>' + H.mapHTML() + '</section>' +
        (d.ag && d.ag.length ? '<section class="bl-card"><h2 class="bl-h">البرنامج</h2>' + progRows(d, 'bl-prog') + '</section>' : '') +
        '<section class="bl-card"><h2 class="bl-h">صور</h2>' + H.gridHTML(p.slice(1, 5), 'bl-gal') + '</section>' +
        '<section class="bl-ticket" id="bl-rsvp"><div class="bl-ticket__stub"><b>تذكرة</b><span>دخول</span></div>' +
          '<div class="bl-ticket__body"><h2 class="bl-h">أكد حضورك</h2>' + H.rsvpHTML() + '</div></section>' +
      '</main>' +
      band +
      '<footer class="bl-foot">' + H.esc(d.g) + ' و ' + H.esc(d.b) + ' · ألف مبروك</footer>' +
      '</div>';
  }

  return { sharbat: sharbat, halawa: halawa, fanous: fanous, arousa: arousa, naanaa: naanaa, baladi: baladi };
})();
/* موسيقى الدعوة — بتتولد جوه المتصفح بالكامل (Web Audio)، من غير أي ملف جاهز و لا سيرفر.
   كل تصميم له مقام و سرعة و توزيع مختلف. مفيش غنا بصوت بشري. */
(function (global) {
  'use strict';

  var SR = 44100;
  var LOOP = 32;          // طول الموسيقى للخلفية
  var VOFF = 0;         // من فين يبدأ الفيديو (بعد المقدمة)
  var VIDEO_LEN = 11.25;     // بند render كام ثانية للفيديو (أسرع من الـ ٣٢)

  // مقامات (نص درجة بالسيميتون، الربع تون = 0.5)
  var MAQAM = {
    rast:     [0, 2, 3.5, 5, 7, 9, 10],
    bayati:   [0, 1.5, 3, 5, 7, 8, 10],
    hijaz:    [0, 1, 4, 5, 7, 8, 10],
    nahawand: [0, 2, 3, 5, 7, 8, 10],
    kurd:     [0, 1, 3, 5, 7, 8, 10],
    saba:     [0, 1.5, 3, 4, 6, 8, 10]
  };

  // هوية موسيقية لكل تصميم
  var SPECS = {
    qasr:     { maqam: 'rast',     root: 57, bpm: 68, prog: [0, 4, 5, 3], lead: 'ney',    pad: 'strings', perc: 0.35, arp: 'oud' },
    baysa:    { maqam: 'nahawand', root: 55, bpm: 72, prog: [0, 5, 3, 4], lead: 'piano',  pad: 'felt',    perc: 0.15, arp: 'piano' },
    zafla:    { maqam: 'hijaz',    root: 58, bpm: 96, prog: [0, 3, 4, 0], lead: 'mizmar', pad: 'strings', perc: 1.0,  arp: 'oud' },
    hikaya:   { maqam: 'kurd',     root: 55, bpm: 60, prog: [0, 5, 1, 4], lead: 'guitar', pad: 'cello',   perc: 0.12, arp: 'guitar' },
    noor:     { maqam: 'bayati',   root: 59, bpm: 76, prog: [0, 4, 5, 2], lead: 'bell',   pad: 'glass',   perc: 0.25, arp: 'bell' },
    botania:  { maqam: 'rast',     root: 60, bpm: 64, prog: [0, 3, 5, 4], lead: 'flute',  pad: 'strings', perc: 0.18, arp: 'harp' },
    maraya:   { maqam: 'saba',     root: 56, bpm: 58, prog: [0, 5, 3, 4], lead: 'box',    pad: 'glass',   perc: 0.10, arp: 'box' },
    bahr:     { maqam: 'nahawand', root: 53, bpm: 66, prog: [0, 4, 3, 5], lead: 'ney',    pad: 'waves',   perc: 0.30, arp: 'harp' },
    teen:     { maqam: 'kurd',     root: 57, bpm: 84, prog: [0, 3, 4, 5], lead: 'guitar', pad: 'felt',    perc: 0.45, arp: 'guitar' }
  };
  var DEFAULT_SPEC = { maqam: 'nahawand', root: 57, bpm: 70, prog: [0, 5, 3, 4], lead: 'piano', pad: 'strings', perc: 0.2, arp: 'piano' };

  function spec(id) {
    var s = SPECS[id] || (window.V2 && window.V2.musicOf && window.V2.musicOf(id)) || DEFAULT_SPEC;
    return { maqam: s.maqam, root: s.root, bpm: s.bpm, prog: s.prog, lead: s.lead, pad: s.pad, perc: s.perc, arp: s.arp };
  }

  // عشوائية ثابتة لكل تصميم، عشان نفس العميل يسمع نفس اللحن كل مرة
  function rng(seedStr) {
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    var a = h >>> 0;
    return function () {
      a += 0x6D2B79F5; var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function midiToFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  // درجة المقام -> هامش (سيميتون) فوق الجذر
  function deg(scale, i) {
    var n = scale.length, oct = Math.floor(i / n), k = i - oct * n;
    return scale[k] + 12 * oct;
  }

  function Ctor() {
    return global.OfflineAudioContext || global.webkitOfflineAudioContext;
  }

  function impulse(ctx, sec, decay) {
    var len = Math.floor(ctx.sampleRate * sec);
    var buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var c = 0; c < 2; c++) {
      var d = buf.getChannelData(c);
      var r = rng('ir' + c);
      for (var i = 0; i < len; i++) {
        var t = i / len;
        d[i] = (r() * 2 - 1) * Math.pow(1 - t, decay) * (1 - t * 0.2);
      }
    }
    return buf;
  }

  // ===== الآلات =====
  function env(ctx, node, t, a, d, s, r, peak, dur) {
    var g = node.gain;
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    g.exponentialRampToValueAtTime(Math.max(0.0002, peak * s), t + a + d);
    g.setValueAtTime(Math.max(0.0002, peak * s), t + dur);
    g.exponentialRampToValueAtTime(0.0001, t + dur + r);
  }

  function pluck(ctx, bus, t, freq, dur, peak, type, cut) {
    var o = ctx.createOscillator(); o.type = type || 'triangle'; o.frequency.value = freq;
    var o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = freq * 2.005;
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
    lp.frequency.setValueAtTime(cut || 2600, t);
    lp.frequency.exponentialRampToValueAtTime(700, t + dur);
    var g = ctx.createGain();
    var g2 = ctx.createGain(); g2.gain.value = 0.22;
    o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g);
    g.connect(bus.dry); g.connect(bus.send);
    env(ctx, g, t, 0.006, dur * 0.5, 0.25, dur * 0.6, peak || 0.16, dur * 0.5);
    o.start(t); o2.start(t); o.stop(t + dur + 0.8); o2.stop(t + dur + 0.8);
  }

  function pad(ctx, bus, t, freqs, dur, peak, type) {
    freqs.forEach(function (f, i) {
      for (var k = 0; k < 2; k++) {
        var o = ctx.createOscillator();
        o.type = type || 'sine';
        o.frequency.value = f * (k ? 1.003 : 0.997);
        var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500 + i * 260; lp.Q.value = 0.4;
        var g = ctx.createGain();
        o.connect(lp); lp.connect(g); g.connect(bus.dry); g.connect(bus.send);
        var p = (peak || 0.06) / (1 + i * 0.5);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(p, t + Math.min(1.2, dur * 0.35));
        g.gain.setValueAtTime(p, t + dur * 0.7);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.6);
        o.start(t); o.stop(t + dur + 0.7);
      }
    });
  }

  function ney(ctx, bus, t, freq, dur, peak) {
    var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
    var vib = ctx.createOscillator(); vib.type = 'sine'; vib.frequency.value = 5.2;
    var vg = ctx.createGain(); vg.gain.value = freq * 0.006;
    vib.connect(vg); vg.connect(o.frequency);
    var breath = ctx.createBufferSource();
    var nb = ctx.createBuffer(1, Math.floor(ctx.sampleRate * (dur + 0.4)), ctx.sampleRate);
    var nd = nb.getChannelData(0);
    for (var i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * 0.5;
    breath.buffer = nb;
    var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq * 2; bp.Q.value = 1.2;
    var bg = ctx.createGain(); bg.gain.value = 0.02;
    breath.connect(bp); bp.connect(bg);
    var g = ctx.createGain();
    o.connect(g); bg.connect(g); g.connect(bus.dry); g.connect(bus.send);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak || 0.14, t + 0.09);
    g.gain.setValueAtTime(peak || 0.14, t + dur * 0.8);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.22);
    o.start(t); vib.start(t); breath.start(t);
    o.stop(t + dur + 0.3); vib.stop(t + dur + 0.3); breath.stop(t + dur + 0.3);
  }

  function bell(ctx, bus, t, freq, dur, peak) {
    var car = ctx.createOscillator(); car.type = 'sine'; car.frequency.value = freq;
    var mod = ctx.createOscillator(); mod.type = 'sine'; mod.frequency.value = freq * 2.01;
    var mg = ctx.createGain(); mg.gain.setValueAtTime(freq * 0.9, t); mg.gain.exponentialRampToValueAtTime(1, t + dur);
    mod.connect(mg); mg.connect(car.frequency);
    var g = ctx.createGain();
    car.connect(g); g.connect(bus.dry); g.connect(bus.send);
    env(ctx, g, t, 0.004, dur * 0.4, 0.2, dur * 0.7, peak || 0.11, dur * 0.4);
    car.start(t); mod.start(t); car.stop(t + dur + 0.6); mod.stop(t + dur + 0.6);
  }

  function perc(ctx, bus, t, kind, peak) {
    if (kind === 'kick') {
      var o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(96, t); o.frequency.exponentialRampToValueAtTime(44, t + 0.16);
      var g = ctx.createGain();
      o.connect(g); g.connect(bus.dry);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak || 0.5, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      o.start(t); o.stop(t + 0.4);
      return;
    }
    var len = Math.floor(ctx.sampleRate * (kind === 'hat' ? 0.06 : 0.18));
    var b = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    var src = ctx.createBufferSource(); src.buffer = b;
    var f = ctx.createBiquadFilter();
    f.type = kind === 'hat' ? 'highpass' : 'bandpass';
    f.frequency.value = kind === 'hat' ? 7200 : 1500; f.Q.value = kind === 'hat' ? 0.7 : 0.9;
    var g2 = ctx.createGain(); g2.gain.value = peak || 0.12;
    src.connect(f); f.connect(g2); g2.connect(bus.dry); g2.connect(bus.send);
    src.start(t);
  }

  // ===== التأليف =====
  function composeInto(ctx, bus, sp, seed, seconds) {
    var scale = MAQAM[sp.maqam] || MAQAM.nahawand;
    var rnd = rng(seed + sp.maqam + sp.bpm);
    var beat = 60 / sp.bpm;
    var bar = beat * 4;
    var bars = Math.ceil(seconds / bar) + 1;

    function note(degIndex, oct) {
      return midiToFreq(sp.root + deg(scale, degIndex) + 12 * (oct || 0));
    }

    // لحن: جملة من ٢ بار بتتكرر مع تغيير بسيط
    var phrase = [];
    var d = 4;
    for (var s = 0; s < 8; s++) {
      var step = rnd() < 0.32 ? 0 : (rnd() < 0.62 ? 1 : (rnd() < 0.7 ? -1 : 2));
      d = Math.max(0, Math.min(scale.length + 2, d + step));
      phrase.push({ d: d, hold: rnd() < 0.28 ? 2 : 1, rest: rnd() < 0.14 });
    }

    for (var b = 0; b < bars; b++) {
      var t0 = b * bar;
      if (t0 > seconds) break;
      var chordDeg = sp.prog[b % sp.prog.length];
      var section = Math.floor(b / 4) % 3;           // 0 مقدمة، 1 اللحن، 2 ذروة خفيفة
      var full = section >= 1;

      // باد الكورد
      var triad = [chordDeg, chordDeg + 2, chordDeg + 4].map(function (x) { return note(x, 0); });
      pad(ctx, bus, t0, triad, bar * 0.98, sp.pad === 'felt' ? 0.045 : 0.055,
        sp.pad === 'glass' ? 'triangle' : 'sine');
      // باس
      pluck(ctx, bus, t0, note(chordDeg, -2), beat * 1.6, 0.10, 'sine', 420);

      // أربيدجيو
      if (sp.arp) {
        var pattern = [0, 1, 2, 1, 2, 3, 2, 1];
        for (var a = 0; a < 8; a++) {
          var at = t0 + a * beat * 0.5;
          if (at > seconds) break;
          var di = chordDeg + pattern[a];
          var amp = (a % 2 === 0 ? 0.075 : 0.05) * (full ? 1 : 0.7);
          var fn = note(di, a === 3 || a === 5 ? 1 : 0);
          if (sp.arp === 'bell' || sp.arp === 'box') bell(ctx, bus, at, fn, beat * 1.2, amp * 1.1);
          else pluck(ctx, bus, at, fn, beat * 0.9, amp, sp.arp === 'piano' ? 'triangle' : 'sawtooth', sp.arp === 'piano' ? 2200 : 1500);
        }
      }

      // ميلودي
      if (full) {
        var pi = 0;
        for (var n = 0; n < 8; n++) {
          var p = phrase[(n + (b % 2) * 0) % phrase.length];
          var nt = t0 + n * beat * 0.5;
          if (nt > seconds) break;
          if (p.rest) continue;
          var dur = beat * 0.5 * p.hold;
          var fr = note(p.d + chordDeg, 1);
          if (sp.lead === 'ney') ney(ctx, bus, nt, fr, dur, 0.12);
          else if (sp.lead === 'bell' || sp.lead === 'box') bell(ctx, bus, nt, fr, dur * 1.6, 0.10);
          else pluck(ctx, bus, nt, fr, dur * 1.3, 0.12, sp.lead === 'mizmar' ? 'sawtooth' : 'triangle', sp.lead === 'mizmar' ? 3200 : 2400);
        }
      }

      // إيقاع
      var pd = sp.perc;
      if (pd > 0.05 && section >= 1) {
        for (var q = 0; q < 4; q++) {
          var pt = t0 + q * beat;
          if (pt > seconds) break;
          if (q === 0 || q === 2) perc(ctx, bus, pt, 'kick', 0.42 * pd);
          perc(ctx, bus, pt + beat * 0.5, 'hat', 0.09 * pd);
          if (pd > 0.5 && q === 3) perc(ctx, bus, pt, 'clap', 0.13 * pd);
        }
      }
    }
  }

  function composeZaffa(ctx,bus,id,seconds) {
    var design=global.DA3WA.design(id), bright=design.family==='block';
    var beat=60/(bright?126:116), sub=beat/4, root=bright?62:60;
    var degrees=bright?[0,1,4,5,7,8,10]:[0,2,3,5,7,8,10];
    var rand=rng('zaffa-'+design.id), ns=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.32),ctx.sampleRate), nd=ns.getChannelData(0);
    for(var n=0;n<nd.length;n++)nd[n]=rand()*2-1;
    var re=new Float32Array([0,1,.37,.48,.16,.19,.08,.085,.045]), im=new Float32Array(re.length);
    var reedWave=ctx.createPeriodicWave(re,im);
    function send(node,level){node.connect(bus.dry);var g=ctx.createGain();g.gain.value=level;node.connect(g);g.connect(bus.send);}
    function skin(t,kind,amp){
      var low=kind==='D', tak=kind==='T', drum=ctx.createOscillator(), s=ctx.createBufferSource();s.buffer=ns;
      var dur=low?.25:tak?.093:.059, start=low?190:tak?665:920, end=low?77:tak?248:350;
      drum.frequency.setValueAtTime(start,t);drum.frequency.exponentialRampToValueAtTime(end,t+dur*.76);
      var g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp*(low?.65:.16),t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
      drum.connect(g);send(g,.12);drum.start(t);drum.stop(t+dur+.005);
      var bp=ctx.createBiquadFilter(), ng=ctx.createGain();bp.type='bandpass';bp.frequency.value=low?680:tak?3050:5200;bp.Q.value=low?1.1:.85;
      ng.gain.setValueAtTime(amp*(low?.29:tak?.77:.43),t);ng.gain.exponentialRampToValueAtTime(.0001,t+dur*(low?.44:1));s.connect(bp);bp.connect(ng);send(ng,.1);s.start(t,rand()*.026,dur);
    }
    function clap(t,amp){
      [0,.013,.028].forEach(function(dt,i){var s=ctx.createBufferSource();s.buffer=ns;var bp=ctx.createBiquadFilter(),g=ctx.createGain();bp.type='bandpass';bp.frequency.value=1600+i*440;bp.Q.value=1;g.gain.setValueAtTime(amp/[1,1.6,2.3][i],t+dt);g.gain.exponentialRampToValueAtTime(.0001,t+dt+.066);s.connect(bp);bp.connect(g);send(g,.28);s.start(t+dt,.03*i,.07);});
    }
    function horn(t,step,dur,level,echo){
      var f=midiToFreq(root+deg(degrees,step)+12), osc=ctx.createOscillator(), v=ctx.createOscillator(), vg=ctx.createGain(), g=ctx.createGain(), lp=ctx.createBiquadFilter();
      osc.setPeriodicWave(reedWave);osc.frequency.setValueAtTime(f*.976,t);osc.frequency.exponentialRampToValueAtTime(f,t+.03);
      v.frequency.value=6.6;vg.gain.value=f*.008;v.connect(vg);vg.connect(osc.frequency);lp.type='lowpass';lp.frequency.value=echo?1650:2600;
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(level,t+.018);g.gain.exponentialRampToValueAtTime(level*.75,t+dur*.65);g.gain.exponentialRampToValueAtTime(.0001,t+dur+.055);
      osc.connect(lp);lp.connect(g);send(g,echo?.36:.25);osc.start(t);v.start(t);osc.stop(t+dur+.06);v.stop(t+dur+.06);
    }
    var melody=[[[0,4,2],[2,5,2],[4,7,2],[7,6,1],[8,5,2],[11,4,1],[12,2,2],[14,4,2]],[[0,4,2],[3,2,1],[4,0,3],[8,2,2],[10,1,2],[12,0,4]],[[0,4,2],[2,5,2],[4,7,2],[6,9,2],[8,8,2],[10,7,2],[12,5,2],[14,4,2]],[[0,2,3],[4,4,2],[6,2,2],[8,1,2],[10,2,2],[12,0,4]]];
    for(var bar=0;bar*16*sub<seconds;bar++){
      var down=bar*16*sub, ending=down+16*sub>=seconds-.4;
      var pat=bar%4===3?[[0,'D',.87],[2,'T',.64],[4,'T',.61],[6,'k',.49],[8,'D',.79],[10,'T',.65],[12,'D',.58],[13,'k',.55],[14,'T',.66],[15,'k',.6]]:[[0,'D',.87],[2,'T',.63],[3,'k',.34],[4,'T',.6],[6,'k',.41],[8,'D',.81],[10,'D',.57],[11,'k',.4],[12,'T',.64],[14,'T',.55],[15,'k',.35]];
      pat.forEach(function(a){var t=down+a[0]*sub+(a[0]%2?.008:0);if(t<seconds-.15)skin(t,a[1],a[2]*(.92+rand()*.15));});
      [4,12].forEach(function(j){var t=down+j*sub+.009;if(t<seconds-.18)clap(t,bright?.18:.14);});
      melody[bar%4].forEach(function(a,i){var t=down+a[0]*sub;if(t<seconds-.18){horn(t,a[1],Math.min(a[2]*sub*.89,seconds-t-.065),bright?.30:.27,false);if(i%3===0&&t+.105<seconds-.2)horn(t+.105,a[1]-7,Math.min(.21,seconds-t-.175),.055,true);}});
      [0,6,8,14].forEach(function(j,i){var t=down+j*sub+.014;if(t<seconds-.24)pluck(ctx,bus,t,midiToFreq(root-12+(i===1?7:0)),.14,.16,'triangle',1230);});
    }
  }

  function renderBuffer(designId, seconds) {
    var C = Ctor();
    if (!C) return Promise.reject(new Error('المتصفح ده مش بيدعم توليد الموسيقى.'));
    seconds = seconds || LOOP;
    var ctx = new C(2, Math.ceil(SR * seconds), SR);
    var master = ctx.createGain(); master.gain.value = 0.85;
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 22; comp.ratio.value = 3;
    comp.attack.value = 0.006; comp.release.value = 0.22;
    master.connect(comp); comp.connect(ctx.destination);
    var dry = ctx.createGain(); dry.connect(master);
    var send = ctx.createGain(); send.gain.value = 0.9;
    var conv = ctx.createConvolver(); conv.buffer = impulse(ctx, 0.48, 3.7);
    var wet = ctx.createGain(); wet.gain.value = 0.18;
    send.connect(conv); conv.connect(wet); wet.connect(master);
    var bus = { dry: dry, send: send };
    composeZaffa(ctx,bus,designId,seconds);
    master.gain.setValueAtTime(.85, Math.max(0,seconds-.28));
    master.gain.linearRampToValueAtTime(.0001, seconds);
    return ctx.startRendering().then(function (buf) { return normalize(buf, 0.89); });
  }

  function normalize(buf, target) {
    var peak = 0, c, d, i, v;
    for (c = 0; c < buf.numberOfChannels; c++) {
      d = buf.getChannelData(c);
      for (i = 0; i < d.length; i += 3) { v = d[i] < 0 ? -d[i] : d[i]; if (v > peak) peak = v; }
    }
    if (peak < 0.001) return buf;
    var g = target / peak;
    for (c = 0; c < buf.numberOfChannels; c++) {
      d = buf.getChannelData(c);
      for (i = 0; i < d.length; i++) { v = d[i] * g; d[i] = v > 1 ? 1 : v < -1 ? -1 : v; }
    }
    return buf;
  }

  function toWav(buffer) {
    var ch = buffer.numberOfChannels, len = buffer.length, sr = buffer.sampleRate;
    var bytes = len * ch * 2 + 44;
    var ab = new ArrayBuffer(bytes), v = new DataView(ab);
    function str(o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }
    str(0, 'RIFF'); v.setUint32(4, bytes - 8, true); str(8, 'WAVE');
    str(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * ch * 2, true); v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true);
    str(36, 'data'); v.setUint32(40, bytes - 44, true);
    var chans = [];
    for (var c = 0; c < ch; c++) chans.push(buffer.getChannelData(c));
    var off = 44;
    for (var i = 0; i < len; i++) {
      for (var c2 = 0; c2 < ch; c2++) {
        var s = Math.max(-1, Math.min(1, chans[c2][i]));
        v.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        off += 2;
      }
    }
    return new Blob([ab], { type: 'audio/wav' });
  }

  var cache = {};
  function get(designId, seconds) {
    var key = designId + ':' + (seconds || LOOP);
    if (!cache[key]) {
      cache[key] = renderBuffer(designId, seconds).then(function (buf) {
        return { buffer: buf, design: designId, spec: spec(designId) };
      });
    }
    return cache[key];
  }

  function wav(designId) {
    return get(designId, LOOP).then(function (r) { return toWav(r.buffer); });
  }

  // تشغيل حي (خلفية الموقع)
  var live = null;
  function play(designId) {
    stop();
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return Promise.reject(new Error('no audio'));
    return get(designId, LOOP).then(function (r) {
      var ctx = new AC();
      var src = ctx.createBufferSource(); src.buffer = r.buffer; src.loop = true;
      var g = ctx.createGain(); g.gain.value = 0.0;
      src.connect(g); g.connect(ctx.destination);
      src.start(0);
      g.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1.6);
      live = { ctx: ctx, src: src, gain: g };
      if (ctx.state === 'suspended') ctx.resume();
      return live;
    });
  }
  function stop() {
    if (!live) return;
    try {
      live.gain.gain.cancelScheduledValues(live.ctx.currentTime);
      live.gain.gain.linearRampToValueAtTime(0.0001, live.ctx.currentTime + 0.5);
      live.src.stop(live.ctx.currentTime + 0.6);
      var c = live.ctx;
      setTimeout(function () { try { c.close(); } catch (e) {} }, 900);
    } catch (e) {}
    live = null;
  }
  function isPlaying() { return !!live; }

  // مسار صوت للفيديو: بيرجع {track, stop}
  function videoTrack(designId) {
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return Promise.reject(new Error('no audio'));
    return get(designId, VIDEO_LEN).then(function (r) {
      var ctx = new AC();
      var src = ctx.createBufferSource(); src.buffer = r.buffer; src.loop = true;
      var g = ctx.createGain(); g.gain.value = 0.96;
      var dest = ctx.createMediaStreamDestination();
      src.connect(g); g.connect(dest);
      src.start(0, Math.min(VOFF, Math.max(0, r.buffer.duration - 1)));
      if (ctx.state === 'suspended') ctx.resume();
      return {
        track: dest.stream.getAudioTracks()[0],
        stop: function () { try { src.stop(); } catch (e) {} try { ctx.close(); } catch (e) {} }
      };
    });
  }

  global.MUSIC = {
    spec: spec, get: get, wav: wav, toWav: toWav, play: play, stop: stop, isPlaying: isPlaying,
    videoTrack: videoTrack, LOOP: LOOP, VIDEO_OFFSET: VOFF, MAQAM: MAQAM, SPECS: SPECS
  };
})(window);
/* da3wa studio — procedural images + invitation video (canvas, no server) */
window.STUDIO = (function () {
  'use strict';
  var D = window.DA3WA;

  var STYLES = {
    qasr:    { bg: '#14100D', bg2: '#241A12', ink: '#F6EEE0', accent: '#C8A24A', muted: '#C9B79A', display: '"Aref Ruqaa", serif', body: 'Amiri, serif', orn: 'frame', photo: true, dark: true },
    baysa:   { bg: '#FFFFFF', bg2: '#F4F1EB', ink: '#111111', accent: '#111111', muted: '#8A857E', display: 'Tajawal, sans-serif', body: 'Tajawal, sans-serif', orn: 'rule', photo: true, dark: false, light: true },
    zafla:   { bg: '#FFF7E8', bg2: '#FFEFD2', ink: '#14303A', accent: '#F2617A', accent2: '#0E7C7B', muted: '#5E7580', display: '"Baloo Bhaijaan 2", sans-serif', body: '"Baloo Bhaijaan 2", sans-serif', orn: 'confetti', photo: true, dark: false },
    hikaya:  { bg: '#F6F1E7', bg2: '#EFE7D8', ink: '#3B322A', accent: '#8C6A4F', muted: '#8A7A68', display: 'Amiri, serif', body: 'Amiri, serif', orn: 'paper', photo: true, dark: false },
    noor:    { bg: '#0B0F1A', bg2: '#131A2E', ink: '#EDF1FA', accent: '#38E1C6', accent2: '#7B61FF', muted: '#9AA6C2', display: '"Reem Kufi", sans-serif', body: 'Tajawal, sans-serif', orn: 'blobs', photo: true, dark: true },
    botania: { bg: '#FBF8F1', bg2: '#F1EADA', ink: '#3E4438', accent: '#5B6B4A', muted: '#7E8674', display: '"Aref Ruqaa", serif', body: 'Amiri, serif', orn: 'botanical', photo: true, dark: false },
    maraya:  { bg: '#0A0A0B', bg2: '#141416', ink: '#F2E9D8', accent: '#D9BE7F', muted: '#A79C86', display: '"Reem Kufi", sans-serif', body: 'Tajawal, sans-serif', orn: 'deco', photo: false, dark: true },
    bahr:    { bg: '#F3F8FA', bg2: '#E4F0F5', ink: '#0E3A4A', accent: '#1E88A8', muted: '#6E8B96', display: 'Amiri, serif', body: 'Tajawal, sans-serif', orn: 'waves', photo: true, dark: false },
    teen:    { bg: '#F6E9DE', bg2: '#EFDCCB', ink: '#3A241C', accent: '#B4552D', muted: '#8A6A5B', display: 'Tajawal, sans-serif', body: 'Tajawal, sans-serif', orn: 'collage', photo: true, dark: false },
    sharbat: { bg: '#FFF3F6', bg2: '#FFE4EC', ink: '#3A2B31', accent: '#D9456E', accent2: '#7FD1C1', muted: '#8A6B75', display: '"Baloo Bhaijaan 2", sans-serif', body: 'Tajawal, sans-serif', orn: 'confetti', photo: true, dark: false },
    halawa:  { bg: '#FFF9E6', bg2: '#FFF0C9', ink: '#3B3327', accent: '#2FA3A3', accent2: '#F2A63B', muted: '#7A6A4C', display: '"Baloo Bhaijaan 2", sans-serif', body: 'Tajawal, sans-serif', orn: 'paper', photo: true, dark: false },
    fanous:  { bg: '#1B1224', bg2: '#2A1A33', ink: '#FFF4E6', accent: '#FFB454', accent2: '#FF6B8B', muted: '#BFA98F', display: '"Aref Ruqaa", serif', body: 'Tajawal, sans-serif', orn: 'blobs', photo: true, dark: true },
    arousa:  { bg: '#FDF6FF', bg2: '#F3E9FF', ink: '#2E2A3A', accent: '#8B6BE0', accent2: '#E85C8A', muted: '#7A738C', display: '"Baloo Bhaijaan 2", sans-serif', body: 'Tajawal, sans-serif', orn: 'collage', photo: true, dark: false },
    naanaa:  { bg: '#EFFBF4', bg2: '#DDF6E8', ink: '#23302A', accent: '#21A366', accent2: '#FF8A5B', muted: '#4E6156', display: '"Baloo Bhaijaan 2", sans-serif', body: 'Tajawal, sans-serif', orn: 'rule', photo: true, dark: false },
    baladi:  { bg: '#FFF1E6', bg2: '#FFE3D2', ink: '#2B2027', accent: '#E23E7A', accent2: '#1BA3B0', muted: '#7A5E66', display: '"Aref Ruqaa", serif', body: 'Tajawal, sans-serif', orn: 'frame', photo: true, dark: false }
  };

  var photos = {};

  function loadPhoto(src) {
    if (photos[src]) return Promise.resolve(photos[src]);
    return new Promise(function (res) {
      var im = new Image();
      if (/^https?:/i.test(src)) im.crossOrigin = 'anonymous';
      im.onload = function () { photos[src] = im; res(im); };
      im.onerror = function () { res(null); };
      im.src = src;
    });
  }

  function style(d) { return STYLES[d.d] || (window.V2 && window.V2.styleOf && window.V2.styleOf(d.d)) || STYLES.qasr; }

  /* ---------- ornaments ---------- */

  function drawOrnament(ctx, W, H, s, t) {
    ctx.save();
    if (s.orn === 'frame') {
      var m = Math.min(W, H) * 0.055;
      ctx.strokeStyle = s.accent; ctx.globalAlpha = 0.55; ctx.lineWidth = Math.max(1, W * 0.003);
      ctx.strokeRect(m, m, W - m * 2, H - m * 2);
      ctx.globalAlpha = 0.25; ctx.strokeRect(m * 1.35, m * 1.35, W - m * 2.7, H - m * 2.7);
      ctx.globalAlpha = 0.5; ctx.fillStyle = s.accent;
      [[m, m], [W - m, m], [m, H - m], [W - m, H - m]].forEach(function (p) {
        ctx.beginPath(); ctx.arc(p[0], p[1], W * 0.008, 0, 7); ctx.fill();
      });
    } else if (s.orn === 'rule') {
      ctx.strokeStyle = s.ink; ctx.globalAlpha = 0.25; ctx.lineWidth = 1;
      [0.16, 0.5, 0.84].forEach(function (y) {
        ctx.beginPath(); ctx.moveTo(W * 0.1, H * y); ctx.lineTo(W * 0.9, H * y); ctx.stroke();
      });
    } else if (s.orn === 'confetti') {
      var cols = [s.accent, s.accent2, '#FFC94D'];
      for (var i = 0; i < 34; i++) {
        var seed = i * 97.13;
        var x = (Math.sin(seed) * 0.5 + 0.5) * W;
        var y = ((Math.cos(seed * 1.7) * 0.5 + 0.5) + (t || 0) * 0.15) % 1 * H;
        ctx.save(); ctx.translate(x, y); ctx.rotate(seed);
        ctx.fillStyle = cols[i % 3]; ctx.globalAlpha = 0.5;
        ctx.fillRect(-W * 0.008, -W * 0.012, W * 0.016, W * 0.026);
        ctx.restore();
      }
    } else if (s.orn === 'paper') {
      ctx.globalAlpha = 0.06; ctx.fillStyle = s.ink;
      for (var j = 0; j < 260; j++) {
        var px = (Math.sin(j * 12.9) * 0.5 + 0.5) * W;
        var py = (Math.cos(j * 7.3) * 0.5 + 0.5) * H;
        ctx.fillRect(px, py, 2, 2);
      }
    } else if (s.orn === 'blobs') {
      var blobs = [[0.15, 0.1, 0.5, s.accent2, 0.45], [0.9, 0.35, 0.42, '#1E6F9F', 0.5], [0.35, 0.92, 0.4, s.accent, 0.3]];
      blobs.forEach(function (b, k) {
        var g = ctx.createRadialGradient(W * b[0], H * b[1] + Math.sin((t || 0) * 6 + k) * H * 0.02, 0, W * b[0], H * b[1], W * b[2]);
        g.addColorStop(0, b[3]); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = b[4]; ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      });
    } else if (s.orn === 'botanical') {
      ctx.strokeStyle = s.accent; ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(1, W * 0.0025);
      [[0, 0, 1], [W, 0, -1], [0, H, 1], [W, H, -1]].forEach(function (c) {
        ctx.save(); ctx.translate(c[0], c[1]);
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.bezierCurveTo(c[2] * W * 0.16, H * 0.02, c[2] * W * 0.24, H * 0.1, c[2] * W * 0.14, H * 0.17);
        ctx.stroke();
        for (var k = 1; k <= 3; k++) {
          ctx.beginPath();
          ctx.ellipse(c[2] * W * 0.04 * k, H * 0.04 * k, W * 0.035, W * 0.014, c[2] * 0.6, 0, 7);
          ctx.stroke();
        }
        ctx.restore();
      });
    } else if (s.orn === 'deco') {
      ctx.strokeStyle = s.accent; ctx.globalAlpha = 0.22; ctx.lineWidth = Math.max(1, W * 0.002);
      for (var r = 1; r <= 4; r++) {
        ctx.beginPath(); ctx.arc(W / 2, H * 0.28, W * (0.16 + r * 0.09), Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
      }
      ctx.globalAlpha = 0.4;
      ctx.beginPath(); ctx.moveTo(W * 0.1, H * 0.62); ctx.lineTo(W * 0.9, H * 0.62); ctx.stroke();
    } else if (s.orn === 'waves') {
      for (var w = 0; w < 3; w++) {
        ctx.beginPath(); ctx.moveTo(0, H * (0.86 + w * 0.05));
        for (var x = 0; x <= W; x += W / 24) {
          ctx.lineTo(x, H * (0.86 + w * 0.05) + Math.sin((x / W) * 6.3 + w + (t || 0) * 3) * H * 0.012);
        }
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        ctx.fillStyle = s.accent; ctx.globalAlpha = 0.06 + w * 0.05; ctx.fill();
      }
    } else if (s.orn === 'collage') {
      ctx.globalAlpha = 0.1; ctx.fillStyle = s.accent;
      ctx.fillRect(0, 0, W * 0.08, H);
      ctx.globalAlpha = 0.08;
      ctx.fillRect(W * 0.92, 0, W * 0.08, H);
    }
    ctx.restore();
  }

  /* ---------- text helpers ---------- */

  function text(ctx, str, x, y, opts) {
    ctx.save();
    ctx.direction = 'rtl';
    ctx.textAlign = opts.align || 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = opts.color;
    ctx.font = opts.weight + ' ' + Math.round(opts.size) + 'px ' + opts.font;
    if (opts.alpha !== undefined) ctx.globalAlpha = opts.alpha;
    if (opts.spacing && !/[\u0600-\u06FF]/.test(str) && !('letterSpacing' in ctx)) {
      // letter-spacing emulation — للحروف اللاتينية فقط، لأن تفكيك الحروف بيكسر تشكيل العربي
      var chars = String(str).split('');
      var total = chars.reduce(function (a, c) { return a + ctx.measureText(c).width + opts.spacing; }, 0);
      var cx = opts.align === 'center' ? x + total / 2 : x;
      chars.forEach(function (c) {
        var w = ctx.measureText(c).width;
        cx -= w + opts.spacing;
        ctx.fillText(c, cx + w, y);
      });
    } else {
      if (opts.spacing && 'letterSpacing' in ctx) ctx.letterSpacing = Math.round(opts.spacing) + 'px';
      ctx.fillText(str, x, y);
    }
    ctx.restore();
  }

  function sepMark(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha === undefined ? 1 : alpha;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  }

  function wrap(ctx, str, maxW, size, font) {
    ctx.save(); ctx.font = '400 ' + Math.round(size) + 'px ' + font; ctx.direction = 'rtl';
    var words = String(str || '').split(/\s+/), lines = [], line = '';
    words.forEach(function (w) {
      var test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
      else line = test;
    });
    if (line) lines.push(line);
    ctx.restore();
    return lines;
  }

  /* ---------- the frame ---------- */

  function frame(ctx, W, H, d, opt) {
    var s = style(d);
    var t = opt.t || 0;
    var mode = opt.mode || 'story';
    var rem = D.remaining(d.t);
    var days = D.ar(rem.days);

    // background
    var g = ctx.createLinearGradient(0, 0, W * 0.4, H);
    g.addColorStop(0, s.bg); g.addColorStop(1, s.bg2 || s.bg);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // photo
    if (s.photo && opt.photo) {
      var im = opt.photo;
      var ph = mode === 'cover' ? H : H * 0.52;
      var scale = Math.max(W / im.width, ph / im.height) * (1 + t * 0.04);
      var dw = im.width * scale, dh = im.height * scale;
      ctx.save(); ctx.globalAlpha = mode === 'square' ? 0.9 : 1;
      ctx.drawImage(im, (W - dw) / 2, (mode === 'cover' ? (H - dh) / 2 : -dh * 0.06), dw, dh);
      ctx.restore();
      var sc = ctx.createLinearGradient(0, 0, 0, H);
      if (s.dark) {
        sc.addColorStop(0, 'rgba(0,0,0,.45)'); sc.addColorStop(0.42, 'rgba(0,0,0,.25)');
        sc.addColorStop(0.62, hexA(s.bg, 0.85)); sc.addColorStop(1, s.bg);
      } else {
        sc.addColorStop(0, hexA(s.bg, 0.15)); sc.addColorStop(0.55, hexA(s.bg, 0.7));
        sc.addColorStop(1, s.bg);
      }
      ctx.fillStyle = sc; ctx.fillRect(0, 0, W, H);
    }

    drawOrnament(ctx, W, H, s, t);

    var cx = W / 2;
    var ink = s.ink, accent = s.accent;
    var nameSize = mode === 'square' ? W * 0.13 : W * 0.115;
    var y = mode === 'cover' ? H * 0.42 : H * 0.34;

    if (mode === 'cover') {
      text(ctx, 'دعوة زفاف', cx, H * 0.2, { size: W * 0.032, font: s.body, color: accent, spacing: W * 0.012, weight: 500 });
      text(ctx, d.g + ' و ' + d.b, cx, H * 0.5, { size: W * 0.085, font: s.display, color: ink, weight: 700 });
      text(ctx, D.fmtDate(d.t) + ' — ' + d.vn, cx, H * 0.66, { size: W * 0.028, font: s.body, color: s.muted, weight: 500 });
      text(ctx, 'دعوة على لينك واحد', cx, H * 0.82, { size: W * 0.022, font: s.body, color: accent, weight: 500, spacing: W * 0.008 });
      return;
    }

    // kicker
    text(ctx, 'دعوة زفاف', cx, mode === 'square' ? H * 0.13 : y - H * 0.1, {
      size: W * 0.032, font: s.body, color: accent, weight: 500,
      spacing: W * 0.012, alpha: opt.anim ? clamp(t * 6) : 1
    });

    // names
    var a1 = opt.anim ? clamp((t - 0.08) * 4) : 1;
    ctx.save();
    ctx.globalAlpha = a1;
    var ns = nameSize * (opt.anim ? (0.92 + 0.08 * clamp((t - 0.08) * 4)) : 1);
    var sq = mode === 'square';
    var yN = sq ? H * 0.33 : y;
    text(ctx, d.g, cx, yN, { size: ns, font: s.display, color: ink, weight: 700 });
    sepMark(ctx, cx, yN + ns * (sq ? 0.34 : 0.5), W * 0.01, accent, a1);
    text(ctx, d.b, cx, yN + ns * (sq ? 1.32 : 1.5), { size: ns, font: s.display, color: ink, weight: 700 });
    ctx.restore();

    // rule
    var a2 = opt.anim ? clamp((t - 0.28) * 4) : 1;
    ctx.save(); ctx.globalAlpha = a2 * 0.8; ctx.strokeStyle = accent; ctx.lineWidth = Math.max(1, W * 0.0025);
    var ry = sq ? H * 0.56 : y + ns * 2.05;
    ctx.beginPath(); ctx.moveTo(cx - W * 0.14, ry); ctx.lineTo(cx + W * 0.14, ry); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, ry, W * 0.008, 0, 7); ctx.fillStyle = accent; ctx.fill();
    ctx.restore();

    // date + venue
    var a3 = opt.anim ? clamp((t - 0.34) * 4) : 1;
    text(ctx, D.fmtDate(d.t), cx, sq ? H * 0.635 : ry + H * 0.075, { size: W * 0.052, font: s.display, color: ink, weight: 600, alpha: a3 });
    text(ctx, D.fmtTime(d.t) + ' · ' + d.vn, cx, sq ? H * 0.7 : ry + H * 0.125, { size: W * 0.033, font: s.body, color: s.muted, weight: 500, alpha: a3 });

    // countdown
    var a4 = opt.anim ? clamp((t - 0.5) * 4) : 1;
    if (mode === 'countdown') {
      text(ctx, days, cx, H * 0.79, { size: W * 0.2, font: s.display, color: accent, weight: 700, alpha: a4 });
      text(ctx, 'يوم باقي على الفرح', cx, H * 0.855, { size: W * 0.042, font: s.body, color: ink, weight: 500, alpha: a4 });
    } else {
      text(ctx, 'باقي ' + days + ' يوم على الفرح', cx, sq ? H * 0.795 : H * 0.76, {
        size: W * 0.036, font: s.body, color: accent, weight: 500, alpha: a4
      });
    }

    // message / closing
    if (mode === 'square' || mode === 'story') {
      var lines = wrap(ctx, d.msg || '', W * 0.78, W * 0.036, s.body);
      var a5 = opt.anim ? clamp((t - 0.66) * 4) : 1;
      ctx.save(); ctx.globalAlpha = a5;
      lines.slice(0, sq ? 2 : 3).forEach(function (ln, i) {
        text(ctx, ln, cx, (sq ? H * 0.87 : H * 0.84) + i * W * 0.055, { size: W * 0.036, font: s.body, color: s.muted, weight: 400 });
      });
      ctx.restore();
    }

    // closing line
    if (opt.anim) {
      var a6 = clamp((t - 0.84) * 5);
      text(ctx, 'مستنيينكم', cx, H * 0.93, { size: W * 0.042, font: s.display, color: ink, weight: 600, alpha: a6 });
    } else if (!sq) {
      text(ctx, d.g + ' و ' + d.b + ' · ' + D.fmtDateShort(d.t), cx, H * 0.94, { size: W * 0.028, font: s.body, color: s.muted, weight: 500 });
    }
  }

  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function hexA(hex, a) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }

  /* ---------- images ---------- */

  var IMAGES = [
    { key: 'story', label: 'ستوري ٩:١٦', w: 1080, h: 1920, mode: 'story' },
    { key: 'square', label: 'مربع ١:١', w: 1080, h: 1080, mode: 'square' },
    { key: 'countdown', label: 'عداد', w: 1080, h: 1920, mode: 'countdown' },
    { key: 'cover', label: 'بانر', w: 1200, h: 630, mode: 'cover' }
  ];

  function makeImages(d, onReady) {
    var s = style(d);
    var photoSrc = s.photo ? D.photoSrc((d.ps && d.ps[0]) || 'c') : null;
    return Promise.all([document.fonts.ready, photoSrc ? loadPhoto(photoSrc) : Promise.resolve(null)]).then(function (res) {
      var photo = res[1];
      return IMAGES.map(function (spec) {
        var c = document.createElement('canvas');
        c.width = spec.w; c.height = spec.h;
        var ctx = c.getContext('2d');
        frame(ctx, spec.w, spec.h, d, { mode: spec.mode, photo: photo, t: 0 });
        var url;
        try { url = c.toDataURL('image/png'); }
        catch (e) {
          /* صورة العميل من دومين تاني و مش مسموح — بنرسم من غيرها بدل ما الصورة تفشل */
          var c2 = document.createElement('canvas');
          c2.width = spec.w; c2.height = spec.h;
          frame(c2.getContext('2d'), spec.w, spec.h, d, { mode: spec.mode, photo: null, t: 0 });
          c = c2; url = c.toDataURL('image/png');
        }
        return { key: spec.key, label: spec.label, w: spec.w, h: spec.h, canvas: c, url: url };
      });
    });
  }

  /* ---------- video ---------- */

  var DURATION = 11;
  var FPS = 30;

  function pickMime() {
    if (typeof MediaRecorder === 'undefined') return '';
    var list = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8', 'video/webm'];
    for (var i = 0; i < list.length; i++) if (MediaRecorder.isTypeSupported(list[i])) return list[i];
    return '';
  }

  function makeVideo(d, opts, onProgress) {
    opts = opts || {};
    return new Promise(function (resolve, reject) {
      var s = style(d);
      var mime = pickMime();
      if (!mime) { reject(new Error('المتصفح ده مش بيدعم تسجيل الفيديو.')); return; }
      var W = 720, H = 1280;
      var canvas = document.createElement('canvas');
      canvas.width = W; canvas.height = H;
      var ctx = canvas.getContext('2d');
      var photoSrc = s.photo ? D.photoSrc((d.ps && d.ps[0]) || 'c') : null;

      document.fonts.ready.then(function () {
        (photoSrc ? loadPhoto(photoSrc) : Promise.resolve(null)).then(function (photo) {
          var stream = canvas.captureStream(FPS);
          var music = null;
          var wantAudio = opts.audio !== false && window.MUSIC;
          var audioReady = wantAudio
            ? window.MUSIC.videoTrack(d.d).then(function (m) {
                music = m;
                var tr = m.track;
                if (tr) { try { stream.addTrack(tr); } catch (e) { music = null; } }
                return true;
              }).catch(function () { return false; })
            : Promise.resolve(false);

          audioReady.then(function () {
          var rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4000000 });
          var chunks = [];
          rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
          rec.onstop = function () {
            if (music && music.stop) { try { music.stop(); } catch (e) {} }
            var blob = new Blob(chunks, { type: mime.split(';')[0] });
            resolve({ blob: blob, ext: mime.indexOf('mp4') === 0 ? 'mp4' : 'webm', mime: mime });
          };
          rec.onerror = function () { reject(new Error('حصلت مشكلة في التسجيل.')); };
          rec.start(200);

          var start = performance.now();
          function loop() {
            var el = (performance.now() - start) / 1000;
            var t = Math.min(1, el / DURATION);
            frame(ctx, W, H, d, { mode: 'story', photo: photo, t: t, anim: true });
            if (onProgress) onProgress(t);
            if (el < DURATION) requestAnimationFrame(loop);
            else setTimeout(function () { try { rec.stop(); } catch (e) { reject(e); } }, 250);
          }
          requestAnimationFrame(loop);
          });
        });
      });
    });
  }

  return {
    STYLES: STYLES, style: style, frame: frame, makeImages: makeImages, makeVideo: makeVideo,
    pickMime: pickMime, DURATION: DURATION, IMAGES: IMAGES
  };
})();
/* da3wa v2 — مولّد تصميمات: هيكل الغلاف + شكل الأقسام + الزخرفة + الحركة.
   كل تصميم هنا تركيب مختلف، مش لون و خط بس. */
window.V2 = (function () {
  'use strict';

  /* ---------- الثيمات ---------- */
  var T = {
    layl:       { bg: '#0B1020', bg2: '#141B33', ink: '#EEF2FF', accent: '#8FB4FF', accent2: '#C9A24A', muted: '#9AA6C2', display: '"Reem Kufi", sans-serif', body: 'Tajawal, sans-serif', dark: 1 },
    qamar:      { bg: '#141033', bg2: '#1E1747', ink: '#F3ECFF', accent: '#E3C36B', accent2: '#9B7BE0', muted: '#AFA3C9', display: '"Aref Ruqaa", serif', body: 'Amiri, serif', dark: 1 },
    ward:       { bg: '#FFF1F3', bg2: '#FFE1E7', ink: '#40222B', accent: '#D2476B', accent2: '#7FA98B', muted: '#8E6E78', display: 'Amiri, serif', body: 'Tajawal, sans-serif' },
    yasmin:     { bg: '#F7FAF3', bg2: '#E8F1DF', ink: '#2F3A28', accent: '#6C8C4E', accent2: '#C08A3E', muted: '#7C8871', display: '"Aref Ruqaa", serif', body: 'Amiri, serif' },
    najma:      { bg: '#FFF8E7', bg2: '#FFEEC6', ink: '#3A2E1B', accent: '#F2803B', accent2: '#3E9E8F', muted: '#8A7A5E', display: '"Baloo Bhaijaan 2", sans-serif', body: 'Tajawal, sans-serif' },
    basma:      { bg: '#F4F1FF', bg2: '#E7E1FF', ink: '#2C2745', accent: '#7A66D8', accent2: '#F27CA8', muted: '#7C7695', display: '"Baloo Bhaijaan 2", sans-serif', body: 'Tajawal, sans-serif' },
    sada:       { bg: '#FFFFFF', bg2: '#F2F2F0', ink: '#101010', accent: '#101010', accent2: '#7A7A74', muted: '#7A7A74', display: 'Tajawal, sans-serif', body: 'Tajawal, sans-serif', light: 1 },
    khayt:      { bg: '#F5F1E8', bg2: '#E9E2D3', ink: '#2A2620', accent: '#8A7B62', accent2: '#B9A98C', muted: '#847A6A', display: 'Tajawal, sans-serif', body: 'Tajawal, sans-serif' },
    waraq:      { bg: '#FBF6EC', bg2: '#F1E7D4', ink: '#3B3327', accent: '#A8763E', accent2: '#6E7F5E', muted: '#8A7A62', display: 'Amiri, serif', body: 'Amiri, serif' },
    risala:     { bg: '#FDFAF3', bg2: '#F3ECDC', ink: '#3A3327', accent: '#8C6A4F', accent2: '#C4A46B', muted: '#8A7A68', display: 'Amiri, serif', body: 'Amiri, serif' },
    turath:     { bg: '#0F2A24', bg2: '#16382F', ink: '#F1E7CE', accent: '#C9A24A', accent2: '#7FA98B', muted: '#B9AE93', display: '"Aref Ruqaa", serif', body: 'Amiri, serif', dark: 1 },
    mashrabiya: { bg: '#0B2B33', bg2: '#12404A', ink: '#F0F7F5', accent: '#E0B25A', accent2: '#67B7A8', muted: '#A9C4C0', display: '"Reem Kufi", sans-serif', body: 'Tajawal, sans-serif', dark: 1 },
    nahas:      { bg: '#1A1210', bg2: '#2A1C16', ink: '#FFEFE2', accent: '#D97A46', accent2: '#E8B04B', muted: '#C2A08C', display: 'Tajawal, sans-serif', body: 'Tajawal, sans-serif', dark: 1 },
    khut:       { bg: '#111111', bg2: '#1C1C1C', ink: '#FAFAFA', accent: '#FAFAFA', accent2: '#FF4D3D', muted: '#9A9A9A', display: 'Tajawal, sans-serif', body: 'Tajawal, sans-serif', dark: 1 },
    malak:      { bg: '#0A0A0C', bg2: '#15131A', ink: '#F6EEE0', accent: '#D9BE7F', accent2: '#8E6BB5', muted: '#A79C86', display: '"Aref Ruqaa", serif', body: 'Amiri, serif', dark: 1 },
    jawhara:    { bg: '#07110F', bg2: '#0D1E1A', ink: '#EAF6F1', accent: '#3FA98C', accent2: '#D9BE7F', muted: '#94B3A9', display: '"Reem Kufi", sans-serif', body: 'Tajawal, sans-serif', dark: 1 },
    hob:        { bg: '#FFF3F0', bg2: '#FFE0D8', ink: '#40262A', accent: '#E06A6A', accent2: '#F2A65A', muted: '#8E6E6E', display: 'Amiri, serif', body: 'Tajawal, sans-serif' },
    sama:       { bg: '#EFF6FD', bg2: '#DCEBF9', ink: '#173247', accent: '#2E7DB2', accent2: '#8FC7D8', muted: '#5F7C8E', display: 'Tajawal, sans-serif', body: 'Tajawal, sans-serif' }
  };

  /* ---------- التصميمات ---------- */
  var DESIGNS = {
    layl:       { name: 'ليل', tag: 'ليلي', hero: 'cover', sec: 'glass', orn: 'stars', motion: 'fade' },
    qamar:      { name: 'قمر', tag: 'ليلي', hero: 'frame', sec: 'bordered', orn: 'stars', motion: 'fade' },
    ward:       { name: 'ورد', tag: 'رومانسي', hero: 'split', sec: 'cards', orn: 'botanical', motion: 'pop' },
    yasmin:     { name: 'ياسمين', tag: 'نباتي', hero: 'arch', sec: 'paper', orn: 'botanical', motion: 'tilt' },
    najma:      { name: 'نجمة', tag: 'كيوت', hero: 'collage', sec: 'bubbles', orn: 'confetti', motion: 'pop' },
    basma:      { name: 'بسمة', tag: 'كيوت', hero: 'stack', sec: 'cards', orn: 'confetti', motion: 'tilt' },
    sada:       { name: 'صدى', tag: 'بسيط', hero: 'quote', sec: 'plain', orn: 'geo', motion: 'fade' },
    khayt:      { name: 'خيط', tag: 'بسيط', hero: 'split', sec: 'timeline', orn: 'geo', motion: 'fade' },
    waraq:      { name: 'ورق', tag: 'رومانسي', hero: 'quote', sec: 'paper', orn: 'paper', motion: 'fade' },
    risala:     { name: 'رسالة', tag: 'رومانسي', hero: 'frame', sec: 'paper', orn: 'paper', motion: 'tilt' },
    turath:     { name: 'تراث', tag: 'تراثي', hero: 'arch', sec: 'bordered', orn: 'pattern', motion: 'fade' },
    mashrabiya: { name: 'مشربية', tag: 'تراثي', hero: 'frame', sec: 'bordered', orn: 'pattern', motion: 'fade' },
    nahas:      { name: 'نحاس', tag: 'جريء', hero: 'cover', sec: 'cards', orn: 'geo', motion: 'pop' },
    khut:       { name: 'خط', tag: 'جريء', hero: 'quote', sec: 'plain', orn: 'waves', motion: 'fade' },
    malak:      { name: 'ملك', tag: 'فخم', hero: 'cover', sec: 'glass', orn: 'lantern', motion: 'fade' },
    jawhara:    { name: 'جوهرة', tag: 'فخم', hero: 'frame', sec: 'bordered', orn: 'geo', motion: 'fade' },
    hob:        { name: 'حب', tag: 'رومانسي', hero: 'stack', sec: 'scraps', orn: 'confetti', motion: 'tilt' },
    sama:       { name: 'سما', tag: 'بسيط', hero: 'arch', sec: 'glass', orn: 'waves', motion: 'fade' }
  };

  /* ---------- الأغاني ---------- */
  var MUS = {
    layl: { maqam: 'bayati', bpm: 64, lead: 'bell', pad: 'glass', perc: 0.1, arp: 'bell' },
    qamar: { maqam: 'rast', bpm: 60, lead: 'ney', pad: 'strings', perc: 0.12, arp: 'harp' },
    ward: { maqam: 'nahawand', bpm: 74, lead: 'piano', pad: 'felt', perc: 0.18, arp: 'piano' },
    yasmin: { maqam: 'kurd', bpm: 66, lead: 'flute', pad: 'strings', perc: 0.15, arp: 'harp' },
    najma: { maqam: 'hijaz', bpm: 92, lead: 'mizmar', pad: 'strings', perc: 0.8, arp: 'oud' },
    basma: { maqam: 'nahawand', bpm: 84, lead: 'bell', pad: 'felt', perc: 0.4, arp: 'bell' },
    sada: { maqam: 'kurd', bpm: 70, lead: 'piano', pad: 'felt', perc: 0.1, arp: 'piano' },
    khayt: { maqam: 'nahawand', bpm: 62, lead: 'guitar', pad: 'cello', perc: 0.1, arp: 'guitar' },
    waraq: { maqam: 'bayati', bpm: 58, lead: 'ney', pad: 'cello', perc: 0.08, arp: 'harp' },
    risala: { maqam: 'rast', bpm: 56, lead: 'piano', pad: 'felt', perc: 0.06, arp: 'piano' },
    turath: { maqam: 'hijaz', bpm: 72, lead: 'oud', pad: 'strings', perc: 0.55, arp: 'oud' },
    mashrabiya: { maqam: 'saba', bpm: 68, lead: 'ney', pad: 'strings', perc: 0.3, arp: 'harp' },
    nahas: { maqam: 'hijaz', bpm: 88, lead: 'mizmar', pad: 'strings', perc: 0.7, arp: 'oud' },
    khut: { maqam: 'kurd', bpm: 80, lead: 'guitar', pad: 'cello', perc: 0.35, arp: 'guitar' },
    malak: { maqam: 'rast', bpm: 62, lead: 'ney', pad: 'strings', perc: 0.14, arp: 'harp' },
    jawhara: { maqam: 'bayati', bpm: 66, lead: 'bell', pad: 'glass', perc: 0.16, arp: 'bell' },
    hob: { maqam: 'nahawand', bpm: 70, lead: 'piano', pad: 'felt', perc: 0.2, arp: 'piano' },
    sama: { maqam: 'rast', bpm: 68, lead: 'flute', pad: 'waves', perc: 0.22, arp: 'harp' }
  };

  function styleOf(id) {
    var t = T[id];
    if (!t) return null;
    return {
      bg: t.bg, bg2: t.bg2, ink: t.ink, accent: t.accent, accent2: t.accent2 || t.accent,
      muted: t.muted, display: t.display, body: t.body, photo: true,
      dark: !!t.dark, light: !!t.light,
      orn: { stars: 'confetti', botanical: 'botanical', confetti: 'confetti', geo: 'deco', pattern: 'frame', paper: 'paper', lantern: 'blobs', waves: 'waves' }[(DESIGNS[id] || {}).orn] || 'rule'
    };
  }
  function musicOf(id) {
    var m = MUS[id];
    return m ? { maqam: m.maqam, root: 55 + (id.length % 5), bpm: m.bpm, prog: [0, 5, 3, 4], lead: m.lead, pad: m.pad, perc: m.perc, arp: m.arp } : null;
  }

  /* ---------- بناء الأقسام ---------- */
  function progList(d, cls) {
    if (!d.ag || !d.ag.length) return '';
    return '<ul class="' + cls + '">' + d.ag.map(function (r) {
      return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span>' + (r[2] ? '<i>' + r[2] + '</i>' : '') + '</li>';
    }).join('') + '</ul>';
  }

  function sections(d, H, cfg) {
    var p = H.photos();
    var box = function (title, body, extra) {
      return '<section class="v2-sec v2-sec--' + cfg.sec + (extra ? ' ' + extra : '') + '">' +
        '<h2 class="v2-h">' + title + '</h2>' + body + '</section>';
    };
    var out = '';
    out += box('المكان', '<p class="v2-big">' + H.esc(d.vn) + '</p><p class="v2-small">' + H.esc(d.va) + '</p>' + H.mapHTML('v2-map'));
    if (d.msg) out += box('كلمة', '<p class="v2-msg">' + H.esc(d.msg) + '</p>');
    if (d.ag && d.ag.length) out += box('البرنامج', progList(d, 'v2-prog'));
    out += box('صور', H.gridHTML(p.slice(1, 5), 'v2-gal'));
    out += '<section class="v2-sec v2-sec--' + cfg.sec + ' v2-sec--rsvp" id="v2-rsvp"><h2 class="v2-h">أكد حضورك</h2>' + H.rsvpHTML() + '</section>';
    return out;
  }

  function hero(d, H, cfg) {
    var p = H.photos();
    var D = H.D;
    var names = H.esc(d.g) + ' <span class="v2-and">و</span> ' + H.esc(d.b);
    var date = D.fmtDate(d.t);
    var cd = '<div class="v2-cd">' + H.cdCells('v2-cd', ['يوم', 'ساعة', 'دقيقة', 'ثانية']) + '</div>';
    var img = function (i, cls) { return '<img class="' + (cls || '') + '" src="' + p[i].src + '" alt="' + p[i].alt + '" data-lb="' + i + '"' + (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">'; };

    if (cfg.hero === 'cover') {
      return '<header class="v2-hero v2-hero--cover">' + img(0, 'v2-hero__bg') +
        '<div class="v2-hero__in"><p class="v2-kicker">دعوة فرح</p><h1 class="v2-names">' + names + '</h1>' +
        '<p class="v2-date">' + date + '</p><p class="v2-place">' + H.esc(d.vn) + '</p></div>' + cd + '</header>';
    }
    if (cfg.hero === 'split') {
      return '<header class="v2-hero v2-hero--split"><figure class="v2-hero__ph">' + img(0) + '</figure>' +
        '<div class="v2-hero__txt"><p class="v2-kicker">دعوة فرح</p><h1 class="v2-names">' + names + '</h1>' +
        '<p class="v2-date">' + date + '</p><p class="v2-place">' + H.esc(d.vn) + '</p></div>' + cd + '</header>';
    }
    if (cfg.hero === 'arch') {
      return '<header class="v2-hero v2-hero--arch"><figure class="v2-hero__arch">' + img(0) + '</figure>' +
        '<p class="v2-kicker">دعوة فرح</p><h1 class="v2-names">' + names + '</h1>' +
        '<p class="v2-date">' + date + '</p><p class="v2-place">' + H.esc(d.vn) + '</p>' + cd + '</header>';
    }
    if (cfg.hero === 'collage') {
      return '<header class="v2-hero v2-hero--collage"><div class="v2-collage">' +
        '<figure class="v2-collage__a">' + img(0) + '</figure><figure class="v2-collage__b">' + img(1) + '</figure>' +
        '<figure class="v2-collage__c">' + img(2) + '</figure></div>' +
        '<h1 class="v2-names">' + names + '</h1><p class="v2-date">' + date + ' · ' + H.esc(d.vn) + '</p>' + cd + '</header>';
    }
    if (cfg.hero === 'stack') {
      return '<header class="v2-hero v2-hero--stack"><div class="v2-stack">' +
        '<div class="v2-stack__card v2-stack__card--1"><p class="v2-kicker">دعوة فرح</p><h1 class="v2-names">' + names + '</h1>' +
        '<p class="v2-date">' + date + '</p></div>' +
        '<figure class="v2-stack__card v2-stack__card--2">' + img(0) + '</figure>' +
        '<div class="v2-stack__card v2-stack__card--3"><p class="v2-place">' + H.esc(d.vn) + '</p>' + cd + '</div>' +
        '</div></header>';
    }
    if (cfg.hero === 'quote') {
      return '<header class="v2-hero v2-hero--quote"><p class="v2-kicker">دعوة فرح</p>' +
        '<h1 class="v2-names">' + names + '</h1>' +
        '<blockquote class="v2-quote">' + H.esc(d.msg || 'وجودكم هو أجمل هدية.') + '</blockquote>' +
        '<p class="v2-date">' + date + '</p><p class="v2-place">' + H.esc(d.vn) + '</p>' + cd + '</header>';
    }
    /* frame */
    return '<header class="v2-hero v2-hero--frame"><div class="v2-frame"><div class="v2-frame__in">' + img(0) + '</div></div>' +
      '<p class="v2-kicker">دعوة فرح</p><h1 class="v2-names">' + names + '</h1>' +
      '<p class="v2-date">' + date + '</p><p class="v2-place">' + H.esc(d.vn) + '</p>' + cd + '</header>';
  }

  function build(d, H) {
    var cfg = DESIGNS[d.d];
    if (!cfg) return null;
    return '<div class="v2 v2--' + d.d + ' v2-orn--' + cfg.orn + ' v2-mo--' + cfg.motion + '">' +
      hero(d, H, cfg) +
      '<main class="v2-main">' + sections(d, H, cfg) + '</main>' +
      '<footer class="v2-foot">' + H.esc(d.g) + ' و ' + H.esc(d.b) + ' · ألف مبروك</footer>' +
      '</div>';
  }

  return { DESIGNS: DESIGNS, THEMES: T, build: build, styleOf: styleOf, musicOf: musicOf, ids: Object.keys(DESIGNS) };
})();
