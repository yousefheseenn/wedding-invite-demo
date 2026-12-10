/* da3wa core: shared helpers for the site, the invite and the dashboard */
window.DA3WA = (function () {
  'use strict';

  var AR = '٠١٢٣٤٥٦٧٨٩';
  var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var DAYS = ['الأحد','الاتنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];

  var PHOTOS = {
    c: 'cover.jpg',
    g1: 'gallery-1.jpg',
    g2: 'gallery-2.jpg',
    g3: 'gallery-3.jpg',
    g4: 'gallery-4.jpg'
  };

  var PHOTO_ALTS = {
    c: 'بوكيه ورد أبيض و ذهبي على قماش حرير',
    g1: 'بوكيه ورد كريمي بالياسمين مربوط بشريطة حرير ذهبية',
    g2: 'ترابيزة عشاء بشموع و فوانيس نحاسية و ورد أبيض',
    g3: 'تفاصيل الحنة على إيد العروسة مع أسورة ذهب',
    g4: 'حوش القصر بالليل مليان فوانيس و نور دافي'
  };

  var DESIGNS = [
    {
      id: 'qasr',
      name: 'ليلة القصر',
      tag: 'فخم كلاسيك',
      desc: 'غلاف صورة كامل و إطار ذهبي مزخرف، أسماء بخط الرقعة، و إحساس قصر بالليل.',
      colors: ['#14100D', '#C8A24A', '#F3E9D2'],
      demo: true
    },
    {
      id: 'baysa',
      name: 'بسيطة',
      tag: 'مودرن هادي',
      desc: 'أبيض و مساحات فاضية، خطوط رفيعة و أرقام ٠١ ٠٢ ٠٣. مفيش زخرفة خالص.',
      colors: ['#FFFFFF', '#111111', '#B9B4AC'],
      demo: true
    },
    {
      id: 'zafla',
      name: 'زفّة',
      tag: 'فرح مصري',
      desc: 'ألوان و نقشة عربية و قصاصات ورق، كروت عداد بتتقلب و زفة كلام متحركة.',
      colors: ['#0E7C7B', '#F2617A', '#FFC94D'],
      demo: true
    },
    {
      id: 'hikaya',
      name: 'حكاية',
      tag: 'حكي و ذكريات',
      desc: 'ورق كريمي و خط نسخ، الدعوة مكتوبة زي جواب و الحكاية ماشية بالسنين.',
      colors: ['#F6F1E7', '#4A3F35', '#8C6A4F'],
      demo: true
    },
    {
      id: 'noor',
      name: 'نور',
      tag: 'ليلي مودرن',
      desc: 'خلفية داكنة بأضواء بتتحرك، كروت زجاج، عداد دايرة، و زر تأكيد ثابت تحت.',
      colors: ['#0B0F1A', '#7B61FF', '#38E1C6'],
      demo: true
    },
    {
      id: 'botania',
      name: 'بوتانيكا',
      tag: 'ظرف و نبات',
      desc: 'الضيف بيفتح ظرف الأول، و بعدها كارت بزخرفة نبات مرسومة و خط كالسigraphy.',
      colors: ['#FBF8F1', '#5B6B4A', '#C9A227'],
      demo: true
    },
    {
      id: 'maraya',
      name: 'مرايا',
      tag: 'آرت ديكو',
      desc: 'أسود و شامبانيا، خطوط دهبية و مونوجرام في معيّن. هندسة نضيفة من غير صور في الغلاف.',
      colors: ['#0A0A0B', '#D9BE7F', '#F2E9D8'],
      demo: true
    },
    {
      id: 'bahr',
      name: 'بحر',
      tag: 'هادي و سماوي',
      desc: 'أزرق بحري و رملة، موجات و صورة في قوس. خفيف و مريح زي يوم في إسكندرية.',
      colors: ['#F3F8FA', '#1E88A8', '#E8DCC6'],
      demo: true
    },
    {
      id: 'sharbat',
      name: 'شربات',
      tag: 'كيوت مصري',
      desc: 'بولارويد مايل بشريط ورق، ختم تاريخ، و كروت ورقة متراكبة. روز و نعناعي.',
      colors: ['#FFF3F6', '#D9456E', '#7FD1C1'],
      demo: true
    },
    {
      id: 'halawa',
      name: 'حلاوة',
      tag: 'قصاصات و مسار',
      desc: 'عناوين على قصاصات ورق مقطعة، و مسار منقّط بمحطات مرقّمة من المكان لحد التأكيد.',
      colors: ['#FFF9E6', '#2FA3A3', '#F2A63B'],
      demo: true
    },
    {
      id: 'fanous',
      name: 'فانوس',
      tag: 'ليل و فوانيس',
      desc: 'فوانيس معلقة بتتحرك، و كروت بتتنطط من خيوط. خلفية ليل بنفسجي و نور دافي.',
      colors: ['#1B1224', '#FFB454', '#FF6B8B'],
      demo: true
    },
    {
      id: 'arousa',
      name: 'عروسة',
      tag: 'سكرابوك',
      desc: 'كولاج بولارويد و ستيكرات و ختم «احفظوا التاريخ»، و سهم مرسوم بالإيد.',
      colors: ['#FDF6FF', '#8B6BE0', '#E85C8A'],
      demo: true
    },
    {
      id: 'naanaa',
      name: 'نعناع',
      tag: 'كوميك',
      desc: 'كل قسم في فقاعة كلام، صورة في دايرة، و عداد في فقاعات صغيرة. أخضر نعناعي و كورال.',
      colors: ['#EFFBF4', '#21A366', '#FF8A5B'],
      demo: true
    },
    {
      id: 'baladi',
      name: 'بلدي',
      tag: 'نقشة و تذاكر',
      desc: 'شرايط نقشة فوق و تحت، صورة في طاقية، و تأكيد الحضور على تذكرة بدخول مقطوع.',
      colors: ['#FFF1E6', '#E23E7A', '#1BA3B0'],
      demo: true
    },
    {
      id: 'teen',
      name: 'طين',
      tag: 'إديتوريال',
      desc: 'طيني و كريمي، صور مايلة زي كولاج مجلة و أرقام كبيرة. حديث و جسور.',
      colors: ['#F6E9DE', '#B4552D', '#3A241C'],
      demo: true
    }
  ];

  function design(id) {
    for (var i = 0; i < DESIGNS.length; i++) if (DESIGNS[i].id === id) return DESIGNS[i];
    return DESIGNS[0];
  }

  function ar(value) {
    return String(value).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function toDate(iso) {
    var d = new Date(iso);
    return isNaN(d.getTime()) ? new Date('2027-03-12T19:00:00+02:00') : d;
  }

  function fmtDate(iso) {
    var d = toDate(iso);
    return DAYS[d.getDay()] + ' ' + ar(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' ' + ar(d.getFullYear());
  }

  function fmtDateShort(iso) {
    var d = toDate(iso);
    return ar(d.getDate()) + ' / ' + ar(d.getMonth() + 1) + ' / ' + ar(d.getFullYear());
  }

  function fmtTime(iso) {
    var d = toDate(iso);
    var h = d.getHours();
    var m = d.getMinutes();
    var suffix = h >= 12 ? 'مساءً' : 'صباحاً';
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return ar(h12) + (m ? ':' + ar(pad2(m)) : '') + ' ' + suffix;
  }

  function isoDay(iso) { return toDate(iso).toISOString().slice(0, 10); }

  /* ---------- token (base64url over UTF-8 JSON) ---------- */

  function encode(data) {
    var json = JSON.stringify(data);
    var bytes = new TextEncoder().encode(json);
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decode(token) {
    if (!token) return null;
    try {
      var b64 = token.replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      return null;
    }
  }

  /* ---------- defaults ---------- */

  var DEMO = {
    v: 1,
    d: 'qasr',
    g: 'عمر',
    b: 'ليلى',
    t: '2027-03-12T19:00:00+02:00',
    vn: 'قصر الماريوت',
    va: 'شارع سرايا الجزيرة، الزمالك، القاهرة',
    mq: 'Cairo Marriott Hotel, Zamalek, Cairo',
    ph: '+201102906890',
    mus: 'music.mp3',
    ps: ['c', 'g1', 'g2', 'g3', 'g4'],
    msg: 'وجودكم هو أجمل هدية. مستنيينكم تشاركونا الليلة.',
    rb: '2027-02-25',
    ag: [
      ['٦:٣٠ م', 'استقبال الضيوف', 'قهوة و حلويات في حدائق القصر قبل الدخول.'],
      ['٧:٣٠ م', 'زفة العروسين', 'دخول عمر و ليلى على المزيكا الحية.'],
      ['٨:٣٠ م', 'العشاء', 'بوفيه مفتوح في القاعة الكبرى.'],
      ['٩:٣٠ م', 'تورتة و أول رقصة', 'و بعدها الرقص يبدأ.'],
      ['١٠:٠٠ م', 'سمر', 'القعدة تكمل لحد ما القمر يغيب.']
    ]
  };

  function normalize(data) {
    var out = {};
    for (var k in DEMO) out[k] = DEMO[k];
    if (data) for (var j in data) if (data[j] !== undefined && data[j] !== null && data[j] !== '') out[j] = data[j];
    if (!Array.isArray(out.ps) || !out.ps.length) out.ps = DEMO.ps.slice();
    if (!Array.isArray(out.ag)) out.ag = DEMO.ag;
    if (!design(out.d)) out.d = 'qasr';
    return out;
  }

  function photoSrc(code) {
    if (!code) return PHOTOS.c;
    if (PHOTOS[code]) return PHOTOS[code];
    return code; /* a full URL the client supplied */
  }

  function photoAlt(code) {
    return PHOTO_ALTS[code] || 'صورة من الفرح';
  }

  /* ---------- links ---------- */

  function waNumber(phone) {
    return String(phone || '').replace(/[^0-9]/g, '');
  }

  function waLink(phone, text) {
    var n = waNumber(phone);
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text || '');
  }

  function mapsLink(q) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q || '');
  }

  function mapsEmbed(q) {
    return 'https://maps.google.com/maps?q=' + encodeURIComponent(q || '') + '&z=15&output=embed&hl=ar';
  }

  function calendarLink(data) {
    var start = toDate(data.t);
    var end = new Date(start.getTime() + 4 * 3600 * 1000);
    function stamp(d) {
      return d.getUTCFullYear() + pad2(d.getUTCMonth() + 1) + pad2(d.getUTCDate()) + 'T' +
        pad2(d.getUTCHours()) + pad2(d.getUTCMinutes()) + '00Z';
    }
    var params = [
      'action=TEMPLATE',
      'text=' + encodeURIComponent('فرح ' + data.g + ' و ' + data.b),
      'dates=' + stamp(start) + '/' + stamp(end),
      'location=' + encodeURIComponent(data.vn + '، ' + data.va),
      'details=' + encodeURIComponent('دعوة فرح ' + data.g + ' و ' + data.b + ' — ' + fmtDate(data.t) + ' ' + fmtTime(data.t))
    ].join('&');
    return 'https://calendar.google.com/calendar/render?' + params;
  }

  /* ---------- countdown ---------- */

  function remaining(iso) {
    var diff = toDate(iso).getTime() - Date.now();
    if (diff < 0) diff = 0;
    var s = Math.floor(diff / 1000);
    return {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
      done: diff <= 0
    };
  }

  function startCountdown(iso, els, onTick) {
    function tick() {
      var r = remaining(iso);
      if (els.days) els.days.textContent = ar(pad2(r.days));
      if (els.hours) els.hours.textContent = ar(pad2(r.hours));
      if (els.minutes) els.minutes.textContent = ar(pad2(r.minutes));
      if (els.seconds) els.seconds.textContent = ar(pad2(r.seconds));
      if (onTick) onTick(r);
    }
    tick();
    var id = setInterval(tick, 1000);
    return function stop() { clearInterval(id); };
  }

  /* ---------- local RSVP store ---------- */

  var STORE = 'da3wa.rsvp.';

  function readRsvps(token) {
    try {
      var raw = localStorage.getItem(STORE + token);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function addRsvp(token, entry) {
    var list = readRsvps(token);
    list.push(entry);
    try { localStorage.setItem(STORE + token, JSON.stringify(list)); } catch (e) {}
    return list;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  return {
    AR: AR, DESIGNS: DESIGNS, DEMO: DEMO, PHOTOS: PHOTOS,
    ar: ar, pad2: pad2, esc: esc,
    design: design, normalize: normalize, photoSrc: photoSrc, photoAlt: photoAlt,
    encode: encode, decode: decode,
    fmtDate: fmtDate, fmtDateShort: fmtDateShort, fmtTime: fmtTime, isoDay: isoDay, toDate: toDate,
    waNumber: waNumber, waLink: waLink, mapsLink: mapsLink, mapsEmbed: mapsEmbed, calendarLink: calendarLink,
    remaining: remaining, startCountdown: startCountdown,
    readRsvps: readRsvps, addRsvp: addRsvp
  };
})();
