// أدوات مشتركة لأوراق الرياضيات: كل عملية تُفحص حسابياً وتُسجّل في LOG لكشف التكرار
const assert = require('assert');
const AR = s => s.replace(/>[^<]*</g, t => t.replace(/&\w+;/g, m => m).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]));
let A = false; // وضع الإجابات
let LOG = [];
const bx = (x, c = '') => `<i class="bx ${c}">${A ? x : '&nbsp;'}</i>`;
const val = s => s.split(/([+−×])/).map(x => x.trim()).reduce((r, x, i, a) => i % 2 ? r : i === 0 ? +x : a[i - 1] === '+' ? r + +x : a[i - 1] === '−' ? r - +x : r * +x, 0);
const eq = s => { const [l, r] = s.replace(/_/g, '').split('='); assert.equal(val(l), val(r), s); LOG.push(s.replace(/_/g, '')); return `<div class="eq">${s.split(' ').map(t => t[0] === '_' ? bx(t.slice(1)) : `<b>${t}</b>`).join('')}</div>`; };
const grid = (n, h) => `<div class="g g${n}">${h.join('')}</div>`;
const vert = (a, op, b, ex, need = 1) => {
  const r = op === '+' ? a + b : a - b, n = Math.max(...[a, b, r].map(x => String(x).length)), D = x => String(x).padStart(n, ' ').split('');
  const da = D(a), db = D(b), top = Array(n).fill(''); let k = 0, c = 0;
  if (op === '+') for (let i = n - 1; i >= 0; i--) { c = +(da[i] || 0) + +(db[i] || 0) + c > 9 ? 1 : 0; if (c) { k++; if (i > 0) top[i - 1] = '1'; } }
  else { assert(r > 0); const w = da.map(Number); const ch = []; for (let i = n - 1; i >= 0; i--) if (w[i] < +db[i]) { k++; let j = i - 1; while (w[j] === 0) j--; w[j]--; ch.push(j); for (let q = j + 1; q < i; q++) { w[q] += 9; ch.push(q); } w[i] += 10; ch.push(i); } ch.forEach(i => top[i] = String(w[i])); }
  LOG.push(`${a} ${op} ${b} = ${r}`);
  assert(k >= need, `لا إعادة تسمية ${a}${op}${b}`);
  const row = (d, cl = '') => `<tr class="${cl}"><td class="op">${cl === 's' ? op : ''}</td>${d.map(x => `<td>${x === ' ' ? '' : x}</td>`).join('')}</tr>`;
  return `<table class="v ${ex ? 'ex' : ''}">${row(ex || A ? top : top.map(() => ''), 'c')}${row(da)}${row(db, 's')}${row(ex || A ? D(r) : D(r).map(() => ''), 'r')}</table>`;
};
const cmp = (a, b) => (LOG.push(`${a}?${b}`), `<div class="eq"><b>${a}</b>${bx(a > b ? '&gt;' : a < b ? '&lt;' : '=', 'rd')}<b>${b}</b></div>`);
const pat = s => { const n = s.replace(/_/g, '').split(' ').map(Number); n.slice(2).forEach((x, i) => assert.equal(x - n[i + 1], n[1] - n[0], s)); LOG.push(s.replace(/_/g, '')); return `<div class="eq pt">${s.split(' ').map(t => t[0] === '_' ? bx(t.slice(1)) : `<b>${t}</b>`).join('<u>،</u>')}</div>`; };
const ord = (a, up) => `<div class="od"><span>${a.join(' ، ')}</span><span class="od2">${[...a].sort((x, y) => up ? x - y : y - x).map(x => bx(x)).join('')}</span></div>`;
const sh = { o: '<circle cx="12" cy="12" r="9"/>', s: '<path d="M12 2l3 7 7 .6-5.400 4.700 1.700 7.200L12 17.500 5.700 21.500l1.700-7.200L2 9.600 9 9z"/>', a: '<path d="M12 7c-3-3-9-1-9 5 0 5 4 10 9 8 5 2 9-3 9-8 0-6-6-8-9-5z"/><path d="M12 7q0-4 3-5"/>', q: '<rect x="4" y="4" width="16" height="16" rx="2"/>' };
const pic = (n, k = 0, t = 'o') => `<span class="pc">${Array.from({ length: n }, (_, i) => `<svg viewBox="0 0 24 24"><g fill="#fff" stroke="#111" stroke-width="1.800">${sh[t]}</g>${i >= n - k ? '<path d="M3 21L21 3" stroke="#111" stroke-width="2.600"/>' : ''}</svg>`).join('')}</span>`;
const word = (t, s, p = '') => (s.split('=')[0].match(/\d+/g).forEach(x => assert(new RegExp(`(^|\\D)${x}(\\D|$)`).test(t), t)), `<div class="wp"><p>${t}</p>${p}${eq(s.replace(/(\S+)/g, x => /^\d/.test(x) ? '_' + x : x))}</div>`);
const bond = (w, a, b, h) => { assert.equal(a + b, w); const m = (x, k) => `<span>${h === k ? bx(x) : `<b>${x}</b>`}</span>`; return `<div class="bd"><div class="w">${m(w, 'w')}</div><svg viewBox="0 0 80 16"><path d="M38 0L18 16M42 0L62 16" stroke="#111" stroke-width="2"/></svg><div class="p">${m(a, 'a')}${m(b, 'b')}</div></div>`; };
const nb = n => `<div class="eq nb">${bx(n - 1)}<b class="mid">${n}</b>${bx(n + 1)}</div>`;
const sec = (t, ex, b) => ({ t, ex, b });
const show = f => { const o = A; A = true; const r = f(); A = o; return r; };

