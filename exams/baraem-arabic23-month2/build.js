// امتحان القراءة العربيّة — الثاني والثالث الابتدائي (ابتدائيّة براعم كربلاء الأهليّة)
// لكل صف: ملخّص المراجعة، ورقة الأسئلة (يُجاب عليها في الورقة نفسها)، الإجابة النموذجيّة
// مبني على المادّة المحدّدة بخطّ اليد دون نصوص الكتاب حرفيّاً: نصوص القطع مكتوبة بتصرّف، والمحفوظات تُصحَّح على الكتاب
// التشغيل: node exams/baraem-arabic23-month2/build.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const OUT = __dirname;
const CSS = fs.readFileSync(path.join(__dirname, '..', 'baraem-islamic6-month2', 'build.js'), 'utf8').split('<style>')[1].split('</style>')[0];
const N = ['١', '٢', '٣', '٤', '٥', '٦', '٧'];
const NAME = { 2: 'الثاني', 3: 'الثالث' };
const BY = '<div class="by">إعداد: حسام الجنابي – مدير المدرسة</div>';

const Q = (no, title, body, mark) => `<section class="q"><div class="qh"><span class="qn">س${N[no - 1]}</span><span class="qt">${title}</span><span class="mk">${mark}</span></div>${body ? `<div class="qb">${body}</div>` : ''}</section>`;
const br = (l, t) => `<div class="br"><span class="bl">${l}</span><span class="bt">${t}</span></div>`;
const items = (arr, cols = 1) => `<div class="${cols === 2 ? 'list' : ''}">${arr.map((t, k) => br(`${N[k]}-`, t)).join('')}</div>`;
const dots = '<span class="dt"></span>';
const lines = n => `<div class="lns">${'<div class="ln"></div>'.repeat(n)}</div>`;
const passage = t => `<div class="ps">${t}</div>`;

