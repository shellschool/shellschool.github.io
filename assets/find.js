/* The track finder. A button in the top bar (or Ctrl K, or /) opens it on every page. */
(function(){
  if(window.ssFind) return; var D = null, box, input, list, sel = 0, rows = [], before = null;
  var G = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.3-4.3"/></svg>';
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function mark(s, w){ var i = s.toLowerCase().indexOf(w); return !w || i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + w.length)) + '</mark>' + esc(s.slice(i + w.length)); }
  function url(k){ return k === 'foundations' ? '/tracks/foundations/' : '/tracks/' + k + '/'; }
  var ORDER = ['foundations','web','api','network','ad','privesc','wireless','thickclient','thinclient','redteam','cloud','k8s','llm','android','ios','iot','firmware','re','binexp','malware','detection','dfir','threatintel','osint','darknet','tools','cves','field'];
  function load(){ return D ? Promise.resolve(D) : fetch('/assets/modules.json?h=' + Math.floor(Date.now() / 36e5)).then(function(r){ return r.json(); }).then(function(j){ return D = j; }); }
  // every hit: [kind, key, title, small text, address, rank]
  function find(w){
    var T = [], M = []; ORDER.forEach(function(k){ var t = D['shellschool-' + k]; if(!t) return; var n = t.name.toLowerCase().indexOf(w), d = t.description.toLowerCase().indexOf(w), n0 = t.modules.filter(function(m){ return m.url; }).length; if(!w || n >= 0 || d >= 0 || k.indexOf(w) === 0) T.push(['t', k, t.name, t.modules.length + ' modules' + (n0 && n0 < t.modules.length ? ', ' + n0 + ' open' : ''), url(k), n === 0 ? 0 : n > 0 ? 1 : 2]);
      if(w) t.modules.forEach(function(m, i){ var a = m.n.toLowerCase().indexOf(w), b = (m.d || '').toLowerCase().indexOf(w); if(a >= 0 || b >= 0) M.push(['m', k, m.n, t.name + (m.url ? '' : ', coming'), m.url || (k === 'foundations' ? '/tracks/foundations/' : url(k) + '#m' + (i + 1)), (m.url ? 0 : 1) + (a >= 0 ? 0 : 2), (k === 'foundations' ? '' : k + '/') + String(i + 1).padStart(2, '0')]); }); });
    var s = function(a, b){ return a[5] - b[5]; }; return T.sort(s).concat(M.sort(s).slice(0, 40));
  }
  function draw(){
    var w = input.value.trim().toLowerCase(); if(w.length < 2) w = ''; rows = find(w); sel = 0; list.className = 'sf-l' + (w ? '' : ' g');
    list.innerHTML = rows.length ? rows.map(function(r, i){ return '<li role="option" id="sf' + i + '" aria-selected="' + !i + '"><a tabindex="-1" href="' + esc(r[4]) + '"' + (i ? '' : ' class="on"') + '><img src="/assets/' + (r[6] ? 'badges/' + r[6] : (w ? 'tracks/' : 'stickers/') + r[1]) + '.svg" alt="" width="88" height="88">' + (w ? '<span><b>' + mark(r[2], w) + '</b><small>' + esc(r[3]) + '</small></span>' : '<span>' + esc(r[2]) + '</span>') + '</a></li>'; }).join('') : '<li class="sf-n">Nothing found. Try a shorter word, like &ldquo;wifi&rdquo; or &ldquo;sql&rdquo;.</li>';
    list.scrollTop = 0; input.setAttribute('aria-activedescendant', rows.length ? 'sf0' : '');
  }
  function move(n){ var A = list.querySelectorAll('a'); if(!A.length) return; A[sel].classList.remove('on'); A[sel].parentNode.setAttribute('aria-selected', 'false'); sel = Math.max(0, Math.min(A.length - 1, sel + n)); A[sel].classList.add('on'); A[sel].parentNode.setAttribute('aria-selected', 'true'); A[sel].scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', 'sf' + sel); }
  function cols(){ var A = list.querySelectorAll('a'), y = A[0] && A[0].offsetTop, n = 0; if(!list.classList.contains('g')) return 1; while(A[n] && A[n].offsetTop === y) n++; return n || 1; }
  function open(){
    if(!box){ box = document.createElement('dialog'); box.className = 'sf'; box.setAttribute('aria-label', 'Find a track or a module'); box.innerHTML = '<div class="sf-h">' + G + '<input type="search" placeholder="Find a track or a module" aria-label="Find a track or a module" role="combobox" aria-expanded="true" aria-controls="sfl" autocomplete="off" spellcheck="false"><button type="button" class="sf-x">Close</button></div><ul class="sf-l g" id="sfl" role="listbox"></ul>'; document.body.appendChild(box); input = box.querySelector('input'); list = box.querySelector('ul');
      input.addEventListener('input', draw); box.querySelector('.sf-x').addEventListener('click', function(){ box.close(); }); box.addEventListener('click', function(e){ if(e.target === box) box.close(); var a = e.target.closest('.sf-l a'); if(a && !e.ctrlKey && !e.metaKey) setTimeout(function(){ box.close(); }); }); box.addEventListener('close', function(){ document.documentElement.style.overflow = ''; });
      box.addEventListener('keydown', function(e){ var g = list.classList.contains('g'), k = e.key; if(k === 'ArrowDown') move(cols()); else if(k === 'ArrowUp') move(-cols()); else if(g && k === 'ArrowRight' && !input.value) move(1); else if(g && k === 'ArrowLeft' && !input.value) move(-1); else if(k === 'Enter' && document.activeElement === input){ var a = list.querySelectorAll('a')[sel]; if(a) a.click(); } else return; e.preventDefault(); }); }
    input.value = ''; list.innerHTML = '<li class="sf-n">Loading</li>'; document.documentElement.style.overflow = 'hidden'; box.showModal(); input.focus(); load().then(draw, function(){ list.innerHTML = '<li class="sf-n">The list could not be loaded. Check your connection and try again.</li>'; });
  }
  window.ssFind = open; var st = document.createElement('link'); st.rel = 'stylesheet'; st.href = '/assets/find.css?v=53adddcf'; document.head.appendChild(st);
  window.ssFindButton = function(){ var b = document.createElement('button'); b.type = 'button'; b.className = 'sf-b'; b.setAttribute('aria-label', 'Find a track or a module'); b.innerHTML = G + '<span>Search</span><kbd>/</kbd>'; b.addEventListener('click', open); if(!st.sheet){ b.hidden = true; st.addEventListener('load', function(){ b.hidden = false; }); } return b; };
  var side = document.querySelector('.nav-side'); if(side){ side.insertBefore(window.ssFindButton(), side.firstChild); var lg = side.querySelector('.nav-login'), mb = side.querySelector('.nav-menu div'); if(lg && mb){ var a = document.createElement('a'); a.href = lg.getAttribute('href'); a.textContent = 'Log in'; a.className = 'sf-in'; a.hidden = lg.hidden; mb.insertBefore(a, mb.firstChild); } }
  document.addEventListener('keydown', function(e){ if(document.body.classList.contains('in-lab') || (box && box.open)) return; var t = e.target, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable; if((e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey) && !e.shiftKey)){ e.preventDefault(); open(); } });
})();

