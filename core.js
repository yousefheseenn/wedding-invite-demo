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
    {"id":"sharbat","name":"شربات","family":"paper","paper":"#FFF0F4","ink":"#A32353","block":"#91DED0","pop":"#FFE398","pattern":"dots","mark":"✿","photo":"c","desc":"شريط فانيليا وختم وردي على صورة بولارويد."},
    {"id":"qasr","name":"ليلة القصر","family":"block","paper":"#FFD7B6","ink":"#292457","block":"#FF5B77","pop":"#FFE45C","pattern":"checker","mark":"✦","photo":"g4","desc":"قصر بلون المشمش مع شريط مربعات وأسماء كبيرة."},
    {"id":"zafla","name":"زفّة","family":"block","paper":"#FFDAAA","ink":"#122D3B","block":"#FF557B","pop":"#FFCB4D","pattern":"beams","mark":"✹","photo":"g2","desc":"كتل مشمشي ومرجاني مع شريط زفّة ونجمة."},
    {"id":"baysa","name":"بسيطة","family":"paper","paper":"#EAF7FC","ink":"#204F7D","block":"#F9C9DE","pop":"#BDE7FC","pattern":"grid","mark":"◇","photo":"g1","desc":"ورق مربعات سماوي وقصاصة وردية على الصورة."},
    {"id":"hikaya","name":"حكاية","family":"paper","paper":"#FFF0DD","ink":"#633C3F","block":"#CCE5F8","pop":"#FFC9CD","pattern":"ruled","mark":"♡","photo":"g3","desc":"ورق جواب مسطّر وصورة من ألبوم الذكريات."},
    {"id":"noor","name":"نور","family":"block","paper":"#DFD2FF","ink":"#292069","block":"#A497FF","pop":"#C9FA5F","pattern":"rays","mark":"✷","photo":"g2","desc":"بنفسجي مع أشعة ليموني وكتلة حبر للأسماء."},
    {"id":"botania","name":"بوتانيكا","family":"paper","paper":"#EBFAE5","ink":"#285B48","block":"#F5C9E9","pop":"#FCEDA9","pattern":"leaves","mark":"✿","photo":"g1","desc":"قصاصات نباتية بالنعناعي ووردي الباستيل."},
    {"id":"maraya","name":"مرايا","family":"block","paper":"#9EE6FF","ink":"#3F126D","block":"#FE82D5","pop":"#FCE755","pattern":"checker","mark":"◆","photo":"c","desc":"بنفسجي وفوشيا مع مرايات على شكل معين."},
    {"id":"bahr","name":"بحر","family":"paper","paper":"#E4F7FF","ink":"#205675","block":"#8CDDEF","pop":"#FFD3A7","pattern":"waves","mark":"≋","photo":"g4","desc":"صورة سفر على ورق سماوي وموجات مرسومة."},
    {"id":"halawa","name":"حلاوة","family":"paper","paper":"#FFF6D8","ink":"#765016","block":"#B7EACD","pop":"#FFC4D8","pattern":"dots","mark":"✹","photo":"g2","desc":"نقط حلوى ونعناعي مع شريط وردي."},
    {"id":"fanous","name":"فانوس","family":"block","paper":"#FFD59B","ink":"#41215E","block":"#FFA15B","pop":"#F7A2D0","pattern":"rays","mark":"✦","photo":"g4","desc":"نجمة فانوس وبرتقاني مع حبر بنفسجي."},
    {"id":"arousa","name":"عروسة","family":"paper","paper":"#F8EFFF","ink":"#593892","block":"#DBC8FF","pop":"#FFC4D6","pattern":"stars","mark":"♡","photo":"g3","desc":"بولارويد موف مع نجوم وأختام وردية."},
    {"id":"naanaa","name":"نعناع","family":"paper","paper":"#E6F9F0","ink":"#235943","block":"#B0E7CA","pop":"#FFBEAD","pattern":"grid","mark":"✿","photo":"g1","desc":"ورق نعناعي مربّع ولمسة مشمشي."},
    {"id":"baladi","name":"بلدي","family":"block","paper":"#FFE873","ink":"#173F3E","block":"#FF7CA3","pop":"#80EDCE","pattern":"checker","mark":"✺","photo":"g2","desc":"شريط مربعات شعبي مع أصفر وفوشيا وفيروزي."},
    {"id":"teen","name":"طين","family":"block","paper":"#FFD0AC","ink":"#5A2438","block":"#FF825D","pop":"#A8ECCA","pattern":"beams","mark":"◈","photo":"g3","desc":"مشمشي وتراكوتا على كتل متداخلة ولمسة فستقي."},
    {"id":"layl","name":"ليل","family":"block","paper":"#B4C6FF","ink":"#182451","block":"#97BCFF","pop":"#FFB7E1","pattern":"grid","mark":"✧","photo":"g4","desc":"شبكة أزرق كهربا مع كتل كحلي ووردي."},
    {"id":"qamar","name":"قمر","family":"block","paper":"#CFC0FF","ink":"#3A234F","block":"#DE8CFC","pop":"#FFE589","pattern":"orbits","mark":"☾","photo":"g4","desc":"مدارات موف وأصفر وهلال على بطاقة صريحة."},
    {"id":"ward","name":"ورد","family":"paper","paper":"#FFE9EF","ink":"#8F284B","block":"#FFBBCB","pop":"#C9E9AD","pattern":"leaves","mark":"✿","photo":"g1","desc":"وردي فراولة وورق فستقي بتفصيلة وردة."},
    {"id":"yasmin","name":"ياسمين","family":"paper","paper":"#FDF8DA","ink":"#46582A","block":"#D5ECC0","pop":"#F9E5AB","pattern":"leaves","mark":"✽","photo":"g1","desc":"ورقة ياسمين ولون ليموني باستيل."},
    {"id":"najma","name":"نجمة","family":"paper","paper":"#FFF2CE","ink":"#805027","block":"#FFC78D","pop":"#C1DEF9","pattern":"stars","mark":"★","photo":"g2","desc":"نجوم مشمشي مع شريط أزرق لبني."},
    {"id":"basma","name":"بسمة","family":"paper","paper":"#EDEAFF","ink":"#4D3C83","block":"#FBCFD3","pop":"#C9E5FD","pattern":"dots","mark":"☻","photo":"g3","desc":"قصاصات موف وستيكر ابتسامة على الصورة."},
    {"id":"sada","name":"صدى","family":"block","paper":"#E2EEFF","ink":"#162D76","block":"#9BB7FF","pop":"#FF9FB6","pattern":"waves","mark":"◎","photo":"c","desc":"موجات زرقا وكارت وردي بعناوين كبيرة."},
    {"id":"khayt","name":"خيط","family":"paper","paper":"#FCEAD9","ink":"#773649","block":"#EBBCD4","pop":"#B8E8E1","pattern":"grid","mark":"✂","photo":"g3","desc":"قصاصات بتفصيلة خيط وكاروه خوخي."},
    {"id":"waraq","name":"ورق","family":"paper","paper":"#FBEDCC","ink":"#61443A","block":"#FBD5A1","pop":"#BAE8B8","pattern":"ruled","mark":"❋","photo":"g1","desc":"ورق دفتر بلون الفانيليا وختم أخضر."},
    {"id":"risala","name":"رسالة","family":"paper","paper":"#FEEBF3","ink":"#77375E","block":"#FFCEE3","pop":"#F9EDAC","pattern":"ruled","mark":"♥","photo":"g3","desc":"ورقة رسالة وردية وختم قلب أصفر."},
    {"id":"turath","name":"تراث","family":"block","paper":"#FFCF79","ink":"#203D38","block":"#7BE3B1","pop":"#FFA6A0","pattern":"checker","mark":"✺","photo":"g4","desc":"مربعات من وحي النسيج مع نعناعي وبرتقاني."},
    {"id":"mashrabiya","name":"مشربية","family":"block","paper":"#B2ECE9","ink":"#154858","block":"#70D8F2","pop":"#FFBA7C","pattern":"grid","mark":"✥","photo":"g4","desc":"شبكة هندسية تركواز ومشمشي."},
    {"id":"nahas","name":"نحاس","family":"block","paper":"#FFC880","ink":"#4C254F","block":"#FF9B72","pop":"#D7B6FC","pattern":"rays","mark":"✹","photo":"g2","desc":"برتقاني نحاسي وموف على خطوط شعاعية."},
    {"id":"khut","name":"خط","family":"block","paper":"#F1EF6C","ink":"#272626","block":"#FFEF6B","pop":"#FF9BB4","pattern":"beams","mark":"▰","photo":"g3","desc":"أصفر ووردي على خطوط مائلة بستايل بوستر."},
    {"id":"malak","name":"ملك","family":"block","paper":"#FFCBE5","ink":"#38296B","block":"#F295DC","pop":"#FAF391","pattern":"orbits","mark":"✦","photo":"c","desc":"كتل وردية موف مع مدارات نجوم."},
    {"id":"jawhara","name":"جوهرة","family":"block","paper":"#A1EDBD","ink":"#133E45","block":"#75E2CE","pop":"#D8F867","pattern":"orbits","mark":"◈","photo":"g1","desc":"أخضر زمردي ولمسات ليموني ومعين كبير."},
    {"id":"hob","name":"حب","family":"block","paper":"#FFB8C7","ink":"#691940","block":"#FF83A5","pop":"#FFE48E","pattern":"waves","mark":"♥","photo":"g3","desc":"موجات فوشيا وصورة داخل كارت وردي."},
    {"id":"sama","name":"سما","family":"paper","paper":"#E9F7FF","ink":"#294777","block":"#C3D8FF","pop":"#F9D2EC","pattern":"waves","mark":"☁","photo":"g4","desc":"ورق سماوي وستيكر سحابة وشريط وردي."}
  ].map(function (t, i) {
    t.variant = i % 4;
    t.group = t.family === 'paper' ? 'روح شربات' : 'روح زفّة';
    t.tag = t.group;
    t.demo = true;
    t.colors = [t.paper, t.ink, t.pop];
    return t;
  });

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

  function cairo(iso) {
    var d=toDate(iso), out={};
    new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',day:'numeric',month:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d).forEach(function(p){out[p.type]=p.value;});
    out.weekday=new Date(Date.UTC(+out.year,+out.month-1,+out.day)).getUTCDay();
    return out;
  }
  function cairoISO(date,time) {
    var want=Date.parse(date+'T'+time+':00Z'), u=want;
    if(!Number.isFinite(want))return '';
    for(var i=0;i<3;i++){
      var p=cairo(new Date(u));
      var shown=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute);
      if(shown===want)return new Date(u).toISOString();
      u+=want-shown;
    }
    return '';
  }
  function fmtDate(iso) {
    var d = cairo(iso);
    return DAYS[d.weekday] + ' ' + ar(+d.day) + ' ' + MONTHS[+d.month-1] + ' ' + ar(d.year);
  }

  function fmtDateShort(iso) {
    var d = cairo(iso);
    return ar(+d.day) + ' / ' + ar(+d.month) + ' / ' + ar(d.year);
  }

  function fmtTime(iso) {
    var d = cairo(iso);
    var h = +d.hour;
    var m = +d.minute;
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
    if (data) for (var j in data) if (data[j] !== undefined && data[j] !== null && (data[j] !== '' || /^(va|mq|ph|msg|rb|caption|closing)$/.test(j))) out[j] = data[j];
    if (!Array.isArray(out.ps) || !out.ps.length) out.ps = DEMO.ps.slice();
    if (!Array.isArray(out.ag)) out.ag = DEMO.ag;
    out.d = design(out.d).id;
    return out;
  }

  var imageData = document.getElementById('invite-photos');
  var bundledPhotos = imageData ? JSON.parse(imageData.textContent) : {};
  function photoSrc(code) {
    if (Object.prototype.hasOwnProperty.call(bundledPhotos,code)) return bundledPhotos[code];
    if (!code) return PHOTOS.c;
    if (PHOTOS[code]) return PHOTOS[code];
    try { var url=new URL(code); if(url.protocol==='https:')return url.href; } catch(e) {}
    return PHOTOS.c;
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
    cairoISO: cairoISO, fmtDate: fmtDate, fmtDateShort: fmtDateShort, fmtTime: fmtTime, isoDay: isoDay, toDate: toDate,
    waNumber: waNumber, waLink: waLink, mapsLink: mapsLink, mapsEmbed: mapsEmbed, calendarLink: calendarLink,
    remaining: remaining, startCountdown: startCountdown,
    readRsvps: readRsvps, addRsvp: addRsvp
  };
})();
