// ورقة كتابة الواجبات الأسبوعية · ٦ صفوف × (الأحد–الخميس) × ٦ حصص · هوية براعم كربلاء · A4 أفقي
const path = require('path'); const { chromium } = require('playwright');
const GR = [['الأول', '#1F3B2D'], ['الثاني', '#1E2F4A'], ['الثالث', '#7A1212'], ['الرابع', '#3B2A1A'], ['الخامس', '#1F3B2D'], ['السادس', '#1E2F4A']];
const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];
const P = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة'];
const page = ([g, c]) => `<section class="pg" style="--c:${c}">
<div class="hd">
 <div class="sch"><b>ابتدائية براعم كربلاء الأهلية</b><span>سجلّ الواجبات اليومية</span></div>
 <div class="ttl">ورقة الواجبات الأسبوعية<em>الصف ${g}</em></div>
 <div class="info"><div>الشعبة: <i></i></div><div>الأسبوع من <i class="s"></i> إلى <i class="s"></i></div></div>
</div>
<table>
<colgroup><col style="width:21mm">${P.map(() => '<col>').join('')}<col style="width:22mm"></colgroup>
<tr><th>اليوم</th>${P.map((p, i) => `<th>الحصة ${p}</th>`).join('')}<th>توقيع وليّ الأمر</th></tr>
${DAYS.map(d => `<tr><td class="day"><b>${d}</b><span>/&nbsp;&nbsp;&nbsp;&nbsp;/</span></td>${P.map(() => `<td class="cell"><div class="sub">المادة:</div><div class="ln"></div><div class="ln"></div><div class="ln"></div></td>`).join('')}<td class="sig"></td></tr>`).join('')}
</table>
<div class="ft"><span>ملاحظات المعلّم: <i></i></span><b>واجبُ اليوم… نجاحُ الغد ⭐</b></div>
</section>`;
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;800;900&display=swap');
@page{size:A4 landscape;margin:0}body{margin:0;font-family:Cairo;color:#1A1511}
.pg{width:297mm;height:210mm;box-sizing:border-box;padding:8mm 9mm 7mm;background:#FBF5E6;page-break-after:always;display:flex;flex-direction:column;position:relative;overflow:hidden}
.pg::before{content:"";position:absolute;inset:3.5mm;border:1.2mm solid var(--c);border-radius:4mm;pointer-events:none}
.pg::after{content:"";position:absolute;inset:5.5mm;border:.3mm solid #C9A45C;border-radius:3mm;pointer-events:none}
.hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6mm;padding:1.5mm 4mm 2.5mm}
.sch b{display:block;font-size:15pt;font-weight:900;color:var(--c);line-height:1.3}.sch span{font-size:10pt;font-weight:700;color:#4A3A28}
.ttl{text-align:center;background:var(--c);color:#F6E3A1;border-radius:3mm;padding:1mm 9mm 1.5mm;font-size:17pt;font-weight:900;line-height:1.35;box-shadow:0 1mm 0 #C9A45C}
.ttl em{display:block;font-style:normal;font-size:12pt;color:#fff;font-weight:800}
.info{justify-self:end;font-size:10.5pt;font-weight:800;color:#4A3A28;line-height:2}
.info i{display:inline-block;width:28mm;border-bottom:.3mm dashed #4A3A28;margin-right:1mm}.info i.s{width:20mm}
table{flex:1;width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;background:#fff;border:.5mm solid var(--c);border-radius:2.5mm;overflow:hidden}
th{background:#F4E8CB;color:var(--c);font-size:10.5pt;font-weight:900;height:8mm;border-bottom:.5mm solid var(--c);border-left:.3mm solid #E8D5AE}
th:last-child,td:last-child{border-left:none}
td{border-left:.3mm solid #E8D5AE;border-bottom:.3mm solid #E8D5AE;vertical-align:top;padding:1mm 2mm}
tr:last-child td{border-bottom:none}
td.day{background:#F4E8CB;text-align:center;vertical-align:middle;color:var(--c)}
td.day b{display:block;font-size:12pt;font-weight:900}td.day span{font-size:9pt;color:#4A3A28;letter-spacing:1px}
.sub{font-size:8.5pt;font-weight:800;color:#7A1212;border-bottom:.3mm solid #C9A45C;padding-bottom:.5mm;margin-bottom:.5mm;height:5mm}
.ln{height:6.6mm;border-bottom:.25mm dotted #B9A57E}
td.sig{background:repeating-linear-gradient(135deg,#FFFDF7 0 3mm,#FBF5E6 3mm 6mm)}
.ft{display:flex;justify-content:space-between;align-items:center;padding:2mm 3mm 0;font-size:10pt;font-weight:800;color:#4A3A28}
.ft i{display:inline-block;width:150mm;border-bottom:.3mm dashed #4A3A28}
.ft b{color:var(--c);font-size:11pt}
</style></head><body>${GR.map(page).join('')}</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1123, height: 794 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => [...document.querySelectorAll('.pg')].filter(g => g.scrollHeight > g.clientHeight + 1).length);
  if (bad) throw new Error('overflow ' + bad);
  await p.pdf({ path: path.join(__dirname, 'homework-sheets.pdf'), width: '297mm', height: '210mm', printBackground: true });
  const el = await p.$('.pg'); await el.screenshot({ path: path.join(__dirname, 'preview-grade1.png') });
  await b.close(); console.log('ok');
})();
