/* The checklists page: pick a track, load its checklist from the login server, tick items and keep the ticks in this browser. */
(function () {
  var wall = document.getElementById('rsWall'), panel = document.getElementById('rsPanel');
  if (!wall || !panel) return;
  var PLAN = { guest: ['guest', 'Guest', '&gt;'], shell: ['shell', 'Shell', '$'], root: ['root', 'Root', '#'] };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; };
  function store(k, v) { try { if (v === undefined) { var r = localStorage.getItem('ss-check-' + k); return r ? JSON.parse(r) : {}; } localStorage.setItem('ss-check-' + k, JSON.stringify(v)); } catch (e) { return {}; } }
  function ptag(need) { var p = PLAN[need] || PLAN.root; return '<span class="ptag ' + p[0] + '" title="' + p[1] + ' plan"><span class="s">' + p[2] + '</span>' + p[1] + '</span>'; }

  function head(d) { return '<div class="rs-ph-top"><h3>' + esc(d.name) + '</h3>' + ptag(d.need) + '<button type="button" class="rs-reset" hidden>Reset ticks</button></div>'; }

  function locked(d, why) {
    var m = why === 'out'
      ? [d.need === 'guest' ? 'This checklist is free. Log in or join free to open it.' : 'Log in to open this checklist.', 'Log in', '/login/?next=' + encodeURIComponent(location.pathname + location.hash)]
      : d.need === 'shell'
        ? ['This checklist is part of the Shell plan.', 'See plans', '/pricing/']
        : ['This checklist is part of the Root plan.', 'See plans', '/pricing/'];
    var h = head(d) + (d.intro ? '<p class="rs-intro">' + esc(d.intro) + '</p>' : '')
      + '<div class="rs-lock"><p>' + m[0] + ' You can still see the phases below.</p><a class="btn btn-primary" href="' + m[2] + '"' + (why === 'out' ? ' data-out' : '') + '>' + m[1] + '</a></div>';
    (d.phases || []).forEach(function (p) { h += '<div class="rs-locked-phase"><b>' + esc(p.t) + '</b>' + (p.d ? '<span>' + esc(p.d) + '</span>' : '') + '</div>'; });
    panel.innerHTML = h;
  }

  function open(d) {
    var saved = store(d.track), N = 0, done = 0;
    (d.phases || []).forEach(function (p) { N += p.items.length; });
    var h = head(d) + (d.intro ? '<p class="rs-intro">' + esc(d.intro) + '</p>' : '')
      + '<div class="rs-overall"><span class="rs-meter"><i></i></span><span class="rs-done"></span></div>';
    (d.phases || []).forEach(function (p, pi) {
      h += '<details class="rs-phase" open><summary><b>' + esc(p.t) + '</b><span class="rs-count" data-ph="' + pi + '"></span></summary>'
        + (p.d ? '<p class="rs-why">' + esc(p.d) + '</p>' : '') + '<ul class="rs-items">';
      p.items.forEach(function (it, ii) {
        var key = pi + ':' + ii, on = saved[key] ? ' checked' : ''; if (saved[key]) done++;
        h += '<li><label><input type="checkbox" data-key="' + key + '" data-ph="' + pi + '"' + on + '><span class="t">' + esc(it.t)
          + (it.cmd ? '<code>' + esc(it.cmd) + '</code>' : '') + '</span></label></li>';
      });
      h += '</ul></details>';
    });
    panel.innerHTML = h;
    var meter = panel.querySelector('.rs-meter i'), doneEl = panel.querySelector('.rs-done'), reset = panel.querySelector('.rs-reset');
    function counts() {
      (d.phases || []).forEach(function (p, pi) {
        var c = panel.querySelectorAll('input[data-ph="' + pi + '"]'), n = 0;
        c.forEach(function (x) { if (x.checked) n++; });
        var tag = panel.querySelector('.rs-count[data-ph="' + pi + '"]'); tag.textContent = n + ' of ' + p.items.length; tag.classList.toggle('done', n === p.items.length && p.items.length > 0);
      });
      var pct = N ? Math.round(done / N * 100) : 0; meter.style.width = pct + '%'; doneEl.textContent = done + ' of ' + N + ' done, ' + pct + '%';
      reset.hidden = done === 0;
    }
    counts();
    panel.addEventListener('change', function (e) {
      var x = e.target; if (!x.matches('input[type=checkbox]')) return;
      var s = store(d.track); if (x.checked) s[x.dataset.key] = 1; else delete s[x.dataset.key];
      done += x.checked ? 1 : -1; store(d.track, s); counts();
    });
    reset.addEventListener('click', function () { store(d.track, {}); panel.querySelectorAll('input[type=checkbox]').forEach(function (x) { x.checked = false; }); done = 0; counts(); });
  }

  function load(k) {
    panel.hidden = false; panel.innerHTML = '<p class="rs-msg">Loading the checklist…</p>';
    fetch('/labs/' + k + '/checklist.json', { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { return r.json().then(function (d) { return { s: r.status, d: d }; }); })
      .then(function (r) {
        var d = r.d || {}; if (!d.track) d.track = k;
        if (r.s === 200 && d.phases && d.phases[0] && d.phases[0].items) return open(d);
        if (r.s === 401) return locked(d, 'out');
        if (r.s === 403 && d.error === 'plan') return locked(d, 'plan');
        if (d.phases) return locked(d, d.error === 'out' ? 'out' : 'plan');
        if (r.s === 404) { panel.innerHTML = '<p class="rs-empty">This checklist comes with the modules of its track.</p>'; return; }
        panel.innerHTML = '<p class="rs-empty">This checklist could not be loaded right now. Please try again.</p>';
      })
      .catch(function () { panel.innerHTML = '<p class="rs-empty">This checklist could not be loaded right now. Please try again.</p>'; });
  }

  function pick(btn, scroll) {
    wall.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
    var k = btn.dataset.k; if (location.hash.slice(1) !== k) history.replaceState(null, '', '#' + k);
    load(k); if (scroll) panel.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  wall.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) pick(b, true); });
  var start = location.hash && wall.querySelector('button[data-k="' + location.hash.slice(1).replace(/[^a-z0-9-]/g, '') + '"]');
  if (start) pick(start, false); else panel.hidden = true;
})();
