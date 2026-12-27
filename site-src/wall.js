  // ---- The wall: filter the main modules by job or by a word. A word also looks inside every module ----
  var wall = document.getElementById('grid'), items = [].slice.call(wall.children), q = document.getElementById('moduleSearch'), jobs = [].slice.call(document.querySelectorAll('.jobs button')), none = document.getElementById('none'), data = null, job = 'all', LK = 'ss-foundations-v1';
  items.forEach(function(li){ li._s = li.querySelector('small').innerHTML; li._b = li.querySelector('b').textContent; li._h = li.querySelector('a').getAttribute('href'); });
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function mark(s, w){ var i = s.toLowerCase().indexOf(w); return !w || i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + w.length)) + '</mark>' + esc(s.slice(i + w.length)); }
  function draw(){
    var w = q.value.trim().toLowerCase(), n = 0; if(w.length < 2) w = '';
    items.forEach(function(li){
      var k = li.dataset.k, a = li.querySelector('a'), t = data && data['shellschool-' + k], hit = [], name = li._b.toLowerCase().indexOf(w) >= 0; a.setAttribute('href', li._h);
      if(w && t) t.modules.forEach(function(m, i){ if((m.n + ' ' + (m.d || '')).toLowerCase().indexOf(w) >= 0) hit.push([m, i]); });
      var show = (w || job === 'all' || li.dataset.j === job) && (!w || name || hit.length || (t && t.description.toLowerCase().indexOf(w) >= 0)); li.hidden = !show; if(show) n++;
      li.querySelector('b').innerHTML = mark(li._b, w);
      if(hit.length && !name){ li.querySelector('small').innerHTML = mark(hit[0][0].n, w) + (hit.length > 1 ? ' and ' + (hit.length - 1) + ' more' : ''); a.setAttribute('href', hit[0][0].url || (k === 'foundations' ? li._h : li._h + '#m' + (hit[0][1] + 1))); } else li.querySelector('small').innerHTML = li._s;
    });
    none.hidden = n > 0; document.getElementById('found').textContent = w ? n + (n === 1 ? ' match' : ' matches') : '';
  }
  q.addEventListener('input', draw); q.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ q.value = ''; draw(); } if(e.key === 'Enter'){ var a = wall.querySelector('li:not([hidden]) a'); if(a && q.value.trim().length > 1) a.click(); } });
  jobs.forEach(function(b){ b.addEventListener('click', function(){ job = b.dataset.j; q.value = ''; jobs.forEach(function(x){ x.setAttribute('aria-pressed', String(x === b)); }); draw(); }); });
  none.querySelector('button').addEventListener('click', function(){ q.value = ''; draw(); q.focus(); });

  // Progress of the labs. It is kept in this browser by /foundations/, and never leaves it. Lesson 20%, mission 60%, quiz 20%.
  function progress(){
    var S = {}; try{ S = JSON.parse(localStorage.getItem(LK)) || {}; }catch(e){} var L = S.labs || {}, labs = 0, sum = 0, full = 0;
    data['shellschool-foundations'].modules.forEach(function(m){ var id = (m.url || '').split('/m/')[1]; (m.p || []).forEach(function(l){ var r = L[id + '/' + l[0]] || {}, part = r.solved ? 1 : Math.min(1, Object.keys(r.done || {}).length / l[1]); labs++; sum += Math.floor((r.read ? 20 : 0) + part * 60 + (r.quiz ? 20 : 0)); if(r.read && part === 1 && r.quiz) full++; }); });
    if(!sum) return; var go = document.getElementById('heroGo'); go.textContent = 'Continue learning'; go.href = /^[\w-]+\/[\w-]+$/.test(S.last || '') ? '/foundations/#/m/' + S.last : '/foundations/';
    document.getElementById('heroNote').innerHTML = '<li>' + (full ? full + ' of ' + labs + ' labs complete' : 'You have started. Finish your first lab next') + '</li>';
  }
  fetch('/assets/modules.json?v=16').then(function(r){ return r.json(); }).then(function(j){ data = j; progress(); draw(); }).catch(function(){});
  addEventListener('pageshow', function(e){ if(e.persisted && data) progress(); }); addEventListener('storage', function(e){ if(e.key === LK && data) progress(); });
  var old = location.hash.slice(1); if(/^t-[a-z0-9]+$/.test(old) && wall.querySelector('[data-k="' + old.slice(2) + '"]')) location.replace('/tracks/' + old.slice(2) + '/'); else if(old === 'foundations') location.replace('/foundations/');
