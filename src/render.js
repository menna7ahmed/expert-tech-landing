/* Expert Tech — short landing page renderer. Every visible value comes from data.json */
(function () {
  'use strict';

  var I = {
    computer: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10M15 10v10"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    chat: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2z"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
  };
  var WA = '<path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2s-.8 1-1 1.2c-.2.2-.4.3-.7.1-1.7-.8-2.8-1.5-3.9-3.3-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.8 3.3.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.2-.3-.3-.6-.5z"/><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .9.9-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/>';
  var FB = '<path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/>';
  var IG = '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/>';

  function svg(paths, filled) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" ' +
      (filled ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"') +
      '>' + paths + '</svg>';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function digits(v) { return String(v || '').replace(/[^\d]/g, ''); }
  function fmt(tpl, vars) {
    return String(tpl || '').replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : ''; });
  }
  function bare(url) {
    return String(url || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }

  var current = null;
  function wa(msg) {
    var n = digits((current && current.contact && current.contact.whatsapp) || '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(msg || '');
  }
  function el(id) { return document.getElementById(id); }
  function set(id, html) { var n = el(id); if (n) n.innerHTML = html; }
  function txt(id, v) { var n = el(id); if (n) n.textContent = v == null ? '' : v; }
  function hide(id, yes) { var n = el(id); if (n) n.classList.toggle('is-hidden', !!yes); }

  function qRow(kind, href, label, sub, icon, extra) {
    return '<a class="q-item ' + kind + '" href="' + esc(href) + '"' + (extra || '') + '>' +
      '<span class="qi">' + icon + '</span>' +
      '<span class="qt"><b>' + esc(label) + '</b>' + (sub ? '<small><bdi>' + esc(sub) + '</bdi></small>' : '') + '</span>' +
      '<span class="qa">' + svg(I.left) + '</span>' +
    '</a>';
  }

  function render(d) {
    if (!d) return;
    current = d;
    var brand = d.brand || {}, c = d.contact || {}, hero = d.hero || {},
        act = d.actions || {}, co = d.courses || {}, f = d.form || {},
        fol = d.follow || {}, foot = d.footer || {};

    document.querySelectorAll('[data-logo]').forEach(function (img) {
      if (brand.logo) img.setAttribute('src', brand.logo);
      img.setAttribute('alt', brand.name || '');
    });
    txt('brandName', brand.name);
    txt('brandTag', brand.tagline);
    document.title = (brand.name || 'Expert Tech') + ' — كورسات كمبيوتر وتحليل بيانات في الأقصر';
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', (brand.name || '') + ' — ' + (brand.tagline || ''));

    /* hero */
    txt('heroName', brand.name);
    txt('heroTagline', brand.tagline);
    txt('heroLine', hero.line);
    var avail = el('heroAvail');
    if (avail) avail.innerHTML = '<span class="dot"></span><span>' + esc(hero.availability) + '</span>';
    hide('heroAvail', !hero.availability);

    /* action buttons: whatsapp, call, facebook */
    var rows = [];
    rows.push(qRow('wa', wa(hero.waMessage), act.whatsapp || 'واتساب', c.whatsappDisplay, svg(WA, true),
      ' target="_blank" rel="noopener"'));
    if (c.phone) rows.push(qRow('tel', 'tel:' + digits(c.phone), act.call || 'اتصل بينا', c.phoneDisplay, svg(I.phone)));
    if (c.facebook) rows.push(qRow('fb', c.facebook, act.facebook || 'فيسبوك', bare(c.facebook), svg(FB, true),
      ' target="_blank" rel="noopener"'));
    set('actionList', rows.join(''));

    /* courses accordion */
    txt('coursesLabel', co.label || 'الكورسات');
    var items = co.items || [];
    txt('coursesCount', items.length ? items.length + ' كورسات' : '');
    txt('coursesNote', co.note);
    hide('coursesNote', !co.note);
    set('coursesGrid', items.map(function (it) {
      return '<article class="card course">' +
        '<span class="halo" aria-hidden="true"></span>' +
        '<div class="c-ico">' + svg(I[it.icon] || I.computer) + '</div>' +
        '<h3>' + esc(it.title) + '</h3>' +
        (it.latin ? '<div class="latin">' + esc(it.latin) + '</div>' : '') +
      '</article>';
    }).join(''));

    /* form */
    txt('formHeading', f.heading);
    txt('formIntro', f.intro);
    txt('labelName', f.nameLabel);
    txt('labelPhone', f.phoneLabel);
    txt('labelCourse', f.courseLabel);
    txt('labelNote', f.noteLabel);
    txt('noteOptional', f.noteOptional);
    var nameIn = el('fName'), phoneIn = el('fPhone'), noteIn = el('fNote');
    if (nameIn) nameIn.setAttribute('placeholder', f.placeholderName || '');
    if (phoneIn) phoneIn.setAttribute('placeholder', f.placeholderPhone || '');
    if (noteIn) noteIn.setAttribute('placeholder', f.placeholderNote || '');
    set('fCourse', '<option value="">' + esc(f.selectPlaceholder) + '</option>' +
      items.map(function (it) { return '<option>' + esc(it.title) + '</option>'; }).join('') +
      (f.unsure ? '<option>' + esc(f.unsure) + '</option>' : ''));
    var submit = el('formSubmit');
    if (submit) submit.innerHTML = svg(WA, true) + esc(f.submit);
    var noteBox = el('formNote');
    if (noteBox) {
      noteBox.innerHTML = f.note ? svg(I.info) + '<span>' + esc(f.note) + '</span>' : '';
      noteBox.classList.toggle('is-hidden', !f.note);
    }

    /* follow row */
    var social = [];
    if (c.facebook) social.push('<a class="social-link fb" href="' + esc(c.facebook) + '" target="_blank" rel="noopener" aria-label="فيسبوك">' + svg(FB, true) + '</a>');
    if (c.instagram) social.push('<a class="social-link" href="' + esc(c.instagram) + '" target="_blank" rel="noopener" aria-label="إنستجرام">' + svg(IG) + '</a>');
    if (c.email) social.push('<a class="social-link" href="mailto:' + esc(c.email) + '" aria-label="إيميل">' + svg(I.mail) + '</a>');
    set('socialLinks', social.join(''));
    txt('followTitle', fol.title);
    hide('followBox', !social.length && !fol.title);

    /* footer */
    txt('footName', brand.name);
    txt('footAbout', foot.about);
    txt('footCopyright', '© ' + new Date().getFullYear() + ' ' + (foot.copyright || ''));
    txt('footTagline', brand.tagline);

    /* mobile bar */
    set('mobileBar',
      '<a class="btn btn-wa" href="' + esc(wa(hero.waMessage)) + '" target="_blank" rel="noopener">' + esc(act.whatsapp || 'واتساب') + '</a>' +
      '<a class="btn btn-primary" href="#register">' + esc(hero.cta || 'احجز مكانك') + '</a>');

    syncAccordion();
    reveal();
  }

  /* ---------- courses accordion ---------- */
  function accNodes() { return { box: el('accCourses'), btn: el('accBtn'), panel: el('accPanel') }; }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function setAccordion(open) {
    var n = accNodes();
    if (!n.box || !n.btn) return;
    n.box.classList.toggle('open', !!open);
    n.btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var panel = n.panel, inner = panel && panel.firstElementChild;
    if (!panel || !inner) return;
    if (reducedMotion()) { panel.style.transition = 'none'; }
    if (open) {
      panel.style.height = inner.scrollHeight + 'px';
    } else {
      if (!panel.style.height) void panel.offsetHeight;
      panel.style.height = '0px';
    }
  }

  function syncAccordion() {
    var n = accNodes();
    if (!n.box) return;
    setAccordion(n.box.classList.contains('open'));
  }

  function remeasure() {
    var n = accNodes();
    if (!n.box || !n.box.classList.contains('open') || !n.panel) return;
    var inner = n.panel.firstElementChild;
    if (inner) n.panel.style.height = inner.scrollHeight + 'px';
  }

  function initAccordion() {
    var n = accNodes();
    if (!n.btn) return;
    n.btn.addEventListener('click', function () {
      setAccordion(!n.box.classList.contains('open'));
    });
    window.addEventListener('resize', remeasure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
    if (location.hash === '#courses') setAccordion(true);
    window.addEventListener('hashchange', function () {
      if (location.hash === '#courses') setAccordion(true);
    });
  }

  function reveal() {
    var items = document.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (n, i) {
      if (n.classList.contains('in')) return;
      n.style.transitionDelay = (Math.min(i, 6) * 60) + 'ms';
      io.observe(n);
    });
  }

  document.addEventListener('submit', function (ev) {
    var form = ev.target;
    if (!form || form.id !== 'regForm') return;
    ev.preventDefault();
    var f = (current && current.form) || {};
    var err = el('formErr');
    function fail(msg) {
      if (!err) return;
      err.textContent = msg; err.classList.add('on');
    }
    if (err) { err.textContent = ''; err.classList.remove('on'); }
    var name = (form.name.value || '').trim();
    var phone = (form.phone.value || '').trim();
    var course = form.course.value;
    var note = (form.note.value || '').trim();
    if (name.length < 2) { fail('اكتب اسمك الأول.'); form.name.focus(); return; }
    if (digits(phone).length < 10) { fail('رقم الموبايل مش مكتمل — اكتبه بالشكل ده: 01xxxxxxxxx'); form.phone.focus(); return; }
    if (!course) { fail('اختار الكورس اللي مهتم بيه.'); form.course.focus(); return; }
    var lines = [f.waIntro || 'مرحبًا،', fmt(f.waName, { name: name }), fmt(f.waPhone, { phone: phone }), fmt(f.waCourse, { course: course })];
    if (note && f.waNote) lines.push(fmt(f.waNote, { note: note }));
    if (f.waFrom) lines.push(f.waFrom);
    var url = wa(lines.join('\n'));
    var w = window.open(url, '_blank');
    if (!w) window.location.href = url;
  });

  window.addEventListener('message', function (e) {
    var m = e.data;
    if (m && m.type === 'et-data' && m.data) render(m.data);
  });

  function boot() {
    initAccordion();
    var isPreview = /(\?|&)preview=1/.test(location.search);
    render(window.ET_DATA_FALLBACK || {});
    if (isPreview) {
      try {
        var draft = JSON.parse(localStorage.getItem('et-draft') || 'null');
        if (draft) render(draft);
      } catch (e) {}
      return;
    }
    if (window.fetch) {
      fetch('data.json', { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d) render(d); })
        .catch(function () {});
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.ET = { render: render, setAccordion: setAccordion, get data() { return current; } };
})();
