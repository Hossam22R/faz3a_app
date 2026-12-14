// جدول امتحانات الشهر الثاني · أربع نسخ في ورقة A4 (أعلى: الأول–الثالث ×٢، أسفل: الرابع–السادس ×٢) · أبيض وأسود · مع توقيع المدير
// المخرجات في print/ (مستثناة من المستودع لأنها تحوي التوقيع)
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const SIG = path.join(__dirname, '../../signature/signature-black.png');
const sig = 'data:image/png;base64,' + fs.readFileSync(SIG).toString('base64');
const LOW = [['الأحد', '20/12/2026', 'اللغة العربية'], ['الاثنين', '21/12/2026', 'العلوم'], ['الثلاثاء', '22/12/2026', 'اللغة الإنكليزية'], ['الأربعاء', '23/12/2026', 'التربية الإسلامية + التربية الفنية'], ['الخميس', '24/12/2026', 'الرياضيات']];
const HIGH = [['الثلاثاء', '15/12/2026', 'التربية الإسلامية', 'للصفّين الرابع والخامس'], ['الخميس', '17/12/2026', 'اللغة العربية'], ['الأحد', '20/12/2026', 'اللغة الإنكليزية'], ['الاثنين', '21/12/2026', 'التربية الفنية'], ['الثلاثاء', '22/12/2026', 'الرياضيات'], ['الخميس', '24/12/2026', 'العلوم'], ['الأحد', '27/12/2026', 'الاجتماعيات']];
const dt = d => `<span class="dt">${d.split('/').map(x => `<span>${x}</span>`).join('<i>/</i>')}</span>`;
const tbl = (t, R) => `<div class="tb"><div class="th">الصفوف: ${t}</div><table><tr><th>اليوم</th><th>التاريخ</th><th>المادة</th></tr>
${R.map(([d, x, s, n]) => `<tr><td class="d">${d}</td><td>${dt(x)}</td><td class="s">${s}${n ? `<small>${n}</small>` : ''}</td></tr>`).join('')}</table></div>`;
const copy = (t, R) => `<div class="cp"><div class="fr"></div>
<div class="hd"><div class="sc">ابتدائية براعم كربلاء الأهلية</div><h1>جدول امتحانات الشهر الثاني</h1><div class="tg"><span>الفصل الأوّل</span><span>2026 / 2027</span></div></div>
<div class="tbs">${tbl(t, R)}</div>
<div class="ft"><div class="wish">نتمنّى لأبنائنا<br>التوفيق والنجاح</div><div class="sg"><img src="${sig}"><b>حسام الجنابي</b><span>مدير المدرسة</span></div></div>
</div>`;
const A = copy('الأوّل · الثاني · الثالث', LOW), B = copy('الرابع · الخامس · السادس', HIGH);
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
@page{size:A4;margin:0}body{margin:0;font-family:Cairo;color:#000}
.pg{width:210mm;height:297mm;display:flex;flex-direction:column;background:#fff;position:relative;overflow:hidden}
.row{display:flex;height:148.5mm}.vcut{width:0;border-left:.3mm dashed #000}
.cp{width:105mm;height:148.5mm;box-sizing:border-box;padding:7mm 7mm 6mm;position:relative;display:flex;flex-direction:column}
.fr{position:absolute;inset:3.5mm;border:.6mm solid #000;border-radius:3mm;pointer-events:none}
.fr::after{content:"";position:absolute;inset:1mm;border:.2mm solid #000;border-radius:2.2mm}
.cut{position:absolute;left:0;right:0;top:148.5mm;height:0;border-top:.3mm dashed #000;z-index:2}
.cut span{position:absolute;left:50%;top:-2.6mm;transform:translateX(-50%);background:#fff;padding:0 2mm;font-size:8pt;font-weight:700}
.hd{text-align:center;padding-top:1mm}
.sc{font-size:9pt;font-weight:800}
h1{margin:0;font-size:16pt;font-weight:900;line-height:1.25}
.tg{display:flex;justify-content:center;gap:3mm;margin-top:.5mm}
.tg span{border:.3mm solid #000;border-radius:3mm;padding:0 3mm;font-size:8pt;font-weight:800}
.tbs{display:grid;grid-template-columns:1fr;gap:4mm;margin-top:2.5mm;align-items:start;padding:0 1mm}
.th{background:#000;color:#fff;text-align:center;font-size:10.5pt;font-weight:900;border-radius:2mm 2mm 0 0;padding:.3mm 0}
table{width:100%;border-collapse:collapse;border:.4mm solid #000}
th{font-size:9pt;font-weight:900;background:#E8E8E8;border-bottom:.35mm solid #000;padding:.6mm 0}
td{font-size:10.5pt;font-weight:800;border-top:.2mm solid #999;padding:2mm 1.5mm;text-align:center;line-height:1.35}
td.d{font-weight:900}td.s{text-align:right}
td small{display:block;font-size:7pt;font-weight:700}
th+th,td+td{border-right:.2mm solid #999}
.dt{display:inline-flex;gap:.8mm;direction:rtl}.dt i{font-style:normal}
.ft{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;padding:0 2mm}
.wish{line-height:1.5;font-size:8.5pt;font-weight:800;padding-bottom:2mm}
.sg{display:flex;flex-direction:column;align-items:center;line-height:1.2}
.sg img{height:15mm;margin-bottom:.5mm}.sg b{font-size:10pt;font-weight:900}.sg span{font-size:7.5pt;font-weight:700}
</style></head><body><div class="pg"><div class="row">${A}<div class="vcut"></div>${A}</div><div class="cut"><span>✂ قصّ هنا</span></div><div class="row">${B}<div class="vcut"></div>${B}</div></div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const gap = await p.evaluate(() => [...document.querySelectorAll('.cp')].map(c => Math.round((c.querySelector('.ft').getBoundingClientRect().top - Math.max(...[...c.querySelectorAll('.tb')].map(t => t.getBoundingClientRect().bottom))) / 3.7795)));
  console.log('tables→footer mm', gap); if (gap.some(g => g < 2)) throw new Error('overlap');
  fs.mkdirSync(path.join(__dirname, 'print'), { recursive: true });
  await p.pdf({ path: path.join(__dirname, 'print', 'exam-schedule-month2-4up.pdf'), format: 'A4', printBackground: true });
  await p.screenshot({ path: path.join(__dirname, 'print', 'exam-schedule-month2-4up.png') });
  await b.close();
})();
