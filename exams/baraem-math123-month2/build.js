// مراجعة الرياضيات للأول والثاني والثالث: مواضيع قائمة معلم المادة فقط، أسود وأبيض، والإجابات منفصلة
// التشغيل: node exams/baraem-math123-month2/build.js   (كل عملية تُفحص حسابياً قبل الإخراج)
const path = require('path'); const { chromium } = require('playwright'); const assert = require('assert');
const AR = s => s.replace(/>[^<]*</g, t => t.replace(/&\w+;/g, m => m).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]));
let A = false; // وضع الإجابات
const bx = (x, c = '') => `<i class="bx ${c}">${A ? x : '&nbsp;'}</i>`;
const val = s => s.split(/([+−×])/).map(x => x.trim()).reduce((r, x, i, a) => i % 2 ? r : i === 0 ? +x : a[i - 1] === '+' ? r + +x : a[i - 1] === '−' ? r - +x : r * +x, 0);
const eq = s => { const [l, r] = s.replace(/_/g, '').split('='); assert.equal(val(l), val(r), s); return `<div class="eq">${s.split(' ').map(t => t[0] === '_' ? bx(t.slice(1)) : `<b>${t}</b>`).join('')}</div>`; };
const grid = (n, h) => `<div class="g g${n}">${h.join('')}</div>`;
const vert = (a, op, b, ex, need = 1) => {
  const r = op === '+' ? a + b : a - b, n = Math.max(...[a, b, r].map(x => String(x).length)), D = x => String(x).padStart(n, ' ').split('');
  const da = D(a), db = D(b), top = Array(n).fill(''); let k = 0, c = 0;
  if (op === '+') for (let i = n - 1; i >= 0; i--) { c = +(da[i] || 0) + +(db[i] || 0) + c > 9 ? 1 : 0; if (c) { k++; if (i > 0) top[i - 1] = '1'; } }
  else { assert(r > 0); const w = da.map(Number); const ch = []; for (let i = n - 1; i >= 0; i--) if (w[i] < +db[i]) { k++; let j = i - 1; while (w[j] === 0) j--; w[j]--; ch.push(j); for (let q = j + 1; q < i; q++) { w[q] += 9; ch.push(q); } w[i] += 10; ch.push(i); } ch.forEach(i => top[i] = String(w[i])); }
  assert(k >= need, `لا إعادة تسمية ${a}${op}${b}`);
  const row = (d, cl = '') => `<tr class="${cl}"><td class="op">${cl === 's' ? op : ''}</td>${d.map(x => `<td>${x === ' ' ? '' : x}</td>`).join('')}</tr>`;
  return `<table class="v ${ex ? 'ex' : ''}">${row(ex || A ? top : top.map(() => ''), 'c')}${row(da)}${row(db, 's')}${row(ex || A ? D(r) : D(r).map(() => ''), 'r')}</table>`;
};
const cmp = (a, b) => `<div class="eq"><b>${a}</b>${bx(a > b ? '&gt;' : a < b ? '&lt;' : '=', 'rd')}<b>${b}</b></div>`;
const pat = s => { const n = s.replace(/_/g, '').split(' ').map(Number); n.slice(2).forEach((x, i) => assert.equal(x - n[i + 1], n[1] - n[0], s)); return `<div class="eq pt">${s.split(' ').map(t => t[0] === '_' ? bx(t.slice(1)) : `<b>${t}</b>`).join('<u>،</u>')}</div>`; };
const ord = (a, up) => `<div class="od"><span>${a.join(' ، ')}</span><span class="od2">${[...a].sort((x, y) => up ? x - y : y - x).map(x => bx(x)).join('')}</span></div>`;
const sh = { o: '<circle cx="12" cy="12" r="9"/>', s: '<path d="M12 2l3 7 7 .6-5.400 4.700 1.700 7.200L12 17.500 5.700 21.500l1.700-7.200L2 9.600 9 9z"/>', a: '<path d="M12 7c-3-3-9-1-9 5 0 5 4 10 9 8 5 2 9-3 9-8 0-6-6-8-9-5z"/><path d="M12 7q0-4 3-5"/>', q: '<rect x="4" y="4" width="16" height="16" rx="2"/>' };
const pic = (n, k = 0, t = 'o') => `<span class="pc">${Array.from({ length: n }, (_, i) => `<svg viewBox="0 0 24 24"><g fill="#fff" stroke="#111" stroke-width="1.800">${sh[t]}</g>${i >= n - k ? '<path d="M3 21L21 3" stroke="#111" stroke-width="2.600"/>' : ''}</svg>`).join('')}</span>`;
const word = (t, s, p = '') => `<div class="wp"><p>${t}</p>${p}${eq(s.replace(/(\S+)/g, x => /^\d/.test(x) ? '_' + x : x))}</div>`;
const bond = (w, a, b, h) => { assert.equal(a + b, w); const m = (x, k) => `<span>${h === k ? bx(x) : `<b>${x}</b>`}</span>`; return `<div class="bd"><div class="w">${m(w, 'w')}</div><svg viewBox="0 0 80 16"><path d="M38 0L18 16M42 0L62 16" stroke="#111" stroke-width="2"/></svg><div class="p">${m(a, 'a')}${m(b, 'b')}</div></div>`; };
const nb = n => `<div class="eq nb">${bx(n - 1)}<b class="mid">${n}</b>${bx(n + 1)}</div>`;
const sec = (t, ex, b) => ({ t, ex, b });
const show = f => { const o = A; A = true; const r = f(); A = o; return r; };

