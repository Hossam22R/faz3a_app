// حزمةُ المعلّمة: التحقّقُ من مستوى التلميذ في الصفّ خلالَ ٥ دقائق (بنودٌ جديدةٌ غيرُ بنودِ الاختبارِ البيتيّ)
// التشغيل: node placement-test/teacher.js → placement-test/output/teacher-check.pdf
const path = require('path');
const { chromium } = require('playwright');
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

const LET = ['ظِ', 'صُ', 'عَ', 'حَا', 'كِي'];
const WRD = ['بَيْتٌ', 'صَدِيقِي', 'الطَّاوِلَةُ', 'مَكْتَبَةٌ', 'يَكْتُبُونَ'];
const SEN = ['تَلْعَبُ مَرْيَمُ فِي السَّاحَةِ.', 'سَقَى الْفَلَّاحُ الزَّرْعَ قَبْلَ الْغُرُوبِ.'];
const PAR = 'فِي الصَّبَاحِ الْبَاكِرِ، فَتَحَتْ جَدَّتِي نَافِذَةَ الْمَطْبَخِ، فَدَخَلَ عُصْفُورٌ صَغِيرٌ. خَافَ الْعُصْفُورُ وَطَارَ فِي كُلِّ مَكَانٍ. أَطْفَأَتْ جَدَّتِي الضَّوْءَ وَفَتَحَتِ الْبَابَ، فَخَرَجَ الْعُصْفُورُ إِلَى الْحَدِيقَةِ، وَوَقَفَ عَلَى غُصْنِ شَجَرَةِ الرُّمَّانِ.';
const Q = [['أينَ وقفَ العصفور؟', 'على غصنِ شجرةِ الرمّان'], ['لماذا أطفأتِ الجدّةُ الضوءَ وفتحتِ الباب؟', 'ليهدأَ العصفورُ ويجدَ طريقَ الخروج']];
const DIC = ['نافذة', 'عصفور', 'الضّوء'];

const STEPS = [
  ['١', 'حروف ومقاطع', `${ar(4)} من ٥ فأكثر`, 'إن لم ينجح ← المستوى ١'],
  ['٢', 'كلمات', `${ar(4)} من ٥ فأكثر`, 'إن لم ينجح ← المستوى ٢'],
  ['٣', 'جملتان + الفقرة', 'الجملتان صحيحتان، والفقرةُ بثلاثةِ أخطاءٍ أو أقلّ', 'إن لم ينجح ← المستوى ٣'],
  ['٤', 'سؤالا الفهم + إملاء ٣ كلمات', 'السؤالان صحيحان، وكلمتان من ٣ فأكثر', 'إن لم ينجح ← المستوى ٤'],
  ['٥', 'نجحَ في كلِّ ما سبق', 'ونتيجتُه البيتيّةُ المستوى ٥', 'يُثبَّتُ المستوى ٥، وإلّا المستوى ٤'],
];

