/* Expert Tech landing page renderer — every editable value comes from data.json */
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
    star: '<path d="M12 3l2.6 5.7 6.2.7-4.6 4.2 1.3 6.1L12 16.8 6.5 19.7l1.3-6.1L3.2 9.4l6.2-.7z"/>',
    screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    project: '<path d="M3 7h18v13H3z"/><path d="M8 7V4h8v3M3 12h18"/>',
    plus: '<path d="M12 3v18M3 12h18"/>',
    monitor: '<path d="M4 5h16v12H4zM8 21h8"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2z"/>',
    arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
  };
  var WA = '<path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2s-.8 1-1 1.2c-.2.2-.4.3-.7.1-1.7-.8-2.8-1.5-3.9-3.3-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.8 3.3.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.2-.3-.3-.6-.5z"/><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .9.9-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/>';
  var FB = '<path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/>';
  var IG = '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>';
  var TT = '<path d="M15 4v9.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M15 4c.4 2.2 1.9 3.7 4 4"/>';
  var MAIL = '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>';

  function svg(paths, stroke) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" ' +
      (stroke === false ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"') +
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

  var current = null;
  function wa(msg) {
    var n = digits((current && current.contact && current.contact.whatsapp) || '');
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(msg || '');
  }
  function el(id) { return document.getElementById(id); }
  function set(id, html) { var n = el(id); if (n) n.innerHTML = html; }
  function txt(id, v) { var n = el(id); if (n) n.textContent = v == null ? '' : v; }
  function hide(id, yes) { var n = el(id); if (n) n.classList.toggle('is-hidden', !!yes); }

  function render(d) {
    if (!d) return;
    current = d;
    var c = d.contact || {}, hero = d.hero || {}, co = d.courses || {}, why = d.why || {},
        how = d.how || {}, f = d.form || {}, cs = d.contactSection || {}, band = d.band || {},
        foot = d.footer || {}, faq = d.faq || {}, brand = d.brand || {};

    /* brand + header */
    document.querySelectorAll('[data-logo]').forEach(function (img) {
      if (brand.logo) img.setAttribute('src', brand.logo);
      img.setAttribute('alt', brand.name || '');
    });
    txt('brandName', brand.name);
    txt('brandTag', brand.tagline);
    txt('brandNameM', brand.name);
    var headerWa = el('headerWa');
    if (headerWa) headerWa.setAttribute('href', wa(hero.waMessage));
    document.title = (brand.name || '') + ' — كورسات كمبيوتر وتحليل بيانات في الأقصر';
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', (brand.name || '') + ' — ' + (brand.tagline || ''));

    /* hero */
    txt('heroEyebrow', hero.eyebrow);
    txt('heroTitle1', hero.title1);
    txt('heroTitle2', hero.title2);
    txt('heroSub', hero.sub);
    set('heroCtas',
      '<a class="btn btn-primary" href="#register">' + esc(hero.ctaPrimary) + svg(I.arrow) + '</a>' +
      '<a class="btn btn-wa" href="' + esc(wa(hero.waMessage)) + '" target="_blank" rel="noopener">' + svg(WA, false) + esc(hero.ctaWhatsApp) + '</a>');
    set('heroTags', (hero.tags || []).map(function (t) { return '<span class="tag"><i></i> ' + esc(t) + '</span>'; }).join(''));
    var floatIcons = ['plus', 'check', 'pin', 'monitor'];
    set('heroFloats', (hero.floats || []).slice(0, 4).map(function (t, i) {
      return '<div class="float f' + (i + 1) + '">' + svg(I[floatIcons[i]] || I.check) + ' ' + esc(t) + '</div>';
    }).join(''));

    /* strip */
    var stripIcons = ['screen', 'project', 'pin', 'chat'];
    set('stripItems', (d.strip || []).map(function (t, i) {
      return '<span>' + svg(I[stripIcons[i]] || I.check) + ' ' + esc(t) + '</span>';
    }).join(''));

    /* courses */
    txt('coursesEyebrow', co.eyebrow);
    txt('coursesHeading', co.heading);
    txt('coursesIntro', co.intro);
    set('coursesGrid', (co.items || []).map(function (it) {
      var msg = fmt(co.waTemplate, { course: it.title });
      return '<article class="card course">' +
        '<span class="halo" aria-hidden="true"></span>' +
        '<div class="course-top">' +
          '<div class="c-ico">' + svg(I[it.icon] || I.computer) + '</div>' +
          '<div><h3>' + esc(it.title) + '</h3><div class="latin">' + esc(it.latin) + '</div></div>' +
        '</div>' +
        (it.price ? '<div class="price">' + esc(it.price) + '</div>' : '') +
        '<ul>' + (it.bullets || []).filter(function (b) { return String(b).trim(); })
          .map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
        '<a class="course-link" href="' + esc(wa(msg)) + '" target="_blank" rel="noopener">' +
          esc(co.cta) + svg(I.arrow) + '</a>' +
      '</article>';
    }).join(''));

    /* why */
    txt('whyEyebrow', why.eyebrow);
    txt('whyHeading', why.heading);
    txt('whyIntro', why.intro);
    set('whyGrid', (why.items || []).map(function (it) {
      return '<div class="card why-item">' +
        '<div class="w-ico">' + svg(I[it.icon] || I.check) + '</div>' +
        '<h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p></div>';
    }).join(''));

    /* how */
    txt('howEyebrow', how.eyebrow);
    txt('howHeading', how.heading);
    txt('howIntro', how.intro);
    set('stepsGrid', (how.items || []).map(function (it, i) {
      return '<div class="card step"><div class="num">' + (i + 1) + '</div><h3>' + esc(it.title) +
        '</h3><p>' + esc(it.text) + '</p></div>';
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
      (co.items || []).map(function (it) { return '<option>' + esc(it.title) + '</option>'; }).join('') +
      (f.unsure ? '<option>' + esc(f.unsure) + '</option>' : ''));
    var submit = el('formSubmit');
    if (submit) submit.innerHTML = svg(WA, false) + esc(f.submit);
    var noteBox = el('formNote');
    if (noteBox) {
      noteBox.innerHTML = f.note ? svg(I.info) + '<span>' + esc(f.note) + '</span>' : '';
      noteBox.classList.toggle('is-hidden', !f.note);
    }

    /* contact section */
    txt('contactEyebrow', cs.eyebrow);
    txt('contactHeading', cs.heading);
    txt('contactIntro', cs.intro);
    var items = [];
    items.push('<a class="contact-item" href="' + esc(wa(hero.waMessage)) + '" target="_blank" rel="noopener">' +
      '<span class="ci wa">' + svg(WA, false) + '</span><span><b>واتساب</b><small><bdi>' + esc(c.whatsappDisplay) + '</bdi></small></span></a>');
    items.push('<a class="contact-item" href="tel:' + esc(c.phone) + '">' +
      '<span class="ci">' + svg(I.phone) + '</span><span><b>اتصل بنا</b><small><bdi>' + esc(c.phoneDisplay) + '</bdi></small></span></a>');
    if (c.facebook) items.push('<a class="contact-item" href="' + esc(c.facebook) + '" target="_blank" rel="noopener">' +
      '<span class="ci fb">' + svg(FB, false) + '</span><span><b>فيسبوك</b><small><bdi>' + esc(String(c.facebook).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')) + '</bdi></small></span></a>');
    if (c.instagram) items.push('<a class="contact-item" href="' + esc(c.instagram) + '" target="_blank" rel="noopener">' +
      '<span class="ci">' + svg(IG) + '</span><span><b>إنستجرام</b><small><bdi>' + esc(String(c.instagram).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')) + '</bdi></small></span></a>');
    if (c.tiktok) items.push('<a class="contact-item" href="' + esc(c.tiktok) + '" target="_blank" rel="noopener">' +
      '<span class="ci">' + svg(TT) + '</span><span><b>تيك توك</b><small><bdi>' + esc(String(c.tiktok).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')) + '</bdi></small></span></a>');
    if (c.email) items.push('<a class="contact-item" href="mailto:' + esc(c.email) + '">' +
      '<span class="ci">' + svg(MAIL) + '</span><span><b>إيميل</b><small><bdi>' + esc(c.email) + '</bdi></small></span></a>');
    items.push('<a class="contact-item" href="' + esc(c.maps || '#') + '" target="_blank" rel="noopener">' +
      '<span class="ci">' + svg(I.pin) + '</span><span><b>المكان</b><small>' + esc(c.location) + '</small></span></a>');
    set('contactList', items.join(''));

    /* faq */
    var faqItems = (faq.items || []).filter(function (q) { return q && (q.q || q.a); });
    hide('faqSection', faqItems.length === 0);
    if (faqItems.length) {
      txt('faqEyebrow', faq.eyebrow);
      txt('faqHeading', faq.heading);
      set('faqList', faqItems.map(function (q) {
        return '<details class="card faq-item"><summary>' + esc(q.q) + '</summary><p>' + esc(q.a) + '</p></details>';
      }).join(''));
    }

    /* band */
    txt('bandHeading', band.heading);
    txt('bandText', band.text);
    set('bandCtas',
      '<a class="btn btn-wa" href="' + esc(wa(hero.waMessage)) + '" target="_blank" rel="noopener">' + svg(WA, false) + esc(band.cta) + '</a>' +
      '<a class="btn btn-ghost" href="#register">' + esc(band.cta2) + '</a>');

    /* footer */
    txt('footName', brand.name);
    txt('footAbout', foot.about);
    txt('footCopyright', '© ' + new Date().getFullYear() + ' ' + (foot.copyright || ''));
    txt('footTagline', brand.tagline);
    var links = ['<a href="#courses">الكورسات</a>', '<a href="#why">ليه إحنا</a>', '<a href="#how">إزاي تسجل</a>'];
    links.push('<a href="' + esc(wa(hero.waMessage)) + '" target="_blank" rel="noopener">واتساب</a>');
    if (c.facebook) links.push('<a href="' + esc(c.facebook) + '" target="_blank" rel="noopener">فيسبوك</a>');
    if (c.instagram) links.push('<a href="' + esc(c.instagram) + '" target="_blank" rel="noopener">إنستجرام</a>');
    if (c.tiktok) links.push('<a href="' + esc(c.tiktok) + '" target="_blank" rel="noopener">تيك توك</a>');
    set('footLinks', links.join(''));

    /* mobile bar */
    set('mobileBar',
      '<a class="btn btn-wa" href="' + esc(wa(hero.waMessage)) + '" target="_blank" rel="noopener">واتساب</a>' +
      '<a class="btn btn-primary" href="#register">' + esc(hero.ctaPrimary) + '</a>');

    /* mobile menu links */
    set('mnavLinks', '<a href="#courses">الكورسات</a><a href="#why">ليه إحنا</a><a href="#how">إزاي تسجل</a>' +
      '<a href="#register">' + esc(hero.ctaPrimary) + '</a><a href="#contact">تواصل معنا</a>' +
      '<a class="btn btn-wa" href="' + esc(wa(hero.waMessage)) + '" target="_blank" rel="noopener">واتساب</a>');

    reveal();
  }

  /* ---------- reveal on scroll ---------- */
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

  /* ---------- registration form -> WhatsApp ---------- */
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

  /* ---------- mobile menu ---------- */
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('#menuBtn, #mnavClose, #mnavLinks a') : null;
    if (!t) return;
    var panel = el('mnav');
    if (!panel) return;
    if (t.id === 'menuBtn') { panel.classList.add('on'); document.body.style.overflow = 'hidden'; }
    else { panel.classList.remove('on'); document.body.style.overflow = ''; }
  });

  /* ---------- live preview from the dashboard ---------- */
  window.addEventListener('message', function (e) {
    var m = e.data;
    if (m && m.type === 'et-data' && m.data) render(m.data);
  });

  /* ---------- boot ---------- */
  function boot() {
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

  window.ET = { render: render, get data() { return current; } };
})();
