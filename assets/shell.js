/* The top bar on the pages without a script of their own: dark or light, signed in or not, the menu on a phone. */
(function(){
  var root = document.documentElement, $ = function(q){ return document.querySelector(q); };
  function flip(){ var n = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'; root.setAttribute('data-theme', n); try{ localStorage.setItem('ss-theme', n); }catch(e){} }
  $('#themeToggle').addEventListener('click', flip); $('.menu-theme').addEventListener('click', flip);
  try{ if(document.cookie.indexOf('ss-in=1') >= 0){ document.querySelectorAll('[data-out]').forEach(function(x){ x.hidden = true; }); document.querySelectorAll('[data-in]').forEach(function(x){ x.hidden = false; }); } }catch(e){}
  document.addEventListener('click', function(e){ var m = $('.nav-menu[open]'); if(m && (!m.contains(e.target) || e.target.closest('.nav-menu a'))) m.open = false; });
})();
