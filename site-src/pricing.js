// The pricing page: period, currency and the order sheet. Nothing is charged here: payments are not open yet.
(function(){
  // one month in every currency. A year costs ten months.
  var P = { shell: { INR: 499, USD: 9, EUR: 9, GBP: 8, AUD: 14, CAD: 12, SGD: 12, AED: 35 }, root: { INR: 999, USD: 19, EUR: 19, GBP: 16, AUD: 29, CAD: 26, SGD: 26, AED: 70 } };
  var PASS = { INR: 4999, USD: 79, EUR: 75, GBP: 65, AUD: 119, CAD: 109, SGD: 105, AED: 290 }; var NAME = { shell: 'Shell', root: 'Root' }, SIGN = { shell: 'you@shellschool:~$', root: 'root@shellschool:~#' }, WAYS = { INR: ['UPI', 'Card', 'Net banking', 'Wallet'], other: ['Card', 'PayPal'] };
  var $ = function(s, r){ return (r || document).querySelector(s); }, all = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
  function keep(k, v){ try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function guess(){
    var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (/^Asia\/(Kolkata|Calcutta)$/.test(z)) return 'INR'; if (z === 'Europe/London') return 'GBP'; if (/^Australia\//.test(z)) return 'AUD'; if (z === 'Asia/Singapore') return 'SGD'; if (z === 'Asia/Dubai') return 'AED';
    if (/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina)$/.test(z)) return 'CAD'; if (/^Europe\//.test(z)) return 'EUR'; return 'USD';
  }
  var cur = keep('ss-cur'), per = keep('ss-per') === 'm' ? 'm' : 'y', code = '', sel = $('#prCur'), pay = $('#prPay'); if (!P.shell[cur]) cur = guess(); sel.value = cur;
  function money(n){ try { return new Intl.NumberFormat(cur === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(n); } catch (e) { return cur + ' ' + n; } }
  function cost(k){ return P[k][cur] * (per === 'y' ? 10 : 1); }
  function draw(){
    all('.pr-seg button').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.p === per)); });
    var ps = $('#prPass'); if (ps) ps.textContent = money(PASS[cur]);
    Object.keys(P).forEach(function(k){
      var box = $('.pr-plan.' + k), m = P[k][cur];
      $('.pr-price b', box).textContent = money(cost(k)); $('.pr-price span', box).textContent = per === 'y' ? 'a year' : 'a month';
      $('.pr-note', box).innerHTML = per === 'y' ? '<b>12 months for the price of 10.</b> That is ' + money(Math.round(m * 10 / 12)) + ' a month.' : 'Or ' + money(m * 10) + ' for a year: <b>12 months for the price of 10.</b>';
    });
  }
  all('.pr-seg button').forEach(function(b){ b.addEventListener('click', function(){ per = b.dataset.p; keep('ss-per', per); draw(); }); });
  sel.addEventListener('change', function(){ cur = sel.value; keep('ss-cur', cur); draw(); });
  function sheet(k){
    var ways = WAYS[cur] || WAYS.other;
    pay.style.setProperty('--c', k === 'root' ? 'var(--brand-green)' : 'var(--brand-blue)');
    $('#prPayP').textContent = SIGN[k]; $('#prPayH').textContent = 'Your order: ' + NAME[k];
    $('#prSum').innerHTML = '<div><dt>Plan</dt><dd>' + NAME[k] + '</dd></div><div><dt>Period</dt><dd>' + (per === 'y' ? '12 months, pay for 10' : '1 month') + '</dd></div>' +
      (code ? '<div><dt>Coupon</dt><dd>' + code + '</dd></div>' : '') + '<div class="tot"><dt>' + (code ? 'Price before the coupon' : 'Price') + '</dt><dd>' + money(cost(k)) + '</dd></div>';
    $('#prWays').innerHTML = '<legend class="sr-only">How you pay</legend>' + ways.map(function(w, i){ return '<label><input type="radio" name="way" value="' + w + '"' + (i ? '' : ' checked') + '>' + w + '</label>'; }).join('');
    pay.dataset.k = k;
  }
  all('[data-buy]').forEach(function(b){ b.addEventListener('click', function(){ sheet(b.dataset.buy); if (pay.showModal) pay.showModal(); else pay.setAttribute('open', ''); }); });
  $('#prApply').addEventListener('click', function(){
    var i = $('#prCode'), m = $('#prCodeMsg'), v = i.value.trim().toUpperCase();
    if (!v) { code = ''; m.className = 'pr-msg'; m.textContent = ''; }
    else if (!/^[A-Z0-9-]{4,20}$/.test(v)) { m.className = 'pr-msg no'; m.textContent = 'A coupon has 4 to 20 letters and numbers.'; return; }
    else { code = v; i.value = v; m.className = 'pr-msg ok'; m.textContent = 'Noted. The coupon is checked and taken off when you pay.'; }
    sheet(pay.dataset.k);
  });
  $('#prCode').addEventListener('keydown', function(e){ if (e.key === 'Enter') { e.preventDefault(); $('#prApply').click(); } });
  all('[data-close]', pay).forEach(function(b){ b.addEventListener('click', function(){ pay.close ? pay.close() : pay.removeAttribute('open'); }); });
  pay.addEventListener('click', function(e){ if (e.target === pay && pay.close) pay.close(); });
  draw();
})();
