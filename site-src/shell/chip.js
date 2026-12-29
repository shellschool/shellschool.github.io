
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
