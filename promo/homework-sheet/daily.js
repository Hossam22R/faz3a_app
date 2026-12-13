// سجلّ الواجبات اليومي · أبيض وأسود · ورقة A4 واحدة لكلّ يوم · ٦ صفوف × ٦ حصص وسطر واجب لكلّ حصّة
const path = require('path'); const { chromium } = require('playwright');
const GR = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'];
const P = ['١', '٢', '٣', '٤', '٥', '٦'];
const block = g => `<div class="gb"><div class="gl"><span>الصف</span><b>${g}</b></div>
<table><tr><th class="c1">الحصة</th><th class="c2">المادة</th><th>الواجب البيتي</th></tr>
${P.map(p => `<tr><td class="c1">${p}</td><td class="c2"></td><td class="hw"></td></tr>`).join('')}</table></div>`;
const page = (gs, n) => `<section class="pg">
<div class="hd"><div class="sch">ابتدائية براعم كربلاء الأهلية</div><h1>سجلّ الواجبات اليومي</h1><div class="meta"><div>اليوم: <i></i></div><div>التاريخ: <i class="d"></i> / <i class="d"></i> / <i class="y"></i></div></div></div>
${gs.map(block).join('')}
${n === 1 ? `<div class="ft"><div>توقيع المعلم: <i></i></div><div class="note">يُرسَل الواجب البيتي إلى التلاميذ في نهاية اليوم الدراسي</div><div>اعتماد الإدارة: <i></i></div></div>` : '<div class="ft1">تابع الصفوف الرابع – السادس في الوجه الثاني ←</div>'}
</section>`;
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
@page{size:A4;margin:0}body{margin:0;font-family:Cairo;color:#000}
.pg{width:210mm;height:297mm;box-sizing:border-box;padding:6mm 7mm 5mm;display:flex;flex-direction:column;gap:1.8mm;background:#fff}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border:.5mm solid #000;border-radius:2.5mm;padding:.5mm 3mm}
.sch{font-size:10.5pt;font-weight:800}
h1{margin:0;font-size:16pt;font-weight:900;line-height:1.3;padding:0 6mm;border-right:.3mm solid #000;border-left:.3mm solid #000}
.pn{justify-self:end;font-size:10.5pt;font-weight:800}
.meta{justify-self:end;font-size:9.5pt;font-weight:800;line-height:1.6}
.meta i{display:inline-block;width:30mm;border-bottom:.3mm dotted #000}.meta i.d{width:10mm}.meta i.y{width:16mm}
.gb{flex:1;display:flex;border:.45mm solid #000;border-radius:2.5mm;overflow:hidden}
.gl{width:18mm;border-left:.45mm solid #000;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000;color:#fff}
.gl span{font-size:8.5pt;font-weight:700}.gl b{font-size:11.5pt;font-weight:900;line-height:1.3}
table{flex:1;height:100%;border-collapse:collapse;table-layout:fixed}
th{font-size:8.5pt;font-weight:900;height:4.6mm;line-height:1;border-bottom:.35mm solid #000;background:#E6E6E6}
th,td{border-left:.2mm solid #999}th:last-child,td:last-child{border-left:none}
td{padding:0;line-height:1;border-bottom:.15mm solid #C8C8C8;font-size:9.5pt;font-weight:900;text-align:center}
tr:last-child td{border-bottom:none}
.c1{width:10mm}.c2{width:28mm}

.ft{display:grid;grid-template-columns:1fr auto 1fr;gap:4mm;align-items:center;font-size:9pt;font-weight:800}
.ft i{display:inline-block;width:30mm;border-bottom:.3mm dotted #000}.ft div:last-child{justify-self:end}
.ft .note{border:.3mm solid #000;border-radius:5mm;padding:0 4mm;font-size:8.5pt}
.ft1{text-align:left;font-size:9.5pt;font-weight:800}
</style></head><body>${page(GR, 1)}</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => [...document.querySelectorAll('.pg')].filter(g => g.scrollHeight > g.clientHeight + 1).length + [...document.querySelectorAll('.gb')].filter(g => g.querySelector('table').getBoundingClientRect().bottom > g.getBoundingClientRect().bottom + 1 || g.querySelector('.gl b').scrollWidth > g.querySelector('.gl').clientWidth).length);
  if (bad) throw new Error('overflow ' + bad);
  console.log('row mm', await p.evaluate(() => (document.querySelector('td.hw').getBoundingClientRect().height / 3.7795).toFixed(1)));
  await p.pdf({ path: path.join(__dirname, 'homework-log-daily.pdf'), format: 'A4', printBackground: true });
  const els = await p.$$('.pg'); for (const [i, e] of els.entries()) await e.screenshot({ path: path.join(__dirname, `daily-p${i + 1}.png`) });
  await b.close();
})();
