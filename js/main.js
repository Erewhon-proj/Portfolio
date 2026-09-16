(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header bar */
  var bar = document.getElementById('bar');
  if (bar) {
    var onScroll = function () {
      bar.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* synopsis flags */
  var gloss = document.getElementById('gloss');
  var flags = document.querySelectorAll('.flag');

  if (gloss) {
    var idle = gloss.dataset.idle;

    var show = function (text) {
      gloss.textContent = text;
      gloss.classList.add('is-live');
    };
    var clear = function () {
      gloss.textContent = idle;
      gloss.classList.remove('is-live');
    };

    Array.prototype.forEach.call(flags, function (flag) {
      var read = function () { show(flag.dataset.gloss); };
      flag.addEventListener('mouseenter', read);
      flag.addEventListener('focus', read);
      flag.addEventListener('mouseleave', clear);
      flag.addEventListener('blur', clear);
      flag.addEventListener('click', function () {
        var target = document.querySelector(flag.dataset.to);
        if (target) {
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });
  }

  /* projects */
  var rowsEl = document.getElementById('rows');
  var filtersEl = document.getElementById('filters');
  var countEl = document.getElementById('count');
  var data = typeof PROJECTS !== 'undefined' ? PROJECTS : null;

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function rowMarkup(p) {
    var badge = p.flag ? '<span class="badge">' + esc(p.flag) + '</span>' : '';
    var stack = p.stack.slice(0, 3).join(', ');
    var tags = p.stack.map(function (s) {
      return '<span class="tag">' + esc(s) + '</span>';
    }).join('');
    var links = (p.links || []).map(function (l) {
      return '<a href="' + esc(l.href) + '" target="_blank" rel="noopener">' +
        esc(l.label) + ' ↗</a>';
    }).join('');

    /* search haystack */
    var haystack = [p.name, p.year, p.context, p.domain, p.stack.join(' '), p.note, p.with || '']
      .join(' ').toLowerCase();
    var team = p.with ? '<p class="detail-with">with ' + esc(p.with) + '</p>' : '';

    return '' +
      '<details class="row" data-domain="' + esc(p.domain) + '"' +
        ' data-find="' + esc(haystack) + '">' +
        '<summary>' +
          '<span class="c-name">' + esc(p.name) + badge + '</span>' +
          '<span class="c-year" data-label="year">' + esc(p.year) + '</span>' +
          '<span class="c-ctx" data-label="context">' + esc(p.context) + '</span>' +
          '<span class="c-dom" data-label="domain">' + esc(p.domain) + '</span>' +
          '<span class="c-stack" data-label="stack">' + esc(stack) + '</span>' +
          '<span class="c-mark" aria-hidden="true">›</span>' +
        '</summary>' +
        '<div class="detail">' +
          '<p>' + esc(p.note) + '</p>' + team +
          '<div class="detail-meta">' + tags + '</div>' +
          (links ? '<div class="detail-links">' + links + '</div>' : '') +
        '</div>' +
      '</details>';
  }

  if (rowsEl && data && data.length) {
    rowsEl.innerHTML = data.map(rowMarkup).join('');

    var rows = Array.prototype.slice.call(rowsEl.querySelectorAll('.row'));
    var searchEl = document.getElementById('search');
    var emptyEl = document.getElementById('empty');
    var theadEl = document.getElementById('thead');

    var active = 'all';
    var query = '';
    var sortKey = null;   /* null = order of projects.js */
    var sortDir = 'asc';

    rows.forEach(function (row, i) { row.dataset.order = i; });

    var domains = ['all'];
    data.forEach(function (p) {
      if (domains.indexOf(p.domain) === -1) domains.push(p.domain);
    });

    var report = function (shown) {
      if (!countEl) return;
      countEl.textContent = shown === data.length
        ? data.length + ' projects'
        : shown + ' of ' + data.length + ' projects';
    };

    var valueOf = function (row, key) {
      var p = data[Number(row.dataset.order)];
      if (key === 'year') return Number(p.year);
      if (key === 'stack') return p.stack.join(', ').toLowerCase();
      return String(p[key]).toLowerCase();
    };

    var reorder = function () {
      var ordered = rows.slice();

      if (sortKey) {
        ordered.sort(function (a, b) {
          var x = valueOf(a, sortKey);
          var y = valueOf(b, sortKey);
          /* stable on ties */
          if (x === y) return Number(a.dataset.order) - Number(b.dataset.order);
          return (x < y ? -1 : 1) * (sortDir === 'asc' ? 1 : -1);
        });
      } else {
        ordered.sort(function (a, b) {
          return Number(a.dataset.order) - Number(b.dataset.order);
        });
      }

      /* appendChild moves the node, open state survives */
      var frag = document.createDocumentFragment();
      ordered.forEach(function (row) { frag.appendChild(row); });
      rowsEl.appendChild(frag);
    };

    var apply = function () {
      var shown = 0;
      rows.forEach(function (row) {
        var match =
          (active === 'all' || row.dataset.domain === active) &&
          (!query || row.dataset.find.indexOf(query) !== -1);
        row.hidden = !match;
        if (!match) row.open = false;
        if (match) shown++;
      });
      report(shown);
      if (emptyEl) emptyEl.hidden = shown !== 0;
      reorder();
    };

    if (searchEl) {
      searchEl.addEventListener('input', function () {
        query = searchEl.value.trim().toLowerCase();
        apply();
      });
    }

    var resetEl = document.getElementById('reset');
    if (resetEl) {
      resetEl.addEventListener('click', function () {
        query = '';
        if (searchEl) { searchEl.value = ''; searchEl.focus(); }
        apply();
      });
    }

    if (theadEl) {
      Array.prototype.forEach.call(theadEl.querySelectorAll('.th'), function (b) {
        b.setAttribute('aria-label', 'Sort by ' + b.textContent.toLowerCase());
      });

      theadEl.addEventListener('click', function (event) {
        var th = event.target.closest('.th');
        if (!th) return;
        var key = th.dataset.sort;

        /* asc -> desc -> off */
        if (sortKey !== key) { sortKey = key; sortDir = 'asc'; }
        else if (sortDir === 'asc') { sortDir = 'desc'; }
        else { sortKey = null; }

        Array.prototype.forEach.call(theadEl.querySelectorAll('.th'), function (b) {
          if (b.dataset.sort === sortKey) {
            b.dataset.dir = sortDir;
            b.setAttribute('aria-label', b.textContent + ', sorted ' +
              (sortDir === 'asc' ? 'ascending' : 'descending'));
          } else {
            delete b.dataset.dir;
            b.setAttribute('aria-label', 'Sort by ' + b.textContent.toLowerCase());
          }
        });

        apply();
      });
    }

    if (filtersEl) {
      filtersEl.innerHTML = domains.map(function (d) {
        return '<button type="button" class="chip" data-domain="' + esc(d) +
          '" aria-pressed="' + (d === 'all') + '">' + esc(d) + '</button>';
      }).join('');

      filtersEl.addEventListener('click', function (event) {
        var chip = event.target.closest('.chip');
        if (!chip) return;
        active = chip.dataset.domain;
        Array.prototype.forEach.call(filtersEl.querySelectorAll('.chip'), function (c) {
          c.setAttribute('aria-pressed', String(c === chip));
        });
        apply();
      });
    }

    apply();
  } else {
    /* no data */
    var table = document.getElementById('table');
    if (table) table.hidden = true;
    if (filtersEl) filtersEl.hidden = true;
    if (countEl) countEl.textContent = '';
  }

  /* scroll reveal */
  var targets = document.querySelectorAll('.field:not(.field--head) .block-body');

  if (reduced || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(targets, function (el) {
      el.classList.add('reveal', 'is-in');
    });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });

    Array.prototype.forEach.call(targets, function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }
})();
