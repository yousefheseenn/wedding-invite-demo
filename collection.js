/* Shared palette and layout for the shop, invitation and admin. */
window.PARTY = (function () {
  'use strict';
  var D = window.DA3WA, esc = D.esc;
  function attrs(t) {
    return 'data-family="' + t.family + '" data-pattern="' + t.pattern + '" data-variant="' + t.variant + '" style="--paper:' + t.paper + ';--ink:' + t.ink + ';--block:' + t.block + ';--pop:' + t.pop + '"';
  }
  function tile(t) {
    return '<span class="party-tile__in"><b class="party-tile__mark" aria-hidden="true">' + t.mark + '</b><i class="party-tile__tape" aria-hidden="true"></i>' +
      '<img class="party-tile__image" loading="lazy" decoding="async" src="' + D.photoSrc(t.photo) + '" alt=""><strong>' + esc(t.name) + '</strong><small>١٢ مارس ٢٠٢٧</small></span>';
  }
  function invite(d, H, t) {
    var list = H.photos();
    var demo = d.ps.join(',') === 'c,g1,g2,g3,g4';
    var idx = demo ? Math.max(0, d.ps.indexOf(t.photo)) : 0;
    var pic = list[idx];
    function img(x, i) { return '<img src="' + esc(x.src) + '" alt="' + esc(x.alt) + '" data-lb="' + i + '" decoding="async">'; }
    var paper = t.family === 'paper';
    var ck = esc(d.kicker || (paper ? 'هنتجوز!' : 'فرحنا بقى قريب!'));
    var caption = d.caption == null ? 'احفظوا التاريخ' : d.caption;
    var showVenue = d.showVenue !== false, showGallery = d.showGallery !== false;
    var showAgenda = d.showAgenda !== false && d.ag && d.ag.length > 0;
    var showRsvp = d.showRsvp !== false && !!d.ph;
    var n = 0;
    function num() { return '<span>' + D.ar(D.pad2(++n)) + '</span> '; }
    var names = '<h1 class="party-hero__names" aria-label="' + esc(d.g + ' و ' + d.b) + '"><span>' + esc(d.g) + '</span><i aria-hidden="true"></i><span>' + esc(d.b) + '</span></h1>';
    var pill = '<p class="party-hero__pill"><b aria-hidden="true">' + t.mark + '</b> ' + ck + '</p>';
    var date = '<p class="party-hero__date">' + D.fmtDate(d.t) + ' · ' + D.fmtTime(d.t) + '</p><p class="party-hero__venue">' + esc(d.vn) + '</p>';
    var photo = '<figure class="party-picture"><i class="party-picture__tape" aria-hidden="true"></i>' + img(pic, idx) + (caption ? '<figcaption>' + esc(caption) + '</figcaption>' : '') + '</figure>';
    var trio = '<div class="party-trio"' + (list.length < 3 ? ' style="grid-template-columns:repeat(' + list.length + ',minmax(0,1fr))"' : '') + '>' + [idx,(idx+1)%list.length,(idx+2)%list.length].slice(0,Math.min(3,list.length)).map(function(i){return img(list[i],i);}).join('') + '</div>';
    var clock = d.showClock === false ? '' : '<div class="party-clock" aria-label="العد التنازلي">' + H.cdCells('party-clock', ['يوم','ساعة','دقيقة','ثانية']) + '</div>';
    var head = paper ? pill + photo + names + date + clock : pill + names + date + clock + trio;
    return '<div class="party-page party-skin" ' + attrs(t) + '>' + (!paper ? '<div class="party-strip">' + t.mark + ' &nbsp; دعوة فرح &nbsp; ' + t.mark + ' &nbsp; ' + esc(t.name) + ' &nbsp; ' + t.mark + '</div>' : '') +
      '<header class="party-hero"><b class="party-sticker" aria-hidden="true">' + t.mark + '</b>' + head +
      (showRsvp ? '<a href="#party-rsvp" class="party-reply">' + esc(d.cta || 'أكد حضورك') + '</a>' : '') + '</header>' +
      '<main class="party-content">' +
      (showVenue ? '<section><h2>' + num() + esc(d.venueTitle || 'مكان الفرح') + '</h2><p><strong>' + esc(d.vn) + '</strong></p><p>' + esc(d.va) + '</p>' + (d.mq ? H.mapHTML() : '') + H.calBtn() + '</section>' : '') +
      (showGallery ? '<section class="party-gallery"><h2>' + num() + esc(d.galleryTitle || 'من الألبوم') + '</h2><div class="party-photos">' + list.map(img).join('') + '</div></section>' : '') +
      (showAgenda ? '<section><h2>' + num() + esc(d.agendaTitle || 'برنامج الليلة') + '</h2><ol>' + d.ag.map(function(r){return '<li><b>' + esc(D.ar(r[0])) + ' · ' + esc(r[1]) + '</b><p>' + esc(r[2] || '') + '</p></li>';}).join('') + '</ol></section>' : '') +
      (showRsvp ? '<section id="party-rsvp"><h2>' + num() + esc(d.rsvpTitle || 'تأكيد الحضور') + '</h2><p>' + esc(d.msg) + '</p>' + H.rsvpHTML('party-rsvp') + '</section>' : (d.msg ? '<section><p>' + esc(d.msg) + '</p></section>' : '')) + '</main>' +
      '<footer class="party-foot">' + esc(d.closing == null ? d.g + ' و ' + d.b : d.closing) + ' ' + t.mark + '</footer></div>';
  }
  return { attrs: attrs, tile: tile, invite: invite };
})();

/* When the two names no longer fit on one line, stack them with the diamond as its own divider. */
(function () {
  'use strict';
  function fit() {
    var els = document.querySelectorAll('.party-hero__names');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], cs = window.getComputedStyle(el);
      var lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.16;
      el.classList.remove('is-stacked');
      if (el.offsetHeight > lh * 1.5) el.classList.add('is-stacked');
    }
  }
  var timer = 0;
  function queue() { clearTimeout(timer); timer = setTimeout(fit, 60); }
  function boot() {
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener('resize', queue, { passive: true });
    new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
