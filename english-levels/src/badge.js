// باج تعريفيّ للتلميذ لكلّ محطّة (بحجم البطاقة 54×86 مم، عموديّ، بفتحة للشريط) بلون غلاف كتاب المحطّة
// كلّ صفحة A4 = ٩ باجات لمحطّة واحدة مع علامات قصّ؛ ٦ صفحات للمحطّات الستّ
// التشغيل: node src/badge.js → output/badges/station-badges-A4.pdf و badges-preview.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const ART = path.join(__dirname, '..', 'art');
const OUT = path.join(__dirname, '..', 'output', 'badges');
const img = p => `data:image/webp;base64,${fs.readFileSync(path.join(ART, p + '.webp')).toString('base64')}`;
const ST = [1, 2, 3, 4, 5, 6].map(n => require(`./s${n}data.js`).META);
// ألوان أغلفة المحطّات: أحمر، أزرق، أخضر، فيروزي، برتقالي، بنّي
const COL = ['#C62828', '#1E4FA8', '#1F7A3A', '#0E8A8C', '#E8740C', '#6D4C2F'];
const ar = n => '٠١٢٣٤٥٦٧٨٩'[n];
const GOLD = '#E9C46A';
const HEADS = [img('s1/head-adam'), img('s1/head-noor')];

const badge = (m, c) => `<div class="b" style="--c:${c}">
  <div class="top"><span class="slot"></span>
    <div class="en t1">English Stations</div><div class="t2">محطّات الإنكليزيّة</div>
    <div class="t3">مدارس براعم كربلاء الأهليّة</div></div>
  <div class="mid">
    <img class="hd l" src="${HEADS[0]}"><div class="num"><span class="en">STATION</span><b class="en">${m.n}</b></div><img class="hd r" src="${HEADS[1]}">
  </div>
  <div class="ttl en">${m.title}</div>
  <div class="ord">المحطّة ${m.ord}</div>
  <div class="f"><span class="en">Name</span><i></i><span>الاسم</span></div>
  <div class="f"><span class="en">Class</span><i></i><span>الصفّ</span></div>
  <div class="bot en">Here, we speak English!</div>
</div>`;

const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Fredoka:wght@500;600;700&display=swap');
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Cairo;direction:rtl}
.sheet{width:210mm;height:297mm;position:relative;break-after:page;display:grid;grid-template-columns:repeat(3,54mm);grid-template-rows:repeat(3,86mm);gap:6mm;justify-content:center;align-content:center}
.sheet:last-child{break-after:auto}
.cell{position:relative}
.cell:before,.cell:after{content:'';position:absolute;border-color:#9ca3af;border-style:solid;width:3mm;height:3mm}
.cell:before{top:-2.5mm;right:-2.5mm;border-width:0 .2mm .2mm 0}.cell:after{bottom:-2.5mm;left:-2.5mm;border-width:.2mm 0 0 .2mm}
.en{font-family:Fredoka;direction:ltr}
.b{width:54mm;height:86mm;border-radius:3.5mm;overflow:hidden;background:#fffdf7;display:flex;flex-direction:column;align-items:center;border:.25mm solid #d1d5db;text-align:center}
.top{width:100%;background:var(--c);color:#fff;padding:6.5mm 2mm 2.2mm;position:relative;border-bottom:1mm solid ${GOLD}}
.slot{position:absolute;top:2mm;left:50%;transform:translateX(-50%);width:13mm;height:2.8mm;border-radius:2mm;background:#fff;box-shadow:inset 0 0 0 .3mm rgba(0,0,0,.25)}
.t1{font-size:13.5pt;font-weight:700;line-height:1.1;color:#fff;text-shadow:0 .3mm 0 rgba(0,0,0,.25)}
.t2{font-size:8pt;font-weight:800;line-height:1.5;color:${GOLD}}
.t3{font-size:6.2pt;font-weight:700;line-height:1.3;opacity:.95}
.mid{display:flex;align-items:center;justify-content:center;gap:1.5mm;margin-top:2.6mm}
.hd{width:12mm;height:12mm;object-fit:contain}
.num{width:22mm;height:22mm;border-radius:50%;background:var(--c);border:1mm solid ${GOLD};box-shadow:0 0 0 .4mm var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;line-height:1}
.num span{font-size:5.3pt;font-weight:600;letter-spacing:.3mm}.num b{font-size:25pt;font-weight:700}
.ttl{margin-top:2mm;font-size:11.5pt;font-weight:700;color:var(--c);line-height:1.2}
.ord{font-size:7.5pt;font-weight:800;color:#374151;line-height:1.5}
.f{width:46mm;display:flex;align-items:flex-end;gap:1.2mm;margin-top:3.4mm;font-size:7.5pt;font-weight:800;color:#374151;direction:ltr}
.f i{flex:1;border-bottom:.3mm dashed #6b7280;height:4.5mm}
.f .en{font-weight:600}
.bot{margin-top:auto;width:100%;background:var(--c);color:#fff;font-size:8.3pt;font-weight:600;padding:1.4mm 0;border-top:.7mm solid ${GOLD}}`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const sheets = ST.map((m, i) => `<div class="sheet">${Array(9).fill(`<div class="cell">${badge(m, COL[i])}</div>`).join('')}</div>`).join('');
  const prev = `<div style="display:flex;gap:5mm;padding:5mm;background:#e5e7eb;width:max-content;direction:ltr">${ST.map((m, i) => badge(m, COL[i])).join('')}</div>`;
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 3 });
  await p.setContent(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${sheets}</body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.b')].some(b => b.scrollHeight > b.clientHeight + 1 || [...b.querySelectorAll('.ttl')].some(t => t.scrollWidth > t.clientWidth + 1)));
  if (over) throw 'badge overflow';
  await p.pdf({ path: path.join(OUT, 'station-badges-A4.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await p.setViewportSize({ width: 1400, height: 500 });
  await p.setContent(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${prev}</body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await (await p.$('body > div')).screenshot({ path: path.join(OUT, 'badges-preview.png') });
  await b.close(); console.log('ok');
})();
