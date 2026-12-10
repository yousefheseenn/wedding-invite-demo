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
      return '<button class="t" type="button" data-id="' + t.id + '">' +
        '<div class="t__p party-tile party-skin" ' + window.PARTY.attrs(t) + '>' + window.PARTY.tile(t) + '</div>' +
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
  function val(id) { return $('f-' + id).value.trim(); }
  function addAgenda(row) {
    if ($('agenda-rows').children.length >= 20) return;
    row = row || [];
    var div=document.createElement('div');div.className='party-agenda__row';
    div.innerHTML='<label>الساعة<input type="time" class="agenda-time"></label><label>اسم الفقرة<input class="agenda-title" maxlength="100"></label><button type="button" class="btn btn--g btn--sm agenda-del" aria-label="احذف الفقرة">×</button><label class="agenda-desc">وصف اختياري<input maxlength="200"></label>';
    div.querySelector('.agenda-time').value=row[0] || '';
    div.querySelector('.agenda-title').value=row[1] || '';
    div.querySelector('.agenda-desc input').value=row[2] || '';
    $('agenda-rows').appendChild(div);
  }
  $('agenda-add').addEventListener('click',function(){addAgenda();$('agenda-rows').lastElementChild.querySelector('input').focus();});
  $('agenda-rows').addEventListener('click',function(e){var x=e.target.closest('.agenda-del');if(x)x.closest('.party-agenda__row').remove();});
  [['18:30','استقبال الضيوف'],['19:30','دخول العروسين'],['20:30','العشاء']].forEach(addAgenda);
  function data() {
    var time=val('h'), date=val('t');
    var t=D.cairoISO(date,time);
    if(!t||!val('g')||!val('b')||!val('vn'))throw new Error('راجع أسماء العروسين واسم المكان والتاريخ والساعة بتوقيت القاهرة.');
    var ag=Array.from($('agenda-rows').children).map(function(x){
      var when=x.querySelector('.agenda-time').value, title=x.querySelector('.agenda-title').value.trim(), desc=x.querySelector('.agenda-desc input').value.trim();
      if (!when && !title && !desc) return null;
      if(!when||!title)throw new Error('اكتب الساعة واسم الفقرة في كل صف من البرنامج، أو احذف الصف.');
      var hh=+when.slice(0,2);return [D.ar((hh%12||12)+':'+when.slice(3))+(hh>=12?' م':' ص'),title,desc];
    }).filter(Boolean);
    var ps=val('photos').split(/\n/).map(function(x){return x.trim();}).filter(Boolean);
    if(ps.length>6||ps.some(function(x){try{return new URL(x).protocol!=='https:';}catch(e){return true;}}))throw new Error('حط لحد ٦ روابط صور HTTPS صحيحة.');
    var ph=val('ph');
    if(ph&&!/^\+?[1-9][0-9]{7,14}$/.test(ph.replace(/[ ()-]/g,'')))throw new Error('اكتب رقم واتساب بمفتاح البلد أو سيبه فاضي لو مش هتستخدم تأكيد الحضور.');
    var a={d:cur,g:val('g'),b:val('b'),t:t,vn:val('vn'),va:val('va'),mq:val('mq')||[val('vn'),val('va')].filter(Boolean).join('، '),ph:ph,ag:ag};
    if(ps.length)a.ps=ps;
    ['msg','rb','kicker','caption','cta','venueTitle','galleryTitle','agendaTitle','rsvpTitle','closing'].forEach(function(k){a[k]=val(k);});
    ['showClock','showVenue','showGallery','showAgenda','showRsvp','showMusic'].forEach(function(k){a[k]=$('f-'+k).checked;});
    if(!ph)a.showRsvp=false;
    return D.normalize(a);
  }
  function checked() {
    try{return data();}catch(e){$('o-st').textContent=e.message;return null;}
  }
  function token(d) { return D.encode(d); }
  function inviteUrl(d) { return new URL('invite.html?t=' + encodeURIComponent(token(d)), location.href).href; }

  $('a-invite').addEventListener('click', function () {
    var d = checked(); if(!d)return; var u = inviteUrl(d);
    $('o-st').textContent = d.ph ? '' : 'لو عايز تأكيد حضور على واتساب، ضيف رقم بمفتاح البلد.';
    $('o-open').textContent = 'افتح المعاينة'; $('o-open').href = u; $('o-url').textContent = u; $('o-link').hidden = false;
  });
  $('o-copy').addEventListener('click', function () {
    var u = $('o-url').textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { $('o-copy').textContent = 'اتنسخ ✓'; setTimeout(function () { $('o-copy').textContent = 'انسخ اللينك'; }, 1500); });
  });
  $('a-img').addEventListener('click', function () {
    var d = checked(); if(!d)return; var box = $('o-shots'); box.innerHTML = ''; $('o-st').textContent = 'بنولّد الصور…';
    S.makeImages(d).then(function (list) {
      box.innerHTML = list.map(function (im) {
        var name = 'da3wa-' + d.d + '-' + im.key + '.png';
        return '<figure><img src="' + im.url + '" alt="' + im.label + '"><a class="btn btn--g btn--sm" download="' + name + '" href="' + im.url + '">حمّل ' + im.label + '</a></figure>';
      }).join('');
      $('o-st').textContent = 'الصور جاهزة.';
    }).catch(function () { $('o-st').textContent = 'الصور مش بتتولد على المتصفح ده.'; });
  });

  function suggestSlug(){if($('f-slug').dataset.edited!=='1')$('f-slug').value=window.INVITE_EXPORT.suggest(val('g'),val('b'));}
  ['f-g','f-b'].forEach(function(id){$(id).addEventListener('input',suggestSlug);});
  $('f-slug').addEventListener('input',function(){this.dataset.edited='1';$('export-path').textContent='';});
  suggestSlug();
  $('a-export').addEventListener('click',async function(){
    var d=checked();if(!d)return;
    var btn=this;btn.disabled=true;$('o-st').textContent='بنجهّز ملف الدعوة للنشر…';
    try{
      var r=await window.INVITE_EXPORT.make(d,val('slug'),$('f-replace').checked);
      $('f-slug').value=r.slug;$('f-slug').dataset.edited='1';$('export-path').textContent=r.path;
      $('o-st').textContent='نزّلنا الملف. ارفعه في GitHub بالمسار الظاهر فوق. الرابط هيشتغل بعد النشر.';
      $('o-url').textContent=r.url;$('o-open').href=r.url;$('o-open').textContent='افتح اللينك بعد النشر';$('o-link').hidden=false;
    }catch(e){$('o-st').textContent=e.message || 'ملف الدعوة ما اتجهّزش. جرّب تاني.';}
    finally{btn.disabled=false;}
  });
  var vbtn = $('a-vid');
  vbtn.addEventListener('click', function () {
    var d = checked(); if(!d)return; vbtn.disabled = true; $('o-vid').innerHTML = '';
    $('o-bar').hidden = false; $('o-barf').style.width = '0';
    $('o-st').textContent = 'بنجهّز الفيديو ١٠٨٠ × ١٩٢٠… سيب الصفحة مفتوحة.';
    S.makeVideo(d, { audio: d.showMusic !== false }, function (t) { $('o-barf').style.width = Math.round(t * 100) + '%'; }).then(function (res) {
      var url = URL.createObjectURL(res.blob), name = 'da3wa-' + d.d + '.' + res.ext;
      $('o-vid').innerHTML = '<video src="' + url + '" controls playsinline></video>' +
        '<a class="btn btn--sm" download="' + name + '" href="' + url + '">حمّل الفيديو (' + ar(Math.round(res.blob.size / 1048576 * 10) / 10) + ' ميجا)</a>';
      window.__adminVideo = { size: res.blob.size, ext: res.ext };
      $('o-st').textContent = 'الفيديو جاهز.'; vbtn.disabled = false;
    }).catch(function (e) { $('o-st').textContent = (e && e.message) || 'التسجيل ماقدرش يكمل.'; vbtn.disabled = false; });
  });
})();
