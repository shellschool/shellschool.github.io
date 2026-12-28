/* The lines of a map behind a panel, the same as on our certificates: <canvas data-lines>. The land moves very slowly, and only while it is on the screen. */
(function(){
  if(globalThis.ssLines) return;
  var C = 12, STEP = .17, seed = 0;
  globalThis.ssLines = function(cv){
    if(cv.ssLines) return; cv.ssLines = true; var x = cv.getContext('2d'), w = 0, h = 0, seen = false, timer = 0, still = matchMedia('(prefers-reduced-motion: reduce)').matches, o = 3.7 + 11.3 * seed++, t = 0;
    // the height of the land at a point: a few long, soft waves
    function land(a, b){ var u = a / 210 + o, v = b / 210 - o; return Math.sin(u * 1.3 + 1.9 * Math.sin(v * .8 + t)) + Math.sin(v * 1.7 - 1.5 * Math.cos(u * .9 - t * .7)) + .6 * Math.sin((u + v) * 1.9 + t * .5); }
    function size(){ var r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if(!r.width || (r.width === w && r.height === h)) return; w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); draw(); }
    function draw(){
      var nx = Math.ceil(w / C) + 1, ny = Math.ceil(h / C) + 1, f = new Float32Array(nx * ny), i, j, light = document.documentElement.dataset.theme === 'light', thin = new Path2D(), bold = new Path2D();
      for(j = 0; j < ny; j++) for(i = 0; i < nx; i++) f[j * nx + i] = land(i * C, j * C) / STEP;
      for(j = 0; j < ny - 1; j++) for(i = 0; i < nx - 1; i++){
        var a = f[j * nx + i], b = f[j * nx + i + 1], c = f[(j + 1) * nx + i + 1], d = f[(j + 1) * nx + i], lo = Math.ceil(Math.min(a, b, c, d)), hi = Math.floor(Math.max(a, b, c, d)), X = i * C, Y = j * C;
        for(var l = lo; l <= hi; l++){ var q = [];
          if((a < l) !== (b < l)) q.push(X + C * (l - a) / (b - a), Y); if((b < l) !== (c < l)) q.push(X + C, Y + C * (l - b) / (c - b)); if((d < l) !== (c < l)) q.push(X + C * (l - d) / (c - d), Y + C); if((a < l) !== (d < l)) q.push(X, Y + C * (l - a) / (d - a));
          var P = l % 5 ? thin : bold; for(var k = 0; k + 3 < q.length; k += 4){ P.moveTo(q[k], q[k + 1]); P.lineTo(q[k + 2], q[k + 3]); } }
      }
      x.clearRect(0, 0, w, h); x.strokeStyle = light ? '#0B7A41' : '#34E27A'; x.lineCap = 'round'; x.lineWidth = 1; x.globalAlpha = light ? .42 : .34; x.stroke(thin); x.lineWidth = 1.7; x.globalAlpha = light ? .8 : .72; x.stroke(bold); x.globalAlpha = 1;
    }
    function tick(){ clearTimeout(timer); if(!seen || still || document.hidden) return; if(!cv.isConnected){ io.disconnect(); ro.disconnect(); return; } t += .006; draw(); timer = setTimeout(tick, 66); }
    var io = new IntersectionObserver(function(e){ seen = e[e.length - 1].isIntersecting; tick(); }), ro = new ResizeObserver(size); io.observe(cv); ro.observe(cv); document.addEventListener('visibilitychange', tick); new MutationObserver(function(){ if(w) draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  };
  globalThis.ssLinesAll = function(){ document.querySelectorAll('canvas[data-lines]').forEach(globalThis.ssLines); };
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', globalThis.ssLinesAll); else globalThis.ssLinesAll();
})();
