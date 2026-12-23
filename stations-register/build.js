// سجل تبليغات محطات اللغة الإنكليزية (براعم كربلاء) · A4
// غلاف، فهرس، التبليغ الأول، ثم تبليغات فارغة. قوائم أسماء التلاميذ لا تُحفظ في المستودع لأنه عام.
// التشغيل: node stations-register/build.js
const path = require('path'); const { chromium } = require('playwright');
const AR = s => s.replace(/>[^<]*</g, t => t.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]));
const ST = [['1', 'Hello, English!', '#C62828'], ['2', 'My World', '#1E4FA8'], ['3', 'Our World', '#1F7A3A'], ['4', 'Big World', '#0E8A8C'], ['5', 'Explorers', '#E8740C'], ['6', 'Ready for the World', '#6D4C2F']];
const BLANK = 10, SIG = 16;
const rows = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1)).join('');
const T1 = ['يلتزم المعلم بمحطته والوقت المحدد لها', 'يسجل حضور التلاميذ وغيابهم في كل لقاء', 'يستمر فحص المستويات حتى يكتمل لجميع التلاميذ', 'لا ينقل التلميذ من محطة إلى أخرى إلا بعلم الإدارة', 'يعتمد المنهج الرسمي لكل محطة بعد إكمال الفحص وتبليغكم به', 'تدون الملاحظات والاحتياجات وترفع إلى الإدارة'];
const sig = `<table class="sg"><tr><th style="width:5%">ت</th><th style="width:22%">الاسم</th><th style="width:8.5%">المحطة</th><th style="width:14%">التوقيع</th><th class="g"></th><th style="width:5%">ت</th><th style="width:22%">الاسم</th><th style="width:8.5%">المحطة</th><th style="width:14%">التوقيع</th></tr>${rows(SIG / 2, i => `<tr><td>${i}</td><td></td><td></td><td></td><td class="g"></td><td>${i + SIG / 2}</td><td></td><td></td><td></td></tr>`)}</table>`;
const notice = (no, subj, body) => `<div class="pg"><header><div><b>ابتدائية براعم كربلاء الأهلية</b><span>سجل تبليغات محطات اللغة الإنكليزية</span></div><div class="no"><p>رقم التبليغ: <b>${no}</b></p><p>التاريخ: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p></div></header>
<h2>إلى الملاك المكلف بمحطات اللغة الإنكليزية</h2><div class="sj"><b>الموضوع:</b> <span>${subj}</span></div><div class="bd">${body}</div>
<div class="mg"><b>حسام الجنابي</b><span>مدير المدرسة</span></div><h3>اطلعت على التبليغ وألتزم بما جاء فيه</h3>${sig}</div>`;
const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;800;900&display=block');@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font-family:Cairo;direction:rtl;color:#111;-webkit-print-color-adjust:exact}
.pg{width:210mm;height:297mm;padding:13mm 20mm 12mm 14mm;page-break-after:always;overflow:hidden;display:flex;flex-direction:column}
header{display:flex;justify-content:space-between;align-items:center;border:.5mm solid #111;border-radius:2.5mm;padding:2.5mm 5mm}header b{font-size:14pt;font-weight:900;display:block}header span{font-size:11pt;font-weight:700}.no p{font-size:11.5pt;font-weight:700}.no b{display:inline;font-size:13pt}
h2{font-size:15pt;font-weight:900;text-align:center;margin:4mm 0 2.5mm}.sj{font-size:12.5pt;display:flex;gap:2mm}.sj span{flex:1;border-bottom:.35mm dotted #333;font-weight:700}
.bd{flex:1;margin-top:3mm;display:flex;flex-direction:column}.bd ol{padding-right:8mm;list-style:arabic-indic}.bd li{font-size:13.5pt;font-weight:600;line-height:2.05}.bd li::marker{font-weight:900}.bd p{font-size:13.5pt;font-weight:700;margin-top:2mm}.ln{flex:1;border-bottom:.3mm dotted #555}
.mg{align-self:flex-start;margin:2.5mm auto 2.5mm 6mm;text-align:center;line-height:1.5}.mg b{display:block;font-size:13.5pt;font-weight:900}.mg span{font-size:11.5pt;font-weight:700}
h3{font-size:11.5pt;font-weight:800;margin-bottom:1.5mm}table{table-layout:fixed;width:100%;border-collapse:collapse}td,th{border:.3mm solid #111;text-align:center;font-size:11pt;font-weight:700;height:9.5mm}th{background:#e4e4e4;font-weight:900;height:7.5mm}.g{border:0!important;background:none;width:1%}
.ix h1{font-size:19pt;font-weight:900;text-align:center;margin:5mm 0}.ix td{height:11.2mm}
.cv{background:#1B2A4A;color:#fff;padding:12mm;text-align:center}.fr{border:.9mm solid #C9A227;border-radius:6mm;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:16mm 10mm}.fr .s{font-size:21pt;font-weight:800;color:#F2D98A}.fr h1{font-size:48pt;font-weight:900;line-height:1.4}.fr .t{font-size:25pt;font-weight:800;color:#F2D98A}.sts{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;width:100%}.st{border-radius:4mm;padding:4mm 2mm;border:.5mm solid #F2D98A}.st b{display:block;font-size:26pt;font-weight:900;line-height:1.2}.st span{font-size:12.5pt;font-weight:800;direction:ltr;display:block}.fr .y{font-size:15pt;font-weight:700;line-height:2}`;
const cover = `<div class="pg cv"><div class="fr"><div class="s">ابتدائية براعم كربلاء الأهلية</div><div><h1>سجل التبليغات</h1><div class="t">محطات اللغة الإنكليزية</div></div><div class="sts">${ST.map(([n, t, c]) => `<div class="st" style="background:${c}"><b>${n}</b><span>${t}</span></div>`).join('')}</div><div class="y">خاص بالملاك المكلف بالمحطات<br>العام الدراسي 2026 – 2027</div></div></div>`;
const index = `<div class="pg ix"><h1>فهرس التبليغات</h1><table><tr><th style="width:12%">الرقم</th><th style="width:20%">التاريخ</th><th>الموضوع</th><th style="width:20%">الملاحظات</th></tr>${rows(20, i => `<tr><td>${i}</td><td></td><td>${i === 1 ? 'تنظيم العمل في المحطات' : ''}</td><td></td></tr>`)}</table></div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${AR(cover+ index + notice('1', 'تنظيم العمل في المحطات', `<ol>${T1.map(x => `<li>${x}</li>`).join('')}</ol><p>شاكرين جهودكم في إنجاح البرنامج</p>`) + rows(BLANK, i => notice(i + 1, '', rows(9, () => '<div class="ln"></div>'))))}</body></html>`;
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => [...document.querySelectorAll('.pg')].map((e, i) => e.scrollHeight > e.clientHeight + 1 || [...e.querySelectorAll('.bd')].some(x => x.scrollHeight > x.clientHeight + 1) ? i + 1 : 0).filter(Boolean));
  if (bad.length) throw Error('overflow ' + bad);
  await p.pdf({ path: path.join(__dirname, 'سجل تبليغات محطات اللغة الإنكليزية.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
