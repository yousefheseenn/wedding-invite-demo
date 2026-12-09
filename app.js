/* عمر و ليلى — wedding invitation */

(function () {
  'use strict';

  var SITE_URL = 'https://yousefheseenn.github.io/wedding-invite-demo/';
  var WEDDING = new Date('2027-03-12T19:00:00+02:00');

  /* RSVP backend: a Google Form used as the endpoint.
     Each field name maps to the form's entry id. */
  var RSVP = {
    formId: '1FAIpQLSezqv_i_E4N4VK-zCZyM9m8pjCivYzdnTW8iJGUwdnKicY_XQ',
    entries: {
      name: '151843333',
      attend: '485395689',
      guests: '2081233305',
      note: '2024830206'
    }
  };

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(value) {
    return String(value).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  /* ---------- countdown ---------- */

  var cdEls = {
    days: document.querySelector('[data-cd="days"]'),
    hours: document.querySelector('[data-cd="hours"]'),
    minutes: document.querySelector('[data-cd="minutes"]'),
    seconds: document.querySelector('[data-cd="seconds"]')
  };

  function tick() {
    var diff = WEDDING.getTime() - Date.now();
    if (diff <= 0) {
      cdEls.days.textContent = ar(0);
      cdEls.hours.textContent = ar(0);
      cdEls.minutes.textContent = ar(0);
      cdEls.seconds.textContent = ar(0);
      var box = document.getElementById('countdown');
      if (box) box.setAttribute('aria-label', 'الفرح بدأ');
      return;
    }
    var s = Math.floor(diff / 1000);
    cdEls.days.textContent = ar(pad2(Math.floor(s / 86400)));
    cdEls.hours.textContent = ar(pad2(Math.floor((s % 86400) / 3600)));
    cdEls.minutes.textContent = ar(pad2(Math.floor((s % 3600) / 60)));
    cdEls.seconds.textContent = ar(pad2(s % 60));
  }

  if (cdEls.days) {
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- calendar link ---------- */

  var calLink = document.getElementById('cal-link');
  if (calLink) {
    var params = [
      'action=TEMPLATE',
      'text=' + encodeURIComponent('فرح عمر و ليلى'),
      'dates=20270312T170000Z/20270312T220000Z',
      'location=' + encodeURIComponent('قصر الماريوت، الزمالك، القاهرة'),
      'details=' + encodeURIComponent('حفل زفاف عمر و ليلى — الاستقبال ٦:٣٠ مساءً')
    ].join('&');
    calLink.href = 'https://calendar.google.com/calendar/render?' + params;
  }

  /* ---------- reveal on scroll ---------- */

  var revealables = document.querySelectorAll('.section > *:not(.orn), .card, .timeline__item, .gallery__item, .footer > *');
  if ('IntersectionObserver' in window && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealables.forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------- music ---------- */

  var audio = document.getElementById('bgm');
  var musicBtn = document.getElementById('music-btn');

  if (audio && musicBtn) {
    musicBtn.addEventListener('click', function () {
      if (audio.paused) {
        var playing = audio.play();
        if (playing && playing.catch) {
          playing.catch(function () {
            musicBtn.setAttribute('aria-pressed', 'false');
            musicBtn.setAttribute('aria-label', 'تشغيل الموسيقى');
          });
        }
        musicBtn.setAttribute('aria-pressed', 'true');
        musicBtn.setAttribute('aria-label', 'إيقاف الموسيقى');
      } else {
        audio.pause();
        musicBtn.setAttribute('aria-pressed', 'false');
        musicBtn.setAttribute('aria-label', 'تشغيل الموسيقى');
      }
    });

    audio.addEventListener('pause', function () {
      musicBtn.setAttribute('aria-pressed', 'false');
      musicBtn.setAttribute('aria-label', 'تشغيل الموسيقى');
    });
    audio.addEventListener('play', function () {
      musicBtn.setAttribute('aria-pressed', 'true');
      musicBtn.setAttribute('aria-label', 'إيقاف الموسيقى');
    });
  }

  /* ---------- share ---------- */

  function shareWhatsApp() {
    var text = 'دعوة فرح عمر و ليلى\nالجمعة ١٢ مارس ٢٠٢٧ — قصر الماريوت، الزمالك\n' + SITE_URL;
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
  }

  ['share-btn', 'share-btn-2'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', shareWhatsApp);
  });

  /* ---------- RSVP ---------- */

  var form = document.getElementById('rsvp-form');
  var status = document.getElementById('rsvp-status');
  var thanks = document.getElementById('thanks');
  var thanksText = document.getElementById('thanks-text');
  var thanksTitle = document.getElementById('thanks-title');
  var submitBtn = document.getElementById('rsvp-submit');
  var againBtn = document.getElementById('rsvp-again');

  function setStatus(msg, isError) {
    if (!status) return;
    status.textContent = msg || '';
    status.classList.toggle('is-error', !!isError);
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var nameInput = form.querySelector('[name="name"]');
      var noteInput = form.querySelector('[name="note"]');
      var guestsInput = form.querySelector('[name="guests"]');
      var attendInput = form.querySelector('[name="attend"]:checked');
      var name = nameInput.value.trim();

      if (name.length < 2) {
        setStatus('اكتب اسمك الأول على الأقل.', true);
        nameInput.focus();
        return;
      }

      var attend = attendInput ? attendInput.value : 'هحضر';
      var guests = guestsInput ? guestsInput.value : '1';
      var note = noteInput ? noteInput.value.trim() : '';

      var body = new URLSearchParams();
      body.append('entry.' + RSVP.entries.name, name);
      body.append('entry.' + RSVP.entries.attend, attend);
      body.append('entry.' + RSVP.entries.guests, guests);
      if (note) body.append('entry.' + RSVP.entries.note, note);

      form.classList.add('is-sending');
      setStatus('بنسجل ردك...', false);
      if (submitBtn) submitBtn.disabled = true;

      postToForm({
        name: name,
        attend: attend,
        guests: guests,
        note: note
      });

      form.classList.remove('is-sending');
      if (submitBtn) submitBtn.disabled = false;
      setStatus('', false);
      showThanks(name, attend);
    });
  }


  /* A hidden form posting into a hidden iframe: no CORS involved, so the
     response is recorded by the form owner even though we cannot read it. */
  function postToForm(fields) {
    var sink = document.getElementById('rsvp-sink');
    if (!sink) {
      sink = document.createElement('iframe');
      sink.name = 'rsvp-sink';
      sink.id = 'rsvp-sink';
      sink.style.display = 'none';
      sink.setAttribute('aria-hidden', 'true');
      document.body.appendChild(sink);
    }
    var sender = document.createElement('form');
    sender.action = 'https://docs.google.com/forms/d/e/' + RSVP.formId + '/formResponse';
    sender.method = 'POST';
    sender.target = 'rsvp-sink';
    sender.style.display = 'none';
    Object.keys(fields).forEach(function (key) {
      if (!fields[key] || !RSVP.entries[key]) return;
      var input = document.createElement('input');
      input.type = 'hidden';
      input.name = 'entry.' + RSVP.entries[key];
      input.value = fields[key];
      sender.appendChild(input);
    });
    document.body.appendChild(sender);
    sender.submit();
    setTimeout(function () { sender.remove(); }, 4000);
  }

  function showThanks(name, attend) {
    if (!thanks) return;
    var first = name.split(/\s+/)[0];
    if (attend === 'مش هقدر أجي') {
      thanksTitle.textContent = 'وصلنا ردك';
      thanksText.innerHTML = 'شكراً يا <b>' + escapeHtml(first) + '</b>. هنفتقدك، و إن شاء الله تبقى معانا في فرح تاني.';
    } else {
      thanksTitle.textContent = 'تم تأكيد حضورك';
      thanksText.innerHTML = 'شكراً يا <b>' + escapeHtml(first) + '</b>. مستنيينك يوم ١٢ مارس في قصر الماريوت.';
    }
    form.hidden = true;
    thanks.hidden = false;
    thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }

  if (againBtn) {
    againBtn.addEventListener('click', function () {
      thanks.hidden = true;
      form.hidden = false;
      setStatus('', false);
      var nameInput = form.querySelector('[name="name"]');
      if (nameInput) nameInput.focus();
    });
  }
})();
