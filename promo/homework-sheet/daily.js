// سجلّ الواجبات اليومي · أبيض وأسود · وجهان A4 لكلّ يوم (الصفوف ١–٣ ثم ٤–٦) · ٦ حصص لكلّ صف وسطر واجب لكلّ حصّة
const path = require('path'); const { chromium } = require('playwright');
const GR = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'];
const P = ['١', '٢', '٣', '٤', '٥', '٦'];
const block = g => `<div class="gb"><div class="gl"><span>الصف</span><b>${g}</b></div>
<table><tr><th class="c1">الحصة</th><th class="c2">المادة</th><th>الواجب البيتي</th></tr>
${P.map(p => `<tr><td class="c1">${p}</td><td class="c2"></td><td class="hw"></td></tr>`).join('')}</table></div>`;
const page = (gs, n) => `<section class="pg">
<div class="hd"><div class="sch">ابتدائية براعم كربلاء الأهلية</div><h1>سجلّ الواجبات اليومي</h1><div class="pn">${n === 1 ? 'الصفوف: الأول – الثالث' : 'الصفوف: الرابع – السادس'}</div></div>
<div class="meta"><div>اليوم: <i></i></div><div>التاريخ: <i class="d"></i> / <i class="d"></i> / <i class="y"></i></div></div>
${gs.map(block).join('')}
${n === 2 ? `<div class="ft"><div>توقيع المعلم: <i></i></div><div class="note">يُرسَل الواجب البيتي إلى التلاميذ في نهاية اليوم الدراسي</div><div>اعتماد الإدارة: <i></i></div></div>` : '<div class="ft1">تابع الصفوف الرابع – السادس في الوجه الثاني ←</div>'}
</section>`;
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
@page{size:A4;margin:0}body{margin:0;font-family:Cairo;color:#000}
.pg{width:210mm;height:297mm;box-sizing:border-box;padding:9mm 10mm 8mm;page-break-after:always;display:flex;flex-direction:column;gap:3mm;background:#fff}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border:.6mm solid #000;border-radius:3mm;padding:1.5mm 4mm}
.sch{font-size:10.5pt;font-weight:800}
h1{margin:0;font-size:19pt;font-weight:900;line-height:1.3;padding:0 6mm;border-right:.3mm solid #000;border-left:.3mm solid #000}
.pn{justify-self:end;font-size:10.5pt;font-weight:800}
.meta{display:flex;justify-content:space-between;font-size:12pt;font-weight:800;padding:0 2mm}
.meta i{display:inline-block;width:45mm;border-bottom:.3mm dotted #000}.meta i.d{width:10mm}.meta i.y{width:16mm}
.gb{flex:1;display:flex;border:.6mm solid #000;border-radius:2.5mm;overflow:hidden}
.gl{width:21mm;border-left:.6mm solid #000;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000;color:#fff}
.gl span{font-size:10pt;font-weight:700}.gl b{font-size:15pt;font-weight:900;line-height:1.3}
table{flex:1;border-collapse:collapse;table-layout:fixed}
th{font-size:10pt;font-weight:900;height:6.5mm;border-bottom:.5mm solid #000;background:#E6E6E6}
th,td{border-left:.3mm solid #000}th:last-child,td:last-child{border-left:none}
td{border-bottom:.25mm solid #777;font-size:11pt;font-weight:900;text-align:center}
tr:last-child td{border-bottom:none}
.c1{width:13mm}.c2{width:32mm}
td.hw{background:linear-gradient(transparent calc(50% - .15mm),#BBB calc(50% - .15mm),#BBB calc(50% + .15mm),transparent calc(50% + .15mm))}
.ft{display:grid;grid-template-columns:1fr auto 1fr;gap:4mm;align-items:center;font-size:10pt;font-weight:800}
.ft i{display:inline-block;width:30mm;border-bottom:.3mm dotted #000}.ft div:last-child{justify-self:end}
.ft .note{border:.4mm solid #000;border-radius:5mm;padding:.5mm 4mm;font-size:9pt}
.ft1{text-align:left;font-size:9.5pt;font-weight:800}
</style></head><body>${page(GR.slice(0, 3), 1)}${page(GR.slice(3), 2)}</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => [...document.querySelectorAll('.pg')].filter(g => g.scrollHeight > g.clientHeight + 1).length);
  if (bad) throw new Error('overflow ' + bad);
  console.log('row mm', await p.evaluate(() => (document.querySelector('td.hw').getBoundingClientRect().height / 3.7795).toFixed(1)));
  await p.pdf({ path: path.join(__dirname, 'homework-log-daily.pdf'), format: 'A4', printBackground: true });
  const els = await p.$$('.pg'); for (const [i, e] of els.entries()) await e.screenshot({ path: path.join(__dirname, `daily-p${i + 1}.png`) });
  await b.close();
})();
