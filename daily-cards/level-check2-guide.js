// دليل المعلّم لـ«كاشف المستوى» ٢ — صفحتا A4
const path = require('path'); const { chromium } = require('playwright');
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;800;900&display=swap');
@page{size:A4;margin:0}body{margin:0;font-family:Cairo;color:#1A1511;font-size:13.2px;line-height:1.75}
.pg{width:210mm;height:297mm;box-sizing:border-box;padding:14mm 15mm 12mm;page-break-after:always;position:relative;background:#FBF5E6}
.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #1E3A8A;padding-bottom:6px}
.hd b{font-size:22px;font-weight:900;color:#1E3A8A}.hd span{font-size:12px;font-weight:700;color:#4A3A28}
h2{font-size:16px;font-weight:900;color:#7A1212;margin:12px 0 4px}
p{margin:2px 0}ul,ol{margin:2px 0;padding-right:20px}li{margin:1px 0}
table{width:100%;border-collapse:collapse;margin-top:4px;background:#fff}
th,td{border:1px solid #C9B58C;padding:3px 7px;text-align:center}th{background:#1E3A8A;color:#fff;font-weight:800}
td.r{text-align:right}td:first-child{white-space:nowrap}
.box{background:#fff;border:2px solid #1E3A8A;border-radius:8px;padding:6px 10px;margin-top:6px}
.warn{background:#FDECEC;border-color:#7A1212}
.ft{position:absolute;bottom:8mm;left:15mm;right:15mm;text-align:center;font-size:11px;color:#4A3A28;border-top:1px solid #C9B58C;padding-top:3px}
</style></head><body>
<div class="pg">
<div class="hd"><b>🔍 كاشفُ المستوى ٢ — دليلُ المعلّم</b><span>ابتدائية براعم كربلاء الأهلية · الصفوف ٢–٦</span></div>
<h2>١. ماذا يقيس؟</h2>
<p>بطاقةٌ واحدةٌ لكلّ الصفوف، فيها <b>٥ مستويات متدرّجة</b>. المستوى (ن) يقيس مهاراتٍ يُفترَض إتقانُها في <b>نهاية</b> الصفّ (ن+١). في كلّ مستوى سؤالان عربيّ وسؤالان رياضيّات، فيخرج لكلّ تلميذ <b>ثلاثةُ مستوياتٍ منفصلة</b>: عربي، رياضيّات، قراءة جهريّة.</p>
<table><tr><th>المستوى</th><th>يعادل نهاية</th><th>العربي</th><th>الرياضيّات</th></tr>
<tr><td>١</td><td>الثاني</td><td class="r">تركيب كلمة · المدّ</td><td class="r">جمع بلا حمل · عدّ بالعشرات</td></tr>
<tr><td>٢</td><td>الثالث</td><td class="r">التاء المربوطة · ترتيب جملة</td><td class="r">طرح مع استلاف · جدول الضرب</td></tr>
<tr><td>٣</td><td>الرابع</td><td class="r">الجمع والضدّ · الألف المقصورة</td><td class="r">القسمة · مسألة كلامية بخطوتين</td></tr>
<tr><td>٤</td><td>الخامس</td><td class="r">تصحيح إملائي · همزة الوصل</td><td class="r">نصف وربع · مسألة عكسية</td></tr>
<tr><td>٥</td><td>السادس</td><td class="r">الفاعل · المثنّى</td><td class="r">كسر من عدد · نمط ضربي</td></tr></table>
<h2>٢. التصحيح</h2>
<ul><li>كلّ سؤال: <b>١</b> إذا كانت الإجابة كاملةً صحيحة، و<b>٠</b> غير ذلك (لا أنصاف درجات). السؤال ٩ و١٣ فيهما جزءان: يجب أن يصحّ الجزءان.</li>
<li><b>مستوى المادّة = أعلى مستوىً متتالٍ أجاب فيه التلميذ عن سؤالَيه معاً.</b> مثال: نجح في ١ و٢، أخطأ سؤالاً في ٣، ونجح في ٤ ← مستواه <b>٢</b> (القفزة لا تُحسب، لكن تُسجَّل ملاحظة).</li>
<li>السجلّ الإلكتروني (level-check2-results.xlsx) يحسب ذلك تلقائياً: تدخل ١/٠ فقط.</li></ul>
<h2>٣. البصمة الصوتية (القراءة)</h2>
<table><tr><th>الجملة</th><th>تقيس</th><th>تُعدّ ناجحة إذا</th></tr>
<tr><td>١</td><td class="r">قراءة كلمات قصيرة مشكولة</td><td class="r">خطأ واحد على الأكثر، بلا تهجئة حرفٍ حرفاً</td></tr>
<tr><td>٢</td><td class="r">جملة أطول فيها شدّة وأل شمسيّة</td><td class="r">خطأ واحد على الأكثر، وقراءة متّصلة</td></tr>
<tr><td>٣</td><td class="r">طلاقة + تنوين النصب + الوقف</td><td class="r">خطأ واحد على الأكثر، ووقفٌ عند الفواصل</td></tr></table>
<p style="margin-top:4px"><b>مستوى القراءة</b> = عدد الجمل الناجحة المتتالية (٠–٣). <b>سؤال الفهم</b> «لماذا شكرَ الرجلُ سليماً؟» يُقبَل كلُّ جوابٍ بمعنى: <b>لأنّه ساعده / حمل عنه الأكياس</b>. الخطأ = إبدال حرف أو حركة مؤثّرة، أو حذف كلمة، أو توقّف أطول من ٣ ثوانٍ.</p>
<h2>٤. قراءة النتيجة حسب الصفّ (منتصف السنة)</h2>
<table><tr><th>الصفّ</th><th>المستوى المتوقَّع إتقانُه الآن</th><th>القراءة المتوقَّعة</th></tr>
<tr><td>الثاني</td><td>٠ (المستوى ١ قيد التعلّم)</td><td>الجملة ١</td></tr>
<tr><td>الثالث</td><td>١</td><td>الجملة ١–٢</td></tr>
<tr><td>الرابع</td><td>٢</td><td>الجملة ٢</td></tr>
<tr><td>الخامس</td><td>٣</td><td>الجملة ٣</td></tr>
<tr><td>السادس</td><td>٤</td><td>الجملة ٣ + الفهم</td></tr></table>
<p style="margin-top:4px"><b>الفجوة = مستوى التلميذ − المتوقَّع.</b> سالبة ← يحتاج دعماً · صفر ← ضمن المتوقَّع · موجبة ← متقدّم. الحكم في السجلّ يعتمد على المادّة الأضعف.</p>
<div class="ft">ابتدائية براعم كربلاء الأهلية · كاشف المستوى ٢ · ١/٢</div></div>
<div class="pg">
<div class="hd"><b>🔍 كاشفُ المستوى ٢ — المتابعة والتحقّق</b><span>دليلُ المعلّم</span></div>
<h2>٥. لماذا لا نكتفي بنتيجة البيت؟</h2>
<div class="box warn">الواجب يُحلّ في البيت، وقد يساعد وليُّ الأمر أو يُنسخ الحلّ. لذلك نتيجة البطاقة <b>فرزٌ أوّلي</b> وليست حكماً نهائياً. والأسئلة من إعداد المدرسة ولم تُقنَّن إحصائياً على عيّنة، فتُقرأ مع ملاحظة المعلّم ودرجات الشهر.</div>
<h2>٦. التحقّق داخل الصفّ (دقيقتان لكلّ تلميذ)</h2>
<ol><li>خذ <b>أعلى مستوىً</b> نجح فيه التلميذ، واطلب منه شفهياً سؤالاً مشابهاً (غيّر الأرقام أو الكلمة فقط). مثال: بدل ٨٤ ÷ ٤ اسأل ٩٦ ÷ ٤.</li>
<li>إن أجاب ← يُثبَّت المستوى. إن عجز ← يُنزَّل مستوىً واحداً ويُكتب في الملاحظات «نتيجة البيت أعلى من الأداء».</li>
<li>من لم يُرسل البصمة: يقرأ الجمل أمام المعلّم في الحصّة.</li></ol>
<h2>٧. ماذا نفعل بالنتائج؟</h2>
<table><tr><th>الحكم</th><th>الإجراء</th></tr>
<tr><td>يحتاج دعماً</td><td class="r">مجموعة علاجية صغيرة (٣–٥ تلاميذ من المستوى نفسه)، وواجبات من <b>مستواه الفعلي</b> لا من مستوى صفّه، وإعادة البطاقة بعد ٤ أسابيع، وإبلاغ وليّ الأمر بخطّة واضحة لا بدرجة.</td></tr>
<tr><td>ضمن المتوقَّع</td><td class="r">متابعة عادية، والتركيز على أوّل سؤالٍ أخطأ فيه (هو مهارتُه التالية).</td></tr>
<tr><td>متقدّم</td><td class="r">أنشطة إثرائية ومهامّ قيادية (يساعد زميلاً)، دون تحميله واجبات إضافية مملّة.</td></tr></table>
<h2>٨. ما الذي تكشفه الأخطاء؟</h2>
<table><tr><th>إذا أخطأ في</th><th>فالمهارة الناقصة غالباً</th></tr>
<tr><td>٥ أو ١٠ أو ١٣</td><td class="r">الإملاء (التاء المربوطة، الألف المقصورة، كتابة «لكنّ»)</td></tr>
<tr><td>٦ أو ١٨</td><td class="r">بناء الجملة ونهايات الكلمات</td></tr>
<tr><td>٧</td><td class="r">الطرح مع الاستلاف (خطأ شائع: ٤٦ بدل ٣٤)</td></tr>
<tr><td>١٢ أو ١٦</td><td class="r">فهم المسألة الكلامية وترتيب الخطوات، لا الحساب نفسه</td></tr>
<tr><td>١٥ أو ١٩</td><td class="r">معنى الكسر (النصف، الربع، ثلاثة أرباع)</td></tr>
<tr><td>جملة البصمة ١</td><td class="r">فكّ الرموز: يحتاج برنامج قراءة أساسيّاً عاجلاً مهما كان صفّه</td></tr></table>
<h2>٩. تنبيهات</h2>
<ul><li>اطلبوا من التلاميذ كتابة <b>رقم السؤال</b> مع الجواب، والتوقّف عند الصعوبة؛ التلميذ الذي يحلّ الكلّ بلا خطأ وصفُّه منخفض يُتحقَّق منه أوّلاً.</li>
<li>لا تُعلن مستويات التلاميذ في الكروب؛ النتيجة تُبلَّغ لوليّ الأمر خاصّةً.</li>
<li>الحلول تُنشر مساءً بعد انتهاء وقت الإرسال، لا قبله.</li></ul>
<div class="ft">ابتدائية براعم كربلاء الأهلية · كاشف المستوى ٢ · ٢/٢</div></div>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.pg')].map(g => { const f = g.querySelector('.ft').getBoundingClientRect().top; const last = [...g.children].filter(e => !e.classList.contains('ft')).pop().getBoundingClientRect().bottom; return Math.round(f - last); }));
  console.log('gap to footer', over); if (over.some(x => x < 4)) throw new Error('overflow');
  await p.pdf({ path: path.join(__dirname, 'out', 'level-check2-guide.pdf'), format: 'A4', printBackground: true });
  await b.close();
})();