const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=block');@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font-family:Cairo;direction:rtl;color:#111}
.pg{width:210mm;height:297mm;padding:9mm 12mm 7mm;page-break-after:always;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;gap:2mm}.hd{border:.6mm solid #111;border-radius:2.500mm;padding:1mm 5mm;display:flex;justify-content:space-between;align-items:center}.hd b{font-size:16pt;font-weight:900}.hd span{font-size:12pt;font-weight:800}.nm{font-size:12pt;font-weight:700}
h2{font-size:13pt;font-weight:900;display:flex;align-items:center;gap:2mm;line-height:1.6}h2 em{font-style:normal;background:#111;color:#fff;border-radius:1.500mm;min-width:7mm;text-align:center;font-size:12pt}h4{font-size:11pt;font-weight:800}
.xm{background:#efefef;border-radius:1.500mm;padding:.8mm 3mm;display:flex;gap:3mm;align-items:center;font-size:11pt;font-weight:700;line-height:1.7;margin:.6mm 0 1.500mm}.xm>div{display:block}.xm strong{font-weight:900;border-left:.4mm solid #111;padding-left:3mm}.xm .eq{display:inline-flex;vertical-align:middle;margin:0 1mm}
.g{display:grid;gap:2mm 5mm;margin-bottom:1mm}${[1, 2, 3, 4, 5, 6].map(n => `.g${n}{grid-template-columns:repeat(${n},1fr)}`).join('')}
.eq{display:flex;align-items:center;gap:1.800mm;font-size:14pt;white-space:nowrap}.eq b{font-weight:800}.bx{font-style:normal;font-weight:900;display:inline-flex;align-items:center;justify-content:center;min-width:10mm;height:8mm;padding:0 1mm;border:.35mm solid #111;border-radius:1mm;background:#fff;line-height:1}.rd{border-radius:50%;min-width:8.500mm;height:8.500mm}.lg{min-width:24mm}.sp{margin-right:8mm}.k2 .bx{min-width:13mm}.k2 .lg{min-width:26mm}.k2 .rd{min-width:8.500mm}.k3 .bx{min-width:17mm}.k3 .g5 .bx,.k3 .g4 .bx{min-width:10mm}.pt{gap:1.500mm}u{text-decoration:none}
.v{direction:ltr;border-collapse:collapse;margin:0 auto;font-weight:800;font-size:15pt}.v td{width:6.500mm;text-align:center;line-height:1.35;padding:0}.v .c td{font-size:9pt;height:5mm;font-weight:700}.v .s td{border-bottom:.5mm solid #111}.v .r td{height:9mm;font-weight:900}.op{font-size:15pt!important}.v.ex{margin:0;flex:none;font-size:13pt}.v.ex td{line-height:1.2}.v.ex .c td{height:4mm}.v.ex .r td{height:6mm}.exv{display:flex!important;gap:8mm;align-items:center}
.od{display:flex;align-items:center;gap:3mm;font-size:13pt;font-weight:800;white-space:nowrap}.od2{display:flex;gap:1mm}.od .bx{min-width:9.500mm}
.pc{display:inline-flex;gap:.6mm;vertical-align:middle}.pc svg{width:6.200mm;height:6.200mm}.pe{display:flex;flex-direction:column;gap:1mm}
.bd{text-align:center;font-size:14pt;font-weight:800}.bd svg{width:22mm;height:4.500mm;display:block;margin:0 auto}.bd .p{display:flex;justify-content:center;gap:5mm}.bd span b{display:inline-flex;min-width:10mm;height:8mm;align-items:center;justify-content:center;border:.35mm solid #111;border-radius:1mm;background:#efefef}.nb{gap:1mm}.nb .mid{background:#ddd;border-radius:1mm;min-width:9mm;text-align:center}.xm .nb .mid{background:#fff}
.wp p{font-size:12pt;font-weight:700;line-height:1.7}.wp .eq{margin-top:1mm}.k3 .wp .bx{min-width:19mm}.fr span{font-size:12pt;font-weight:800}.ft{display:flex;justify-content:space-between;font-size:9pt;font-weight:700}`;
module.exports = { AR, eq, grid, vert, cmp, pat, ord, pic, word, bond, nb, sec, show, val, bx, css, assert, set A(v) { A = v; }, get A() { return A; }, takeLog() { const l = LOG; LOG = []; return l; } };
