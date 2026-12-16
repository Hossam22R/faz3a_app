// خطّة برنامج افتتاح «محطّات الإنكليزيّة» (مشروع الانغماس) — ابتدائيّة براعم كربلاء الأهليّة
// التشغيل: node english-levels/src/opening-plan.js → output/opening/opening-plan.pdf و opening-plan-p1.png
const path = require('path');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, '..', 'output', 'opening');
const NAVY = '#1B2A4A', GOLD = '#C9A227';
const COL = ['#C62828', '#1E4FA8', '#1F7A3A', '#0E8A8C', '#E8740C', '#6D4C2F'];

const sec = (n, t, body) => `<section><h2><em>${n}</em>${t}</h2>${body}</section>`;
const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const tbl = (head, rows, cls = '') => `<table class="${cls}"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const msg = t => `<div class="msg">${t.split('\n').join('<br>')}</div>`;
const B = '..........';

const P1 = `
<div class="hero"><div><h1>خطّة برنامج الافتتاح</h1><div class="en">English Stations · Opening Day</div><small>مشروع الانغماس في اللغة الإنكليزيّة · ستّ محطّات متدرّجة</small></div>
<div class="side">ابتدائيّة براعم كربلاء الأهليّة<br>العام الدراسي 2026 – 2027<br>تاريخ الافتتاح: ${B}</div></div>
<div class="bar">${COL.map((c, i) => `<span style="background:${c}">المحطّة ${'١٢٣٤٥٦'[i]}</span>`).join('')}</div>

${sec('١', 'الهدف والفائدة للتلميذ', ul([
  '<b>الهدف:</b> إطلاق برنامج المحطّات بحدث يشعر فيه التلميذ أنّه بدأ رحلة جديدة، ويبدأ الحصّة الأولى في اليوم نفسه.',
  '<b>الفائدة:</b> يعرف كلّ تلميذ محطّته ويستلم كتابها وباجها، ويقول أوّل جمله الإنكليزيّة أمام زملائه.',
  '<b>النتيجة المقيسة:</b> كلّ تلميذ يستلم كتابه وباجه في يوم الافتتاح · كلّ صفّ يؤدّي الحصّة الأولى كاملة · نهاية الأسبوع الأوّل: كلّ تلميذ يقول ثلاث جمل (التحيّة، اسمه، عمره).']))}

${sec('٢', 'قبل الافتتاح (الأسبوع السابق)', tbl(['المهمّة', 'التفاصيل', 'المسؤول', 'الموعد'], [
  ['تحديد محطّة كلّ تلميذ', 'اختبار تحديد مستوى قصير (شفهيّ وكتابيّ)، ثمّ قوائم المحطّات', B, 'قبل ٧ أيّام'],
  ['تدريب المعلّمين', 'جلسة ساعة على دليل المعلّم: الحصّة الثابتة، لغة الصفّ، الأنشودة', B, 'قبل ٥ أيّام'],
  ['الطباعة', 'كتب التلميذ، الباجات، بوسترات A3 الثمانية، شهادة البدء (اختياريّ)', B, 'قبل ٥ أيّام'],
  ['الأشرطة والجرابات', 'شريط لكلّ تلميذ بلون محطّته + جراب بلاستيكيّ للباج', B, 'قبل ٥ أيّام'],
  ['تجهيز المكان', 'ممرّ المحطّات (بوستر لكلّ محطّة)، بوستر لغة الصفّ في كلّ صفّ، الساحة والصوت', B, 'قبل يومين'],
  ['تحضير الفقرات', 'تدريب مجموعة على أنشودة «Hello» وتلميذين على حوار آدم ونور', B, 'قبل ٤ أيّام'],
  ['إشعار الأهالي', 'إرسال نصّ الإشعار (القسم ٨) وطلب موافقة التصوير', 'الإدارة', 'قبل ٣ أيّام'],
  ['البروفة', 'بروفة كاملة للبرنامج مع الصوت والشاشة', 'الجميع', 'قبل يوم'],
]))}