/* The learner's first name and picture in the top bar, on every page. The login server knows them; a copy is kept for ten minutes so that pages do not ask each time. */
(function(){
  if(!/(?:^|;\s*)ss-in=1/.test(document.cookie)){ try{ localStorage.removeItem('ss-me'); }catch(e){} return; }
  function draw(m){
    if(!m || !m.n) return; var first = String(m.n).trim().split(/\s+/)[0].slice(0, 18), pic = /^[a-z0-9-]+$/.test(m.a || '') ? m.a : 'foundations';
    document.querySelectorAll('a.nav-cta[data-in]').forEach(function(a){ var i = document.createElement('img'), s = document.createElement('span'); i.src = '/assets/stickers/' + pic + '.svg'; i.alt = ''; i.width = 30; i.height = 30; s.textContent = first; a.textContent = ''; a.append(i, s); if(m.p){ var g = document.createElement('span'); g.className = 'ps ' + m.p; g.textContent = m.p === 'root' ? '#' : m.p === 'shell' ? '$' : '>'; g.title = (m.p === 'root' ? 'Root' : m.p === 'shell' ? 'Shell' : 'Guest') + ' plan'; a.append(g); } a.classList.add('nav-who'); a.setAttribute('aria-label', 'My profile, ' + m.n); });
  }
  var c = null; try{ c = JSON.parse(localStorage.getItem('ss-me')); }catch(e){}
  if(c) draw(c); if(c && c.p && Date.now() - c.t < 6e5 && !/^\/account/.test(location.pathname)) return;
  fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' }).then(function(r){ return r.json(); }).then(function(d){ if(d && d.step === 'in' && d.me){ var m = { n: d.me.name, a: d.me.avatar, t: Date.now(), p: (d.me.plan === 'paid' && (!d.me.plan_until || new Date(d.me.plan_until) > new Date())) || (d.me.role && d.me.role !== 'learner') ? 'root' : 'guest' }; try{ localStorage.setItem('ss-me', JSON.stringify(m)); }catch(e){} draw(m); } }).catch(function(){});
})();

/* dropdowns in the top bar: one open at a time, closed by a click outside or Escape */
(function(){
  var D = [].slice.call(document.querySelectorAll('.nav-dd')); if(!D.length) return;
  D.forEach(function(d){ d.addEventListener('toggle', function(){ if(d.open) D.forEach(function(x){ if(x !== d) x.open = false; }); }); });
  document.addEventListener('click', function(e){ D.forEach(function(d){ if(d.open && !d.contains(e.target)) d.open = false; }); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') D.forEach(function(d){ if(d.open){ d.open = false; d.querySelector('summary').focus(); } }); });
})();
