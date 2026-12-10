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
