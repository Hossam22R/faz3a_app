// امتحان اللغة العربيّة للصف الثالث كما كتبته المعلّمة بخطّ اليد، مصفوفاً بهويّة البراعم دون إضافة أسئلة
// التشغيل: node exams/baraem-arabic3-teacher/build.js
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const CSS = fs.readFileSync(path.join(__dirname, '..', 'baraem-islamic6-month2', 'build.js'), 'utf8').split('<style>')[1].split('</style>')[0];
const N = ['١', '٢', '٣', '٤', '٥'];
const Q = (n, t, m, body) => `<section class="q"><div class="qh"><span class="qn">س${n}</span><span class="qt">${t}</span><span class="mk">${m}</span></div><div class="qb">${body}</div></section>`;
const it = (a, f = x => x) => a.map((x, k) => `<div class="br"><span class="bl">${N[k]}-</span><span class="bt">${f(x)}</span></div>`).join('');
const dt = '<span class="dt"></span>';
const html = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${CSS}
@page{size:A4;margin:0}body{padding:8mm 12mm;height:auto;min-height:0}
.qs{justify-content:flex-start;gap:1.6mm;margin-top:1.2mm}
.br{font-size:12.5pt;line-height:1.55;margin-top:0}.q{padding:1.3mm 4mm}.qb{margin-top:.5mm}.qt{font-size:13.5pt}
.dt{display:inline-block;min-width:45mm;border-bottom:.35mm dotted #000;height:5mm;vertical-align:bottom;margin:0 1mm}
.ans{flex:1;border-bottom:.35mm dotted #000;margin-right:3mm;height:6mm}
.br.a{align-items:flex-end}.op{font-weight:800}
.ml{display:grid;grid-template-columns:1fr 1fr;gap:0 10mm;margin-top:1mm}
.ml div{display:flex;align-items:flex-end;gap:2mm;font-size:13pt;font-weight:800;height:7.5mm}.ml i{flex:1;border-bottom:.35mm dotted #000}
.id{display:flex;justify-content:space-between;margin-top:1.8mm;font-size:12pt;font-weight:700;padding:0 2mm}</style></head><body>
<header><div>إدارة ابتدائيّة<br>براعم كربلاء الأهليّة</div><div class="c"><b>امتحان اللغة العربيّة</b>للعام الدراسي 2026 – 2027</div><div class="l">المادة: اللغة العربيّة<br>الصف: الثالث الابتدائي</div></header>
<div class="id"><span>اسم التلميذ: ........................................................</span><span>الشعبة: ..........</span></div>
<div class="qs">
${Q('١', 'أجبْ عن الأسئلةِ الآتيةِ بإجابةٍ قصيرة:', '٥ درجات', it(['كم مرّةً يجبُ غسلُ الأسنانِ يوميّاً؟', 'في أيِّ شهرٍ يبدأُ فصلُ الربيع؟', 'كيفَ يكونُ الجوُّ في فصلِ الشتاء؟', 'معنى كلمة (غُلام)؟', 'ماذا نتعلّمُ من درسِ (الرفق بالحيوان)؟'], x => `${x}<span class="ans" style="display:inline-block;min-width:60mm"></span>`))}
${Q('٢', 'أكملِ الفراغاتِ الآتية:', '٥ درجات', it([`يكونُ الجوُّ في فصلِ الربيعِ ${dt}.`, `دقّاتُ القلبِ المنتظمةُ دليلُ ${dt} الإنسان.`, `رأى الإمامُ غلاماً يضربُ حمارَه بـ ${dt}.`, `يكونُ الليلُ في الشتاءِ ${dt}.`, `نحافظُ على نظافةِ الصفِّ بوضعِ المخلّفاتِ في ${dt}.`]))}
${Q('٣', 'ضعْ علامة (✓) أو (✗) أمامَ العباراتِ الآتية:', '٥ درجات', it(['النظافةُ عاملٌ أساسيٌّ للفرد.', 'لا نذهبُ إلى المدرسةِ أيّامَ الاثنين.', 'السنةُ الهجريّةُ بدأتْ بهجرةِ النبيِّ محمّد (ص).', 'آكلُ كثيراً وألعبُ كثيراً.', 'نذمُّ الغلامَ على فعلِه.'], x => `${x} &nbsp;( &nbsp;&nbsp;&nbsp; )`))}
${Q('٤', 'اخترِ الإجابةَ الصحيحةَ من بينِ الأقواس:', '٥ درجات', it([['من مظاهرِ فصلِ الشتاء:', ['تساقط الأمطار', 'ظهور الأزهار', 'حرارة الجوّ']], ['القلبُ في عملِه غايةٌ في:', ['الفوضى', 'الدقّة والنظام', 'البطء']], ['ينبسطُ القلبُ فيستقبلُ الدمَ:', ['الفاسد', 'المختلط', 'النقيّ']], ['أيُّ الأعيادِ في فصلِ الربيع:', ['عيد الفطر', 'عيد الشجرة', 'عيد الأضحى']], ['معنى كلمة (دابّة):', ['حيوان', 'يابسة', 'إنسان']]], ([t, o]) => `${t} <span class="op">( ${o.join(' – ')} )</span>`))}
${Q('٥', 'اكتبِ الكلماتِ التي يُمليها المعلّم:', '١٠ درجات', `<div class="ml">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => `<div>${String(k).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])}-<i></i></div>`).join('')}</div>`)}
</div>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); console.log('h', await p.evaluate(() => document.body.scrollHeight));
  await p.pdf({ path: path.join(__dirname, 'الثالث - امتحان اللغة العربية.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close(); console.log('ok');
})();
