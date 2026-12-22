// ملخّص مكثّف + أسئلة في نهايته (أسود وأبيض) · ملفّ الإجابات منفصل
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const path = require('path');
const { D } = require('./data'); const OUT = __dirname;
const AR = s => s.replace(/<style[\s\S]*?<\/style>|>([^<]*)(?=<)/g, (x, t) => t === undefined ? x : '>' + t.replace(/(\d)\.(\d)/g, '$1٫$2').replace(/%/g, '٪').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]));
const QN = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر'];
const ol = (a, c = '') => `<ol class="${c}">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const tbl = (h, r) => `<table><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${r.map(x => `<tr>${x.map((c, i) => `<td${i ? '' : ' class="h"'}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const box = (i, t, b) => `<section class="q"><h3><span>السؤال ${QN[i]} </span> ${t}</h3>${b}</section>`;
const sheetQ = ([t, title, x, y], i) => box(i, title,
  t === 'def' ? ol(x.map(a => a[0]), 'c4') : t === 'fill' ? ol(x.map(a => a[0]), 'c2') :
  t === 'ch' ? ol(x.map(a => `${a[0]} &nbsp;(&nbsp;${a[1].map(o => o.replace(/ /g, '&nbsp;')).join('&nbsp;، ')}&nbsp;)`), 'c2') : t === 'tf' ? ol(x.map(a => `(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) ${a[0]}`), 'c2') :
  t === 'why' ? ol(x.map(a => a[0]), 'c2') : t === 'cmp' ? tbl(x, y.map(r => [r[0], '', ''])) : `<div class="fg">${x}<div>${y.map(a => `<p>${a[0]} – ………………………</p>`).join('')}</div></div>`);
const ansQ = ([t, title, x, y], i) => box(i, title,
  t === 'ch' ? ol(x.map(a => `${a[0]}: <b>${a[1][a[2]]}</b>`), 'c2') : t === 'tf' ? ol(x.map(a => a[1] ? `<b>صح</b> – ${a[0]}` : `<b>خطأ</b> – ${a[0]}، والصحيح: <b>${a[2]}</b>`)) :
  t === 'fill' ? ol(x.map(a => `<b>${a[1]}</b>`), 'c3') : t === 'cmp' ? tbl(x, y) : t === 'fig' ? ol(y.map(a => a[1]), 'c4') : ol(x.map(a => `<b>${a[0]}:</b> ${a[1]}`)));
const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
@page{size:A4;margin:8mm 9mm}*{box-sizing:border-box;margin:0;padding:0}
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
.q{border:.35mm solid #000;border-radius:2mm;padding:1mm 3mm 1.4mm;margin-bottom:2.2mm;break-inside:avoid}
.q h3{font-size:11.5pt;font-weight:800;margin-bottom:.5mm}.q h3 span{background:#000;color:#fff;border-radius:1.5mm;padding:0 3mm;margin-left:3mm;font-weight:900}
.c3{display:grid;grid-template-columns:repeat(3,1fr);gap:0 7mm}.c2,.c4{display:grid;grid-template-columns:1fr 1fr;gap:0 8mm}.c4{grid-template-columns:repeat(4,1fr);gap:0 7mm}
.qs td:not(.h){height:9mm}.qs td,.qs th{width:33%}.fg{display:flex;justify-content:space-around;align-items:center}.fg .tg{margin:0;width:56mm}.fg p{line-height:2.1}
.pb{break-before:page}.gl{text-align:center;font-weight:900}`;
const head = (d, t) => `<div class="top"><div><h1>${t}</h1><small>${d.sub}</small></div><div class="s">ابتدائية براعم كربلاء الأهلية<br>العلوم · الصف ${d.name} · الشهر الثاني</div></div>`;
const html = (b, f) => AR(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${css.replace('var(--f)', f + 'pt')}</style></head><body>${b}</body></html>`);
(async () => {
  const b = await chromium.launch();
  const pdf = async (p, h) => { await p.setContent(h, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); const u = await p.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true }); return [u, (u.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length]; };
  const fit = async (mk, want, file) => { const p = await b.newPage(); for (let f = 12; f >= 8; f -= .2) { const [u, n] = await pdf(p, html(mk, f.toFixed(1))); if (n <= want) { require('fs').writeFileSync(path.join(OUT, file), u); return console.log(file, 'pages', n, 'font', f.toFixed(1)); } } throw Error('no fit ' + file); };
  const W = { 4: [2, 2, 2], 5: [2, 2, 2], 6: [2, 2, 2] };
  await Promise.all(Object.keys(D).map(async k => {
    const d = D[k], [ws, wq, wa] = W[k], n = d.name;
    await fit(head(d, 'ملخص مكثف مع الأسئلة') + `<div class="sum">${d.S.map(([t, h]) => `<div class="c"><h2>${t}</h2>${h}</div>`).join('')}</div>`, ws, `.s${k}.pdf`);
    await fit(`<div class="qs"><div class="bar">أسئلة الملخص</div>${d.Q.map(sheetQ).join('')}<div class="gl">بالتوفيق يا أبطال</div></div>`, wq, `.q${k}.pdf`);
    await fit(head(d, 'إجابات أسئلة الملخص') + d.Q.map(ansQ).join(''), wa, `إجابات ملخص العلوم - ${n}.pdf`);
    execSync(`pdfunite .s${k}.pdf .q${k}.pdf "ملخص العلوم - ${n}.pdf" && rm .s${k}.pdf .q${k}.pdf`, { cwd: OUT });
  }));
  await b.close();
})();