// ───────── الأسئلة ─────────
const EX = {
  2: [
    Q(1, 'اقرأ القطعة الآتية، ثمّ أجب:', passage('طارَ غُرابٌ عَطشانُ يَبحثُ عَنِ الماءِ، فَرأى جَرّةً فيها ماءٌ قَليلٌ. مَدَّ مِنقارَهُ فَلَم يَصِلْ إلى الماءِ. فَكَّرَ الغُرابُ، ثُمَّ جَمَعَ الحَصى، وَوَضَعَهُ في الجَرّةِ حَصاةً حَصاةً، فَارتَفَعَ الماءُ، فَشَرِبَ الغُرابُ وَطارَ فَرِحاً.')
      + items([`كانَ الغُرابُ ${dots}`, `رأى الغُرابُ ماءً في ${dots}`, `وَضَعَ الغُرابُ في الجَرّةِ ${dots}`, `ضَعْ (✓) أو (✗): تَرَكَ الغُرابُ الماءَ وَطارَ عَطشانَ. ( &nbsp;&nbsp; )`]), '٢٠ درجة'),
    Q(2, 'المحفوظات: اكتُبْ أربعةَ أسطرٍ من محفوظةِ «مدرستي».', lines(4), '١٥ درجة'),
    Q(3, 'ضَعْ (هذا) أو (هذه) في الفراغ:', items([`${dots} مَدرَسةٌ.`, `${dots} غُرابٌ.`, `${dots} جَرّةٌ.`, `${dots} قَلَمٌ.`, `${dots} مُعَلِّمةٌ.`], 2), '١٥ درجة'),
    Q(4, 'رَتِّبِ الكلماتِ الآتيةَ لِتُكَوِّنَ جُملةً مُفيدةً:', items([`(المدرسةِ – إلى – عليٌّ – ذَهَبَ) ${dots}`, `(الماءَ – الغُرابُ – شَرِبَ) ${dots}`, `(حِكايةً – جَدَّتي – تَحكي) ${dots}`]), '١٥ درجة'),
    Q(5, 'أكمِلْ بالحرفِ المناسبِ ( ة – ت ):', `<div class="wd" style="grid-template-columns:repeat(5,1fr)"><span>مَدرَسـ...</span><span>بَيـ...</span><span>شَجَر...</span><span>بِنـ...</span><span>سَمَكـ...</span></div>`, '١٠ درجات'),
    Q(6, 'أحزِرْ: اختَرِ الجوابَ مِنَ الكلماتِ ( المدرسة – الكتاب – القلم ):', items([`فيَّ صُفوفٌ وَمُعَلِّمونَ، وَيَأتي إلَيَّ التَّلاميذُ كُلَّ صَباحٍ، فَمَن أنا؟ ${dots}`, `لي أوراقٌ وَلَيسَ لي أغصانٌ، فيَّ دُروسٌ وَصُوَرٌ، فَمَن أنا؟ ${dots}`]), '١٠ درجات'),
    Q(7, 'التعبير: اكتُبْ ثلاثَ جُمَلٍ عن «مدرستي».', lines(3), '١٥ درجة'),
  ],
  3: [
    Q(1, 'اقرأ القطعة الآتية، ثمّ أجب:', passage('يَستَيقِظُ عامِلُ النَّظافةِ باكِراً، وَيَخرُجُ إلى الشّارِعِ قَبلَ أن يَخرُجَ النّاسُ إلى أعمالِهِم. يَكنُسُ الأرضَ، وَيَجمَعُ النُّفاياتِ، فَيَبدو الشّارِعُ نَظيفاً جَميلاً. نَحنُ نُحِبُّهُ وَنَحتَرِمُهُ، وَنُساعِدُهُ فَلا نَرمي النُّفاياتِ في الشّارِعِ.')
      + items([`مَتى يَستَيقِظُ عامِلُ النَّظافةِ؟ ${dots}`, `ماذا يَعمَلُ في الشّارِعِ؟ ${dots}`, `كَيفَ نُساعِدُ عامِلَ النَّظافةِ؟ ${dots}`, `ضَعْ (✓) أو (✗): نَرمي النُّفاياتِ في الشّارِعِ. ( &nbsp;&nbsp; )`]), '٢٠ درجة'),
    Q(2, 'أجِبْ عَمّا يأتي:', br('أ)', 'اذكُرْ عَمَلَينِ نَرفُقُ فيهما بالحيوانِ.') + lines(1) + br('ب)', 'ماذا نَتَعَلَّمُ مِنَ السّاعةِ؟ وماذا نَتَعَلَّمُ مِنَ القَلبِ؟') + lines(2), '١٥ درجة'),
    Q(3, 'المحفوظات: اكتُبْ أربعةَ أسطرٍ من محفوظةِ «أبي وأمّي» <b>أو</b> محفوظةِ «مَن أنا».', lines(4), '١٥ درجة'),
    Q(4, 'أكمِلِ الجدولَ الآتي:', `<table class="tb"><tr><th>المفرد</th><th>المثنّى</th><th>الجمع</th></tr><tr><td>عامِلٌ</td><td>${dots}</td><td>عُمّالٌ</td></tr><tr><td>حَيَوانٌ</td><td>حَيَوانانِ</td><td>${dots}</td></tr><tr><td>${dots}</td><td>ساعَتانِ</td><td>${dots}</td></tr><tr><td>شَجَرةٌ</td><td>${dots}</td><td>أشجارٌ</td></tr></table>`, '١٥ درجة'),
    Q(5, 'ضَعِ الضَّميرَ المناسبَ ( هو – هي – نحن – هم – أنتَ ):', items([`${dots} يَكنُسُ الشّارِعَ.`, `${dots} تَرسُمُ وَردةً.`, `${dots} نُحِبُّ مَدرَسَتَنا.`, `${dots} يَلعَبونَ في السّاحةِ.`, `${dots} تَكتُبُ الدَّرسَ يا عَلِيُّ.`], 2), '١٠ درجات'),
    Q(6, 'صَنِّفِ الكلماتِ الآتيةَ إلى (ال) الشمسيّة و(ال) القمريّة:', `<div class="wd" style="grid-template-columns:repeat(5,1fr)"><span>النَّظافة</span><span>القَلب</span><span>الرَّبيع</span><span>الحَيَوان</span><span>السّاعة</span></div><div class="list">${br('', `الشمسيّة: ${dots}`)}${br('', `القمريّة: ${dots}`)}</div>`, '١٠ درجات'),
    Q(7, 'التعبير: اكتُبْ أربعَ جُمَلٍ في <b>واحد</b> من الموضوعات الآتية:', `<div class="wd" style="grid-template-columns:repeat(2,1fr);font-size:11.5pt"><span>النظافة بين البيت والمدرسة</span><span>فصل الشتاء</span><span>فصل الربيع</span><span>أيّام العُطَل والأعياد</span></div>${lines(4)}`, '١٥ درجة'),
  ],
};