const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
@page{size:A4;margin:0}@page land{size:A4 landscape;margin:0}*{box-sizing:border-box}
body{margin:0;font-family:Cairo;color:#1f2a24;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:210mm;height:297mm;background:#FBF5E6;display:flex;flex-direction:column;page-break-after:always;overflow:hidden}
.pg.land{width:297mm;height:210mm;page:land}
.ph{background:#1E2F4A;color:#fff;height:17mm;display:flex;justify-content:space-between;align-items:center;padding:0 12mm}
.ph b{font-size:16pt;color:#E8C873}.ph span{font-size:9.5pt;opacity:.85}
main{flex:1;padding:5mm 12mm}
.pf{margin:0 12mm;padding:2mm 0 5mm;border-top:.3mm solid #B8A27A;font-size:8.5pt;color:#666;display:flex;justify-content:space-between}
h2{font-size:13pt;color:#1E2F4A;margin:2mm 0;border-right:1.5mm solid #E07A1F;padding-right:2.5mm}
.intro{background:#fff;border-radius:3mm;padding:2.5mm 4mm;font-size:10pt;line-height:1.7}
.intro b{color:#7A1212}
.cardk{background:#fff;border:.5mm solid #1E2F4A;border-radius:4mm;padding:3mm 5mm;margin-top:2mm}
.row{display:flex;gap:3mm;flex-wrap:wrap;margin:1.5mm 0}
.row span{background:#FBF5E6;border:.4mm solid #B8A27A;border-radius:2.5mm;padding:0 5mm;font-size:24pt;font-weight:700;min-width:20mm;text-align:center}
.row.w span{font-size:19pt}
.lab{font-size:9.5pt;font-weight:800;color:#1E2F4A}
.sen{font-size:17pt;font-weight:700;margin:1mm 0}
.par{font-size:16pt;line-height:2;text-align:justify;margin:1mm 0}
table.st{width:100%;border-collapse:collapse;font-size:9.5pt;margin-top:1mm}
.st td,.st th{border:.3mm solid #d6c7a3;padding:1.2mm 2mm;text-align:center}.st th{background:#D5E4F3}
.qa{font-size:10pt;margin:1mm 0}.qa b{color:#1E2F4A}
table.f{width:100%;border-collapse:collapse;font-size:9pt}
.f th{background:#1E2F4A;color:#fff;padding:1.5mm;border:.3mm solid #fff;font-weight:800}
.f td{border:.3mm solid #b8a27a;height:10.5mm;background:#fff;text-align:center}
.f td:first-child{width:8mm;color:#888}
.f .nm{width:48mm}
.meta{font-size:11pt;font-weight:800;margin-bottom:2mm}
</style></head><body>
<section class="pg"><header class="ph"><b>تحقّقُ المعلّمةِ من المستوى (٥ دقائق)</b><span>براعم كربلاء الأهليّة</span></header><main>
<div class="intro">لِمَن؟ لكلِّ تلميذٍ <b>نتيجتُه البيتيّةُ أعلى أو أدنى من المتوقَّعِ لصفّه</b>، أو تشكّينَ في دقّتِها. البنودُ هنا <b>جديدةٌ</b> حتّى لا يكونَ التلميذُ قد حفظَها في البيت.<br>ابدئي من البند ١، وتوقّفي عندَ أوّلِ بندٍ لا ينجحُ فيه؛ فالمستوى المؤكَّدُ هو المذكورُ بجانبه.</div>
<h2>بطاقةُ التلميذ (تُعرَضُ عليه)</h2>
<div class="cardk">
<div class="lab">١. حروفٌ ومقاطع</div><div class="row">${LET.map(x => `<span>${x}</span>`).join('')}</div>
<div class="lab">٢. كلمات</div><div class="row w">${WRD.map(x => `<span>${x}</span>`).join('')}</div>
<div class="lab">٣. جملتان وفقرة</div>${SEN.map(x => `<div class="sen">${x}</div>`).join('')}
<div class="par">${PAR}</div></div>
<h2>للمعلّمة</h2>
<div class="qa"><b>سؤالا الفهم (شفهيّاً):</b> ${Q.map(([q, a], i) => `${ar(i + 1)}) ${q} <i>(${a})</i>`).join(' · ')}</div>
<div class="qa"><b>إملاء:</b> ${DIC.join('، ')} — يكتبُها التلميذُ على ورقة.</div>
<table class="st"><tr><th>البند</th><th>ما يُختبَر</th><th>شرطُ النجاح</th><th>القرار</th></tr>${STEPS.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
</main><footer class="pf"><span>اختبار تحديد المستوى · حزمة المعلّمة · إعداد مؤسّسة وصال التعليميّة</span><b>١ / ٢</b></footer></section>
<section class="pg land"><header class="ph"><b>سجلُّ التحقّقِ للصفّ</b><span>براعم كربلاء الأهليّة</span></header><main>
<div class="meta">الصفّ والشعبة: …………… · المعلّمة: …………………… · التاريخ: ……………</div>
<table class="f"><tr><th>#</th><th class="nm">اسمُ التلميذ</th><th>المستوى البيتيّ</th><th>١ حروف /٥</th><th>٢ كلمات /٥</th><th>٣ جمل وفقرة</th><th>٤ فهم وإملاء</th><th>المستوى المؤكَّد</th><th>المتوقَّع للصفّ</th><th>ملاحظات</th></tr>
${Array.from({ length: 12 }, (_, i) => `<tr><td>${ar(i + 1)}</td>${'<td></td>'.repeat(9)}</tr>`).join('')}</table>
</main><footer class="pf"><span>بعدَ التحقّق: أدخلي المستوى المؤكَّدَ في جدولِ النتائج (ملفّ Excel)</span><b>٢ / ٢</b></footer></section>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('main')].map((m, i) => m.scrollHeight > m.clientHeight + 1 ? i + 1 : 0).filter(Boolean));
  if (over.length) console.log('OVERFLOW', over);
  await p.pdf({ path: path.join(__dirname, 'output', 'teacher-check.pdf'), printBackground: true, preferCSSPageSize: true });
  await b.close(); console.log('ok');
})();
