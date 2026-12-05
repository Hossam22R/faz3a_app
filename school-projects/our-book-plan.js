// خطّة مشروع «مدرسةٌ تكتبُ كتاباً» لابتدائيّة براعم كربلاء الأهليّة: صفحة A4 واحدة للإدارة والمعلّمين
// التشغيل: node school-projects/our-book-plan.js → school-projects/out/our-book-plan.pdf
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const N = '#1E3A8A', G = '#B7791F', L = '#F5F7FF';
const box = (t, body, c = N) => `<div class="bx" style="--c:${c}"><div class="bh">${t}</div><div class="bb">${body}</div></div>`;
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;

const html = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:0}
body{margin:0;font-family:Cairo;color:#0f172a}
.pg{width:210mm;height:297mm;box-sizing:border-box;padding:9mm 10mm;display:flex;flex-direction:column;gap:2.8mm;background:#fff}
.hd{background:${N};color:#fff;border-radius:4mm;padding:3mm 6mm;display:flex;justify-content:space-between;align-items:center}
.hd h1{margin:0;font-size:21pt;font-weight:900;line-height:1.25}.hd p{margin:0;font-size:10pt;font-weight:600;opacity:.92}
.hd .tg{background:${G};border-radius:3mm;padding:1mm 4mm;font-weight:900;font-size:10.5pt;text-align:center;line-height:1.4}
.goal{background:#FFF7E0;border:.5mm solid ${G};border-radius:3mm;padding:2.5mm 4mm;font-size:10.8pt;line-height:1.7}
.goal b{color:${G}}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:2.6mm}
.bx{border:.5mm solid var(--c);border-radius:3mm;overflow:hidden;display:flex;flex-direction:column}
.bh{background:var(--c);color:#fff;font-weight:800;font-size:12pt;padding:.8mm 3mm}
.bb{padding:2mm 3mm;font-size:10pt;line-height:1.6;flex:1}
ul{margin:0;padding-right:4.5mm}li{margin:0}
table{width:100%;border-collapse:collapse;font-size:10pt;line-height:1.55}
th{background:${L};color:${N};font-weight:800;padding:1mm 2mm;border:.3mm solid #CBD5E1}
td{padding:1mm 2mm;border:.3mm solid #CBD5E1;vertical-align:top}
td b{color:${N}}
.ft{margin-top:auto;text-align:center;font-size:8.5pt;color:#475569;border-top:.4mm solid #CBD5E1;padding-top:1.5mm}
</style></head><body><div class="pg">
<div class="hd"><div><h1>مدرسةٌ تكتبُ كتاباً</h1><p>مشروع السنة الدراسيّة ٢٠٢٦–٢٠٢٧ · ابتدائيّة براعم كربلاء الأهليّة · الصفوف من الأوّل إلى السادس</p></div>
<div class="tg">يبدأ الأحد<br>١٣ كانون الأوّل ٢٠٢٦</div></div>

<div class="goal"><b>الهدف:</b> أن يكتب تلاميذ المدرسة كلّهم كتاباً واحداً حقيقيّاً تطبعه مطبعة وصال آخر السنة، فيتعلّموا الكتابة لأنّ لها قارئاً، ويتعلّموا من أخطائهم بلا خوف.
<b>النتيجة المقيسة:</b> سطر كلّ أسبوع من كلّ صفّ (نحو ١٣٠ سطراً حتّى نهاية السنة)، ومشاركة كلّ تلميذ مرّة واحدة على الأقلّ، وكتاب مطبوع في حفل نهاية السنة.</div>

<table><tr><th style="width:23%">النشاط</th><th style="width:20%">متى</th><th>كيف يعمل</th></tr>
<tr><td><b>١. كتابنا</b><br>القصّة المشتركة</td><td>كلّ أسبوع، سطر من كلّ صفّ</td><td>قصّة واحدة بطلها طفل من كربلاء، لكلّ صفّ فصل فيها. الأوّل يرسم ويكتب كلمة، والثاني جملة، وصولاً إلى السادس الذي يكتب فقرة. معلّم العربيّ يختار أجمل عمل في الأسبوع ويسلّمه للمنسّق يوم الأربعاء.</td></tr>
<tr><td><b>٢. متحف الأخطاء</b></td><td>كلّ خميس</td><td>كلّ معلّم عربيّ يرسل خطأً واحداً شائعاً من صفّه (بلا اسم التلميذ). المنسّق يختار ثلاثة لِلوحة الممرّ، ويُطرح سؤال «من يكتشف السرّ؟» في الاصطفاف. الخطأ يُحتفى به ولا يُخجَل منه.</td></tr>
<tr><td><b>٣. الحرف المفقود</b></td><td>أوّل أحد من كلّ شهر (أوّله ٣ كانون الثاني ٢٠٢٧)</td><td>يُعلَن في الاصطفاف أنّ حرفاً «اختفى» اليوم. في حصّة العربيّ يكتب التلاميذ ويتكلّمون دونه، ويكتشفون قيمة كلّ حرف وصوته. الأوّل والثاني يبحثون عن الحرف في صور الكلمات بدل الكتابة.</td></tr>
<tr><td><b>٤. كربلاء بعد ١٠٠ سنة</b></td><td>الأسبوع الأخير قبل عطلة نصف السنة</td><td>كلّ تلميذ يرسم مدينته سنة ٢١٢٦ ويكتب عنها على قدر صفّه. معرض في ساحة المدرسة يزوره الأهالي، وأجمل الأعمال تُضاف ملحقاً في آخر الكتاب.</td></tr></table>

<div class="g2">
${box('الأدوار', ul(['<b>المنسّق العامّ:</b> المدير، يجمع السطور كلّ أربعاء ويحفظها في ملفّ واحد', '<b>معلّم العربيّ لكلّ صفّ:</b> يختار سطر الأسبوع والخطأ الأسبوعيّ', '<b>معلّم الفنّيّة:</b> رسوم الكتاب ومعرض «كربلاء بعد ١٠٠ سنة»', '<b>مشرف الاصطفاف:</b> سؤال متحف الأخطاء وإعلان الحرف المفقود', '<b>مطبعة وصال:</b> تصميم الكتاب وطباعته']))}
${box('المواد والكلفة', ul(['لوحة فلّين للممرّ «متحف الأخطاء» وبطاقات ملوّنة', 'دفتر لكلّ صفّ اسمه «فصلنا في الكتاب»', 'أوراق رسم وألوان للمعرض', 'طباعة الكتاب: تقدّر مطبعة وصال كلفتها بعد معرفة عدد الصفحات والنسخ']), G)}
${box('الإشراف والخطّة البديلة', ul(['المعرض في الساحة بإشراف معلّمَين على الأقلّ', 'إذا غاب المعلّم أو فات الأسبوع: يكتب الصفّ سطرين في الأسبوع التالي', 'إذا تعذّرت الساحة (مطر): المعرض في الممرّات والصفوف', 'إذا اتّفق يوم الحرف المفقود مع عطلة: ينتقل إلى أوّل يوم دوام بعدها']), '#0F766E')}
${box('التصوير والتوثيق', ul(['تُصوَّر أعمال التلاميذ ولوحة المتحف كلّ أسبوع', 'في المنشورات العامّة: الأعمال لا الوجوه', 'المدرسة تُكرّم المجتهدين في حفل إطلاق الكتاب', 'مراجعة شهريّة: سطر واحد عمّا نجح وما نحسّنه']), '#7C3AED')}
</div>
<div class="ft">إعداد: حسام الجنابي، مدير المدرسة · ابتدائيّة براعم كربلاء الأهليّة</div>
</div></body></html>`;

(async () => {
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => { const g = document.querySelector('.pg'); return g.scrollHeight > g.clientHeight + 1; });
  if (over) console.log('OVERFLOW page');
  await p.pdf({ path: path.join(out, 'our-book-plan.pdf'), width: '210mm', height: '297mm', printBackground: true });
  await p.setViewportSize({ width: 794, height: 1123 });
  await p.screenshot({ path: path.join(out, 'our-book-plan.png'), fullPage: true });
  await b.close();
  console.log('done');
})();
