/* da3wa — لوحة الإدارة: كل التصاميم، توليد الدعوة و الصور و الفيديو (كله في المتصفح) */
(function () {
  'use strict';
  var D = window.DA3WA, S = window.STUDIO;
  var $ = function (id) { return document.getElementById(id); };
  var KEY = 'da3wa.admin.h';

  /* ---------- كلمة السر (على الجهاز بس) ---------- */
  function hash(str) {
    var data = new TextEncoder().encode('da3wa|' + str);
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.digest('SHA-256', data).then(function (b) {
        return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      });
    }
    var h = 5381; for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return Promise.resolve('x' + h);
  }
  var stored = null; try { stored = localStorage.getItem(KEY); } catch (e) {}
  var gateF = $('gate-f'), gateP = $('gate-p'), gateP2 = $('gate-p2'), gateE = $('gate-e'), gateH = $('gate-h'), gateB = $('gate-b');
  var firstTime = !stored;
  if (firstTime) { gateH.textContent = 'أول مرة: اختار كلمة سر للوحة (٦ حروف على الأقل).'; gateP2.hidden = false; gateP2.required = true; gateB.textContent = 'احفظ و ادخل'; }
  else gateH.textContent = 'اكتب كلمة السر.';
  function openApp() { $('gate').hidden = true; $('app').hidden = false; try { sessionStorage.setItem('da3wa.admin.ok', '1'); } catch (e) {} init(); }
  gateF.addEventListener('submit', function (e) {
    e.preventDefault(); gateE.textContent = '';
    var p = gateP.value;
    if (firstTime) {
      if (p.length < 6) { gateE.textContent = 'كلمة السر قصيرة.'; return; }
      if (p !== gateP2.value) { gateE.textContent = 'الكلمتين مش زي بعض.'; return; }
      hash(p).then(function (h) { try { localStorage.setItem(KEY, h); } catch (x) {} openApp(); });
    } else {
      hash(p).then(function (h) { if (h === stored) openApp(); else gateE.textContent = 'كلمة السر غلط.'; });
    }
  });
  $('logout').addEventListener('click', function () { try { sessionStorage.removeItem('da3wa.admin.ok'); } catch (e) {} location.reload(); });
  try { if (!firstTime && sessionStorage.getItem('da3wa.admin.ok') === '1') openApp(); } catch (e) {}

  /* ---------- اللوحة ---------- */
  var cur = null, inited = false;
  function ar(n) { return D.ar(n); }
  function init() {
    if (inited) return; inited = true;
    $('count').textContent = ar(D.DESIGNS.length) + ' تصميم';
    $('grid').innerHTML = D.DESIGNS.map(function (t) {
      var s = S.style({ d: t.id });
      return '<button class="t" type="button" data-id="' + t.id + '">' +
        '<div class="t__p" style="background:linear-gradient(160deg,' + s.bg + ',' + (s.bg2 || s.bg) + ');color:' + s.ink + ';font-family:' + s.display.replace(/"/g, "'") + '"><span style="color:' + s.accent + '">' + D.esc(t.name) + '</span></div>' +
        '<div class="t__n">' + D.esc(t.name) + '<small>' + D.esc(t.group || t.tag) + '</small></div></button>';
    }).join('');
    $('grid').addEventListener('click', function (e) {
      var b = e.target.closest('.t'); if (b) pick(b.getAttribute('data-id'));
    });
    pick(D.DESIGNS[0].id);
  }
  function pick(id) {
    cur = id;
    [].forEach.call(document.querySelectorAll('.t'), function (b) { b.classList.toggle('on', b.getAttribute('data-id') === id); });
    var des = D.design(id);
    $('p-title').textContent = des.name;
    $('o-link').hidden = true; $('o-shots').innerHTML = ''; $('o-vid').innerHTML = ''; $('o-st').textContent = ''; $('o-bar').hidden = true;
    $('panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function data() {
    var t = $('f-t').value || '2027-03-12', h = $('f-h').value || '19:00';
    return D.normalize({
      d: cur, g: $('f-g').value.trim() || 'عمر', b: $('f-b').value.trim() || 'ليلى',
      t: t + 'T' + h + ':00+02:00', vn: $('f-vn').value.trim() || 'قصر الماريوت', ph: $('f-ph').value.trim() || undefined
    });
  }
  function token(d) { return D.encode(d); }
  function inviteUrl(d) { return new URL('invite.html?t=' + encodeURIComponent(token(d)), location.href).href; }

  $('a-invite').addEventListener('click', function () {
    var d = data(), u = inviteUrl(d);
    $('o-open').href = u; $('o-url').textContent = u; $('o-link').hidden = false;
  });
  $('o-copy').addEventListener('click', function () {
    var u = $('o-url').textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { $('o-copy').textContent = 'اتنسخ ✓'; setTimeout(function () { $('o-copy').textContent = 'انسخ اللينك'; }, 1500); });
  });
  $('a-img').addEventListener('click', function () {
    var d = data(); var box = $('o-shots'); box.innerHTML = ''; $('o-st').textContent = 'بنولّد الصور…';
    S.makeImages(d).then(function (list) {
      box.innerHTML = list.map(function (im) {
        var name = 'da3wa-' + d.d + '-' + im.key + '.png';
        return '<figure><img src="' + im.url + '" alt="' + im.label + '"><a class="btn btn--g btn--sm" download="' + name + '" href="' + im.url + '">حمّل ' + im.label + '</a></figure>';
      }).join('');
      $('o-st').textContent = 'الصور جاهزة.';
    }).catch(function () { $('o-st').textContent = 'الصور مش بتتولد على المتصفح ده.'; });
  });

  /* ---------- الفيديو: خامة و حركة أقوى ---------- */
  var VW = 720, VH = 1280, VD = 12, FPS = 30;
  function noiseTile() {
    var c = document.createElement('canvas'); c.width = c.height = 256;
    var x = c.getContext('2d'), im = x.createImageData(256, 256);
    for (var i = 0; i < im.data.length; i += 4) { var v = 110 + Math.random() * 90 | 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 34; }
    x.putImageData(im, 0, 0); return c;
  }
  function loadImg(src) {
    return new Promise(function (res) { if (!src) return res(null); var im = new Image(); im.crossOrigin = 'anonymous'; im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = src; });
  }
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  function makeParticles(accent) {
    var r = rnd(7), list = [];
    for (var i = 0; i < 70; i++) list.push({ x: r() * VW, y: r() * VH, v: 14 + r() * 42, s: 1.2 + r() * 3.2, p: r() * 6.28, a: 0.25 + r() * 0.6 });
    return list;
  }
  function hexRgb(hex) {
    var h = (hex || '#D4AF5F').replace('#', ''); if (h.length === 3) h = h.replace(/(.)/g, '$1$1');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function makeVideo(d, withAudio, onProgress) {
    return new Promise(function (resolve, reject) {
      var mime = S.pickMime();
      if (!mime) { reject(new Error('المتصفح ده مش بيدعم تسجيل الفيديو. جرّب كروم أو سفاري.')); return; }
      var s = S.style(d);
      var off = document.createElement('canvas'); off.width = VW; off.height = VH;
      var octx = off.getContext('2d');
      var out = document.createElement('canvas'); out.width = VW; out.height = VH;
      var ctx = out.getContext('2d');
      var grain = noiseTile(), rgb = hexRgb(s.accent), parts = makeParticles();
      var photoSrc = s.photo ? D.photoSrc((d.ps && d.ps[0]) || 'c') : null;

      Promise.all([document.fonts.ready, loadImg(photoSrc)]).then(function (r) {
        var photo = r[1];
        var stream = out.captureStream(FPS), music = null;
        var aud = withAudio && window.MUSIC ? window.MUSIC.videoTrack(d.d).then(function (m) {
          music = m; if (m.track) { try { stream.addTrack(m.track); } catch (e) { music = null; } } return true;
        }).catch(function () { return false; }) : Promise.resolve(false);

        aud.then(function () {
          var rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6000000 }), chunks = [];
          rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
          rec.onstop = function () {
            if (music && music.stop) { try { music.stop(); } catch (e) {} }
            resolve({ blob: new Blob(chunks, { type: mime.split(';')[0] }), ext: mime.indexOf('mp4') === 0 ? 'mp4' : 'webm' });
          };
          rec.onerror = function () { reject(new Error('حصلت مشكلة في التسجيل.')); };
          rec.start(200);
          var start = performance.now();
          function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
          function loop() {
            var el = (performance.now() - start) / 1000, t = Math.min(1, el / VD);
            S.frame(octx, VW, VH, d, { mode: 'story', photo: photo, t: t, anim: true });

            /* حركة كاميرا: زووم بطيء + انجراف خفيف */
            var z = 1 + 0.07 * ease(t), dx = Math.sin(t * 3.1) * 8, dy = -t * 22;
            ctx.save();
            ctx.translate(VW / 2 + dx, VH / 2 + dy); ctx.scale(z, z); ctx.translate(-VW / 2, -VH / 2);
            ctx.drawImage(off, 0, 0);
            ctx.restore();

            /* فينييت ناعم */
            var vg = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.28, VW / 2, VH / 2, VH * 0.72);
            vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, s.dark ? 'rgba(0,0,0,.5)' : 'rgba(60,40,20,.18)');
            ctx.fillStyle = vg; ctx.fillRect(0, 0, VW, VH);

            /* غبار ذهبي طالع لفوق */
            ctx.save(); ctx.globalCompositeOperation = 'lighter';
            parts.forEach(function (p) {
              var y = (p.y - p.v * el) % VH; if (y < 0) y += VH;
              var x = p.x + Math.sin(el * 0.9 + p.p) * 14;
              var tw = 0.5 + 0.5 * Math.sin(el * 2.2 + p.p * 3);
              var g = ctx.createRadialGradient(x, y, 0, x, y, p.s * 4);
              g.addColorStop(0, 'rgba(' + rgb.join(',') + ',' + (p.a * tw).toFixed(3) + ')');
              g.addColorStop(1, 'rgba(' + rgb.join(',') + ',0)');
              ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, p.s * 4, 0, 6.283); ctx.fill();
            });
            ctx.restore();

            /* لمعة ضوء بتعدي قطري */
            var sw = ((el % 5) / 5), sx = -VW * 0.6 + sw * VW * 2.2;
            ctx.save(); ctx.globalCompositeOperation = 'soft-light';
            var lg = ctx.createLinearGradient(sx, 0, sx + VW * 0.5, VH * 0.5);
            lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.5, 'rgba(255,248,225,.55)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = lg; ctx.fillRect(0, 0, VW, VH); ctx.restore();

            /* جرين ورق متحرك */
            ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.55;
            var gx = (Math.random() * 256) | 0, gy = (Math.random() * 256) | 0;
            ctx.fillStyle = ctx.createPattern(grain, 'repeat');
            ctx.translate(-gx, -gy); ctx.fillRect(0, 0, VW + 256, VH + 256); ctx.restore();

            /* فيد دخول و خروج */
            var fi = Math.max(0, 1 - el / 0.8), fo = Math.max(0, (el - (VD - 0.9)) / 0.9);
            var black = Math.max(fi, fo);
            if (black > 0) { ctx.fillStyle = 'rgba(' + (s.dark ? '0,0,0' : '255,250,240') + ',' + black.toFixed(3) + ')'; ctx.fillRect(0, 0, VW, VH); }

            if (onProgress) onProgress(t);
            if (el < VD) requestAnimationFrame(loop);
            else setTimeout(function () { try { rec.stop(); } catch (e) { reject(e); } }, 250);
          }
          requestAnimationFrame(loop);
        });
      });
    });
  }

  var vbtn = $('a-vid');
  vbtn.addEventListener('click', function () {
    var d = data(); vbtn.disabled = true; $('o-vid').innerHTML = '';
    $('o-bar').hidden = false; $('o-barf').style.width = '0';
    $('o-st').textContent = 'بنسجل الفيديو ١٢ ثانية… سيب الصفحة مفتوحة.';
    makeVideo(d, true, function (t) { $('o-barf').style.width = Math.round(t * 100) + '%'; }).then(function (res) {
      var url = URL.createObjectURL(res.blob), name = 'da3wa-' + d.d + '.' + res.ext;
      $('o-vid').innerHTML = '<video src="' + url + '" controls playsinline></video>' +
        '<a class="btn btn--sm" download="' + name + '" href="' + url + '">حمّل الفيديو (' + (Math.round(res.blob.size / 1048576 * 10) / 10) + ' ميجا)</a>';
      window.__adminVideo = { size: res.blob.size, ext: res.ext };
      $('o-st').textContent = 'الفيديو جاهز.'; vbtn.disabled = false;
    }).catch(function (e) { $('o-st').textContent = (e && e.message) || 'التسجيل ماقدرش يكمل.'; vbtn.disabled = false; });
  });
})();