${sec('٣', 'برنامج يوم الافتتاح (٩٠ دقيقة)', tbl(['الوقت', 'الفقرة', 'التفاصيل', 'المسؤول'], [
  ['٧:٤٥', 'استقبال بالإنكليزيّة', 'المعلّمون عند الباب: «<bdi>Good morning!</bdi>» · التلاميذ يمرّون بممرّ المحطّات', B],
  ['٨:٠٠', 'الافتتاح', 'القرآن الكريم · النشيد الوطنيّ', B],
  ['٨:١٠', 'كلمة المدير', 'ثلاث دقائق (النصّ في القسم ٧) · إعلان شعار «<bdi>Here, we speak English!</bdi>»', 'المدير'],
  ['٨:١٥', 'أنشودة المحطّة الأولى', 'مجموعة تؤدّي «Hello» مع الكاريوكي، والساحة تردّد خلفها', B],
  ['٨:٢٥', 'حوار آدم ونور', 'تلميذان يمثّلان حوار الوحدة الأولى (دقيقتان)', B],
  ['٨:٣٠', 'مراسم الباجات', 'تُنادى كلّ محطّة بلونها، فيستلم تلاميذها الكتاب والباج بشريطه، ويقولون معاً: «<bdi>I am ready!</bdi>»', 'المدير + معلّمو المحطّات'],
  ['٨:٥٥', 'إطلاق الرحلة', 'قصّ شريط ملوّن بألوان المحطّات الستّ · صورة جماعيّة لكلّ محطّة', 'المدير'],
  ['٩:٠٠', 'الحصّة الأولى', 'كلّ محطّة إلى صفّها: الحصّة ١ من دليل المعلّم كما هي', 'معلّمو المحطّات'],
  ['٩:٤٠', 'الختام', 'جولة المدير على الصفوف · تحيّة كلّ صفّ بالإنكليزيّة', 'المدير'],
], 'run'))}`;

const P2 = `
${sec('٤', 'الأدوار', tbl(['الدور', 'المهامّ', 'الاسم'], [
  ['منسّق البرنامج', 'متابعة الخطّة والجدول والبروفة', B],
  ['معلّمو المحطّات (١–٦)', 'قوائم التلاميذ، التدريب على الدليل، تسليم الكتب والباجات، الحصّة الأولى', B],
  ['عريف الحفل', 'تقديم الفقرات بالعربيّة والإنكليزيّة معاً', B],
  ['الصوت والشاشة', 'سمّاعة، ميكروفون، تشغيل الأنشودة والكاريوكي', B],
  ['التنظيم والإشراف', 'اصطفاف المحطّات، الممرّ، الهدوء أثناء المراسم', B],
  ['التصوير', 'صور الحدث وفق موافقات الأهالي (القسم ٩)', B],
]))}

${sec('٥', 'المستلزمات', tbl(['المادّة', 'الحالة', 'الكمّيّة', 'الكلفة'], [
  ['كتب التلميذ (٦ محطّات)', 'الملفّات جاهزة للطباعة', 'بعدد التلاميذ', B],
  ['الباجات (٩ في كلّ ورقة A4)', 'الملفّ جاهز · ورق مقوّى', 'بعدد التلاميذ', B],
  ['أشرطة الباج بألوان المحطّات', 'تُشترى · تأكّد من توفّر الفيروزيّ والبنّيّ', 'بعدد التلاميذ', B],
  ['جرابات بلاستيكيّة للباج', 'تُشترى', 'بعدد التلاميذ', B],
  ['بوسترات A3 (افتتاح + ٦ محطّات + لغة الصفّ)', 'جاهزة للطباعة', '٨ + نسخة لكلّ صفّ', B],
  ['أنشودة «Hello» وفيديو الكاريوكي', 'جاهزان (عاديّ وبطيء)', '—', '—'],
  ['شريط القصّ + مقصّ', 'يُشترى', '١', B],
  ['سمّاعة وميكروفون وشاشة', 'من المدرسة', '١', '—'],
]))}
<div class="note">الكلفة تُملأ بعد سؤال المطبعة والسوق؛ لم أضع أرقاماً تقديريّة.</div>

${sec('٦', 'السلامة والإشراف', ul([
  'معلّم مشرف مع كلّ محطّة طوال البرنامج، والاصطفاف حسب المحطّات بلا تزاحم عند المنصّة.',
  'الأشرطة من نوع يُفتح عند الشدّ (Breakaway) لتجنّب الاختناق، ولا يلبسها التلميذ في درس الرياضة.',
  'تثبيت أسلاك الصوت بعيداً عن ممرّ التلاميذ، وتجربة الأجهزة قبل البرنامج بساعة.']))}

${sec('٧', 'كلمة المدير (جاهزة)', msg('أبنائي الأعزاء\nاليوم نبدأ معاً رحلة جميلة اسمها محطات الإنكليزية\nستّ محطات وكل محطة لها لون وكتاب وأصدقاء جدد\nفي هذه الرحلة نتعلم أن نسمع ونتكلم ونقرأ ونكتب\nومن اليوم صار في مدرستنا شعار جديد\nHere we speak English\nهنا نتكلم الإنكليزية\nأتمنى لكم رحلة ممتعة ونجاحا في كل محطة'))}

`;
const P3 = `
${sec('٨', 'إشعار الأهالي (جاهز للإرسال)', msg('أولياء الأمور الكرام\nيسرنا دعوتكم لمتابعة افتتاح برنامج محطات الإنكليزية يوم ...... الموافق ......\nسيستلم كل تلميذ كتاب محطته وباجه التعريفي ويبدأ أول حصة في اليوم نفسه\nنرجو الموافقة على تصوير أبنائكم خلال الحفل بالرد على هذه الرسالة\nنحن نعمل جاهدين لرفع مستوى أبنائنا ونثق بتعاونكم\nحسام الجنابي\nمدير المدرسة'))}

