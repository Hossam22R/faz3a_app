// صورة «واجب اليوم» لكلّ الصفوف (الثاني–السادس) · الاثنين ٢١/١٢/٢٠٢٦ · 1080×1350
// التشغيل: node daily-cards/hw-today.js → daily-cards/out/hw-2026-12-21.png
const path = require('path'); const { chromium } = require('playwright');
const R = [
  ['الثاني', '#F97316', [['🔤', 'الإنكليزي · امتحان الغد', 'قراءة المادّة من صفحة ١٦ إلى ٢٦ مع وليّ الأمر · التحيّة والأعداد ١–١٠ والألوان · المحادثة وأسئلة الطعام · <b><bdi>a / an</bdi></b> · كتابة الحروف الكبيرة والصغيرة على الأسطر الأربعة']]],
  ['الثالث', '#16A34A', [['🔤', 'الإنكليزي · مراجعة الامتحان', 'قراءة المادّة من صفحة ٢٢ إلى ٣٩ مع وليّ الأمر · <b>الصفحتان ٣٦ و٣٧ غير داخلتين</b> · قراءة الكلمات والجمل بصوت عالٍ وكتابة الكلمات الجديدة في الدفتر']]],
  ['الرابع', '#15803D', [['🧮', 'الرياضيات · امتحان الغد', 'حلّ <b>النموذج الثاني</b> في الدفتر · مراجعة أخطاء النموذج الأوّل (المقارنة والتقريب · الجمع بالصورة التحليليّة · الطرح · الجمل المفتوحة)']]],
  ['الخامس', '#1E40AF', [['🧮', 'الرياضيات · امتحان الغد', 'حلّ <b>النموذج الثاني</b> في الدفتر · مراجعة أخطاء النموذج الأوّل (الضرب والأنماط · القسمة مع التحقّق · التقريب لأقرب مليون)']]],
  ['السادس', '#6D28D9', [['🧮', 'الرياضيات · امتحان الغد', 'حلّ <b>النموذج الثاني</b> في الدفتر · مراجعة أخطاء النموذج الأوّل (العبارات الجبريّة · المعادلات · ترتيب العمليّات · الكسور)']]],
];
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
body{margin:0}
.c{width:1080px;height:1350px;box-sizing:border-box;padding:46px 50px 40px;background:#1B2A4A;font-family:Cairo;position:relative;display:flex;flex-direction:column}
.c::before{content:"";position:absolute;inset:16px;border:3px solid #C9A45C;border-radius:30px;pointer-events:none}
.hd{text-align:center;color:#fff}
.hd small{display:block;color:#F6E3A1;font-size:26px;font-weight:800}
.hd h1{margin:0;font-size:84px;font-weight:900;line-height:1.25}
.hd .d{display:inline-block;background:#C9A45C;color:#1B2A4A;border-radius:40px;padding:2px 30px;font-size:30px;font-weight:900;margin-top:4px}
.ls{flex:1;display:flex;flex-direction:column;gap:16px;margin-top:28px}
.r{flex:1;display:flex;background:#FBF5E6;border-radius:24px;overflow:hidden;box-shadow:0 6px 0 #C9A45C}
.g{width:175px;flex:none;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:22px;line-height:1.2}
.g b{font-size:36px}
.it{flex:1;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:8px 24px}
.i{display:flex;gap:12px;align-items:baseline;font-size:25px;font-weight:700;color:#1A1511;line-height:1.5}
.i em{font-style:normal;flex:none;font-weight:900}
.i span b{font-weight:900}
.ft{text-align:center;color:#F6E3A1;font-weight:800;font-size:25px;margin-top:22px;line-height:1.6}
</style></head><body><div class="c">
<div class="hd"><small>ابتدائيّة براعم كربلاء الأهليّة</small><h1>واجب اليوم 📚</h1><span class="d">الاثنين ٢١ / ١٢ / ٢٠٢٦</span></div>
<div class="ls">${R.map(([n, c, it]) => `<div class="r"><div class="g" style="background:${c}">الصف<b>${n}</b></div><div class="it">${it.map(([e, s, t]) => `<div class="i"><em>${e}</em><span><b style="color:${c}">${s}:</b> ${t}</span></div>`).join('')}</div></div>`).join('')}</div>
<div class="ft">أحلّ وأرسل صورة الحلّ للمعلّم · النوم مبكّراً قبل الامتحان<br>بالتوفيق لأبطال البراعم في امتحاناتهم 🌟</div>
</div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const of = await p.evaluate(() => [...document.querySelectorAll('.r')].filter(r => r.scrollHeight > r.clientHeight + 1).length + (document.querySelector('.c').scrollHeight > 1351 ? 100 : 0));
  if (of) console.log('OVERFLOW', of);
  await p.screenshot({ path: path.join(__dirname, 'out', 'hw-2026-12-21.png') }); await b.close(); console.log('ok');
})();
