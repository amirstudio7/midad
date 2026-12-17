/* MIDAD — site behaviour: language, navigation, collection filters, ticketing. */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const root = document.documentElement;

  const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const lang = () => root.getAttribute('lang') || 'ar';
  const isAr = () => lang() === 'ar';
  const T = obj => (obj && typeof obj === 'object' ? (obj[lang()] || obj.ar || obj.en || '') : (obj || ''));
  const digits = s => (isAr() ? String(s).replace(/[0-9]/g, d => AR_DIGITS[+d]) : String(s));
  const fmtNum = v => (isAr()
    ? String(v).replace(/,/g, '').replace(/[0-9]/g, d => AR_DIGITS[+d])
    : String(v));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const DAYS_SHORT_AR = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  const DAYS_SHORT_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MONTHS_SHORT_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const MONTHS_SHORT_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const mediumName = w => T(MEDIUMS[w.medium]);
  const artistOf = w => ARTIST_BY_ID[w.artist];

  function priceLabel(n) {
    if (n === 0) return isAr() ? 'مجانًا' : 'Free';
    return digits(n) + ' ' + (isAr() ? 'ر.س' : 'SAR');
  }

  /* ------------------------------------------------------------- language */
  const PAGE_TITLES = {
    index: ['متحف مداد للفن العربي المعاصر — مِداد', 'MIDAD — Museum of Contemporary Arab Art'],
    collection: ['المجموعة — مِداد', 'The Collection — MIDAD'],
    exhibitions: ['المعارض — مِداد', 'Exhibitions — MIDAD'],
    visit: ['الزيارة — مِداد', 'Visit — MIDAD'],
    membership: ['العضوية — مِداد', 'Membership — MIDAD'],
    journal: ['اليوميات — مِداد', 'Journal — MIDAD'],
    about: ['عن المتحف — مِداد', 'About — MIDAD'],
    contact: ['اتصل بنا — مِداد', 'Contact — MIDAD'],
    '404': ['صفحة غير موجودة — مِداد', 'Page not found — MIDAD']
  };

  function setLang(next, opts) {
    root.setAttribute('lang', next);
    root.setAttribute('dir', next === 'ar' ? 'rtl' : 'ltr');
    try { localStorage.setItem('midad-lang', next); } catch (e) {}
    $$('[data-lang-btn]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.langBtn === next)));
    const pageTitle = PAGE_TITLES[root.dataset.page];
    if (pageTitle) document.title = pageTitle[next === 'ar' ? 0 : 1];
    if (!opts || opts.updateUrl !== false) {
      const url = new URL(location.href);
      if (next === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
      history.replaceState({}, '', url);
    }
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: next } }));
  }

  function initLang() {
    let stored = null;
    try { stored = localStorage.getItem('midad-lang'); } catch (e) {}
    const q = new URLSearchParams(location.search).get('lang');
    const next = q === 'en' || q === 'ar' ? q : (stored || 'ar');
    setLang(next, { updateUrl: false });
    $$('[data-lang-btn]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.langBtn)));
  }

  /* ------------------------------------------------------------- chrome */
  function initDrawer() {
    const drawer = $('.drawer');
    const open = $('[data-menu-open]');
    const close = $('[data-menu-close]');
    if (!drawer || !open) return;
    const setOpen = v => {
      drawer.dataset.open = String(v);
      drawer.setAttribute('aria-hidden', String(!v));
      open.setAttribute('aria-expanded', String(v));
      document.body.dataset.locked = String(v);
      if (v) { const f = drawer.querySelector('a, button'); if (f) f.focus(); } else open.focus();
    };
    open.addEventListener('click', () => setOpen(true));
    if (close) close.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.dataset.open === 'true') setOpen(false); });
    $$('.drawer a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  }

  function initReveal() {
    const els = $$('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach(e => io.observe(e));
    // anything already on screen at load is shown at once, so a slow or
    // throttled observer can never leave content invisible
    requestAnimationFrame(() => {
      els.forEach(e => {
        const r = e.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.05) e.classList.add('is-in');
      });
    });
  }

  function initNums() {
    $$('[data-num]').forEach(el => { el.textContent = fmtNum(el.dataset.num); });
  }

  function initToday() {
    const now = new Date();
    $$('[data-today]').forEach(el => {
      const fmt = isAr()
        ? `${DAYS_AR[now.getDay()]} ${digits(now.getDate())} ${MONTHS_AR[now.getMonth()]}`
        : `${DAYS_EN[now.getDay()]}, ${now.getDate()} ${MONTHS_EN[now.getMonth()]}`;
      el.textContent = fmt;
    });
    const h = HOURS[now.getDay()];
    $$('[data-open-status]').forEach(el => {
      el.textContent = h.open
        ? (isAr() ? `مفتوح اليوم حتى ${digits(h.close)}` : `Open today until ${h.close}`)
        : (isAr() ? 'مغلق اليوم' : 'Closed today');
    });
  }

  function renderHours(scope) {
    const table = scope || $('[data-hours]');
    if (!table) return;
    const today = new Date().getDay();
    table.innerHTML = HOURS.map(h => {
      const isToday = h.day === DAYS_EN[today].toLowerCase().slice(0, 3) || DAYS_EN[today].toLowerCase().startsWith(h.day);
      return `<tr data-today="${isToday}">
        <th scope="row">${esc(T(h))}</th>
        <td>${h.open ? digits(h.open) + ' — ' + digits(h.close) : `<span class="closed">${isAr() ? 'مغلق' : 'Closed'}</span>`}</td>
      </tr>`;
    }).join('');
  }

  /* ------------------------------------------------------------- artwork markup */
  function artHTML(work, ratio, cls) {
    const r = ratio || '4x5';
    return `<div class="art art--${r} ${cls || ''}">${window.MidadArt.art(work, { ratio: r })}</div>`;
  }

  function workCard(w, opts) {
    opts = opts || {};
    const a = artistOf(w);
    return `<a class="work${opts.wide ? ' work--wide' : ''}" href="work.html?id=${w.id}" data-work="${w.id}">
      ${w.onView ? `<span class="work__tag"><i></i>${isAr() ? 'معروض الآن' : 'On view'}</span>` : ''}
      ${artHTML(w, opts.ratio)}
      <div class="work__cap">
        <span class="work__title">${esc(T(w))}</span>
        <span class="work__sub">${esc(T(a))} · ${digits(w.year)} · ${esc(mediumName(w))}</span>
      </div>
    </a>`;
  }

  /* ------------------------------------------------------------- collection */
  const state = { medium: 'all', decade: 'all', artist: 'all', onview: false, view: 'grid' };

  function decades() {
    const set = new Set(WORKS.map(w => Math.floor(w.year / 10) * 10));
    return Array.from(set).sort((a, b) => a - b);
  }

  function filtered() {
    return WORKS.filter(w =>
      (state.medium === 'all' || w.medium === state.medium) &&
      (state.decade === 'all' || Math.floor(w.year / 10) * 10 === +state.decade) &&
      (state.artist === 'all' || w.artist === state.artist) &&
      (!state.onview || w.onView)
    ).sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
  }

  function renderCollection() {
    const grid = $('[data-collection]');
    if (!grid) return;
    const list = filtered();
    const count = $('[data-count]');
    if (count) count.innerHTML = isAr()
      ? `<b>${digits(list.length)}</b> من ${digits(WORKS.length)} عملًا`
      : `<b>${list.length}</b> of ${WORKS.length} works`;

    if (!list.length) {
      grid.innerHTML = `<div class="collection__empty">
        <p class="label">${isAr() ? 'لا نتائج' : 'No results'}</p>
        <h3>${isAr() ? 'لم نجد عملًا بهذه الخصائص' : 'Nothing matches those filters'}</h3>
        <p class="small muted">${isAr() ? 'جرّب توسيع المدى أو إزالة أحد الفلاتر.' : 'Try widening the range or removing a filter.'}</p>
        <button class="btn btn--ghost btn--sm" data-reset>${isAr() ? 'إزالة الفلاتر' : 'Clear filters'}</button>
      </div>`;
      return;
    }

    if (state.view === 'index') {
      grid.className = 'indexlist';
      grid.innerHTML = `<div class="indexhead"><span></span><span>${isAr() ? 'العمل' : 'Work'}</span><span>${isAr() ? 'الفنان' : 'Artist'}</span><span>${isAr() ? 'السنة' : 'Year'}</span><span>${isAr() ? 'الوسيط' : 'Medium'}</span><span>${isAr() ? 'القاعة' : 'Room'}</span></div>` +
        list.map((w, i) => `<a class="indexrow" href="work.html?id=${w.id}">
          <span class="indexrow__no">${digits(String(i + 1).padStart(3, '0'))}</span>
          <span class="indexrow__title">${esc(T(w))}</span>
          <span class="indexrow__artist">${esc(T(artistOf(w)))}</span>
          <span class="indexrow__year">${digits(w.year)}</span>
          <span class="indexrow__medium">${esc(mediumName(w))}</span>
          <span class="indexrow__room">${w.onView ? (isAr() ? 'قاعة ' + digits(w.room) : 'Room ' + w.room) : '—'}</span>
        </a>`).join('');
      return;
    }

    grid.className = 'collection';
    grid.innerHTML = list.map((w, i) => workCard(w, { wide: i % 7 === 0 })).join('');
  }

  function syncUrl() {
    const url = new URL(location.href);
    const set = (k, v) => { if (v && v !== 'all' && v !== false && v !== 'grid') url.searchParams.set(k, v); else url.searchParams.delete(k); };
    set('medium', state.medium); set('decade', state.decade); set('artist', state.artist);
    set('onview', state.onview ? '1' : ''); set('view', state.view);
    history.replaceState({}, '', url);
  }

  function initCollection() {
    const grid = $('[data-collection]');
    if (!grid) return;

    const q = new URLSearchParams(location.search);
    if (q.get('medium')) state.medium = q.get('medium');
    if (q.get('decade')) state.decade = q.get('decade');
    if (q.get('artist')) state.artist = q.get('artist');
    state.onview = q.get('onview') === '1';
    if (q.get('view') === 'index') state.view = 'index';

    const mediums = $('[data-chips="medium"]');
    if (mediums) {
      mediums.innerHTML = [{ id: 'all', ar: 'الكل', en: 'All' }].concat(Object.keys(MEDIUMS).map(k => ({ id: k, ...MEDIUMS[k] })))
        .map(m => `<button class="chip" type="button" data-medium="${m.id}" aria-pressed="${state.medium === m.id}">${esc(T(m))}</button>`).join('');
    }
    const decs = $('[data-chips="decade"]');
    if (decs) {
      decs.innerHTML = [{ id: 'all', ar: 'الكل', en: 'All' }].concat(decades().map(d => ({ id: d, ar: digits(d) + 's', en: d + 's' })))
        .map(d => `<button class="chip" type="button" data-decade="${d.id}" aria-pressed="${String(state.decade) === String(d.id)}">${esc(T(d))}</button>`).join('');
    }
    const sel = $('[data-artist-select]');
    if (sel) {
      sel.innerHTML = `<option value="all">${isAr() ? 'كل الفنانين' : 'All artists'}</option>` +
        ARTISTS.map(a => `<option value="${a.id}" ${state.artist === a.id ? 'selected' : ''}>${esc(T(a))}</option>`).join('');
    }
    const ov = $('[data-onview]');
    if (ov) ov.checked = state.onview;
    $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));

    renderCollection();

    document.addEventListener('click', e => {
      const m = e.target.closest('[data-medium]');
      const d = e.target.closest('[data-decade]');
      const r = e.target.closest('[data-reset]');
      const v = e.target.closest('[data-view]');
      if (m) {
        state.medium = m.dataset.medium;
        $$('[data-medium]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.medium === state.medium)));
        renderCollection(); syncUrl();
      }
      if (d) {
        state.decade = d.dataset.decade;
        $$('[data-decade]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.decade === state.decade)));
        renderCollection(); syncUrl();
      }
      if (r) {
        state.medium = 'all'; state.decade = 'all'; state.artist = 'all'; state.onview = false;
        $$('[data-medium],[data-decade]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.medium === 'all' || b.dataset.decade === 'all')));
        const s = $('[data-artist-select]'); if (s) s.value = 'all';
        const o = $('[data-onview]'); if (o) o.checked = false;
        renderCollection(); syncUrl();
      }
      if (v) {
        state.view = v.dataset.view;
        $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
        renderCollection(); syncUrl();
      }
    });

    if (sel) sel.addEventListener('change', () => { state.artist = sel.value; renderCollection(); syncUrl(); });
    if (ov) ov.addEventListener('change', () => { state.onview = ov.checked; renderCollection(); syncUrl(); });
    document.addEventListener('langchange', () => {
      const s = $('[data-artist-select]');
      if (s) { s.value = state.artist; }
      const mediums2 = $('[data-chips="medium"]');
      if (mediums2) mediums2.innerHTML = [{ id: 'all', ar: 'الكل', en: 'All' }].concat(Object.keys(MEDIUMS).map(k => ({ id: k, ...MEDIUMS[k] })))
        .map(m => `<button class="chip" type="button" data-medium="${m.id}" aria-pressed="${state.medium === m.id}">${esc(T(m))}</button>`).join('');
      const decs2 = $('[data-chips="decade"]');
      if (decs2) decs2.innerHTML = [{ id: 'all', ar: 'الكل', en: 'All' }].concat(decades().map(d => ({ id: d, ar: digits(d) + 's', en: d + 's' })))
        .map(d => `<button class="chip" type="button" data-decade="${d.id}" aria-pressed="${String(state.decade) === String(d.id)}">${esc(T(d))}</button>`).join('');
      if (sel) { sel.innerHTML = `<option value="all">${isAr() ? 'كل الفنانين' : 'All artists'}</option>` + ARTISTS.map(a => `<option value="${a.id}" ${state.artist === a.id ? 'selected' : ''}>${esc(T(a))}</option>`).join(''); }
      renderCollection();
    });
  }

  /* ------------------------------------------------------------- work page */
  function initWork() {
    const host = $('[data-work-detail]');
    if (!host) return;
    const id = new URLSearchParams(location.search).get('id');
    const w = WORKS.find(x => x.id === id) || WORKS[0];
    const a = artistOf(w);

    const related = WORKS.filter(x => x.id !== w.id && (x.artist === w.artist || x.medium === w.medium)).slice(0, 4);
    const room = ROOMS.find(r => r.n === w.room);

    host.innerHTML = `
      <div class="workpage__figure">
        <div class="art art--4x5 workpage__art">${window.MidadArt.art(w, { ratio: '4x5' })}</div>
        <div class="workpage__cap">
          <span>${esc(T(w))}, ${digits(w.year)}</span>
          <span>${esc(T(w.dims))}</span>
        </div>
      </div>
      <div>
        <nav class="crumbs" aria-label="${isAr() ? 'مسار' : 'Breadcrumb'}">
          <a href="index.html">${isAr() ? 'الرئيسية' : 'Home'}</a><span>/</span>
          <a href="collection.html">${isAr() ? 'المجموعة' : 'Collection'}</a><span>/</span>
          <span>${esc(T(w))}</span>
        </nav>
        <h1 class="workpage__title disp">${esc(T(w))}</h1>
        <p class="workpage__titleEn">${esc(isAr() ? w.en : w.ar)}</p>
        <p class="small"><a class="ulink" href="collection.html?artist=${a.id}">${esc(T(a))}</a>, ${digits(w.year)}</p>

        <div class="mt-m">
          ${w.onView
            ? `<span class="onview"><i></i>${isAr() ? 'معروض الآن — ' + esc(T(room)) : 'On view — ' + esc(T(room))}</span>`
            : `<span class="onview onview--off"><i></i>${isAr() ? 'غير معروض حاليًا — في المخزن' : 'Not on view — in storage'}</span>`}
        </div>

        <dl class="tombstone">
          <dt>${isAr() ? 'الفنان' : 'Artist'}</dt><dd>${esc(T(a))} (${digits(a.birth)})</dd>
          <dt>${isAr() ? 'العنوان' : 'Title'}</dt><dd>${esc(T(w))}</dd>
          <dt>${isAr() ? 'التاريخ' : 'Date'}</dt><dd>${digits(w.year)}</dd>
          <dt>${isAr() ? 'الوسيط' : 'Medium'}</dt><dd>${esc(mediumName(w))}</dd>
          <dt>${isAr() ? 'الأبعاد' : 'Dimensions'}</dt><dd>${esc(T(w.dims))}</dd>
          <dt>${isAr() ? 'رقم الاقتناء' : 'Accession'}</dt><dd class="num">${w.acc}</dd>
          <dt>${isAr() ? 'المصدر' : 'Credit'}</dt><dd>${esc(T(w.credit))}</dd>
        </dl>

        <div class="prose">
          <p>${esc(T(w.note))}</p>
          <h3>${isAr() ? 'عن الفنان' : 'About the artist'}</h3>
          <p>${esc(T(a.bio))} ${isAr() ? `وُلد في ${esc(T(a.place))}، ${digits(a.birth)}.` : `Born in ${esc(T(a.place))}, ${a.birth}.`}</p>
        </div>

        <div class="mt-l stack-s">
          <a class="link-arrow" href="visit.html">${isAr() ? 'احجز تذكرة لزيارة هذا العمل' : 'Book a ticket to see it'}<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 8h11M9 4l4 4-4 4"/></svg></a>
        </div>
      </div>`;

    const rel = $('[data-related]');
    if (rel) {
      rel.innerHTML = related.map(x => workCard(x)).join('');
    }
    document.title = `${T(w)} — ${isAr() ? 'متحف مداد' : 'MIDAD'}`;
  }

  /* ------------------------------------------------------------- exhibitions */
  function initExhibitions() {
    const host = $('[data-exhibitions]');
    if (!host) return;
    const groups = [
      { key: 'current', ar: 'المعروض الآن', en: 'Now on view' },
      { key: 'upcoming', ar: 'قادم', en: 'Upcoming' },
      { key: 'past', ar: 'أرشيف المعارض', en: 'Past' }
    ];
    host.innerHTML = groups.map(g => {
      const list = EXHIBITIONS.filter(e => e.status === g.key);
      if (!list.length) return '';
      return `<section class="section section--tight" id="${g.key}">
        <div class="row-between" style="margin-bottom:28px">
          <h2 class="label label--ink">${esc(T(g))}</h2>
          <span class="xs muted num">${digits(String(list.length).padStart(2, '0'))}</span>
        </div>
        ${list.map(e => `<article class="exhrow reveal">
          <div class="exhrow__status"><b>${esc(g.key === 'current' ? (isAr() ? 'مفتوح' : 'Open') : g.key === 'upcoming' ? (isAr() ? 'يفتتح قريبًا' : 'Opening soon') : (isAr() ? 'انتهى' : 'Closed'))}</b><span>${esc(T(e.dates))}</span></div>
          <div>
            <h3 class="exhrow__title">${esc(T(e))}</h3>
            <p class="xs muted">${esc(isAr() ? e.en : e.ar)}</p>
          </div>
          <div>
            <p class="exhrow__note">${esc(T(e.note))}</p>
            <div class="exhrow__rooms">${e.rooms.map(r => `<span class="roomchip">${isAr() ? 'قاعة ' + digits(r) : 'Room ' + r}</span>`).join('')}</div>
          </div>
          <div class="exhrow__cta">
            ${g.key === 'current' ? `<a class="btn btn--sm" href="visit.html">${isAr() ? 'تذكرة' : 'Tickets'}</a>` : g.key === 'upcoming' ? `<a class="btn btn--ghost btn--sm" href="visit.html">${isAr() ? 'تذكير' : 'Remind me'}</a>` : `<span class="xs muted">${esc(T(e.curator))}</span>`}
          </div>
        </article>`).join('')}
      </section>`;
    }).join('');
    initReveal();
  }

  /* ------------------------------------------------------------- journal */
  function initJournal() {
    const host = $('[data-journal]');
    if (!host) return;
    host.innerHTML = ARTICLES.map((a, i) => `<a class="jrow reveal" href="article.html?id=${a.id}">
      <span class="jrow__no">${digits(String(i + 1).padStart(2, '0'))}</span>
      <span class="jrow__title">${esc(T(a.title))}</span>
      <span class="jrow__excerpt">${esc(T(a.excerpt))}</span>
      <span class="jrow__meta"><span>${esc(T(a.category))}</span><span>${esc(T(a.read))}</span></span>
    </a>`).join('');
    initReveal();
  }

  function initArticle() {
    const host = $('[data-article]');
    if (!host) return;
    const id = new URLSearchParams(location.search).get('id');
    const a = ARTICLES.find(x => x.id === id) || ARTICLES[0];
    const body = a.body[lang()] || a.body.ar;
    host.innerHTML = `
      <header class="article__head">
        <nav class="crumbs" aria-label="${isAr() ? 'مسار' : 'Breadcrumb'}">
          <a href="index.html">${isAr() ? 'الرئيسية' : 'Home'}</a><span>/</span>
          <a href="journal.html">${isAr() ? 'اليوميات' : 'Journal'}</a>
        </nav>
        <p class="label" style="margin-bottom:14px">${esc(T(a.category))}</p>
        <h1 class="article__title disp">${esc(T(a.title))}</h1>
        <p class="lede">${esc(T(a.excerpt))}</p>
        <div class="article__meta">
          <span>${esc(T(a.author))}</span><span>${esc(T(a.date))}</span><span>${esc(T(a.read))}</span>
        </div>
      </header>
      <div class="article__body">
        ${body.map(b => b.t === 'h2' ? `<h2>${esc(b.v)}</h2>` : b.t === 'q' ? `<blockquote>${esc(b.v)}</blockquote>` : `<p>${esc(b.v)}</p>`).join('')}
      </div>
      <div class="divider-label">${isAr() ? 'مقالات أخرى' : 'More from the journal'}</div>
      <div class="stack-s">
        ${ARTICLES.filter(x => x.id !== a.id).slice(0, 3).map(x => `<a class="jrow" href="article.html?id=${x.id}"><span class="jrow__no">—</span><span class="jrow__title">${esc(T(x.title))}</span><span class="jrow__excerpt">${esc(T(x.excerpt))}</span><span class="jrow__meta">${esc(T(x.category))}</span></a>`).join('')}
      </div>`;
    document.title = `${T(a.title)} — ${isAr() ? 'ميداد' : 'MIDAD'}`;
  }

  /* ------------------------------------------------------------- tickets */
  function initTickets() {
    const host = $('[data-ticket]');
    if (!host) return;

    const today = new Date();
    const days = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      days.push(d);
    }
    const st = { date: null, slot: null, qty: { adult: 2, student: 0, family: 0, child: 0, member: 0 }, step: 1, ref: null };

    const firstOpen = days.find(d => d.getDay() !== 1);
    st.date = firstOpen;
    st.slot = SLOTS[4].time;

    const total = () => TICKETS.reduce((s, t) => s + t.price * (st.qty[t.id] || 0), 0);
    const count = () => TICKETS.reduce((s, t) => s + (st.qty[t.id] || 0), 0);
    const capacity = (d, slot) => {
      const seed = d.getDate() * 31 + d.getMonth() * 7 + parseInt(slot.time, 10);
      return Math.max(0, slot.cap - (seed * 13) % (slot.cap + 1));
    };
    const fmtDate = d => isAr()
      ? `${DAYS_AR[d.getDay()]} ${digits(d.getDate())} ${MONTHS_AR[d.getMonth()]}`
      : `${DAYS_EN[d.getDay()]}, ${d.getDate()} ${MONTHS_EN[d.getMonth()]}`;

    function render() {
      const isMon = st.date.getDay() === 1;
      host.innerHTML = `
        <div class="ticket__head">
          <div>
            <h2 class="ticket__title">${isAr() ? 'تذاكر الدخول' : 'Admission'}</h2>
            <div class="ticket__steps">
              ${[1, 2, 3].map(n => {
                const label = isAr() ? ['التاريخ والوقت', 'التذاكر', 'المراجعة'][n - 1] : ['Date & time', 'Tickets', 'Review'][n - 1];
                return `<span data-active="${st.step === n}"><i>${digits(n)}</i>${label}</span>`;
              }).join('')}
            </div>
          </div>
          <span class="demo"><i></i>${isAr() ? 'تجريبي — لا يُحصَّل مبلغ' : 'Demo — no payment taken'}</span>
        </div>

        <div class="ticket__body">
          <div class="ticket__panel" ${st.step === 1 ? '' : 'hidden'}>
            <p class="ticket__legend"><span>${isAr() ? 'اختر يوم الزيارة' : 'Choose a day'}</span><span>${isAr() ? 'الاثنين مغلق' : 'Closed Mondays'}</span></p>
            <div class="datestrip">
              ${days.map((d, i) => `<button class="datebtn" type="button" data-day="${i}" aria-pressed="${st.date.getDate() === d.getDate()}" ${d.getDay() === 1 ? 'disabled' : ''}>
                <span>${esc(isAr() ? DAYS_SHORT_AR[d.getDay()] : DAYS_SHORT_EN[d.getDay()])}</span>
                <b>${digits(d.getDate())}</b>
                <span>${esc((isAr() ? MONTHS_SHORT_AR : MONTHS_SHORT_EN)[d.getMonth()])}</span>
              </button>`).join('')}
            </div>
            <p class="ticket__legend mt-l"><span>${isAr() ? 'اختر وقت الدخول' : 'Choose a time slot'}</span><span>${isAr() ? 'الدخول كل ٩٠ دقيقة' : 'Entry every 90 min'}</span></p>
            <div class="slots">
              ${SLOTS.map(s => {
                const left = capacity(st.date, s);
                return `<button class="slotbtn" type="button" data-slot="${s.time}" aria-pressed="${st.slot === s.time}" ${left === 0 ? 'disabled' : ''}>
                  <span class="num">${digits(s.time)}</span>
                  <small>${left === 0 ? (isAr() ? 'مكتمل' : 'Full') : (isAr() ? `متبقي ${digits(left)}` : `${left} left`)}</small>
                </button>`;
              }).join('')}
            </div>
            ${isMon ? `<p class="note mt-m"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6.5"/><path d="M8 4.5v4M8 11h.01"/></svg><span>${isAr() ? 'المتحف مغلق يوم الاثنين. اختر يومًا آخر.' : 'The museum is closed on Mondays. Please pick another day.'}</span></p>` : ''}
          </div>

          <div class="ticket__panel" ${st.step === 2 ? '' : 'hidden'}>
            <p class="ticket__legend"><span>${isAr() ? 'عدد التذاكر' : 'Number of tickets'}</span><span>${isAr() ? 'الأسعار بالريال' : 'Prices in SAR'}</span></p>
            <div class="ttypes">
              ${TICKETS.map(t => `<div class="ttype">
                <div><span class="ttype__name">${esc(T(t))}</span><span class="ttype__note">${esc(T(t.note))}</span></div>
                <div style="display:flex;align-items:center;gap:16px;justify-content:flex-end">
                  <span class="ttype__price">${priceLabel(t.price)}</span>
                  <span class="stepper">
                    <button type="button" data-qty="${t.id}" data-dir="-1" aria-label="${isAr() ? 'إنقاص' : 'Decrease'} ${esc(T(t))}" ${(st.qty[t.id] || 0) === 0 ? 'disabled' : ''}>−</button>
                    <output aria-live="polite">${digits(st.qty[t.id] || 0)}</output>
                    <button type="button" data-qty="${t.id}" data-dir="1" aria-label="${isAr() ? 'زيادة' : 'Increase'} ${esc(T(t))}" ${(st.qty[t.id] || 0) >= 10 ? 'disabled' : ''}>+</button>
                  </span>
                </div>
              </div>`).join('')}
            </div>
            <p class="note mt-m"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6.5"/><path d="M8 4.5v4M8 11h.01"/></svg><span>${isAr() ? 'هذه نسخة تجريبية: لن تُخصم أي مبالغ ولن يُصدر تذكرة حقيقية.' : 'This is a demo: no money is taken and no real ticket is issued.'}</span></p>
          </div>

          <div class="ticket__panel" ${st.step === 3 ? '' : 'hidden'}>
            <div class="summary">
              <div class="summary__row"><span>${isAr() ? 'التاريخ' : 'Date'}</span><b>${esc(fmtDate(st.date))}</b></div>
              <div class="summary__row"><span>${isAr() ? 'الوقت' : 'Time'}</span><b class="num">${digits(st.slot)}</b></div>
              ${TICKETS.filter(t => st.qty[t.id]).map(t => `<div class="summary__row"><span>${esc(T(t))} × ${digits(st.qty[t.id])}</span><b>${priceLabel(t.price * st.qty[t.id])}</b></div>`).join('')}
              <div class="summary__row"><span>${isAr() ? 'الإجمالي' : 'Total'}</span><b>${priceLabel(total())}</b></div>
            </div>
            <p class="note mt-m"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6.5"/><path d="M8 4.5v4M8 11h.01"/></svg><span>${isAr() ? 'بالضغط على «تأكيد» تُنشأ حجز تجريبي فقط. لا تُطلب بيانات دفع.' : 'Confirming creates a demo booking only. No payment details are requested.'}</span></p>
          </div>

          <div class="ticket__panel" ${st.step === 4 ? '' : 'hidden'}>
            <div class="confirm">
              <p class="label">${isAr() ? 'تم إنشاء الحجز التجريبي' : 'Demo booking created'}</p>
              <div class="confirm__code">${st.ref}</div>
              <div class="confirm__qr">${window.MidadArt.monogram((st.ref || 'MDD').length + st.qty.adult)}</div>
              <p class="small muted center">${isAr() ? 'أظهر هذا الرمز في الاستقبال. الحجز صالح ليوم واحد فقط في هذه النسخة التجريبية.' : 'Show this code at reception. In this demo it is valid for the chosen day only.'}</p>
              <div class="center"><button class="btn btn--ghost btn--sm" type="button" data-restart>${isAr() ? 'حجز آخر' : 'Start again'}</button></div>
            </div>
          </div>
        </div>

        <div class="ticket__foot">
          <div class="ticket__total">${isAr() ? 'الإجمالي' : 'Total'}<b>${priceLabel(total())}</b></div>
          <div style="display:flex;gap:10px">
            ${st.step > 1 && st.step < 4 ? `<button class="btn btn--ghost" type="button" data-nav="-1">${isAr() ? 'السابق' : 'Back'}</button>` : ''}
            ${st.step < 3 ? `<button class="btn" type="button" data-nav="1" ${count() === 0 && st.step === 2 ? 'disabled' : ''}>${isAr() ? 'التالي' : 'Continue'}</button>` : ''}
            ${st.step === 3 ? `<button class="btn" type="button" data-confirm>${isAr() ? 'تأكيد الحجز' : 'Confirm booking'}</button>` : ''}
          </div>
        </div>`;
    }

    host.addEventListener('click', e => {
      const day = e.target.closest('[data-day]');
      const slot = e.target.closest('[data-slot]');
      const q = e.target.closest('[data-qty]');
      const nav = e.target.closest('[data-nav]');
      const conf = e.target.closest('[data-confirm]');
      const restart = e.target.closest('[data-restart]');
      if (day) { st.date = days[+day.dataset.day]; render(); }
      if (slot) { st.slot = slot.dataset.slot; render(); }
      if (q) {
        const id = q.dataset.qty;
        const dir = +q.dataset.dir;
        st.qty[id] = Math.max(0, Math.min(10, (st.qty[id] || 0) + dir));
        render();
      }
      if (nav) {
        const next = st.step + (+nav.dataset.nav);
        if (next === 2 && count() === 0 && st.qty.adult === 0) st.qty.adult = 1;
        st.step = Math.max(1, Math.min(3, next));
        render();
      }
      if (conf) {
        const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
        st.ref = 'MDD-' + st.date.getFullYear() + '-' + rand;
        st.step = 4;
        render();
      }
      if (restart) {
        st.step = 1;
        st.qty = { adult: 2, student: 0, family: 0, child: 0, member: 0 };
        st.ref = null;
        render();
      }
    });

    render();
    document.addEventListener('langchange', render);
  }

  /* ------------------------------------------------------------- forms */
  function initForms() {
    $$('[data-form]').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const status = form.querySelector('[data-status]');
        const email = form.querySelector('input[type="email"]');
        const msg = form.querySelector('[data-message]');
        if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email.value)) {
          if (status) status.textContent = isAr() ? 'أدخل بريدًا صحيحًا.' : 'Enter a valid email.';
          if (status) status.style.color = 'var(--accent)';
          email.focus();
          return;
        }
        if (msg && msg.value.trim().length < 8) {
          if (status) { status.textContent = isAr() ? 'الرسالة قصيرة جدًا.' : 'Message is too short.'; status.style.color = 'var(--accent)'; }
          msg.focus();
          return;
        }
        const name = form.querySelector('input[name="name"]');
        if (status) {
          status.style.color = 'var(--ink)';
          status.textContent = isAr()
            ? `شكرًا${name && name.value ? '، ' + name.value : ''}. سُجّلت رسالتك في هذه النسخة التجريبية ولم تُرسل فعليًا.`
            : `Thank you${name && name.value ? ', ' + name.value : ''}. Your message is logged in this demo and was not actually sent.`;
        }
        form.reset();
      });
    });
  }


  /* ------------------------------------------------------------- art + home */
  function initArt() {
    $$('[data-art]').forEach(el => {
      const w = WORKS.find(x => x.id === el.dataset.art);
      if (!w) return;
      const r = el.dataset.ratio || '4x5';
      el.classList.add('art', 'art--' + r);
      el.innerHTML = window.MidadArt.art(w, { ratio: r });
    });
    $$('[data-art-spec]').forEach(el => {
      const parts = el.dataset.artSpec.split('|');
      const r = el.dataset.ratio || '4x5';
      el.classList.add('art', 'art--' + r);
      el.innerHTML = window.MidadArt.art({ art: { family: parts[0], palette: parts[1], seed: +parts[2] } }, { ratio: r });
    });
  }

  function initHome() {
    const strip = $('[data-home-strip]');
    if (strip) {
      const picks = WORKS.filter(w => w.onView).slice(0, 6);
      strip.innerHTML = picks.map(w => workCard(w)).join('');
    }
    const jh = $('[data-journal-home]');
    if (jh) {
      jh.innerHTML = ARTICLES.slice(0, 3).map((a, i) => `<a class="jrow reveal" href="article.html?id=${a.id}">
        <span class="jrow__no">${digits(String(i + 1).padStart(2, '0'))}</span>
        <span class="jrow__title">${esc(T(a.title))}</span>
        <span class="jrow__excerpt">${esc(T(a.excerpt))}</span>
        <span class="jrow__meta"><span>${esc(T(a.category))}</span><span>${esc(T(a.read))}</span></span>
      </a>`).join('');
      initReveal();
    }
  }

  /* ------------------------------------------------------------- boot */
  window.addEventListener('error', function (e) {
    document.documentElement.setAttribute('data-jserror', (e.message || '') + ' @ ' + (e.filename || '').split('/').pop() + ':' + e.lineno);
  });

  function boot() {
    initLang();
    initDrawer();
    initReveal();
    initToday();
    renderHours();
    initNums();
    initArt();
    initHome();
    initCollection();
    initWork();
    initExhibitions();
    initJournal();
    initArticle();
    initTickets();
    initForms();

    $$('.nav a, .drawer nav a').forEach(a => {
      const href = a.getAttribute('href') || '';
      if (href.split('?')[0] === location.pathname.split('/').pop()) a.setAttribute('aria-current', 'page');
    });

    document.addEventListener('langchange', () => {
      initNums();
      initToday();
      renderHours();
      initHome();
      initWork();
      initExhibitions();
      initJournal();
      initArticle();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