const EXCSS = `@page{size:A4;margin:9mm 0 9mm}
body{height:auto;min-height:0;display:block;padding:0 12mm}
.qs{display:block}.q{margin-top:2.6mm;break-inside:avoid}
.qt{font-size:13pt}.br{font-size:13pt;line-height:2.1}
.ps{border:.3mm dashed #000;border-radius:2mm;padding:1.5mm 4mm;margin:1mm 0 1.5mm;font-size:13.5pt;font-weight:700;line-height:2.05;text-align:justify}
.dt{display:inline-block;min-width:55mm;border-bottom:.35mm dotted #000;height:5mm;vertical-align:bottom}
.tb .dt{min-width:25mm}.list .dt{min-width:40mm}
.lns{margin:1mm 0 .5mm}.ln{height:9.5mm;border-bottom:.35mm dotted #000}
.wd{display:grid;gap:.5mm 4mm;margin:1.5mm 0 .5mm;font-weight:800;font-size:13.5pt;text-align:center}
.tb{border-collapse:collapse;margin:1.5mm auto .5mm;width:80%;text-align:center;font-size:13pt;font-weight:700}
.tb th,.tb td{border:.35mm solid #000;padding:1mm 2mm}.tb th{background:#eee}
.id{display:flex;justify-content:space-between;margin-top:2.5mm;font-size:12pt;font-weight:700;padding:0 2mm}
.sum{display:flex;justify-content:space-between;margin-top:3mm;font-size:10.5pt;font-weight:700;border-top:.4mm solid #000;padding-top:2mm}
.by{margin-top:2mm;text-align:center;font-size:6.5pt;font-weight:600;color:#9ca3af}`;

const total = g => EX[g].map(s => s.match(/class="mk">([^<]+)</)[1]).map(t => +t.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/\d+/)[0]).reduce((a, b) => a + b, 0);

const head = (t1, t2, g) => `<header>
  <div>إدارة ابتدائيّة<br>براعم كربلاء الأهليّة</div>
  <div class="c"><b>${t1}</b>${t2}</div>
  <div class="l">المادة: القراءة العربيّة<br>الصف: ${NAME[g]} الابتدائي</div>
</header>`;

