// جدول الدروس التدريبية والنموذجية · A4 عرضي · node build.js
const { chromium } = require('playwright'), path = require('path');
const R = [['الأحد', 'اللغة العربية', 'الرابع', 'تغير حالات الماء: التبخر والتكاثف'], ['الثلاثاء', 'الرياضيات', 'الخامس', 'الفلزات واللافلزات: التوصيل للكهرباء'], ['الخميس', 'اللغة الإنكليزية', 'السادس', 'الهيكل العظمي والمفاصل']];
const f = (l, v) => `<div class="f"><b>${l}:</b>${v ? `<span>${v}</span>` : '<i></i>'}</div>`;
const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=block');
@page{size:A4 landscape;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font-family:Cairo;font-weight:600;color:#17322a;width:297mm;height:209mm;padding:10mm 12mm 7mm;display:flex;flex-direction:column;gap:4mm;-webkit-print-color-adjust:exact}
.hd{display:flex;justify-content:space-between;align-items:center;background:#0f5a43;color:#fff;border-radius:4mm;padding:3mm 8mm}h1{font-size:23pt;font-weight:900;line-height:1.5}.hd div{font-size:13pt;font-weight:800;text-align:left;line-height:1.6}
table{width:100%;flex:1;border-collapse:separate;border-spacing:0 2.5mm;table-layout:fixed}th{background:#e3efe9;font-size:16pt;font-weight:900;padding:2mm;line-height:1.4}th small{display:block;font-size:11pt;font-weight:700}th:first-child{border-radius:0 3mm 3mm 0}th:last-child{border-radius:3mm 0 0 3mm}
td{border:.4mm solid #0f5a43;border-right-width:0;padding:2mm 5mm;vertical-align:middle}td:first-child{background:#0f5a43;color:#fff;text-align:center;border-radius:0 3mm 3mm 0}td:last-child{border-radius:3mm 0 0 3mm}
.d{font-size:20pt;font-weight:900;line-height:1.4}.dt{font-size:13pt;font-weight:700;margin:2mm auto 0;background:#fff;color:#17322a;border-radius:2mm;width:36mm;line-height:9mm}.s{font-size:16pt;font-weight:900;color:#0f5a43;line-height:1.5}.f{display:flex;gap:2mm;align-items:flex-end;font-size:12pt;line-height:1.5;margin-top:1mm}.f i{flex:1;border-bottom:.35mm dotted #17322a;height:6mm}.f b{font-weight:800;white-space:nowrap}.r{display:flex;gap:4mm}.r .f{flex:1}
.ft{text-align:center;font-size:10pt;font-weight:700}</style></head><body>
<div class="hd"><h1>جدول الدروس التدريبية والنموذجية</h1><div>ابتدائية براعم كربلاء الأهلية<br>الأحد · الثلاثاء · الخميس</div></div>
<table><colgroup><col style="width:42mm"><col><col></colgroup><tr><th>اليوم</th><th>الدرس التدريبي<small>في الصف، بحضور الملاك التدريسي</small></th><th>الدرس النموذجي<small>في المختبر، المعلم مع تلاميذه</small></th></tr>
${R.map(([d, s, g, t]) => `<tr><td><div class="d">${d}</div><div class="dt">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div></td><td><div class="s">${s}</div>${f('المعلم')}<div class="r">${f('الصف')}${f('الحصة')}</div>${f('الدرس')}</td><td><div class="s">العلوم</div>${f('المعلم')}<div class="r">${f('الصف', g)}${f('الحصة')}</div>${f('الدرس', t)}</td></tr>`).join('')}</table>
<div class="ft">حسام الجنابي · مدير المدرسة · ابتدائية براعم كربلاء الأهلية</div></body></html>`;
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1123, height: 794 }, deviceScaleFactor: 2 });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  console.log(await p.evaluate(() => [document.documentElement.scrollHeight, document.documentElement.scrollWidth]));
  const o = path.join(__dirname, 'جدول الدروس التدريبية والنموذجية');
  await p.pdf({ path: o + '.pdf', preferCSSPageSize: true, printBackground: true }); await p.screenshot({ path: o + '.png' }); await b.close(); })();
