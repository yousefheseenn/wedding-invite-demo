/* da3wa — متجر الدعوات: الجاليري، صفحة التصميم، الطلب، طلباتي */
(function () {
  'use strict';
  var D = window.DA3WA, S = window.SHOP;
  var esc = D.esc, ar = D.ar;
  var KEY = 'da3wa.orders';

  function money(n) { return ar(n) + ' ' + S.currency; }
  function plan(id) { for (var i = 0; i < S.plans.length; i++) if (S.plans[i].id === id) return S.plans[i]; return S.plans[0]; }
  function qs(k) { return new URLSearchParams(location.search).get(k); }

  function orders() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function saveOrders(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }

  function newOrderNo() {
    var a = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ', s = 'D-';
    for (var i = 0; i < 5; i++) s += a[Math.floor(Math.random() * a.length)];
    return s;
  }

  function inviteLink(o) {
    var token = D.encode({ d: o.design, g: o.g, b: o.b, t: o.t, vn: o.vn, va: o.va, mq: o.mq, ph: o.ph, msg: o.msg, rb: o.rb, pl: o.plan });
    return location.origin + location.pathname.replace(/[^/]*$/, '') + 'invite.html?t=' + token;
  }

  /* ---------- كارت التصميم ---------- */
  function card(t, plansFrom) {
    var token = D.encode({ d: t.id });
    var c1 = t.colors[0], c2 = t.colors[1], c3 = t.colors[2] || t.colors[1];
    return '<article class="sh-card" data-group="' + esc(t.group || t.tag) + '" data-name="' + esc(t.name + ' ' + t.tag + ' ' + t.desc) + '">' +
      '<a class="sh-card__prev" href="design.html?d=' + t.id + '" style="background:' + c1 + ';color:' + c2 + '">' +
        '<span class="sh-card__orn" style="background:' + c3 + '"></span>' +
        '<span class="sh-card__k" style="color:' + c3 + '">دعوة زفاف</span>' +
        '<b class="sh-card__nm" style="font-family:var(--display)">' + esc(t.name) + '</b>' +
        '<span class="sh-card__names" style="font-family:var(--display)">عمر <i style="color:' + c3 + '">و</i> ليلى</span>' +
        '<span class="sh-card__dt" style="color:' + c3 + '">١٢ مارس ٢٠٢٧</span>' +
        '<span class="sh-card__tag" style="color:' + c3 + '">' + esc(t.tag) + '</span>' +
      '</a>' +
      '<div class="sh-card__body">' +
        '<div class="sh-card__row"><h3>' + esc(t.name) + '</h3><span class="sh-card__price">من ' + money(S.fromPrice) + '</span></div>' +
        '<p class="sh-card__desc">' + esc(t.desc) + '</p>' +
        '<div class="sh-card__acts">' +
          '<a class="btn btn--ghost btn--sm" href="invite.html?t=' + token + '&p=1" target="_blank" rel="noopener">معاينة</a>' +
          '<a class="btn btn--sm" href="design.html?d=' + t.id + '">اختار</a>' +
        '</div>' +
      '</div></article>';
  }

  /* ---------- الرئيسية ---------- */
  function renderShop() {
    var grid = document.getElementById('shop-grid');
    var chips = document.getElementById('shop-chips');
    var search = document.getElementById('shop-search');
    var count = document.getElementById('shop-count');
    if (!grid) return;

    grid.innerHTML = D.DESIGNS.map(function (t) { return card(t); }).join('');
    chips.innerHTML = S.groups.map(function (g, i) {
      var n = g === 'الكل' ? D.DESIGNS.length : D.DESIGNS.filter(function (t) { return t.group === g; }).length;
      return '<button class="chip' + (i === 0 ? ' is-on' : '') + '" type="button" data-filter="' + esc(g) + '">' + esc(g) + ' <b>' + ar(n) + '</b></button>';
    }).join('');

    var state = { g: 'الكل', q: '' };
    function apply() {
      var shown = 0;
      [].forEach.call(grid.children, function (el) {
        var okG = state.g === 'الكل' || el.getAttribute('data-group') === state.g;
        var okQ = !state.q || el.getAttribute('data-name').indexOf(state.q) > -1;
        el.hidden = !(okG && okQ);
        if (!el.hidden) shown++;
      });
      if (count) count.textContent = ar(shown) + ' تصميم';
      var empty = document.getElementById('shop-empty');
      if (empty) empty.hidden = shown > 0;
    }
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]'); if (!b) return;
      state.g = b.getAttribute('data-filter');
      [].forEach.call(chips.querySelectorAll('.chip'), function (c) { c.classList.toggle('is-on', c === b); });
      apply();
    });
    if (search) search.addEventListener('input', function () {
      state.q = search.value.trim();
      if (state.q && state.g !== 'الكل') {
        state.g = 'الكل';
        [].forEach.call(chips.querySelectorAll('.chip'), function (c) { c.classList.toggle('is-on', c.getAttribute('data-filter') === 'الكل'); });
      }
      apply();
    });
    apply();
  }

  /* ---------- صفحة التصميم ---------- */
  function renderDesign() {
    var box = document.getElementById('design-page');
    if (!box) return;
    var id = qs('d') || 'qasr';
    var t = D.design(id);
    var token = D.encode({ d: id });
    document.title = t.name + ' — ' + S.brand;
    box.innerHTML =
      '<div class="dp">' +
        '<div class="dp__head">' +
          '<a class="dp__back" href="index.html#designs">← كل التصميمات</a>' +
          '<h1 class="dp__name">' + esc(t.name) + '</h1>' +
          '<p class="dp__tag">' + esc(t.tag) + ' · ' + esc(t.desc) + '</p>' +
        '</div>' +
        '<div class="dp__phone"><iframe src="invite.html?t=' + token + '&p=1" title="معاينة ' + esc(t.name) + '" scrolling="yes"></iframe></div>' +
        '<div class="dp__plans">' +
          '<h2>اختار الباقة</h2>' +
          S.plans.map(function (p) {
            return '<label class="plan-card"><input type="radio" name="plan" value="' + p.id + '"' + (p.id === 'full' ? ' checked' : '') + '>' +
              '<span class="plan-card__in"><span class="plan-card__top"><b>' + esc(p.name) + '</b>' +
              (p.badge ? '<i class="plan-card__badge">' + esc(p.badge) + '</i>' : '') + '</span>' +
              '<span class="plan-card__price">' + money(p.price) + '</span>' +
              '<span class="plan-card__short">' + esc(p.short) + '</span>' +
              '<ul class="plan-card__list">' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
              '</span></label>';
          }).join('') +
        '</div>' +
        '<div class="dp__cta"><button class="btn btn--wide" type="button" id="dp-go">كمّل الطلب</button>' +
        '<a class="btn btn--ghost btn--wide" href="invite.html?t=' + token + '&p=1" target="_blank" rel="noopener">افتح المعاينة كاملة</a></div>' +
      '</div>';
    document.getElementById('dp-go').addEventListener('click', function () {
      var sel = box.querySelector('input[name=plan]:checked');
      location.href = 'order.html?d=' + encodeURIComponent(id) + '&p=' + encodeURIComponent(sel ? sel.value : 'full');
    });
  }

  /* ---------- صفحة الطلب ---------- */
  function renderOrder() {
    var box = document.getElementById('order-page');
    if (!box) return;
    var id = qs('d') || 'qasr';
    var pid = qs('p') || 'full';
    var t = D.design(id);
    box.innerHTML =
      '<div class="od">' +
        '<a class="dp__back" href="design.html?d=' + id + '">← رجوع للتصميم</a>' +
        '<h1 class="od__h">طلب دعوة — ' + esc(t.name) + '</h1>' +
        '<form class="od__form" id="od-form" novalidate>' +
          '<div class="od__grid">' +
            '<label>اسم العريس<input name="g" required placeholder="مثال: عمر"></label>' +
            '<label>اسم العروسة<input name="b" required placeholder="مثال: ليلى"></label>' +
            '<label>تاريخ الفرح<input name="t" type="date" required></label>' +
            '<label>وقت الفرح<input name="time" type="time" value="19:00" required></label>' +
            '<label class="od__wide">اسم المكان<input name="vn" required placeholder="مثال: قصر الماريوت"></label>' +
            '<label class="od__wide">العنوان<input name="va" placeholder="الزمالك، القاهرة"></label>' +
            '<label class="od__wide">موبايلك (للتأكيد)<input name="ph" type="tel" inputmode="tel" required placeholder="01xxxxxxxxx"></label>' +
            '<label class="od__wide">كلمة للضيوف (اختياري)<textarea name="msg" rows="2" placeholder="وجودكم هو أجمل هدية"></textarea></label>' +
          '</div>' +
          '<h2 class="od__sub">الباقة</h2>' +
          '<div class="od__plans">' + S.plans.map(function (p) {
            return '<label class="od__plan"><input type="radio" name="plan" value="' + p.id + '"' + (p.id === pid ? ' checked' : '') + '>' +
              '<span><b>' + esc(p.name) + '</b><i>' + esc(p.short) + '</i></span><em>' + money(p.price) + '</em></label>';
          }).join('') + '</div>' +
          '<div class="od__total"><span>الإجمالي</span><b id="od-sum">' + money(plan(pid).price) + '</b></div>' +
          '<button class="btn btn--wide" type="submit">ابعت الطلب على واتساب</button>' +
          '<p class="od__note">مفيش دفع أونلاين. بنأكد الطلب على واتساب و بعدها بنبعت اللينك و الـQR.</p>' +
        '</form>' +
        '<div class="od__done" id="od-done" hidden></div>' +
      '</div>';

    var form = document.getElementById('od-form');
    form.addEventListener('change', function () {
      var p = plan((form.querySelector('input[name=plan]:checked') || {}).value || pid);
      document.getElementById('od-sum').textContent = money(p.price);
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var g = (f.get('g') || '').trim(), b = (f.get('b') || '').trim();
      var date = f.get('t'), time = f.get('time') || '19:00';
      if (!g || !b || !date || !(f.get('vn') || '').trim() || !(f.get('ph') || '').trim()) {
        form.reportValidity(); return;
      }
      var p = plan(f.get('plan'));
      var o = {
        no: newOrderNo(), design: id, designName: t.name, plan: p.id, planName: p.name, price: p.price,
        g: g, b: b, t: date + 'T' + time + ':00', vn: (f.get('vn') || '').trim(), va: (f.get('va') || '').trim(),
        ph: (f.get('ph') || '').trim(), msg: (f.get('msg') || '').trim(), at: new Date().toISOString()
      };
      o.link = inviteLink(o);
      var list = orders(); list.unshift(o); saveOrders(list);

      var wa = 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(
        'طلب دعوة رقم ' + o.no + '\n' +
        'التصميم: ' + t.name + '\n' +
        'الباقة: ' + p.name + ' — ' + p.price + ' ' + S.currency + '\n' +
        'الأسماء: ' + g + ' و ' + b + '\n' +
        'التاريخ: ' + D.fmtDate(o.t) + '\n' +
        'المكان: ' + o.vn + '\n' +
        'موبايل: ' + o.ph + '\n' +
        'لينك الدعوة: ' + o.link);

      document.getElementById('od-done').hidden = false;
      document.getElementById('od-done').innerHTML =
        '<div class="done">' +
          '<h2>تم تجهيز طلبك ✓</h2>' +
          '<p class="done__no">رقم الطلب <b>' + o.no + '</b></p>' +
          '<p class="done__line">' + esc(t.name) + ' · ' + esc(p.name) + ' · <b>' + money(p.price) + '</b></p>' +
          '<a class="btn btn--wide" href="' + wa + '" target="_blank" rel="noopener">ابعت الطلب على واتساب</a>' +
          '<p class="done__hint">لينك دعوتك جاهز — ابعت الطلب على واتساب و هنأكدلك التسليم.</p>' +
          '<div class="done__link"><input readonly value="' + o.link + '"><button class="btn btn--ghost btn--sm" type="button" id="copy-link">انسخ اللينك</button></div>' +
          '<img class="done__qr" src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(o.link) + '" alt="QR الدعوة" width="220" height="220" loading="lazy">' +
          '<div class="done__acts"><a class="btn btn--ghost btn--sm" href="' + o.link + '" target="_blank" rel="noopener">افتح الدعوة</a>' +
          '<a class="btn btn--ghost btn--sm" href="orders.html">طلباتي</a></div>' +
        '</div>';
      document.getElementById('copy-link').addEventListener('click', function () {
        var i = document.querySelector('.done__link input');
        i.select(); try { document.execCommand('copy'); } catch (err) {}
        if (navigator.clipboard) navigator.clipboard.writeText(o.link).catch(function () {});
        this.textContent = 'اتنسخ ✓';
      });
      document.getElementById('od-done').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------- طلباتي ---------- */
  function renderOrders() {
    var box = document.getElementById('orders-page');
    if (!box) return;
    var list = orders();
    if (!list.length) {
      box.innerHTML = '<div class="empty"><h1>مفيش طلبات على الجهاز ده</h1><p>لو عملت طلب من موبايل تاني، هتلاقيه هناك. الطلبات بتتخزن على الجهاز من غير سيرفر.</p><a class="btn" href="index.html#designs">اختار تصميم</a></div>';
      return;
    }
    box.innerHTML = '<h1 class="od__h">طلباتي</h1>' + list.map(function (o) {
      return '<article class="ord">' +
        '<div class="ord__top"><b>' + esc(o.no) + '</b><span>' + esc(o.designName) + ' · ' + esc(o.planName) + '</span><em>' + money(o.price) + '</em></div>' +
        '<p class="ord__who">' + esc(o.g) + ' و ' + esc(o.b) + ' — ' + D.fmtDate(o.t) + '</p>' +
        '<p class="ord__meta">' + esc(o.vn) + '</p>' +
        '<div class="ord__acts"><a class="btn btn--sm" href="' + o.link + '" target="_blank" rel="noopener">افتح الدعوة</a>' +
        '<a class="btn btn--ghost btn--sm" href="dashboard.html?t=' + encodeURIComponent(o.link.split('t=')[1] || '') + '">لوحة الردود</a>' +
        '<a class="btn btn--ghost btn--sm" href="studio.html?t=' + encodeURIComponent(o.link.split('t=')[1] || '') + '">الاستوديو</a></div>' +
      '</article>';
    }).join('');
  }

  /* ---------- الباقات و السياسة ---------- */
  function renderPlans() {
    var box = document.getElementById('plans-list');
    if (!box) return;
    box.innerHTML = S.plans.map(function (p) {
      return '<article class="sh-plan' + (p.badge ? ' sh-plan--hot sh-plan--mid' : '') + '">' +
        (p.badge ? '<span class="sh-plan__badge">' + esc(p.badge) + '</span>' : '') +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p class="sh-plan__price">' + money(p.price) + '</p>' +
        '<p class="sh-plan__short">' + esc(p.short) + '</p>' +
        '<ul>' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<a class="btn btn--wide" href="#designs">اختار تصميم بالباقة دي</a>' +
        '</article>';
    }).join('');
  }
  function renderPolicy() {
    var ul = document.getElementById('policy-list');
    if (ul) ul.innerHTML = S.policy.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
  }

  /* ---------- خامات و حركة ---------- */
  function premium() {
    var hdr = document.querySelector('.sh-hdr');
    function onScroll() { if (hdr) hdr.classList.toggle('is-stuck', window.scrollY > 6); }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    var els = [].slice.call(document.querySelectorAll('.sh-hero > *, .sh-sec__top, .sh-card, .sh-plan, .sh-steps li'));
    els.forEach(function (el, i) {
      el.setAttribute('data-rv', '');
      el.style.transitionDelay = (Math.min(i, 8) % 6) * 55 + 'ms';
    });
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- تشغيل ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    renderShop(); renderPlans(); renderPolicy(); renderDesign(); renderOrder(); renderOrders(); premium();
    var wa = document.querySelectorAll('[data-wa]');
    [].forEach.call(wa, function (a) { a.href = 'https://wa.me/' + S.whatsapp; });
    var y = document.getElementById('year'); if (y) y.textContent = ar(new Date().getFullYear());
  });
})();