const examPage = g => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${CSS}${EXCSS}</style></head><body>
${head('امتحان الشهر الثاني', 'للعام الدراسي 2026 – 2027', g)}
<div class="id"><span>اسم التلميذ: ........................................................</span><span>الشعبة: ..........</span><span>الدرجة: ......... / ١٠٠</span></div>
<div class="note" style="margin-top:1.5mm">أجِبْ عن الأسئلةِ الآتيةِ في الورقةِ نفسِها</div>
<div class="qs">${EX[g].join('')}</div>
<div class="end">مع تمنّياتنا لكم بالنجاح والتوفيق</div>${BY}
</body></html>`;

// ───────── الإجابات النموذجيّة ─────────
const K = {
  2: [
    ['س١', 'عطشانَ — جَرّة — الحصى — (✗). (٥ درجات لكلّ فرع)'],
    ['س٢', 'أربعة أسطر صحيحة من محفوظة «مدرستي» كما في كتاب القراءة (٣ درجات لكلّ سطر، و٣ درجات لسلامة الكتابة). <b>يُصحَّح على نصّ الكتاب.</b>'],
    ['س٣', 'هذه — هذا — هذه — هذا — هذه. (٣ درجات لكلّ فراغ)'],
    ['س٤', 'ذهبَ عليٌّ إلى المدرسةِ — شربَ الغرابُ الماءَ — تحكي جدّتي حكايةً. (٥ درجات لكلّ جملة، ويُقبل كلّ ترتيب صحيح مثل: عليٌّ ذهبَ إلى المدرسةِ)'],
    ['س٥', 'مدرسة — بيت — شجرة — بنت — سمكة. (درجتان لكلّ كلمة)'],
    ['س٦', 'المدرسة — الكتاب. (٥ درجات لكلّ لغز)'],
    ['س٧', 'ثلاث جمل مفيدة عن المدرسة، مثل: أُحِبُّ مدرستي — مدرستي نظيفةٌ وجميلةٌ — أحترمُ معلّمي. (٥ درجات لكلّ جملة تشمل سلامة الكتابة)'],
  ],
  3: [
    ['س١', 'باكراً — يكنس الأرض ويجمع النفايات — لا نرمي النفايات في الشارع — (✗). (٥ درجات لكلّ فرع)'],
    ['س٢', 'أ) مثل: نُطعِمُهُ ونسقيهِ — لا نضربُهُ ولا نؤذيهِ (٣ درجات لكلّ عمل).<br>ب) من الساعة: النظام والدقّة في المواعيد، ومن القلب: العمل الدائم بلا كسل (٩ درجات). تُقبل الإجابات المناسبة الموافقة لدرس الكتاب.'],
    ['س٣', 'أربعة أسطر صحيحة من المحفوظة المختارة كما في الكتاب (٣ درجات لكلّ سطر، و٣ درجات لسلامة الكتابة). <b>يُصحَّح على نصّ الكتاب.</b>'],
    ['س٤', 'عاملان — حيوانات — ساعة / ساعات — شجرتان. (٣ درجات لكلّ فراغ)'],
    ['س٥', 'هو — هي — نحن — هم — أنتَ. (درجتان لكلّ فراغ)'],
    ['س٦', 'الشمسيّة: النظافة، الربيع، الساعة — القمريّة: القلب، الحيوان. (درجتان لكلّ كلمة)'],
    ['س٧', 'أربع جمل مفيدة مترابطة في الموضوع المختار: الأفكار (٨)، سلامة اللغة والإملاء (٥)، الخطّ (٢).'],
  ],
};
const keyPage = g => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${CSS}${EXCSS}
.k{display:flex;gap:3mm;border:.4mm solid #000;border-radius:2.5mm;padding:2mm 4mm;margin-top:2.6mm;font-size:12pt;font-weight:600;line-height:1.85;break-inside:avoid}
.k b{flex:none;font-weight:900}.k div b{flex:initial}</style></head><body>
${head('الإجابة النموذجيّة', 'امتحان الشهر الثاني 2026 – 2027', g)}
${K[g].map(([a, b]) => `<div class="k"><b>${a}</b><div>${b}</div></div>`).join('')}
<div class="sum"><span>المجموع: ١٠٠ درجة</span><span>توقيع المعلّم: ..................</span><span>توقيع المدقّق: ..................</span></div>${BY}
</body></html>`;

// ───────── الملخّص ─────────
const C = { 2: '#EA580C', 3: '#0891B2' };
const box = (title, body) => `<section class="bx"><h2>${title}</h2>${body}</section>`;
const li = arr => `<ul>${arr.map(t => `<li>${t}</li>`).join('')}</ul>`;
const ex = t => `<span class="ex">${t}</span>`;

