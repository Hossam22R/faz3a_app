// خطة نجوم البراعم: تطوير القراءة والكتابة، 4 أسابيع، من الثاني إلى السادس + استمارة قياس (الأسماء تُكتب باليد)
// التشغيل: node daily-cards/plan/build.js
const path = require('path'); const { chromium } = require('playwright');
const AR = s => s.replace(/>[^<]*</g, t => t.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]));
const G = [['الثاني', '#EA580C'], ['الثالث', '#16803C'], ['الرابع', '#0E7490'], ['الخامس', '#1E3A8A'], ['السادس', '#5B21B6']];
const A = [ // [قراءة، كتابة]
  [['كلمات فيها حركات وحروف مد', 'نسخ كلمات وجملة بخط واضح'], ['كلمات فيها شدة وتنوين', 'إملاء كلمات من النص'], ['جملة كاملة دون تقطيع', 'ترتيب كلمات لتكوين جملة'], ['نص من 4 جمل', 'جملتان عن صورة']],
  [['نص قصير بحركات صحيحة', 'جمل بكلمات من النص'], ['ال الشمسية والقمرية والتنوين', 'إملاء جملتين من النص'], ['الوقف عند نهاية الجملة', '3 جمل مترابطة عن صورة'], ['نص من 6 جمل بطلاقة', 'فقرة من 4 جمل']],
  [['قراءة صحيحة دون حذف أو إبدال', 'إملاء فقرة قصيرة'], ['الوقف عند علامات الترقيم', 'كتابة علامات الترقيم في مكانها'], ['استخراج الفكرة الرئيسة', 'فقرة من 5 جمل'], ['قراءة معبرة', 'إعادة كتابة قصة بأسلوبي']],
  [['قراءة بطلاقة وضبط الكلمات', 'إملاء فقرة فيها همزات'], ['الفكرة الرئيسة والتفاصيل', 'تلخيص النص في 3 جمل'], ['معنى الكلمة من السياق', 'فقرة وصف بكلمات جديدة'], ['قراءة معبرة ونقل المعنى', 'رسالة قصيرة']],
  [['قراءة بطلاقة وضبط أواخر الكلمات', 'إملاء فقرة فيها همزات وألف لينة'], ['الأفكار الرئيسة والاستنتاج', 'تلخيص النص بأسلوبي'], ['الرأي والدليل من النص', 'فقرة رأي مع سببين'], ['إلقاء معبر أمام الآخرين', 'موضوع: مقدمة وعرض وخاتمة']],
];
const D = [['الأحد', 'أقرأ', 'نص قصير بصوت مسجل'], ['الاثنين', 'أفهم', 'أسئلة عن النص نفسه'], ['الثلاثاء', 'أكتب صحيحاً', 'إملاء من كلمات النص'], ['الأربعاء', 'أعبر', 'كتابة من أفكاري'], ['الخميس', 'أقيس تقدمي', 'نص جديد وإملاء قصير']];
const L = [['القراءة', 'يقرأ حروفاً وكلمات بمساعدة', 'يقرأ كلمة كلمة مع أخطاء كثيرة', 'يقرأ الجمل مع أخطاء قليلة', 'يقرأ بطلاقة وتعبير'], ['الفهم', 'لا يجيب عن أسئلة النص', 'يجيب عن السؤال المباشر', 'يعرف الفكرة الرئيسة', 'يستنتج ويبدي رأيه'], ['الإملاء', 'يخطئ في أكثر الكلمات', 'يكتب الكلمات السهلة', 'أخطاء قليلة', 'يكتب دون أخطاء تقريباً'], ['التعبير', 'ينسخ فقط', 'يكتب جملة', 'يكتب جملاً مترابطة', 'يكتب فقرة منظمة']];
const W = ['الأول', 'الثاني', 'الثالث', 'الرابع'];
const table = (X, l) => `<table><tr><th class="g">الصف</th>${W.map(w => `<th>الأسبوع ${w}</th>`).join('')}</tr>${X.map((r, i) => `<tr><td class="g" style="background:${G[i][1]}">${G[i][0]}</td>${r.map(c => `<td>${l ? `<p><i>أقرأ:</i> <b>${c[0]}</b></p><p><i>أكتب:</i> <b>${c[1]}</b></p>` : `<b>${c[0]}</b><p>${c[1]}</p>`}</td>`).join('')}</tr>`).join('')}</table>`;
const page = (t, body) => `<div class="pg"><header><div><h1>خطة نجوم البراعم</h1><span>${t}</span></div><div class="sc">ابتدائية براعم كربلاء الأهلية<br>تبدأ يوم: ............................</div></header>${body}</div>`;
const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=block');@page{size:A4 landscape;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font-family:Cairo;direction:rtl;color:#111;-webkit-print-color-adjust:exact}
.pg{width:297mm;height:210mm;padding:9mm 11mm;page-break-after:always;overflow:hidden;display:flex;flex-direction:column;gap:3mm}header{background:#1B2A4A;color:#fff;border-radius:3mm;border-bottom:1.2mm solid #C9A227;padding:2.5mm 6mm;display:flex;justify-content:space-between;align-items:center}h1{font-size:21pt;font-weight:900;line-height:1.35}header span{font-size:14pt;font-weight:800;color:#F2D98A}.sc{font-size:12pt;font-weight:700;line-height:1.9;text-align:left}
.dy{display:grid;grid-template-columns:repeat(5,1fr);gap:3mm}.dy div{border:.5mm solid #1B2A4A;border-radius:2.5mm;text-align:center;padding:1.2mm 1mm;font-size:11pt;font-weight:700;line-height:1.6}.dy b{display:block;font-size:13pt;font-weight:900;color:#1B2A4A}
table{flex:1;width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:.35mm solid #475569;text-align:center;padding:.8mm 1.5mm;font-size:11.5pt;font-weight:700;line-height:1.45}th{background:#e8ecf3;font-weight:900;font-size:13pt;height:9mm}.g{width:23mm}td.g{color:#fff;font-size:15pt;font-weight:900}td b{font-weight:900;font-size:12pt}td i{font-style:normal;font-size:9.5pt;font-weight:800;color:#475569;margin-left:1.5mm}
.lv{flex:none}.lv td{height:8.5mm;font-size:11.5pt}.lv td.g{font-size:13pt}.rg th{height:6.5mm;font-size:11.5pt;padding:0}.rg td{height:7.6mm;padding:0}`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1123, height: 794 } });
  const n8 = '<td></td>'.repeat(8);
  const body = page('هدفنا تطوير القراءة والكتابة · أربعة أسابيع', `<div class="dy">${D.map(d => `<div><b>${d[0]}: ${d[1]}</b>${d[2]}</div>`).join('')}</div>${table(A, 1)}`)
    + page('قياس القراءة والكتابة: قبل الخطة وبعدها', `<table class="lv"><tr><th class="g">المهارة</th>${[1, 2, 3, 4].map(n => `<th>المستوى ${n}</th>`).join('')}</tr>${L.map(r => `<tr><td class="g" style="background:#1B2A4A">${r[0]}</td>${r.slice(1).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>
    <table class="rg"><tr><th rowspan="2" style="width:10mm">ت</th><th rowspan="2" style="width:62mm">اسم التلميذ</th><th rowspan="2" style="width:18mm">الصف</th>${['القراءة', 'الفهم', 'الإملاء', 'التعبير'].map(x => `<th colspan="2">${x}</th>`).join('')}<th rowspan="2" style="width:48mm">ما يحتاج إليه</th></tr><tr>${'<th>قبل</th><th>بعد</th>'.repeat(4)}</tr>${Array.from({ length: 12 }, (_, i) => `<tr><td>${i + 1}</td><td></td><td></td>${n8}<td></td></tr>`).join('')}</table>`);
  await p.setContent(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${AR(body)}</body></html>`, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => [...document.querySelectorAll('.pg')].filter(e => e.scrollHeight > e.clientHeight + 1).length); if (bad) throw Error('overflow');
  await p.pdf({ path: path.join(__dirname, 'خطة نجوم البراعم - القراءة والكتابة.pdf'), format: 'A4', landscape: true, printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
