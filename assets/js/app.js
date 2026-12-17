/* MIDAD — language, the collection ledger, and the demo form. No dependencies. */
(function () {
  'use strict';

  var AR_D = '٠١٢٣٤٥٦٧٨٩';
  var ar = function (n) { return String(n).replace(/[0-9]/g, function (d) { return AR_D[+d]; }); };
  var KEY = 'midad-lang';
  var html = document.documentElement;

  function setLang(lang, save) {
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var t = lang === 'ar' ? html.dataset.titleAr : html.dataset.titleEn;
    if (t) document.title = t;
    Array.prototype.forEach.call(document.querySelectorAll('.lang button'), function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('option[data-ar]'), function (o) {
      o.textContent = lang === 'ar' ? o.dataset.ar : o.dataset.en;
    });
    if (save) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
  }

  var forcedLang = '';
  function initLang() {
    var saved = 'ar';
    try { forcedLang = new URLSearchParams(location.search).get('lang') || ''; } catch (e) {}
    try { saved = forcedLang || localStorage.getItem(KEY) || 'ar'; } catch (e) { saved = forcedLang || 'ar'; }
    setLang(saved, false);
    Array.prototype.forEach.call(document.querySelectorAll('.lang button'), function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.lang, true); });
    });
  }

  function bi(arText, enText) {
    var w = document.createElement('span');
    var s = document.createElement('span');
    s.className = 'l-ar'; s.textContent = arText;
    var e = document.createElement('span');
    e.className = 'l-en'; e.textContent = enText;
    w.appendChild(s); w.appendChild(e);
    return w;
  }

  function initIndex() {
    var ledger = document.getElementById('ledger');
    if (!ledger) return;
    var metaEl = document.getElementById('idx-meta');
    var meta = {};
    try { meta = JSON.parse(metaEl.textContent || '{}'); } catch (e) {}
    var rows = Array.prototype.slice.call(ledger.querySelectorAll('.row'));
    var pane = document.querySelector('.pane');
    var countEl = document.getElementById('ledger-count');
    var KEYS = ['room', 'decade', 'medium', 'view'];
    var state = { room: '', decade: '', medium: '', view: '', group: 'decade' };
    var total = rows.length;

    function match(row, key, val) {
      if (!val) return true;
      return row.dataset[key] === val;
    }
    function visible(row, skip) {
      return KEYS.every(function (k) { return k === skip || match(row, k, state[k]); });
    }
    function setCount(el, n) {
      if (!el) return;
      var a = el.querySelector('.l-ar'), e = el.querySelector('.l-en');
      if (a) a.textContent = ar(n);
      if (e) e.textContent = String(n);
    }
    function refreshCounts() {
      Array.prototype.forEach.call(document.querySelectorAll('[data-facet]'), function (btn) {
        var k = btn.dataset.facet, v = btn.dataset.value;
        var n = rows.filter(function (r) { return visible(r, k) && match(r, k, v); }).length;
        setCount(btn.querySelector('i'), n);
      });
    }
    function head(key, val, n) {
      var li = document.createElement('li');
      li.className = 'grp';
      var label;
      if (key === 'room') {
        label = val === 'store' ? { ar: 'المخزن', en: 'In store' } : (meta.rooms && meta.rooms[val]) || { ar: 'قاعة ' + ar(val), en: 'Room ' + val };
      } else {
        label = (meta.decades && meta.decades[val]) || { ar: val, en: val };
      }
      var b = document.createElement('b');
      b.appendChild(bi(label.ar, label.en));
      var em = document.createElement('em');
      var many = n === 1 ? 'عمل واحد' : n === 2 ? 'عملان' : n <= 10 ? ar(n) + ' أعمال' : ar(n) + ' عملًا';
      em.appendChild(bi(many, n === 1 ? '1 work' : n + ' works'));
      li.appendChild(b); li.appendChild(em);
      return li;
    }
    function apply() {
      var shown = [];
      rows.forEach(function (r) {
        var ok = visible(r, null);
        r.hidden = !ok;
        if (ok) shown.push(r);
      });
      var key = state.group;
      shown.sort(function (a, b) {
        if (key === 'room') {
          var x = a.dataset.room === '' ? 99 : +a.dataset.room;
          var y = b.dataset.room === '' ? 99 : +b.dataset.room;
          if (x !== y) return x - y;
        } else if (+a.dataset.decade !== +b.dataset.decade) {
          return +a.dataset.decade - +b.dataset.decade;
        }
        return +a.dataset.year - +b.dataset.year;
      });
      Array.prototype.forEach.call(ledger.querySelectorAll('.grp'), function (g) { g.remove(); });
      var counts = {};
      shown.forEach(function (r) {
        var k = key === 'room' ? (r.dataset.room || 'store') : r.dataset.decade;
        counts[k] = (counts[k] || 0) + 1;
      });
      var last = null;
      shown.forEach(function (r) {
        var k = key === 'room' ? (r.dataset.room || 'store') : r.dataset.decade;
        if (k !== last) { ledger.appendChild(head(key, k, counts[k])); last = k; }
        ledger.appendChild(r);
      });
      refreshCounts();
      if (countEl) {
        countEl.innerHTML = '';
        countEl.appendChild(bi(ar(shown.length) + ' من ' + ar(total), shown.length + ' of ' + total));
      }
      if (pane && shown.length) activate(shown[0].dataset.work);
    }
    function activate(id) {
      if (!pane) return;
      Array.prototype.forEach.call(pane.querySelectorAll('.plate-set'), function (s) {
        if (s.dataset.work === id) s.setAttribute('data-active', ''); else s.removeAttribute('data-active');
      });
    }
    function syncUrl() {
      var q = [];
      KEYS.forEach(function (k) { if (state[k]) q.push(k + '=' + encodeURIComponent(state[k])); });
      if (state.group !== 'decade') q.push('group=' + state.group);
      if (forcedLang) q.push('lang=' + forcedLang);
      var url = location.pathname + (q.length ? '?' + q.join('&') : '');
      try { history.replaceState(null, '', url); } catch (e) {}
    }
    function press() {
      Array.prototype.forEach.call(document.querySelectorAll('[data-facet]'), function (btn) {
        btn.setAttribute('aria-pressed', btn.dataset.value === state[btn.dataset.facet] ? 'true' : 'false');
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-view]'), function (btn) {
        btn.setAttribute('aria-pressed', btn.dataset.view === state.group ? 'true' : 'false');
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-facet]'), function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.dataset.facet, v = btn.dataset.value;
        state[k] = state[k] === v ? '' : v;
        press(); apply(); syncUrl();
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-view]'), function (btn) {
      btn.addEventListener('click', function () {
        state.group = btn.dataset.view;
        press(); apply(); syncUrl();
      });
    });
    rows.forEach(function (r) {
      var id = r.dataset.work;
      ['pointerenter', 'focusin'].forEach(function (ev) {
        r.addEventListener(ev, function () { activate(id); });
      });
    });

    try {
      var params = new URLSearchParams(location.search);
      KEYS.forEach(function (k) { if (params.get(k)) state[k] = params.get(k); });
      if (params.get('group') === 'room') state.group = 'room';
    } catch (e) {}
    press(); apply();
  }

  function initFacets() {
    var d = document.getElementById('facets');
    if (!d) return;
    try { if (window.matchMedia('(max-width:760px)').matches) d.open = false; } catch (e) {}
  }

  function initHours() {
    var t = document.getElementById('hours-table');
    if (!t) return;
    var d = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][new Date().getDay()];
    var row = t.querySelector('tr[data-day="' + d + '"]');
    if (row) row.setAttribute('data-today', '');
  }

  function initForm() {
    var f = document.getElementById('contact-form');
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = document.getElementById('form-demo');
      if (!d) return;
      d.innerHTML = '';
      d.appendChild(bi(
        'لم يُرسل شيء: هذا نموذج تجريبي. استخدم البريد hello@midad.art للتواصل الحقيقي.',
        'Nothing was sent: this form is a demo. Use hello@midad.art for a real enquiry.'));
    });
  }

  function boot() { initLang(); initIndex(); initFacets(); initHours(); initForm(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
