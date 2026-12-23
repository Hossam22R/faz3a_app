// خطة واجبات نجوم البراعم: 4 أسابيع، من الثاني إلى السادس، عربي ورياضيات (تثبيت المهارات الأساسية بتسلسل)
// التشغيل: node daily-cards/plan/build.js
const path = require('path'); const { chromium } = require('playwright');
const AR = s => s.replace(/>[^<]*</g, t => t.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]));
const G = [['الثاني', '#EA580C'], ['الثالث', '#16803C'], ['الرابع', '#0E7490'], ['الخامس', '#1E3A8A'], ['السادس', '#5B21B6']];
const A = [ // [قواعد، إملاء]
  [['الاسم والفعل', 'الحركات وحروف المد'], ['المذكر والمؤنث مع هذا وهذه', 'التاء المربوطة والمفتوحة'], ['المفرد والمثنى والجمع', 'ال الشمسية والقمرية'], ['ترتيب الجملة وكتابتها', 'الأصوات المتشابهة: ص س / ت ط']],
  [['الاسم والفعل والحرف', 'ال الشمسية والقمرية'], ['الماضي والمضارع', 'التنوين'], ['المفرد والمثنى والجمع', 'التاء المربوطة والمفتوحة'], ['الضمائر وحروف الجر', 'الأصوات المتشابهة: ض ظ / ذ ز']],
  [['أقسام الكلام وأنواع الفعل', 'التاء المربوطة والمفتوحة'], ['المبتدأ والخبر', 'همزة الوصل'], ['الفعل والفاعل', 'همزة القطع'], ['المفعول به', 'مراجعة الهمزتين في فقرة']],
  [['المبتدأ والخبر', 'همزة القطع والوصل'], ['كان وأخواتها', 'الهمزة المتوسطة على الألف'], ['إن وأخواتها', 'الهمزة المتوسطة على الواو والياء'], ['الفاعل والمفعول به', 'مراجعة الهمزة في فقرة']],
  [['الجملة الاسمية والفعلية', 'الهمزة المتوسطة'], ['كان وأخواتها', 'الهمزة المتطرفة'], ['إن وأخواتها', 'الألف اللينة في آخر الكلمة'], ['الفاعل والمفعول به مع إعراب جمل', 'مراجعة شاملة في فقرة']],
];
const M = [
  [['الآحاد والعشرات', 'والمقارنة بين الأعداد'], ['الجمع مع الحمل', 'ضمن مرتبتين'], ['الطرح مع الاستلاف', 'ضمن مرتبتين'], ['مسائل الجمع والطرح', 'متى أجمع ومتى أطرح']],
  [['الجمع والطرح', 'ضمن ثلاث مراتب'], ['معنى الضرب', 'وجداول 2 و3 و4 و5'], ['جداول الضرب', '6 و7 و8 و9'], ['ضرب مرتبتين في مرتبة', 'مع مسائل']],
  [['جمع الأعداد الكبيرة وطرحها', 'مع الطرح من الأصفار'], ['جدول الضرب كاملاً', 'والضرب في 10 ومضاعفاتها'], ['ضرب مرتبتين في مرتبة', 'ثم في مرتبتين'], ['مسائل الضرب', 'مع تقدير الناتج']],
  [['الضرب في مرتبتين', 'مع تقدير الناتج'], ['القسمة على مرتبة واحدة', 'مع التحقق بالضرب'], ['القسمة على مرتبتين', 'مع التحقق بالضرب'], ['ترتيب العمليات', 'ومسائل من خطوتين']],
  [['القسمة الطويلة', 'مع التحقق بالضرب'], ['ضرب الكسور العشرية', 'ثم قسمتها'], ['ضرب الكسور الاعتيادية', 'والأعداد الكسرية'], ['ترتيب العمليات', 'ومسائل من خطوتين']],
];
const D = [['الأحد', 'أتعلم', 'مثال محلول ثم 3 أسئلة'], ['الاثنين', 'أتدرب', 'أسئلة سهلة'], ['الثلاثاء', 'أتحدى', 'أسئلة أصعب'], ['الأربعاء', 'أطبق', 'قطعة قراءة أو مسألة من الحياة'], ['الخميس', 'أختبر نفسي', '5 أسئلة على مهارة الأسبوع']];
const W = ['الأول', 'الثاني', 'الثالث', 'الرابع'];
const table = (X, l) => `<table><tr><th class="g">الصف</th>${W.map(w => `<th>الأسبوع ${w}</th>`).join('')}</tr>${X.map((r, i) => `<tr><td class="g" style="background:${G[i][1]}">${G[i][0]}</td>${r.map(c => `<td>${l ? `<p><i>القواعد</i><b>${c[0]}</b></p><p><i>الإملاء</i>${c[1]}</p>` : `<b>${c[0]}</b><p>${c[1]}</p>`}</td>`).join('')}</tr>`).join('')}</table>`;
const page = (t, body) => `<div class="pg"><header><div><h1>خطة واجبات نجوم البراعم</h1><span>${t}</span></div><div class="sc">ابتدائية براعم كربلاء الأهلية<br>تبدأ يوم: ............................</div></header>${body}</div>`;
const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=block');@page{size:A4 landscape;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font-family:Cairo;direction:rtl;color:#111;-webkit-print-color-adjust:exact}
.pg{width:297mm;height:210mm;padding:9mm 11mm;page-break-after:always;overflow:hidden;display:flex;flex-direction:column;gap:3mm}header{background:#1B2A4A;color:#fff;border-radius:3mm;border-bottom:1.2mm solid #C9A227;padding:2.5mm 6mm;display:flex;justify-content:space-between;align-items:center}h1{font-size:21pt;font-weight:900;line-height:1.35}header span{font-size:14pt;font-weight:800;color:#F2D98A}.sc{font-size:12pt;font-weight:700;line-height:1.9;text-align:left}
.dy{display:grid;grid-template-columns:repeat(5,1fr);gap:3mm}.dy div{border:.5mm solid #1B2A4A;border-radius:2.5mm;text-align:center;padding:1.2mm 1mm;font-size:11pt;font-weight:700;line-height:1.6}.dy b{display:block;font-size:13pt;font-weight:900;color:#1B2A4A}
table{flex:1;width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:.35mm solid #475569;text-align:center;padding:.8mm 1.5mm;font-size:11.5pt;font-weight:700;line-height:1.45}th{background:#e8ecf3;font-weight:900;font-size:13pt;height:9mm}.g{width:23mm}td.g{color:#fff;font-size:15pt;font-weight:900}td b{font-weight:900;font-size:12pt}td i{font-style:normal;font-size:9.5pt;font-weight:800;color:#475569;margin-left:1.5mm}
.nt{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.nt div{background:#FBF5E6;border-right:1.5mm solid #C9A227;border-radius:1.5mm;padding:2mm 4mm;font-size:12pt;font-weight:700;line-height:1.75}.nt b{font-weight:900;color:#1B2A4A}`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1123, height: 794 } });
  const body = page('اللغة العربية · أربعة أسابيع · مهارة واحدة كل أسبوع', `<div class="dy">${D.map(d => `<div><b>${d[0]}: ${d[1]}</b>${d[2]}</div>`).join('')}</div>${table(A, 1)}`)
    + page('الرياضيات · أربعة أسابيع · مهارة واحدة كل أسبوع', `${table(M, 0)}<div class="nt"><div><b>الإتقان:</b> 4 إجابات صحيحة من 5 في اختبار الخميس.</div><div><b>من لم يتقن:</b> تصله بطاقة تقوية للمهارة نفسها مع مهارة الأسبوع التالي.</div><div><b>أسبوع الامتحانات:</b> تتوقف الخطة وترسل المراجعة، ثم نكمل من حيث توقفنا.</div></div>`);
  await p.setContent(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${AR(body)}</body></html>`, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => [...document.querySelectorAll('.pg')].filter(e => e.scrollHeight > e.clientHeight + 1).length); if (bad) throw Error('overflow');
  await p.pdf({ path: path.join(__dirname, 'خطة واجبات نجوم البراعم.pdf'), format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