const S = {
  2: [
    box('دروس القراءة: أفكارها المهمّة', li([
      '<b>الذهاب إلى المدرسة (ص١٨–٢٠):</b> نستيقظ باكراً، ونلبس ملابسنا النظيفة، ونذهب إلى المدرسة بنشاط، ونحترم المعلّم ونحبّ أصدقاءنا.',
      '<b>الغراب العطشان (ص٢٥–٢٦):</b> غراب عطشان وجد ماءً قليلاً في جرّة، فلم يصل إليه، فوضع فيها الحصى حتّى ارتفع الماء فشرب. <b>الفكرة:</b> التفكير والصبر يحلّان المشكلات.',
      '<b>أحزر (ص٢٩–٣١):</b> نقرأ اللغز بتمهّل، ونبحث عن الصفات المذكورة فيه، ثمّ نختار الجواب.',
      '<b>حكايات جدّتي (ص٣٢–٣٤):</b> نستمع إلى الكبار باحترام، ونتعلّم من حكاياتهم الحكمة والأخلاق الحسنة.'])),
    box('المحفوظات (تُحفظ من كتاب القراءة)', li([
      '<b>باسم الله (ص١٧)</b> و<b>مدرستي (ص٢٤):</b> يحفظها التلميذ من كتابه ويكتبها بخطّ واضح، وفي الامتحان يُطلب كتابة أربعة أسطر.'])),
    box('هذا وهذه', `<table class="st"><tr><th>الكلمة</th><th>نستعملها مع</th><th>أمثلة</th></tr>
<tr><td><b>هذا</b></td><td>المذكّر</td><td>هذا قلمٌ · هذا غرابٌ · هذا معلّمٌ</td></tr>
<tr><td><b>هذه</b></td><td>المؤنّث</td><td>هذه مدرسةٌ · هذه جرّةٌ · هذه معلّمةٌ</td></tr></table>`),
    box('التاء المربوطة والتاء المفتوحة', li([
      `<b>التاء المربوطة (ة):</b> تُلفظ هاءً عند الوقوف عليها ${ex('مدرسة، شجرة، سمكة، جرّة')}.`,
      `<b>التاء المفتوحة (ت):</b> تُلفظ تاءً دائماً ${ex('بيت، بنت، صوت، زيت')}.`])),
    box('ترتيب الجملة', li([`نبدأ بالفعل أو بالاسم، ثمّ نكمل المعنى ${ex('ذهبَ عليٌّ إلى المدرسةِ')} ${ex('شربَ الغرابُ الماءَ')}.`])),
    box('التعبير: مدرستي (أفكار مساعدة)', li(['أُحِبُّ مدرستي — مدرستي نظيفةٌ وجميلةٌ — فيها صفوفٌ وساحةٌ — أحترمُ معلّمي — ألعبُ مع أصدقائي — أحافظُ على نظافةِ صفّي.'])),
  ],
  3: [
    box('دروس القراءة: أفكارها المهمّة', li([
      '<b>عامل النظافة (ص١٧–١٩):</b> يستيقظ باكراً وينظّف الشوارع ليحافظ على صحّتنا وجمال مدينتنا؛ نحترمه ونساعده بألّا نرمي النفايات.',
      '<b>الرفق بالحيوان (ص٢٤–٢٥):</b> نُطعم الحيوان ونسقيه، ولا نضربه ولا نؤذيه؛ فالرفق من الأخلاق الحسنة.',
      '<b>كن مثل الساعة والقلب:</b> الساعة تعلّمنا النظام والدقّة في المواعيد، والقلب يعلّمنا العمل الدائم بلا كسل.'])),
    box('المحفوظات (تُحفظ من كتاب القراءة)', li([
      '<b>أبي وأمّي (ص٢٢)</b> و<b>مَن أنا:</b> يحفظهما التلميذ من كتابه، وفي الامتحان يكتب أربعة أسطر من إحداهما.'])),
    box('المفرد والمثنّى والجمع', `<table class="st"><tr><th>المفرد</th><th>المثنّى</th><th>الجمع</th></tr>
${[['عامِلٌ', 'عامِلانِ', 'عُمّالٌ'], ['حَيَوانٌ', 'حَيَوانانِ', 'حَيَواناتٌ'], ['ساعةٌ', 'ساعتانِ', 'ساعاتٌ'], ['شجرةٌ', 'شجرتانِ', 'أشجارٌ'], ['قلبٌ', 'قلبانِ', 'قلوبٌ']].map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`
      + li(['المثنّى: نزيد على المفرد (انِ) أو (ينِ).'])),
    box('الضمائر', `<table class="st"><tr><th>الضمير</th><th>لِمَن؟</th><th>مثال</th></tr>
${[['هو', 'الغائب المذكّر', 'هو يكنسُ الشارعَ'], ['هي', 'الغائبة المؤنّثة', 'هي ترسمُ وردةً'], ['هم', 'جماعة الغائبين', 'هم يلعبونَ'], ['نحن', 'المتكلّمون', 'نحن نحبُّ مدرستَنا'], ['أنتَ / أنتِ', 'المخاطَب / المخاطَبة', 'أنتَ تكتبُ · أنتِ تقرئينَ']].map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>`),
    box('(ال) الشمسيّة و(ال) القمريّة', li([
      `<b>الشمسيّة:</b> لا تُلفظ اللام، ويُشدَّد الحرف بعدها ${ex('الشّمس، النّظافة، الرّبيع، السّاعة')}.`,
      `<b>القمريّة:</b> تُلفظ اللام ${ex('القمر، القلب، الحيوان، الكتاب')}.`])),
    box('التعبير (أفكار مساعدة)', li([
      '<b>النظافة بين البيت والمدرسة:</b> النظافة من الإيمان — أرتّب غرفتي وأغسل يديّ — أرمي النفايات في السلّة — أحافظ على نظافة صفّي.',
      '<b>فصل الشتاء:</b> يشتدّ البرد وينزل المطر — نلبس الملابس الصوفيّة — يفرح الفلّاح بالمطر.',
      '<b>فصل الربيع:</b> تتفتّح الأزهار وتخضرّ الأشجار — يعتدل الجوّ — نخرج إلى الحدائق.',
      '<b>أيّام العُطَل والأعياد:</b> نزور الأقارب — نلبس الملابس الجديدة — نفرح ونساعد الأهل.'])),
  ],
};
const sumPage = g => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
@page{size:A4;margin:9mm 0 10mm}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Cairo;color:#1f2937;padding:0 11mm;--c:${C[g]}}
.top{display:flex;justify-content:space-between;align-items:center;background:var(--c);color:#fff;border-radius:4mm;padding:3mm 6mm}
.top h1{font-size:20pt;font-weight:900;line-height:1.3}.top .s{font-size:11pt;font-weight:700;line-height:1.6;text-align:left}
.top small{display:block;font-size:11pt;font-weight:700;opacity:.95}
.bx{border:.5mm solid var(--c);border-radius:3mm;padding:2mm 4.5mm 2.5mm;margin-top:3mm;break-inside:avoid}
.bx h2{display:inline-block;background:var(--c);color:#fff;font-size:12.5pt;font-weight:800;border-radius:2mm;padding:0 3.5mm;margin-bottom:1mm}
ul{list-style:none}li{position:relative;padding-right:5mm;font-size:12.5pt;font-weight:600;line-height:1.9}
li:before{content:'';position:absolute;right:0;top:3.5mm;width:2.2mm;height:2.2mm;border-radius:50%;background:var(--c)}
li b{color:var(--c);font-weight:900}
.ex{color:#b45309;font-weight:800}
.st{width:100%;border-collapse:collapse;font-size:12pt;margin:1mm 0;text-align:center}
.st th{background:var(--c);color:#fff;font-weight:800;padding:.6mm 2mm}.st td{border:.3mm solid #cbd5e1;padding:.4mm 2mm;font-weight:600}
.st tr:nth-child(odd) td{background:#f8fafc}
.foot{text-align:center;font-size:10pt;font-weight:700;color:#64748b;margin-top:3mm}
.by{text-align:center;font-size:6.5pt;font-weight:600;color:#9ca3af;margin-top:1mm}
${g === 2 ? '.bx{margin-top:2.3mm;padding:1.6mm 4.5mm 2mm}li{line-height:1.78}' : ''}
</style></head><body>
<div class="top"><div><h1>ملخّص القراءة العربيّة</h1><small>امتحان الشهر الثاني · الصف ${NAME[g]} الابتدائي</small></div>
<div class="s">ابتدائيّة براعم كربلاء الأهليّة<br>العام الدراسي 2026 – 2027</div></div>
${S[g].join('')}
<div class="foot">راجِع الملخّص مع كتاب القراءة · مع تمنّياتنا لكم بالنجاح</div>${BY}
</body></html>`;

(async () => {
  for (const g of [2, 3]) if (total(g) !== 100) throw `grade ${g} total = ${total(g)}`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  for (const g of [2, 3]) for (const [name, html] of [[`arabic${g}-summary`, sumPage(g)], [`arabic${g}-exam`, examPage(g)], [`arabic${g}-key`, keyPage(g)]]) {
    await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    if (await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) throw `horizontal overflow ${name}`;
    await p.pdf({ path: path.join(OUT, `${name}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
  }
  await b.close(); console.log('ok');
})();