${sec('٩', 'التصوير', ul([
  'صورة جماعيّة لكلّ محطّة بلون أشرطتها، ولقطات قصيرة للأنشودة ومراسم الباجات وقصّ الشريط.',
  'لا يُنشر وجه تلميذ أو اسمه إلّا بموافقة وليّ أمره؛ ومن لم يوافق أهله تُلتقط صوره من الخلف أو تُموَّه.']))}

${sec('١٠', 'الخطّة البديلة', ul([
  '<b>مطر أو برد:</b> البرنامج في القاعة أو الممرّ، وتُختصر المراسم إلى مندوب لكلّ صفّ يستلم عن زملائه.',
  '<b>انقطاع الكهرباء:</b> سمّاعة بشحن ونسخة الأنشودة على هاتف؛ أو يغنّيها المعلّم بصوته.',
  '<b>غياب معلّم:</b> معلّم احتياط درس الحصّة الأولى من الدليل مسبقاً.',
  '<b>تأخّر الطباعة:</b> تُوزَّع الباجات في يوم الافتتاح، والكتب في اليوم التالي، ويبدأ الدرس بالدليل والسبّورة.']))}

${sec('١١', 'بعد الافتتاح', tbl(['المؤشّر', 'النتيجة'], [
  ['التلاميذ الذين استلموا الكتاب والباج', `${B} من ${B}`],
  ['الصفوف التي أكملت الحصّة الأولى', `${B} من ${B}`],
  ['تلاميذ قالوا ثلاث جمل نهاية الأسبوع الأوّل', `${B} من ${B}`],
  ['ما نحسّنه في المرّة القادمة', B],
]))}`;

const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Fredoka:wght@600;700&display=swap');
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Cairo;color:#1f2937;direction:rtl}
.pg{width:210mm;height:297mm;padding:9mm 11mm;display:flex;flex-direction:column;gap:2.4mm;break-after:page;overflow:hidden}
.hero{display:flex;justify-content:space-between;align-items:center;background:${NAVY};color:#fff;border-radius:4mm;padding:3mm 6mm;border-bottom:1.2mm solid ${GOLD}}
.hero h1{font-size:21pt;font-weight:900;line-height:1.25}.hero .en{font-family:Fredoka;direction:ltr;text-align:right;color:${GOLD};font-size:13pt;font-weight:700}
.hero small{font-size:10pt;font-weight:600;opacity:.9}.hero .side{text-align:left;font-size:10pt;font-weight:700;line-height:1.7}
.bar{display:flex;gap:1.5mm}.bar span{flex:1;color:#fff;text-align:center;font-size:9pt;font-weight:800;border-radius:1.5mm;padding:.3mm 0}
section{border:.4mm solid #cbd5e1;border-radius:3mm;padding:1.8mm 4mm 2.2mm}
h2{display:flex;align-items:center;gap:2mm;font-size:12.5pt;font-weight:900;color:${NAVY};margin-bottom:1mm}
h2 em{font-style:normal;background:${GOLD};color:${NAVY};border-radius:50%;width:6.5mm;height:6.5mm;display:flex;align-items:center;justify-content:center;font-size:10.5pt}
ul{list-style:none}li{position:relative;padding-right:4.5mm;font-size:10.6pt;font-weight:600;line-height:1.75}
li:before{content:'';position:absolute;right:0;top:2.6mm;width:2mm;height:2mm;border-radius:50%;background:${GOLD}}
li b{color:${NAVY};font-weight:900}
table{width:100%;border-collapse:collapse;font-size:9.8pt}
th{background:${NAVY};color:#fff;font-weight:800;padding:.6mm 2mm;text-align:right}
td{border-bottom:.25mm solid #e5e7eb;padding:.55mm 2mm;font-weight:600;line-height:1.55;vertical-align:top}
tr:nth-child(even) td{background:#f8fafc}
.run td:first-child{font-weight:900;color:${NAVY};white-space:nowrap}
.run td:nth-child(2){font-weight:800;white-space:nowrap}
.msg{background:#fffbeb;border-right:1.2mm solid ${GOLD};border-radius:1.5mm;padding:1.5mm 4mm;font-size:10.4pt;font-weight:700;line-height:1.75}
.note{font-size:9pt;font-weight:700;color:#64748b;margin-top:-1.5mm;padding-right:2mm}`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await p.setContent(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${css}</style></head><body><div class="pg">${P1}</div><div class="pg">${P2}</div><div class="pg">${P3}</div></body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.pg')].map((g, i) => { const r = g.getBoundingClientRect(); const last = g.lastElementChild.getBoundingClientRect(); return last.bottom > r.bottom - 8 ? i + 1 : 0; }).filter(Boolean));
  if (over.length) console.log('OVERFLOW pages', over);
  await p.pdf({ path: path.join(OUT, 'opening-plan.pdf'), width: '210mm', height: '297mm', printBackground: true });
  const pgs = await p.$$('.pg');
  for (let i = 0; i < pgs.length; i++) await pgs[i].screenshot({ path: path.join(OUT, `opening-plan-p${i + 1}.png`) });
  await b.close(); console.log('ok');
})();
