
(function () {
  var btn = document.getElementById('mobile-menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', function () {
    var wasHidden = menu.classList.contains('hidden');
    menu.classList.toggle('hidden');
    btn.setAttribute('aria-expanded', String(wasHidden));
  });
})();

(function () {
  var clocks = document.querySelectorAll('[data-live-clock]');
  if (!clocks.length) return;

  var base = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
               hour: '2-digit', minute: '2-digit', second: '2-digit' };

  function format(kind) {
    var now = new Date();
    if (kind === 'tz') {
      return now.toLocaleString('en-US', Object.assign({}, base, { timeZoneName: 'short' }));
    }
    if (kind === 'local24') {
      return now.toLocaleString('en-US', Object.assign({}, base, { hour12: false })) + ' Local';
    }
    return now.toLocaleString('en-US', base);
  }

  function tick() {
    clocks.forEach(function (el) {
      el.textContent = format(el.getAttribute('data-clock-format') || 'default');
    });
  }
  tick();
  setInterval(tick, 1000);
})();

(function () {
  var targets = document.querySelectorAll('.reveal-on-scroll, .fade-in-up');
  if (!targets.length || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add(entry.target.classList.contains('fade-in-up') ? 'visible' : 'is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  targets.forEach(function (el) { observer.observe(el); });
})();

(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var SKIP_SELF = '.reveal-on-scroll, .fade-in-up, .cover-lock, .site-ticker, [data-no-anim], footer, header';
  function skipped(el) {
    return !!(el.closest && el.closest(SKIP_SELF));
  }
  function has(el, token) { return (el.getAttribute('class') || '').indexOf(token) !== -1; }
  function kids(el) { return Array.prototype.filter.call(el.children, function (c) { return c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE'; }); }

  var targets = [];
  function mark(el, type, delay) {
    if (!el || el.classList.contains('anim') || skipped(el)) return;
    // pehle chupao, phir animate karo
    el.style.transition = 'none';
    el.classList.add('anim', 'anim--' + type);
    void el.offsetWidth;
    el.style.transition = '';
    if (delay) el.style.setProperty('--anim-delay', delay + 'ms');
    targets.push(el);
  }

  function animateRow(row) {
    var css = getComputedStyle(row);
    var isGrid = css.display === 'grid';
    var items = kids(row);
    if (isGrid && items.length >= 2) {
      if (items.length === 2) {            // 2 column: left + right se
        mark(items[0], 'left');
        mark(items[1], 'right', 120);
      } else {                             // card grid: stagger
        var cards = items.length >= 3;
        items.forEach(function (it, i) { mark(it, 'up', (i % 4) * 110); if (cards) it.setAttribute('data-card', ''); });
      }
    } else if (css.display === 'flex' && css.flexDirection === 'row' && items.length === 2) {
      mark(items[0], 'left'); mark(items[1], 'right', 120);
    } else {
      mark(row, 'up');
    }
  }

  function setup() {
    var scope = document.querySelectorAll('main section, body > section, body > main > div, main > div');
    scope.forEach(function (sec) {
      if (skipped(sec)) return;
      // inner container (max-w-7xl wrapper) ya section ke direct children
      var inner = kids(sec);
      var rows = inner;
      if (inner.length === 1 && inner[0].tagName === 'DIV' && getComputedStyle(inner[0]).display !== 'grid') rows = kids(inner[0]);
      if (!rows.length) rows = [sec];
      rows.forEach(function (row) { if (row.tagName !== 'SCRIPT') animateRow(row); });
    });
  }
  setup();

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      io.unobserve(el);
      requestAnimationFrame(function () { el.classList.add('anim--in'); });
      var done = function (e) {
        if (e.target !== el || e.propertyName !== 'opacity') return;
        el.removeEventListener('transitionend', done);
        el.classList.remove('anim', 'anim--up', 'anim--left', 'anim--right', 'anim--zoom', 'anim--in');
        el.style.removeProperty('--anim-delay');
        if (el.hasAttribute('data-card')) el.classList.add('card-lift');
      };
      el.addEventListener('transitionend', done);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  targets.forEach(function (t) { io.observe(t); });
})();

(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  var re = /^(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(\s?(?:m|km|k|K|%|\+))?$/;
  var els = [];
  document.querySelectorAll('main *, body > section *').forEach(function (el) {
    if (el.children.length || el.closest('header, footer, .site-ticker, form, button, a')) return;
    if (parseFloat(getComputedStyle(el).fontSize) < 24) return;
    var t = el.textContent.trim(), m = re.exec(t);
    if (!m) return;
    var n = parseFloat(m[1].replace(/,/g, '') + (m[2] || ''));
    var forced = el.hasAttribute('data-count');
    if (!forced) {
      if (/^0\d/.test(m[1])) return;                                  // 01, 02 jaise labels
      if (!m[3] && !/,/.test(m[1]) && n < 10) return;                // chhote ranks/numbers
      if (!m[3] && !/,/.test(m[1]) && n >= 1800 && n <= 2100) return; // saal (1998) count nahi hote
    }
    el._cu = { n: n, dec: m[2] ? m[2].length - 1 : 0, comma: /,/.test(m[1]), suf: m[3] || '' };
    els.push(el);
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      var el = en.target, c = el._cu, start = null, dur = 1400;
      function fmt(v) {
        var s = c.dec ? v.toFixed(c.dec) : String(Math.round(v));
        if (c.comma) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: c.dec, maximumFractionDigits: c.dec });
        return s + c.suf;
      }
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(c.n * e);
        if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(c.n);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  els.forEach(function (el) { io.observe(el); });
})();

(function () {
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  var top = document.createElement('button');
  top.type = 'button';
  top.className = 'back-to-top';
  top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = '<span class="material-symbols-outlined">arrow_upward</span>';
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(top);

  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    top.classList.toggle('is-visible', window.scrollY > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