const G1 = () => [[
  sec('العدد السابق والعدد التالي', `السابق أقل بواحد، والتالي أكثر بواحد. &nbsp; السابق ⟵ ${show(() => nb(5))} ⟵ التالي`, grid(4, [nb(3), nb(7), nb(9), nb(6)])),
  sec('مكونات العدد', 'العدد 5 يتكون من 2 و 3', grid(5, [bond(6, 4, 2, 'b'), bond(8, 5, 3, 'a'), bond(7, 6, 1, 'b'), bond(10, 6, 4, 'b'), bond(9, 4, 5, 'w')])),
  sec('جمع الأعداد حتى 10', `${pic(3)} و ${pic(2)} &nbsp; ${show(() => eq('3 + 2 = _5'))}`, grid(4, ['4 + 3 = _7', '5 + 4 = _9', '6 + 2 = _8', '7 + 3 = _10', '2 + 5 = _7', '3 + 3 = _6', '8 + 2 = _10', '4 + 4 = _8'].map(eq))),
  sec('الجمع مع الصفر والجمع مع 1', 'مع الصفر يبقى العدد نفسه، ومع 1 نكتب العدد التالي: &nbsp; 5 + 0 = 5 &nbsp; و &nbsp; 5 + 1 = 6', grid(4, ['6 + 0 = _6', '0 + 9 = _9', '7 + 1 = _8', '1 + 9 = _10'].map(eq))),
  sec('علامة أكبر وأصغر ويساوي', `فتحة العلامة تتجه إلى العدد الأكبر. &nbsp; ${show(() => cmp(8, 3))} ${show(() => cmp(2, 6))}`, grid(4, [cmp(5, 9), cmp(7, 4), cmp(6, 6), cmp(10, 8), cmp(0, 3), cmp(9, 7), cmp(4, 4), cmp(1, 10)])),
], [
  sec('ترتيب الأعداد', 'من الأصغر إلى الأكبر: 2 ، 5 ، 9 &nbsp;&nbsp; ومن الأكبر إلى الأصغر: 9 ، 5 ، 2', `<h4>من الأصغر إلى الأكبر</h4>${grid(2, [ord([7, 3, 10, 5], 1), ord([8, 1, 6, 4], 1)])}<h4>من الأكبر إلى الأصغر</h4>${grid(2, [ord([2, 9, 6, 4], 0), ord([5, 10, 0, 7], 0)])}`),
  sec('طرح الأعداد حتى 10', `${pic(6, 2)} &nbsp; ${show(() => eq('6 − 2 = _4'))}`, grid(4, ['9 − 4 = _5', '8 − 3 = _5', '10 − 6 = _4', '7 − 5 = _2', '6 − 3 = _3', '10 − 2 = _8', '5 − 1 = _4', '9 − 7 = _2'].map(eq))),
  sec('أكتب جملة الطرح', 'أعد الكل، ثم أعد المشطوب، ثم أكتب الباقي.', grid(2, [[7, 3, 'o'], [9, 5, 's'], [8, 2, 'a'], [10, 4, 'q']].map(([n, k, t]) => `<div class="pe">${pic(n, k, t)}${eq(`_${n} − _${k} = _${n - k}`)}</div>`))),
  sec('أستخدم الشطب لأطرح', 'أشطب العدد الثاني، ثم أعد الباقي.', grid(2, [[8, 5, 'o'], [10, 7, 's']].map(([n, k, t]) => `<div class="pe">${pic(n, A ? k : 0, t)}${eq(`${n} − ${k} = _${n - k}`)}</div>`))),
  sec('مسائل الجمع والطرح', 'أضاف ومعاً: أجمع. &nbsp;&nbsp; أكل وأعطى وبقي: أطرح.', grid(2, [word('مع علي 4 تفاحات، وأعطته أمه 3 تفاحات. كم تفاحة معه؟', '4 + 3 = 7', pic(4, 0, 'a') + ' &nbsp; ' + pic(3, 0, 'a')), word('مع زهراء 9 نجوم، أعطت أختها 4 نجوم. كم نجمة بقيت؟', '9 − 4 = 5', pic(9, 0, 's'))])),
]];
const two = (a, b) => `<div class="tw">${a}${b}</div>`;
const G2 = () => [[
  sec('الجمع مع إعادة التسمية حتى المئات', `<div class="exv">${vert(267, '+', 158, 1)}<div>الآحاد: 7 + 8 = 15، أكتب 5 وأحمل 1<br>العشرات: 1 + 6 + 5 = 12، أكتب 2 وأحمل 1<br>المئات: 1 + 2 + 1 = 4 &nbsp;&nbsp; الناتج 425</div></div>`, grid(6, [[348, 227], [156, 372], [485, 236], [579, 164], [67, 258], [396, 405]].map(x => vert(x[0], '+', x[1])))),
  sec('الطرح مع إعادة التسمية حتى المئات', `<div class="exv">${vert(532, '−', 257, 1)}<div>الآحاد: 2 أصغر من 7، آخذ عشرة فتصبح 12 − 7 = 5<br>العشرات: بقي 2، آخذ مئة فتصبح 12 − 5 = 7<br>المئات: بقي 4، 4 − 2 = 2 &nbsp;&nbsp; الناتج 275</div></div>`, grid(6, [[463, 128], [725, 381], [614, 256], [830, 475], [342, 87], [500, 236]].map(x => vert(x[0], '−', x[1])))),
  sec('أكبر وأصغر ويساوي', `أقارن المئات، ثم العشرات، ثم الآحاد. &nbsp; ${show(() => cmp(452, 425))}`, grid(4, [cmp(318, 381), cmp(607, 599), cmp(240, 240), cmp(99, 101), cmp(756, 765), cmp(830, 803), cmp(512, 512), cmp(478, 487)])),
], [
  sec('إيجاد العدد المفقود', 'في الجمع أطرح: ☐ + 30 = 80، إذن 80 − 30 = 50<br>في الطرح إذا فُقد العدد الأول أجمع: ☐ − 20 = 40، إذن 40 + 20 = 60', grid(3, ['_40 + 50 = 90', '26 + _34 = 60', '_200 + 300 = 500', '_75 − 25 = 50', '80 − _30 = 50', '700 − _400 = 300'].map(eq))),
  sec('أكمل النمط', 'أعرف كم يزيد العدد أو ينقص كل مرة: 100 ، 200 ، 300 (يزيد 100)', grid(2, ['10 20 30 _40 _50', '150 200 250 _300 _350', '225 230 235 _240 _245', '900 800 700 _600 _500', '342 352 362 _372 _382', '98 96 94 _92 _90'].map(pat))),
  sec('المئات والكتابة', '3 مئات + 4 مئات = 7 مئات &nbsp;&nbsp; وبالأرقام: 300 + 400 = 700', grid(1, [[2, '+', 5], [6, '+', 3], [9, '−', 4], [8, '−', 6]].map(([a, o, b]) => { const r = val(`${a} ${o} ${b}`), m = x => x === 2 ? 'مئتان' : 'مئات'; const t = (x, y) => x === 2 ? `<b>مئتان</b>` : `<b>${x} مئات</b>`; return `<div class="eq hn">${t(a)}<b>${o}</b>${t(b)}<b>=</b>${bx(r === 2 ? 'مئتان' : r + ' مئات', 'lg')}<b class="sp">بالأرقام:</b>${bx(a * 100)}<b>${o}</b>${bx(b * 100)}<b>=</b>${bx(r * 100)}</div>`; }))),
  sec('مسائل الجمع والطرح', 'المجموع والكل: أجمع. &nbsp;&nbsp; الباقي والفرق: أطرح.', grid(2, [word('في المكتبة 245 كتاباً عربياً و 138 كتاباً علمياً. ما مجموع الكتب؟', '245 + 138 = 383'), word('في المخزن 420 قلماً، وُزع منها 165 قلماً. كم قلماً بقي؟', '420 − 165 = 255'), word('قطف الفلاح 376 برتقالة صباحاً و 254 برتقالة مساءً. كم برتقالة قطف؟', '376 + 254 = 630'), word('في المدرسة 312 تلميذاً، حضر منهم 287 تلميذاً. كم تلميذاً غاب؟', '312 − 287 = 25')])),
]];
const G3 = () => [[
  sec('الجمع مع إعادة التسمية حتى عشرات الألوف', `<div class="exv">${vert(24657, '+', 13285, 1)}<div>أبدأ من الآحاد: 7 + 5 = 12، أكتب 2 وأحمل 1<br>العشرات: 1 + 5 + 8 = 14، أكتب 4 وأحمل 1<br>ثم أكمل المئات والألوف وعشرات الألوف. الناتج 37942</div></div>`, grid(4, [[3478, 2654], [12586, 7349], [45278, 23965], [36807, 28596]].map(x => vert(x[0], '+', x[1])))),
  sec('الطرح مع إعادة التسمية حتى عشرات الألوف', `<div class="exv">${vert(52364, '−', 17148, 1)}<div>الآحاد: 4 أصغر من 8، آخذ عشرة فتصبح 14 − 8 = 6<br>الألوف: 2 أصغر من 7، آخذ عشرة آلاف فتصبح 12 − 7 = 5<br>الناتج 35216. أتحقق بالجمع: 35216 + 17148 = 52364</div></div>`, grid(4, [[7352, 4618], [34725, 16483], [60430, 25178], [80000, 34526]].map(x => vert(x[0], '−', x[1])))),
  sec('أطرح العدد من العدد', 'أطرح 1250 من 4780: العدد الذي بعد «من» أكتبه أولاً، 4780 − 1250 = 3530', grid(2, [[2436, 8175], [15347, 42860], [968, 5000], [27654, 71320]].map(([b, a]) => `<div class="fr"><span>أطرح ${b} من ${a}</span>${eq(`_${a} − _${b} = _${a - b}`)}</div>`))),
], [
  sec('إيجاد العدد المفقود', '☐ + 1200 = 5000، أطرح: 5000 − 1200 = 3800 &nbsp;&nbsp; ☐ − 300 = 900، أجمع: 900 + 300 = 1200', grid(2, ['_3500 + 2500 = 6000', '4250 + _1750 = 6000', '_9200 − 3200 = 6000', '8000 − _4600 = 3400', '_12000 + 15000 = 27000', '30000 − _12500 = 17500'].map(eq))),
  sec('جدول ضرب العدد 2', 'الضرب في 2 يعني جمع العدد مع نفسه: 2 × 4 = 4 + 4 = 8', grid(5, ['2 × 1 = _2', '2 × 2 = _4', '2 × 3 = _6', '2 × 4 = _8', '2 × 5 = _10', '2 × 6 = _12', '2 × 7 = _14', '2 × 8 = _16', '2 × 9 = _18', '2 × 10 = _20'].map(eq)) + grid(4, ['2 × _6 = 12', '_9 × 2 = 18', '2 × _7 = 14', '_4 × 2 = 8'].map(eq))),
  sec('أكمل النمط', 'أطرح عددين متجاورين لأعرف مقدار الزيادة أو النقصان.', grid(2, ['2 4 6 _8 _10', '1000 2000 3000 _4000 _5000', '2350 2450 2550 _2650 _2750', '9000 8500 8000 _7500 _7000', '10000 20000 30000 _40000 _50000', '4120 4115 4110 _4105 _4100'].map(pat))),
  sec('مسائل الجمع والطرح', 'المجموع والكل: أجمع. &nbsp;&nbsp; الباقي والفرق وكم يزيد: أطرح.', grid(2, [word('أنتج معمل 12450 علبة عصير يوم الأحد و 9875 علبة يوم الاثنين. كم علبة أنتج في اليومين؟', '12450 + 9875 = 22325'), word('في المكتبة 8200 كتاب، أُعير منها 1365 كتاباً. كم كتاباً بقي؟', '8200 − 1365 = 6835'), word('زار المعرض 23480 زائراً في اليوم الأول و 18760 زائراً في اليوم الثاني. ما الفرق بين العددين؟', '23480 − 18760 = 4720'), word('مع حسن 4750 ديناراً، وأعطاه أبوه 3500 دينار. كم ديناراً صار معه؟', '4750 + 3500 = 8250')])),
]];
const N = ['الأول', 'الثاني', 'الثالث'];
const pages = (k, ans) => { A = ans; let no = 0; return [G1, G2, G3][k]().map((p, i) => `<div class="pg k${k + 1}"><div class="hd"><b>${ans ? 'إجابات ' : ''}مراجعة الرياضيات · الصف ${N[k]}</b><span>امتحان الأحد 27 / 12</span></div>${i || ans ? '' : '<div class="nm">الاسم: ................................................ &nbsp;&nbsp; الشعبة: ..............</div>'}${p.map(s => `<section><h2><em>${++no}</em>${s.t}</h2><div class="xm"><strong>${/\d/.test(s.ex.replace(/<[^>]*>/g, '')) ? 'مثال' : 'تذكّر'}</strong><div>${s.ex}</div></div><div class="ct">${s.b}</div></section>`).join('')}<div class="ft"><span>ابتدائية براعم كربلاء الأهلية</span><span>${i + 1} / 2</span></div></div>`).join(''); };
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
(async () => {
  const b = await chromium.launch();
  await Promise.all([0, 1, 2].flatMap(k => [0, 1].map(async ans => {
    const body = pages(k, !!ans); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
    await p.setContent(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${AR(body)}</body></html>`, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    const bad = await p.evaluate(() => [...document.querySelectorAll('.pg')].flatMap((e, i) => { const r = e.getBoundingClientRect(), o = []; if (e.scrollHeight > e.clientHeight + 1) o.push(`${i + 1} طول +${e.scrollHeight - e.clientHeight}`); e.querySelectorAll('.g>*').forEach(x => { if (x.scrollWidth > x.clientWidth + 1) o.push(`${i + 1} عرض ${x.textContent.slice(0, 30)}`); }); return o; }));
    if (bad.length) { console.log(k + 1, ans, bad); process.exitCode = 1; }
    await p.pdf({ path: path.join(__dirname, `${ans ? 'إجابات الرياضيات' : 'مراجعة الرياضيات'} - ${N[k]}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
  }))); await b.close();
})();
