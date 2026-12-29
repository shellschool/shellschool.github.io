  // ---- Categories, cards and search. A word also looks inside every track ----
  var list = document.getElementById('grid'), items = [].slice.call(list.children), q = document.getElementById('moduleSearch'), cats = [].slice.call(document.querySelectorAll('.cat')), none = document.getElementById('none'), say = document.getElementById('found'), data = null, job = 'break', LK = 'ss-foundations-v1';
  items.forEach(function(li){ li._b = li.querySelector('b').textContent; li._t = li.querySelector('.top3').innerHTML; li._h = li.querySelector('a').getAttribute('href'); });
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function mark(s, w){ var i = s.toLowerCase().indexOf(w); return !w || i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + w.length)) + '</mark>' + esc(s.slice(i + w.length)); }
  function draw(){
    var w = q.value.trim().toLowerCase(), n = 0; if(w.length < 2) w = '';
    items.forEach(function(li){
      var a = li.querySelector('a'), t = data && data['shellschool-' + li.dataset.k], hit = [], name = li._b.toLowerCase().indexOf(w) >= 0; a.setAttribute('href', li._h);
      if(w && t) t.modules.forEach(function(m, i){ if((m.n + ' ' + (m.d || '')).toLowerCase().indexOf(w) >= 0) hit.push([m, i]); });
      var show = w ? name || hit.length || (t && t.description.toLowerCase().indexOf(w) >= 0) : li.dataset.j === job; li.hidden = !show; if(show) n++;
      li.querySelector('b').innerHTML = mark(li._b, w); li.querySelector('.top3').innerHTML = hit.length ? hit.slice(0, 2).map(function(x){ return '<li>' + mark(x[0].n, w) + '</li>'; }).join('') + (hit.length > 2 ? '<li>' + (hit.length - 2) + ' more</li>' : '') : li._t;
      if(hit.length && !name) a.setAttribute('href', hit[0][0].url || li._h + '#m' + (hit[0][1] + 1));
    });
    cats.forEach(function(c){ c.setAttribute('aria-pressed', String(!w && c.dataset.j === job)); }); none.hidden = n > 0;
    say.textContent = w ? n + (n === 1 ? ' track has' : ' tracks have') + ' \u201c' + q.value.trim() + '\u201d' : document.querySelector('.cat[data-j=' + job + ']').dataset.d;
  }
  q.addEventListener('input', draw); q.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ q.value = ''; draw(); } if(e.key === 'Enter'){ var a = list.querySelector('li:not([hidden])>a'); if(a && q.value.trim().length > 1) a.click(); } });
  cats.forEach(function(b){ b.addEventListener('click', function(){ job = b.dataset.j; q.value = ''; draw(); var r = say.getBoundingClientRect(); if(r.top > innerHeight - 160) say.scrollIntoView({ block: 'center' }); }); });
  none.querySelector('button').addEventListener('click', function(){ q.value = ''; draw(); q.focus(); }); draw();

  // ---- Pick a job, see the route ----
  var R = JSON.parse(document.getElementById('routes').textContent), jb = [].slice.call(document.querySelectorAll('.rt-j button')), rl = document.getElementById('route');
  function route(i, go){
    var r = R.jobs[i], all = ['foundations'].concat(r.t), labs = 0; all.forEach(function(k){ labs += R.t[k][1]; }); jb.forEach(function(b, n){ b.setAttribute('aria-pressed', String(n === i)); });
    document.getElementById('jobText').textContent = r.d; rl.className = 'rt-l'; rl.innerHTML = all.map(function(k){ return '<li><a href="' + (k === 'foundations' ? '/tracks/foundations/' : '/tracks/' + k + '/') + '"><img src="/assets/stickers/' + k + '.svg" width="320" height="320" alt=""><b>' + esc(R.t[k][0]) + '</b><small>' + (R.t[k][2] || R.t[k][1] + ' labs') + '</small></a></li>'; }).join('');
    if(go){ void rl.offsetWidth; rl.classList.add('go'); }
    document.getElementById('jobLabs').textContent = labs; document.getElementById('jobHours').textContent = Math.round(labs * .75 / 10) * 10;
    var x = R.x.filter(function(e){ return e[1].every(function(k){ return r.t.indexOf(k) >= 0; }); }); document.getElementById('jobExams').innerHTML = x.map(function(e){ return '<a href="/certifications/#' + e[0] + '"><img src="/assets/certs/' + e[0] + '.svg" width="320" height="320" alt="' + e[0].toUpperCase() + ' exam"></a>'; }).join('') + (x.length ? '<small>' + (x.length > 1 ? 'Exams' : 'Exam') + ' at the end (planned)</small>' : '');
  }
  jb.forEach(function(b, i){ b.addEventListener('click', function(){ route(i, true); }); }); route(0);

  // ---- Names of the Foundations badges, and the progress in all tracks. It is kept in this browser and never leaves it. Lesson 20%, mission 60%, quiz 20% ----
  var line = document.getElementById('fLine'), first = line.textContent; [].forEach.call(document.querySelectorAll('.f1-b li'), function(li){ function on(){ line.textContent = li.dataset.n; } li.addEventListener('pointerenter', on); li.addEventListener('focusin', on); li.addEventListener('pointerleave', function(){ line.textContent = first; }); });
  function progress(){
    var S = {}; try{ S = JSON.parse(localStorage.getItem(LK)) || {}; }catch(e){} var L = S.labs || {}, last = /^[\w-]+\/[\w-]+$/.test(S.last || '') ? S.last : '', lastK = '', begun = '', all = { labs: 0, sum: 0, full: 0 }, F = all;
    Object.keys(data).forEach(function(key){
      var k = key.slice(12), c = { labs: 0, sum: 0, full: 0 }; data[key].modules.forEach(function(m){ var id = (m.url || '').split('/m/')[1]; if(id && id === last.split('/')[0]) lastK = k; (m.p || []).forEach(function(l){ var r = L[id + '/' + l[0]] || {}, part = r.solved ? 1 : Math.min(1, Object.keys(r.done || {}).length / l[1]); c.labs++; c.sum += Math.floor((r.read ? 20 : 0) + part * 60 + (r.quiz ? 20 : 0)); if(r.read && part === 1 && r.quiz) c.full++; }); });
      for(var x in all) all[x] += c[x]; if(c.sum && !begun) begun = k; if(k === 'foundations') F = c; var tag = list.querySelector('[data-k="' + k + '"] .pic em'); if(tag && c.sum) tag.textContent = c.full + ' of ' + c.labs + ' labs complete';
    });
    function note(c){ return c.full ? c.full + ' of ' + c.labs + ' labs complete' : 'You have started. Finish your first lab next'; }
    function go(i, k){ var a = document.getElementById(i); a.textContent = 'Continue learning'; a.href = '/tracks/' + k + '/' + (last && k === (lastK || 'foundations') ? '#/m/' + last : ''); }
    if(all.sum){ go('heroGo', lastK || (last ? 'foundations' : begun)); document.getElementById('heroNote').innerHTML = '<li>' + note(all) + '</li>'; }
    if(F.sum){ go('fGo', 'foundations'); document.getElementById('fNote').textContent = note(F); }
  }
  fetch('/assets/modules.json?v=16').then(function(r){ return r.json(); }).then(function(j){ data = j; progress(); draw(); }).catch(function(){});
  addEventListener('pageshow', function(e){ if(e.persisted && data) progress(); }); addEventListener('storage', function(e){ if(e.key === LK && data) progress(); });
  var old = location.hash.slice(1); if(/^t-[a-z0-9]+$/.test(old) && list.querySelector('[data-k="' + old.slice(2) + '"]')) location.replace('/tracks/' + old.slice(2) + '/'); else if(old === 'foundations') location.replace('/tracks/foundations/');

  // ---- The numbers count up once, when they come into view ----
  (function(){
    var B = [].slice.call(document.querySelectorAll('.sk b')); if(!B.length || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var io = new IntersectionObserver(function(es){ if(!es.some(function(e){ return e.isIntersecting; })) return; io.disconnect(); var t0 = performance.now(); (function step(t){ var p = Math.min(1, Math.max(0, (t - t0) / 1100)), e = 1 - Math.pow(1 - p, 3); B.forEach(function(b){ b.textContent = Math.round(b.dataset.n * e).toLocaleString('en-GB'); }); if(p < 1) requestAnimationFrame(step); })(t0); }, { threshold: .4 }); io.observe(document.querySelector('.num ul'));
  })();
