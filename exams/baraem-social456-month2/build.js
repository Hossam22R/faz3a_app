// الاجتماعيات: ملخّص مكثّف + أسئلة (أسود وأبيض) · ملفّ الإجابات منفصل
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const path = require('path');
const { D } = require('./data'); const OUT = __dirname;
const AR = s => s.replace(/<style[\s\S]*?<\/style>|>([^<]*)(?=<)/g, (x, t) => t === undefined ? x : '>' + t.replace(/(\d)\.(\d)/g, '$1٫$2').replace(/%/g, '٪').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]));
const QN = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر'];
const ol = (a, c = '') => `<ol class="${c}">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const tbl = (h, r) => `<table><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${r.map(x => `<tr>${x.map((c, i) => `<td${i ? '' : ' class="h"'}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const box = (i, t, b) => `<section class="q"><h3><span>السؤال ${QN[i]} </span> ${t}</h3>${b}</section>`;
const LT = 'أبجدهوزح';
const perm = x => { const n = x.length, k = n === 6 ? [3, 0, 5, 1, 2, 4] : [4, 2, 7, 5, 0, 6, 1, 3]; return k.map(j => x[j]); };
const sheetQ = ([t, title, x, y], i) => box(i, title,
  t === 'map' ? '' : t === 'mt' ? `<div class="mt"><div>${x.map((a, j) => `<p><b>${j + 1}</b> – ${a[0]} (&nbsp;&nbsp;&nbsp;&nbsp;)</p>`).join('')}</div><div>${perm(x).map((a, j) => `<p><b>${LT[j]}</b> – ${a[1]}</p>`).join('')}</div></div>` :
  t === 'def' ? ol(x.map(a => a[0]), 'c4') : t === 'fill' ? ol(x.map(a => a[0].replace(/______([.]?)/g, '<span class="nb"><i class="u"></i>$1</span>').replace(/ و<span class="nb">/g, ' <span class="nb">و')), 'c2') :
  t === 'ch' ? ol(x.map(a => `${a[0]} <span class="op">( ${a[1].join(' ، ')} )</span>`), 'c2') : t === 'tf' ? ol(x.map(a => `(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) ${a[0]}`), 'c2') :
  t === 'why' || t === 'en' ? ol(x.map(a => a[0]), 'c2') : t === 'cmp' ? tbl(x, y.map(r => r.map((c, i) => i ? '' : c))) : `<div class="fg">${x}<div>${y.map(a => `<p>${a[0]} – ………………………</p>`).join('')}</div></div>`);
const ansQ = ([t, title, x, y], i) => box(i, title,
  t === 'map' ? x : t === 'mt' ? ol(x.map(a => `${a[0]}: <b>${LT[perm(x).indexOf(a)]} – ${a[1]}</b>`), 'c2') :
    t === 'ch' ? ol(x.map(a => `${a[0]}: <b>${a[1][a[2]]}</b>`), 'c2') : t === 'tf' ? ol(x.map(a => a[1] ? `<b>صح</b> – ${a[0]}` : `<b>خطأ</b> – ${a[0]}، والصحيح: <b>${a[2]}</b>`), 'c2') :
  t === 'fill' ? ol(x.map(a => `<b>${a[1]}</b>`), 'c2') : t === 'cmp' ? tbl(x, y) : t === 'fig' ? ol(y.map(a => a[1]), 'c4') : ol(x.map(a => `<b>${/[؟]$/.test(a[0]) ? a[0] : a[0].replace(/\.$/, '') + ':'}</b> ${a[1]}`)));
const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
@page{size:A4;margin:8mm 9mm 11mm;@bottom-center{content:'حسام الجنابي · مدير المدرسة · ابتدائية براعم كربلاء الأهلية';font:700 7.5pt Cairo;color:#333}}
.mt{display:grid;grid-template-columns:1fr 1fr;gap:0 8mm}.gt{font-size:13pt;font-weight:900;text-align:center;border:.7mm double #000;border-radius:2mm;margin:1mm 0 2mm;line-height:1.6;break-after:avoid}.gp+.gp{break-before:page}.op{display:inline-block}.nb{white-space:nowrap}.u{display:inline-block;width:19mm;border-bottom:.35mm dotted #000}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Cairo;color:#000;font-size:var(--f);line-height:1.6;font-weight:600}b{font-weight:900}
.top{display:flex;justify-content:space-between;align-items:center;border:.7mm solid #000;border-radius:3mm;padding:1.5mm 5mm;margin-bottom:2.5mm}
.top h1{font-size:16pt;font-weight:900;line-height:1.3}.top small{display:block;font-size:9.5pt;font-weight:700}.top .s{text-align:left;font-size:10.5pt;font-weight:800;white-space:nowrap}
.sum{columns:2;column-gap:4mm;column-fill:balance}
.c{border:.35mm solid #000;border-radius:2mm;margin-bottom:2.2mm;break-inside:avoid;overflow:hidden;padding:0 2.5mm 1.2mm}
.c h2{background:#000;color:#fff;font-size:11pt;font-weight:900;margin:0 -2.5mm 1mm;padding:0 3mm;line-height:1.65}
ul{padding-right:4mm;list-style:'• '}ol{padding-right:7mm;list-style-type:arabic-indic}li::marker{font-weight:900}
.w{border-bottom:.2mm dashed #888;padding:.2mm 0}.w:last-child{border:0}
table{width:100%;border-collapse:collapse;margin:1mm 0}th,td{border:.3mm solid #000;padding:.2mm 1.5mm;text-align:center;font-size:.95em;line-height:1.5}th,.h{font-weight:900;background:#e4e4e4}
.cy{display:flex;flex-wrap:wrap;align-items:center;gap:.8mm 1mm;margin:1mm 0}.cy span{border:.3mm solid #000;border-radius:5mm;padding:0 2mm;font-weight:800;font-size:.93em}.cy i{font-style:normal;font-weight:900}
.tg{display:block;width:62mm;margin:1mm auto 0}
.bar{display:flex;align-items:center;gap:3mm;font-size:14pt;font-weight:900;margin:0 0 2mm}.bar::before,.bar::after{content:'';flex:1;border-top:.7mm solid #000}
.q{border:.35mm solid #000;border-radius:2mm;padding:1mm 3mm 1.4mm;margin-bottom:2.2mm;box-decoration-break:clone;-webkit-box-decoration-break:clone}.q li,.q tr,.mt{break-inside:avoid}
.q h3{break-after:avoid;font-size:11.5pt;font-weight:800;margin-bottom:.5mm}.q h3 span{background:#000;color:#fff;border-radius:1.5mm;padding:0 3mm;margin-left:3mm;font-weight:900}
.c3{display:grid;grid-template-columns:repeat(3,1fr);gap:0 7mm}.c2,.c4{display:grid;grid-template-columns:1fr 1fr;gap:0 8mm}.c4{grid-template-columns:repeat(4,1fr);gap:0 7mm}
.qs table{table-layout:fixed}.qs td:not(.h){height:10mm}.fg{display:flex;justify-content:space-around;align-items:center}.fg .tg{margin:0;width:56mm}.fg p{line-height:2.1}
.st{font-weight:800;font-size:.95em;margin:-1mm 0 0}.gl{text-align:center;font-weight:900}`;
const head = (d, t) => `<div class="top"><div><h1>${t}</h1><small>${d.sub}</small></div><div class="s">ابتدائية براعم كربلاء الأهلية<br>الاجتماعيات · الصف ${d.name} · الشهر الثاني</div></div>`;
const html = (b, f) => AR(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${css.replace('var(--f)', f + 'pt')}</style></head><body>${b}</body></html>`);
(async () => {
  const b = await chromium.launch();
  const fit = async (mk, want, file) => {
    const p = await b.newPage(); await p.setContent(html(mk, 13), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    for (let f = 13; f >= 8; f -= .2) {
      await p.evaluate(v => { document.body.style.fontSize = v + 'pt'; }, f.toFixed(1));
      const u = await p.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true }), n = (u.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
      if (n <= want) { require('fs').writeFileSync(path.join(OUT, file), u); return console.log(file, 'pages', n, 'font', f.toFixed(1)); }
    } throw Error('no fit ' + file); };
  await Promise.all(Object.keys(D).map(async k => {
    const d = D[k], [ws, wq, wa] = d.W, n = d.name;
    await Promise.all([fit(head(d, 'ملخص مكثف مع الأسئلة') + (d.star ? '<p class="st">★ سؤال وزاري</p>' : '') + d.G.map(([g, S]) => `<div class="${d.one ? '' : 'gp'}"><div class="gt">${g}</div><div class="sum">${S.map(([t, h]) => `<div class="c"><h2>${t}</h2>${h}</div>`).join('')}</div></div>`).join('').replace(/ ★/g, '&nbsp;★'), ws, `.s${k}.pdf`),
    fit(`<div class="qs"><div class="bar">أسئلة الملخص</div>${d.Q.map(sheetQ).join('')}<div class="gl">بالتوفيق يا أبطال</div></div>`, wq, `.q${k}.pdf`),
    fit(head(d, 'إجابات أسئلة الملخص') + d.Q.map(ansQ).join(''), wa, `إجابات ملخص الاجتماعيات - ${n}.pdf`)]);
    execSync(`pdfunite .s${k}.pdf .q${k}.pdf "ملخص الاجتماعيات - ${n}.pdf" && rm .s${k}.pdf .q${k}.pdf`, { cwd: OUT });
  }));
  await b.close();
})();
