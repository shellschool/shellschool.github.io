/* Falling shell characters behind a panel: <canvas data-rain>. Quiet on purpose: 12 pictures a second, only while it is on the screen. */
(function(){
  if(globalThis.ssRain) return;
  var G = '01<>/\\$#_|{}[]=+*&;:~^%@!?', D = ['#34E27A','#34E27A','#34E27A','#34E27A','#4FC3F7','#FFC53D','#FF8FB8','#C792FF'], L = ['#0B7A41','#0B7A41','#0B7A41','#0B7A41','#0B78A8','#9A5B00','#B0306A','#6B3FC0'], S = 18;
  var pick = function(s){ return s[Math.floor(Math.random() * s.length)]; };
  globalThis.ssRain = function(cv){
    if(cv.ssRain) return; cv.ssRain = true; var x = cv.getContext('2d'), w = 0, h = 0, cols = [], seen = false, t = 0, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function drop(c, first){ c.n = 6 + Math.floor(Math.random() * 12); c.y = first ? Math.random() * (h / S + c.n) : -Math.random() * 24; c.v = .25 + Math.random() * .5; c.k = Math.floor(Math.random() * D.length); c.g = Array.from({ length: c.n }, function(){ return pick(G); }); return c; }
    function size(){ var r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if(!r.width || (r.width === w && r.height === h)) return; w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); x.font = '600 14px "JetBrains Mono",monospace'; var n = Math.ceil(w / S); while(cols.length < n) cols.push(drop({}, true)); cols.length = n; draw(); }
    function draw(){ x.clearRect(0, 0, w, h); var P = document.documentElement.dataset.theme === 'light' ? L : D; cols.forEach(function(c, i){ if(i % 2 && w < 700) return; x.fillStyle = P[c.k]; for(var j = 0; j < c.n; j++){ var y = Math.floor(c.y) - j; if(y < 0 || y * S > h) continue; x.globalAlpha = (j ? .42 : .85) * (1 - j / c.n); x.fillText(c.g[(y + j * 7) % c.n], i * S + 3, y * S + 14); } }); x.globalAlpha = 1; }
    function tick(){ clearTimeout(t); if(!seen || still || document.hidden) return; if(!cv.isConnected){ io.disconnect(); ro.disconnect(); return; } cols.forEach(function(c){ c.y += c.v; if((c.y - c.n) * S > h) drop(c); else if(Math.random() < .08) c.g[Math.floor(Math.random() * c.n)] = pick(G); }); draw(); t = setTimeout(tick, 83); }
    var io = new IntersectionObserver(function(e){ seen = e[e.length - 1].isIntersecting; tick(); }), ro = new ResizeObserver(size); io.observe(cv); ro.observe(cv); document.addEventListener('visibilitychange', tick); new MutationObserver(function(){ if(w) draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  };
  globalThis.ssRainAll = function(){ document.querySelectorAll('canvas[data-rain]').forEach(globalThis.ssRain); };
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', globalThis.ssRainAll); else globalThis.ssRainAll();
})();
